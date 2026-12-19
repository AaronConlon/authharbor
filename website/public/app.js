const menu = document.querySelector('nav details');
for (const link of menu.querySelectorAll('a')) {
  link.hash = location.hash;
  link.addEventListener('click', () => {
    document.cookie = `language=${link.pathname.split('/')[1]}; Path=/; Max-Age=31536000; SameSite=Lax`;
  });
}
menu.addEventListener('toggle', () => {
  if (menu.open) for (const link of menu.querySelectorAll('a')) link.hash = location.hash;
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const messages = {
  'zh-CN': ['反馈内容过长，请精简后重试。', '正在发送…', '感谢你的反馈。', '发送失败，请稍后重试。'],
  en: ['Please shorten your message.', 'Sending…', 'Thanks for your feedback.', 'Could not send. Please try again later.'],
  ja: ['内容を短くしてください。', '送信中…', 'ご意見ありがとうございます。', '送信できませんでした。後でもう一度お試しください。']
}[document.documentElement.lang];

if (document.querySelector('#feedback-form')) {
  // Public configuration is supplied by the Worker; secrets never reach the browser.
  fetch('/api/config').then(r => r.json()).then(({trackingId, repository}) => {
    if (repository) document.querySelectorAll('[data-repo]').forEach(el => el.href = repository);
    if (!trackingId) return;
    const script = document.createElement('script');
    script.src = 'https://slokit-gateway.i5lin.top/slokit.js'; script.defer = true; script.dataset.site = trackingId;
    document.head.append(script);
  }).catch(() => {});
  document.querySelector('#feedback-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget, status = document.querySelector('#feedback-status'), button = form.querySelector('button');
    const payload = Object.fromEntries(new FormData(form));
    if (new TextEncoder().encode(JSON.stringify(payload)).length > 16384) { status.textContent = messages[0]; return; }
    button.disabled = true; status.textContent = messages[1];
    try {
      const response = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!response.ok) { status.textContent = response.status === 413 ? messages[0] : messages[3]; return; }
      form.reset(); status.textContent = messages[2];
    } catch { status.textContent = messages[3]; }
    finally { button.disabled = false; }
  });
}
