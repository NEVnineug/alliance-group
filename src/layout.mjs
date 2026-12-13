import { site, dealers } from './data.mjs';
import { u, esc, icon, leadForm, BASE, largest } from './lib.mjs';

export const nav = [
  { href: '/avtocentry/', label: 'Автоцентри' },
  { href: '/service/', label: 'Сервіс' },
  { href: '/detailing-alliance/', label: 'Детейлінг' },
  { href: '/credit/', label: 'Автокредит' },
  { href: '/loyalty/', label: 'Лояльність' },
  { href: '/careers/', label: 'Кар’єра' },
  { href: '/contacts/', label: 'Контакти' },
];

const logo = (light = false) =>
  `<img src="${u(`/img/logo/alliance${light ? '-light' : ''}.svg`)}" alt="Альянс — гарантуємо враження" width="780" height="427">`;

function header(path, theme) {
  const links = nav
    .map((n) => `<li><a href="${u(n.href)}"${path.startsWith(n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`)
    .join('');
  return `<header class="hdr${theme === 'dark' ? ' hdr--on-dark' : ''}" data-header>
  <div class="hdr__in container">
    <a class="hdr__logo" href="${u('/')}" aria-label="ГК «Альянс» — на головну">
      <span class="logo-dark">${logo(false)}</span><span class="logo-light">${logo(true)}</span>
    </a>
    <nav class="hdr__nav" aria-label="Головне меню"><ul>${links}</ul></nav>
    <div class="hdr__cta">
      <a class="hdr__phone" href="${site.phone.href}">${icon('phone')}<span><small>Єдиний номер</small>${site.phone.label}</span></a>
      <button type="button" class="btn btn--primary btn--sm" data-lead="" data-lead-source="header"><span>Залишити заявку</span></button>
      <button type="button" class="hdr__burger" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav" data-menu-open>${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" hidden data-menu>
  <div class="mnav__backdrop" data-menu-close></div>
  <div class="mnav__panel" role="dialog" aria-modal="true" aria-label="Меню">
    <div class="mnav__top">
      <a class="hdr__logo" href="${u('/')}">${logo(true)}</a>
      <button type="button" class="icon-btn" aria-label="Закрити меню" data-menu-close>${icon('close')}</button>
    </div>
    <nav aria-label="Мобільне меню"><ul class="mnav__list">${nav
      .map((n, i) => `<li style="--i:${i}"><a href="${u(n.href)}"${path.startsWith(n.href) ? ' aria-current="page"' : ''}><span>${n.label}</span>${icon('arrow')}</a></li>`)
      .join('')}</ul></nav>
    <div class="mnav__foot">
      <a class="mnav__phone" href="${site.phone.href}"><small>Єдиний номер</small>${site.phone.label}</a>
      <a class="mnav__mail" href="mailto:${site.email}">${site.email}</a>
      <button type="button" class="btn btn--primary btn--block" data-lead="" data-lead-source="mobile-menu"><span>Залишити заявку</span>${icon('arrow')}</button>
    </div>
  </div>
</div>`;
}

function footer() {
  const brands = dealers.filter((d) => d.type === 'new');
  return `<footer class="ftr">
  <div class="container">
    <div class="ftr__top">
      <div class="ftr__brand">
        <a class="ftr__logo" href="${u('/')}" aria-label="На головну">${logo(true)}</a>
        <p>Група компаній «Альянс» — лідер автомобільного ринку в Івано-Франківському регіоні. Офіційні дилерські центри, сервіс, детейлінг та автокредитування.</p>
      </div>
      <div class="ftr__col">
        <p class="ftr__h">Компанія</p>
        <ul>${nav.map((n) => `<li><a href="${u(n.href)}">${n.label}</a></li>`).join('')}<li><a href="${u('/service-info/')}">Юридична інформація</a></li></ul>
      </div>
      <div class="ftr__col">
        <p class="ftr__h">Дилерські центри</p>
        <ul class="ftr__brands">${brands.map((d) => `<li><a href="${u('/avtocentry/#' + d.id)}">${d.brand}</a></li>`).join('')}<li><a href="${u('/avtocentry/#used')}">Авто з пробігом</a></li></ul>
      </div>
      <div class="ftr__col ftr__contacts">
        <p class="ftr__h">Контакти</p>
        <a class="ftr__phone" href="${site.phone.href}">${site.phone.label}</a>
        <a href="mailto:${site.email}">${site.email}</a>
        <p>${site.address}</p>
        <button type="button" class="btn btn--primary" data-lead="" data-lead-source="footer"><span>Залишити заявку</span>${icon('arrow')}</button>
      </div>
    </div>
    <div class="ftr__bottom">
      <p>© ${new Date().getFullYear()} ${site.name}. Усі права захищені.</p>
      <p><a href="${u('/service-info/')}">Юридична інформація та правила обслуговування</a></p>
    </div>
  </div>
</footer>`;
}

