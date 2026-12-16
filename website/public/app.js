// Public configuration is supplied by the Worker; secrets never reach the browser.
fetch('/api/config').then(r => r.json()).then(({trackingId, brand, repository}) => {
  if (brand) { document.querySelectorAll('[data-brand]').forEach(el => el.textContent = brand); document.title = `${brand} — 让账号切换回归简单`; }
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
  if (new TextEncoder().encode(JSON.stringify(payload)).length > 16384) { status.textContent = '反馈内容过长，请精简后重试。'; return; }
  button.disabled = true; status.textContent = '正在发送…';
  try {
    const response = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '发送失败，请稍后重试。');
    form.reset(); status.textContent = '感谢你的反馈，我们已收到。';
  } catch (error) { status.textContent = error.message || '网络错误，请稍后重试。'; }
  finally { button.disabled = false; }
});
