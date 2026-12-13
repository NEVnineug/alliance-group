import { site } from '../data.mjs';
import { u, btn, icon } from '../lib.mjs';

// Old URLs of the previous site → new pages (static redirect stubs keep external links working)
const redirect = (from, to) => ({
  path: from, raw: `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Перенаправлення…</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${site.url}${to}"><meta http-equiv="refresh" content="0; url=${u(to)}">
<script>location.replace(${JSON.stringify(u(to))} + location.hash)</script></head>
<body><p>Сторінка переїхала: <a href="${u(to)}">${site.url}${to}</a></p></body></html>`,
});

const notFound = {
  path: '/404.html', file: '404.html', slug: '404', noindex: true,
  title: 'Сторінку не знайдено',
  description: 'Сторінку не знайдено.',
  body: `<section class="phero phero--dark" style="min-height:78vh;display:flex;align-items:center">
  <div class="container"><div class="phero__inner on-dark">
    <p class="eyebrow"><span class="speed" aria-hidden="true"></span>Помилка 404</p>
    <h1 class="h1">Схоже, ви звернули не туди</h1>
    <p class="lead">Сторінку не знайдено. Поверніться на головну або оберіть потрібний розділ.</p>
    <div class="btn-row">${btn('На головну', '/', { variant: 'primary', cls: 'btn--lg' })}${btn('Автоцентри', '/avtocentry/', { variant: 'ghost', cls: 'btn--lg' })}${btn('Сервіс', '/service/', { variant: 'ghost', cls: 'btn--lg' })}</div>
  </div></div>
</section>`,
  theme: 'dark',
};

export default [
  redirect('/zayavka_na_vakansIyu/', '/careers/#cv'),
  redirect('/price-list-detailing-alliance/', '/detailing-alliance/#price'),
  notFound,
];