function leadModal() {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title">
  <div class="modal__box">
    <button type="button" class="icon-btn modal__close" aria-label="Закрити" data-modal-close>${icon('close')}</button>
    <div class="modal__head">
      <p class="eyebrow"><span class="speed" aria-hidden="true"></span>Заявка</p>
      <h2 class="h3" id="lead-modal-title">Залиште контакти — менеджер зв’яжеться з вами</h2>
      <p class="muted">Підберемо автомобіль, запишемо на сервіс або проконсультуємо щодо кредиту.</p>
    </div>
    ${leadForm({ id: 'm', source: 'modal' })}
    <p class="modal__alt">Або зателефонуйте: <a href="${site.phone.href}">${site.phone.label}</a></p>
  </div>
</dialog>
<dialog class="lightbox" id="lightbox" aria-label="Перегляд фото">
  <button type="button" class="icon-btn lightbox__close" aria-label="Закрити" data-lightbox-close>${icon('close')}</button>
  <img alt="" data-lightbox-img>
</dialog>`;
}

const mobileBar = () => `<div class="mbar" data-mbar>
  <a class="mbar__call" href="${site.phone.href}">${icon('phone')}<span>Подзвонити</span></a>
  <button type="button" class="mbar__lead" data-lead="" data-lead-source="mobile-bar"><span>Залишити заявку</span>${icon('arrow')}</button>
</div>`;

function jsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: site.name,
    alternateName: 'АЛЬЯНСГРУП',
    slogan: site.tagline,
    url: site.url + '/',
    logo: site.url + '/img/logo/alliance-logo.png',
    image: site.url + '/img/photo/hero-mazda-1600.webp',
    telephone: '+380342744600',
    email: site.email,
    address: { '@type': 'PostalAddress', streetAddress: 'Калуське шосе, 2К', addressLocality: 'Івано-Франківськ', addressCountry: 'UA' },
    areaServed: 'Івано-Франківська область',
    brand: dealers.filter((d) => d.type === 'new').map((d) => ({ '@type': 'Brand', name: d.brand })),
  };
  return `<script type="application/ld+json">${JSON.stringify(org)}</script>`;
}

export function layout(page) {
  const { path, title, description, body, theme = 'light', og = 'hero-mazda', noindex = false, extraHead = '' } = page;
  const fullTitle = path === '/' ? title : `${title} | ГК «Альянс» Івано-Франківськ`;
  const canonical = site.url + path;
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<meta name="theme-color" content="#0f1013">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}${largest(og).replace(BASE, '/')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${u('/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${u('/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${u('/apple-touch-icon.png')}">
<link rel="manifest" href="${u('/site.webmanifest')}">
<link rel="preload" href="${u('/fonts/onest-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('/css/main.css')}?v=${page.v}">
${extraHead}
${path === '/' ? jsonLd() : ''}
</head>
<body class="page-${page.slug || 'x'}${theme === 'dark' ? ' has-dark-hero' : ''}">
<a class="skip" href="#main">Перейти до змісту</a>
${header(path, theme)}
<main id="main">
${body}
</main>
${footer()}
${mobileBar()}
${leadModal()}
<script>window.ALLIANCE_BASE=${JSON.stringify(BASE)};</script>
<script src="${u('/js/config.js')}?v=${page.v}"></script>
<script src="${u('/js/main.js')}?v=${page.v}" defer></script>
</body>
</html>`;
}
