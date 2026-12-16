// A snapshot is scoped to an origin, while cookies retain their original domain and path.
const $ = (selector) => document.querySelector(selector);
const key = 'authSnapshotsV1';
let tab, origin, records = [];

function pageStorage(action, data) {
  // This function runs in the page, where both storage objects belong to its origin.
  if (action === 'read') {
    const copy = (storage) => Object.fromEntries(Array.from({ length: storage.length }, (_, i) => {
      const key = storage.key(i);
      return [key, storage.getItem(key)];
    }));
    return { local: copy(localStorage), session: copy(sessionStorage) };
  }
  for (const [storage, values] of [[localStorage, data.local], [sessionStorage, data.session]]) {
    storage.clear();
    for (const [key, value] of Object.entries(values)) storage.setItem(key, value);
  }
}

function message(text, success = false) {
  $('#status').textContent = text;
  $('#status').className = success ? 'success' : '';
}
async function saveRecords() { await chrome.storage.local.set({ [key]: records }); }
async function execute(action, data) {
  // Refuse to apply a snapshot if the tab navigated since the popup was opened.
  const current = await chrome.tabs.get(tab.id);
  if (!current.url || new URL(current.url).origin !== origin) throw new Error('页面地址已改变，请重新打开插件。');
  const result = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: pageStorage, args: [action, data ?? null] });
  return result[0].result;
}
function cookieUrl(cookie) {
  const host = cookie.domain.replace(/^\./, '');
  // IPv6 cookie domains need brackets in a URL.
  const hostname = host.includes(':') && !host.startsWith('[') ? `[${host}]` : host;
  return `${cookie.secure ? 'https' : 'http'}://${hostname}${cookie.path.startsWith('/') ? cookie.path : '/'}${cookie.path.startsWith('/') ? '' : cookie.path}`;
}
function partition(cookie, details) {
  if (cookie.partitionKey) details.partitionKey = cookie.partitionKey;
  if (cookie.storeId) details.storeId = cookie.storeId;
  return details;
}
async function getCookies() {
  // URL filtering includes parent-domain cookies and excludes unrelated hosts.
  const store = (await chrome.cookies.getAllCookieStores()).find(s => s.tabIds.includes(tab.id));
  return chrome.cookies.getAll({ url: tab.url, ...(store ? { storeId: store.id } : {}) });
}
async function removeCookie(cookie) {
  const result = await chrome.cookies.remove(partition(cookie, { url: cookieUrl(cookie), name: cookie.name }));
  if (!result) throw new Error(`无法删除 Cookie：${cookie.name}`);
}
async function setCookie(cookie) {
  const details = partition(cookie, { url: cookieUrl(cookie), name: cookie.name, value: cookie.value, path: cookie.path,
    secure: cookie.secure, httpOnly: cookie.httpOnly, sameSite: cookie.sameSite });
  if (!cookie.hostOnly) details.domain = cookie.domain;
  if (!cookie.session && cookie.expirationDate) details.expirationDate = cookie.expirationDate;
  const result = await chrome.cookies.set(details);
  if (!result) throw new Error(`无法恢复 Cookie：${cookie.name}`);
}
function render() {
  const list = $('#records');
  list.replaceChildren();
  const visible = records.filter(r => r.origin === origin);
  $('#count').textContent = `${visible.length} 条`;
  if (!visible.length) { const empty = document.createElement('div'); empty.className = 'empty'; empty.textContent = '还没有保存的账号记录'; list.append(empty); return; }
  for (const record of visible) {
    const row = document.createElement('div'); row.className = 'record';
    const info = document.createElement('div'); info.className = 'info';
    const name = document.createElement('div'); name.className = 'record-name'; name.textContent = record.name;
    const time = document.createElement('div'); time.className = 'record-time'; time.textContent = new Date(record.updatedAt).toLocaleString();
    info.append(name, time);
    const actions = document.createElement('div'); actions.className = 'actions';
    for (const [label, cls, handler] of [['切换', 'switch', () => activate(record)], ['重命名', '', () => rename(record)], ['删除', 'delete', () => remove(record)]]) {
      const button = document.createElement('button'); button.textContent = label; button.className = cls; button.addEventListener('click', handler); actions.append(button);
    }
    row.append(info, actions); list.append(row);
  }
}
async function busy(fn) {
  document.querySelectorAll('button').forEach(b => b.disabled = true); message('');
  try { await fn(); } catch (error) { message(error.message || String(error)); }
  finally { document.querySelectorAll('button').forEach(b => b.disabled = false); }
}
async function activate(record) {
  if (!confirm(`切换到「${record.name}」？当前站点的存储和相关 Cookie 将被替换。`)) return;
  await busy(async () => {
    // Verify access and capture rollback data before changing anything.
    const previousStorage = await execute('read');
    const previousCookies = await getCookies();
    try {
      for (const cookie of previousCookies) await removeCookie(cookie);
      for (const cookie of record.cookies) await setCookie(cookie);
      await execute('write', record.storage);
    } catch (error) {
      try {
        for (const cookie of await getCookies()) await removeCookie(cookie);
        for (const cookie of previousCookies) await setCookie(cookie);
        await execute('write', previousStorage);
      } catch (rollbackError) { throw new Error(`切换失败：${error.message}。恢复原状态也失败：${rollbackError.message}`); }
      throw new Error(`切换失败，已尝试恢复原状态：${error.message}`);
    }
    await chrome.tabs.reload(tab.id);
    message('切换成功，页面正在刷新。', true);
  });
}
async function rename(record) {
  const value = prompt('修改记录名称', record.name);
  if (value === null) return;
  const name = value.trim();
  if (!name) { message('名称不能为空。'); return; }
  await busy(async () => { record.name = name.slice(0, 80); record.updatedAt = Date.now(); await saveRecords(); render(); });
}
async function remove(record) {
  if (!confirm(`删除「${record.name}」？`)) return;
  await busy(async () => { records = records.filter(r => r.id !== record.id); await saveRecords(); render(); });
}
$('#save-form').addEventListener('submit', event => {
  event.preventDefault();
  busy(async () => {
    const name = $('#name').value.trim();
    if (!name) throw new Error('请输入记录名称。');
    const storage = await execute('read');
    const cookies = await getCookies();
    records.unshift({ id: crypto.randomUUID(), origin, name, storage, cookies, updatedAt: Date.now() });
    await saveRecords(); $('#name').value = ''; render(); message('当前状态已保存。', true);
  });
});
async function init() {
  try {
    [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url || !/^https?:/.test(tab.url)) throw new Error('请在 HTTP 或 HTTPS 页面打开插件。');
    origin = new URL(tab.url).origin;
    $('#origin').textContent = origin;
    records = (await chrome.storage.local.get(key))[key] || [];
    render();
  } catch (error) { $('#origin').textContent = '不可用'; $('#save-form button').disabled = true; message(error.message); }
}
init();
