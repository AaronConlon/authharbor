import { copy } from './copy.js';
import { policy } from './privacy.js';

const base = 'https://authharbor.i5lin.top';
const store = 'https://chromewebstore.google.com/detail/authharbor/cjhchihjjcomclggjmhejonglcealldh?authuser=0&amp;hl=zh-CN';
const repo = 'https://github.com/AaronConlon/authharbor';
const install = t => `<a class="button dark" href="${store}">${t.install} ↗</a>`;

const follow = t => `<a class="follow" href="https://x.com/intent/follow?screen_name=aaronconlondev"
  target="_blank" rel="noopener noreferrer" aria-label="${t.follow} · @aaronconlondev · X" title="@aaronconlondev">
  <img src="https://upa.i5lin.top/author-avatar.jpg" alt="" width="26" height="26" referrerpolicy="no-referrer">
  <span>${t.follow}</span>
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="currentColor">
    <path d="M18.9 2H22l-7.1 8.2L23.3 22h-6.6l-5.2-6.9L5.4 22H2.2l7.8-8.9L1.9 2h6.8l4.7 6.2zm-1.1 18h1.8L7.7 3.9H5.8z"/>
  </svg>
</a>`;

function home(t) {
  return `<main>
    <section class="hero wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span></span>${t.tagline}</div>
        <h1>${t.headline}<br><em>${t.emphasis}</em></h1>
        <p>${t.intro}</p>
        <div class="buttons">${install(t)}<a class="button light" href="#how">${t.how} ↓</a></div>
        <div class="hero-note"><span>✳</span>${t.note}</div>
      </div>
      <div class="visual"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <img class="preview" src="/popup-${t.lang}.png" width="332" height="291" alt="${t.preview}">
      </div>
    </section>
    <section class="features wrap" id="how">
      <div class="eyebrow"><span></span>${t.how}</div><h2>${t.guide}</h2>
      <div class="cards">${t.steps.map(([name, body], i) => `
        <article><div class="card-icon ${['','lavender','peach-bg'][i]}">0${i+1}</div>
        <h3>${name}</h3><p>${body}</p></article>`).join('')}
      </div><p class="footnote">${t.scope}</p>
    </section>
    <section class="install wrap"><div><h2>${t.start}</h2><p>${t.instructions}</p></div>${install(t)}</section>
    <section class="feedback wrap" id="feedback">
      <div><h2>${t.contact}</h2><p>${t.prompt}</p></div>
      <form id="feedback-form">
        <label>${t.nickname} <span>${t.optional}</span><input name="nickname" maxlength="80"></label>
        <label>${t.email}<input name="email" type="email" maxlength="254" required placeholder="you@example.com"></label>
        <label>${t.message}<textarea name="content" maxlength="10000" required rows="4"></textarea></label>
        <button class="button dark" type="submit">${t.send} ↗</button>
        <p id="feedback-status" role="status"></p>
      </form>
    </section>
  </main>`;
}

export function page(code, privacy) {
  const t = copy[code];
  const suffix = privacy ? '/privacy' : '';
  const path = '/' + code + suffix;
  const title = 'AuthHarbor — ' + (privacy ? t.privacy : t.title);
  const locales = Object.entries(copy);
  return `<!doctype html>
<html lang="${t.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="theme-color" content="#f7f6f1">
<meta name="description" content="${privacy ? t.privacy : t.description}">
<link rel="canonical" href="${base}${path}">
${locales.map(([key, item]) => `<link rel="alternate" hreflang="${item.lang}" href="${base}/${key}${suffix}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${base}/en${suffix}">
<meta property="og:type" content="website"><meta property="og:site_name" content="AuthHarbor">
<meta property="og:locale" content="${t.locale}"><meta property="og:url" content="${base}${path}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${t.description}">
<meta property="og:image" content="${base}/og-image.png"><meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AuthHarbor">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${t.description}"><meta name="twitter:image" content="${base}/og-image.png">
<meta name="twitter:image:alt" content="AuthHarbor">
<link rel="icon" href="/favicon.png"><link rel="stylesheet" href="/style.css"><script src="/app.js" defer></script>
</head><body>
<header class="nav wrap">
  <a class="brand" href="/${code}"><img class="logo" src="/logo.png" alt="" width="33" height="33">AuthHarbor</a>
  <nav>${privacy ? `<a href="/${code}">← ${t.home}</a>` : `<a href="#how">${t.how}</a><a href="#feedback">${t.feedback}</a><a data-repo href="${repo}">GitHub ↗</a>`}
  ${follow(t)}
  <details><summary aria-label="${t.language}">${t.label} ▾</summary>
    <div>${locales.map(([key,item]) => `<a lang="${item.lang}" href="/${key}${suffix}" ${key===code?'aria-current="page"':''}>${item.label}</a>`).join('')}</div>
  </details></nav>
</header>
${privacy ? `<main class="policy wrap"><h1>${t.privacy}</h1>${policy[code]}</main>` : home(t)}
<footer class="wrap">
  <a href="/${code}">AuthHarbor</a>
  <a href="/${code}/privacy">${t.privacy}</a>
  <a data-repo href="${repo}">GitHub ↗</a>
  <a href="${store}">${t.install} ↗</a>
  ${follow(t)}
</footer>
</body></html>`;
}
