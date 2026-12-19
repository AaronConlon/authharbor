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

let language = 'en';
const t = id => translations[language][id];
class PopupError extends Error {}

function message(id, success = false) {
  const status = $('#status');
  status.dataset.text = id;
  status.textContent = t(id) || '';
  status.classList.toggle('success', success);
}

// Update labels in place so language changes preserve edits, focus and confirmations.
function localize() {
  document.documentElement.lang = language;
  for (const button of document.querySelectorAll('.languages button')) {
    button.setAttribute('aria-pressed', button.value === language);
  }
  for (const element of document.querySelectorAll('[data-text]')) {
    element.textContent = t(element.dataset.text) || '';
  }
  for (const element of document.querySelectorAll('[data-label]')) {
    const label = t(element.dataset.label);
    element.setAttribute('aria-label', label);
    if (element.matches('input')) element.placeholder = label;
    if (element.matches('button')) element.title = label;
  }
}

async function saveRecords(next) {
  await chrome.storage.local.set({ [key]: next });
  records = next;
  render();
}
async function execute(action, data) {
  // Refuse to apply a snapshot if the tab navigated since the popup was opened.
  const current = await chrome.tabs.get(tab.id);
  if (!current.url || new URL(current.url).origin !== origin) throw new PopupError('changed');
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
async function activate(record) {
  await busy(async () => {
    // Verify access and capture rollback data before changing anything.
    const previousStorage = await execute('read');
    const previousCookies = await getCookies();
    try {
      for (const cookie of previousCookies) await removeCookie(cookie);
      for (const cookie of record.cookies) await setCookie(cookie);
      await execute('write', record.storage);
    } catch {
      try {
        for (const cookie of await getCookies()) await removeCookie(cookie);
        for (const cookie of previousCookies) await setCookie(cookie);
        await execute('write', previousStorage);
      } catch { throw new PopupError('rollback'); }
      throw new PopupError('restored');
    }
    await chrome.tabs.reload(tab.id);
    message('switched', true);
  });
}

let pendingForm;
function createRow(record) {
  const row = $('#record').content.firstElementChild.cloneNode(true);
  const summary = row.querySelector('.summary');
  const name = row.querySelector('strong');
  name.textContent = name.title = record.name;

  const form = row.querySelector('form');
  const input = form.querySelector('input');
  const hint = form.querySelector('span');
  const submit = form.querySelector('[type=submit]');
  let action;
  function close() {
    form.hidden = true;
    summary.hidden = false;
    pendingForm = null;
    message('');
    row.querySelector('.' + action).focus({ preventScroll: true });
  }
  for (const kind of ['switch', 'rename', 'delete']) {
    row.querySelector('.' + kind).onclick = () => {
      pendingForm?.reset();
      message('');
      pendingForm = form;
      action = kind;
      const editing = kind === 'rename';
      summary.hidden = editing;
      form.hidden = false;
      input.hidden = !editing;
      input.value = record.name;
      hint.hidden = editing;
      hint.dataset.text = kind === 'delete' ? 'remove' : 'replace';
      submit.dataset.text = editing ? 'save' : kind;
      submit.className = kind === 'delete' ? 'danger' : 'primary';
      localize();
      if (editing) { input.focus(); input.select(); }
      else form.querySelector('[type=button]').focus();
    };
  }
  form.onreset = close;
  form.querySelector('[type=button]').onclick = close;
  form.onsubmit = event => {
    event.preventDefault();
    if (action === 'switch') return activate(record);
    if (action === 'delete') return busy(() => saveRecords(records.filter(r => r !== record)));
    const value = input.value.trim();
    if (!value) { message('required'); input.focus(); return; }
    busy(() => saveRecords(records.map(r => r === record
      ? { ...r, name: value, updatedAt: Date.now() } : r)));
  };
  return row;
}

function render() {
  pendingForm = null;
  const list = $('#records');
  const visible = records.filter(r => r.origin === origin);
  list.replaceChildren(...visible.map(createRow));
  if (!visible.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.dataset.text = 'empty';
    list.append(empty);
  }
  localize();
}

async function busy(fn) {
  const main = $('main');
  if (main.inert) return;
  main.inert = true;
  message('');
  try { await fn(); }
  catch (error) { message(error instanceof PopupError ? error.message : 'failed'); }
  finally { main.inert = false; }
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !$('#languages').matches(':popover-open') && pendingForm && !event.isComposing && !$('main').inert) {
    event.preventDefault();
    pendingForm.reset();
  }
});

$('#save-form').onsubmit = event => {
  event.preventDefault();
  const name = $('#name').value.trim();
  if (!name) { message('required'); $('#name').focus(); return; }
  busy(async () => {
    const storage = await execute('read');
    const cookies = await getCookies();
    await saveRecords([{ id: crypto.randomUUID(), origin, name, storage, cookies, updatedAt: Date.now() }, ...records]);
    $('#name').value = '';
    $('#records').scrollTop = 0;
  });
};

function showFavicon(host) {
  // Keep local development hosts and IP literals out of third-party requests.
  if (!host.includes('.') || host.includes(':') || /^\d+(\.\d+){3}$/.test(host)
      || /\.(localhost|local|internal|lan|test|invalid|example|home\.arpa)\.?$/.test(host)) return;
  const icon = $('#favicon');
  icon.alt = host + ' favicon';
  icon.onload = () => {
    icon.classList.add('loaded');
    $('.site svg').setAttribute('hidden', '');
  };
  icon.src = 'https://a.favicon.im/' + encodeURIComponent(host);
}

async function init() {
  const browserLanguage = navigator.language.split('-')[0];
  language = browserLanguage === 'zh' ? 'zh-CN' : browserLanguage === 'ja' ? 'ja' : 'en';
  try {
    const stored = await chrome.storage.local.get([key, 'language']);
    if (Object.hasOwn(translations, stored.language)) language = stored.language;
    records = stored[key] || [];
    [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url || !/^https?:/.test(tab.url)) throw new PopupError('unsupported');
    const url = new URL(tab.url);
    origin = url.origin;
    showFavicon(url.hostname);
    $('#origin').textContent = origin;
    render();
    $('main').hidden = false;
  } catch (error) {
    message(error instanceof PopupError ? error.message : 'failed');
    localize();
  }
  for (const button of document.querySelectorAll('.languages button')) {
    button.onclick = async () => {
      $('#languages').hidePopover();
      $('.language-toggle').focus();
      language = button.value;
      localize();
      try { await chrome.storage.local.set({ language }); }
      catch { message('preference'); }
    };
  }
}
init();
