import { page } from './pages.js';

// Explicit routes win. Only unlocalized entry points consult visitor preferences.
function preferredLanguage(request) {
  const saved = request.headers.get('Cookie')?.match(/(?:^|; *)language=(zh|ja|en)(?:;|$)/);
  if (saved) return saved[1];
  const languages = (request.headers.get('Accept-Language') || '').toLowerCase().split(',')
    .map(part => part.trim().split(';q='))
    .filter(([tag, q = '1']) => /^(zh|ja|en)(-|$)/.test(tag) && Number(q) > 0)
    .sort(([,a = 1], [,b = 1]) => b - a);
  return languages[0]?.[0].slice(0,2) || 'en';
}

const MAX_BYTES = 16384;
const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (['/', '/privacy', '/privacy.html', '/index.html'].includes(url.pathname)) {
      url.pathname = '/' + preferredLanguage(request) + (url.pathname.startsWith('/privacy') ? '/privacy' : '');
      return new Response(null, {status: 302, headers: {Location: url.href, 'Cache-Control': 'private, no-store'}});
    }
    const route = url.pathname.match(/^\/(zh|ja|en)(\/privacy)?\/?$/);
    if (route) {
      return new Response(request.method === 'HEAD' ? null : page(route[1], !!route[2]), {
        headers: {'Content-Type': 'text/html; charset=utf-8', 'Content-Language': route[1]}
      });
    }
    if (url.pathname === '/api/config') return json({ trackingId: env.SLOKIT_TRACKING_ID || '', brand: env.BRAND || '', repository: env.REPOSITORY_URL || '' });
    if (url.pathname !== '/api/feedback') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    if (request.headers.get('origin') !== url.origin) return json({ error: '请求来源无效' }, 403);
    if (!env.SLOKIT_FEEDBACK_TOKEN) return json({ error: '反馈服务尚未配置，请稍后再试。' }, 503);
    if (Number(request.headers.get('content-length') || 0) > MAX_BYTES) return json({ error: '反馈内容过长。' }, 413);
    let body;
    try {
      const bytes = await request.arrayBuffer();
      if (bytes.byteLength > MAX_BYTES) return json({ error: '反馈内容过长。' }, 413);
      body = JSON.parse(new TextDecoder().decode(bytes));
    } catch { return json({ error: '请求格式无效。' }, 400); }
    if (!body || typeof body !== 'object' || typeof body.email !== 'string' || typeof body.content !== 'string' || (body.nickname !== undefined && typeof body.nickname !== 'string')) return json({ error: '请填写有效的邮箱和反馈内容。' }, 400);
    const payload = { nickname: (body.nickname || '').trim(), email: body.email.trim(), content: body.content.trim() };
    if ([...payload.nickname].length > 80 || new TextEncoder().encode(payload.email).length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || !payload.content || [...payload.content].length > 10000 || new TextEncoder().encode(JSON.stringify(payload)).length > MAX_BYTES) return json({ error: '请检查邮箱和反馈内容长度。' }, 400);
    try {
      const upstream = await fetch(`${(env.SLOKIT_FEEDBACK_BASE_URL || 'https://slokit-gateway.i5lin.top').replace(/\/$/, '')}/v1/feedback`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.SLOKIT_FEEDBACK_TOKEN}` }, body: JSON.stringify(payload) });
      if (!upstream.ok) return json({ error: '反馈提交失败，请稍后再试。' }, 502);
      return json({ ok: true }, 201);
    } catch { return json({ error: '反馈服务暂时不可用，请稍后再试。' }, 502); }
  }
};
