import { readFileSync } from 'node:fs';
import { leadBrands, leadPurposes, site } from './data.mjs';

const meta = JSON.parse(readFileSync(new URL('./static/img/photo/meta.json', import.meta.url), 'utf8'));

export const BASE = (process.env.BASE || '/').replace(/\/?$/, '/');
/** Root-relative URL respecting BASE (for sub-path hosting). */
export const u = (p) => (/^(https?:|mailto:|tel:|#)/.test(p) ? p : BASE + p.replace(/^\//, ''));

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Responsive <img>. name = key in photo/meta.json.
 * opts: { sizes, cls, eager, ratio }
 */
export function img(name, alt, opts = {}) {
  const m = meta[name];
  if (!m) throw new Error('Unknown image ' + name);
  const srcset = m.sizes.map((w) => `${u(`/img/photo/${name}-${w}.webp`)} ${w}w`).join(', ');
  const mid = m.sizes.includes(960) ? 960 : m.sizes[m.sizes.length - 1];
  const h = Math.round((m.h * mid) / m.w);
  const sizes = opts.sizes || '(min-width: 1100px) 50vw, 100vw';
  const load = opts.eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"';
  return `<img src="${u(`/img/photo/${name}-${mid}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${mid}" height="${h}" alt="${esc(alt)}" ${load} decoding="async"${opts.cls ? ` class="${opts.cls}"` : ''}>`;
}

export const brandLogo = (id, alt, cls = 'brand-logo') =>
  `<img src="${u(`/img/brand/${id}.webp`)}" alt="${esc(alt)}" class="${cls}" loading="lazy" decoding="async">`;

// ——— Icons (24×24, stroke) ———
const P = {
  phone: '<path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a1.6 1.6 0 0 1-1.7 1.6A16.2 16.2 0 0 1 3.4 5.7 1.6 1.6 0 0 1 5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  ext: '<path d="M7 17 17 7M8 7h9v9"/>',
  car: '<path d="M3.5 16.5V12l2-5.2A2 2 0 0 1 7.4 5.5h9.2a2 2 0 0 1 1.9 1.3l2 5.2v4.5"/><path d="M2.5 12h19"/><rect x="2.5" y="12" width="19" height="5" rx="1.5"/><path d="M5 17v2m14-2v2"/><circle cx="7" cy="14.5" r=".6"/><circle cx="17" cy="14.5" r=".6"/>',
  used: '<path d="M3.5 16.5V12l2-5.2A2 2 0 0 1 7.4 5.5h9.2a2 2 0 0 1 1.9 1.3l2 5.2v4.5"/><rect x="2.5" y="12" width="19" height="5" rx="1.5"/><path d="M9 9.5h6"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-3 3-1.3-1.3a4 4 0 0 0-5-5L5.5 16.9a1.8 1.8 0 1 1-2.5-2.5l6.2-6.2a4 4 0 0 1 5-5z" transform="translate(0 2)"/>',
  spray: '<path d="M8 10h6v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10zM9.5 10V7h3v3M12.5 7h2.5M17 4.5l2-1M17 7h2.5M17 9.5l2 1"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.7 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.8 7.5-9.5V6L12 3z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  sparkle: '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/><path d="M19 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
  tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5m0 8v5M3 12h5m8 0h5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8" fill="currentColor" stroke="none"/>',
  viber: '<path d="M12 3c5.5 0 8.5 2.3 8.5 7.6 0 5.2-3 7.4-8.5 7.4-.7 0-1.4 0-2-.1L7 20.5V17C4.6 15.9 3.5 13.8 3.5 10.6 3.5 5.3 6.5 3 12 3z"/><path d="M9.3 7.6c.3-.3.9-.3 1.1.1l.7 1.2c.2.4.1.8-.2 1l-.4.3c.4 1 1.2 1.9 2.2 2.3l.3-.4c.3-.3.7-.4 1-.2l1.2.7c.4.2.5.8.1 1.1-.6.6-1.4.9-2.2.6-2-.8-3.5-2.3-4.3-4.3-.3-.8 0-1.6.5-2.4z" fill="currentColor" stroke="none"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3V9z" fill="currentColor"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  doc: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4m8-4v4"/>',
  truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.2v3.3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 14 4-5"/><circle cx="12" cy="14.5" r="1.2"/>',
  bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
  drop: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5m8-5v5"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.5 11.5 8-8M16 7l2.5 2.5M14 9l2 2"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',
  play: '<path d="M8 5v14l11-7L8 5z"/>',
  map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4zM9 4v14m6-12v14"/>',
  zoom: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8v6M8 11h6"/>',
};
export const icon = (name, cls = '') =>
  `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || ''}</svg>`;

// ——— UI atoms ———
export const eyebrow = (t, cls = '') => `<p class="eyebrow ${cls}"><span class="speed" aria-hidden="true"></span>${t}</p>`;

export const btn = (label, href, { variant = 'primary', iconName = 'arrow', attrs = '', ext = false, cls = '' } = {}) => {
  const tag = href ? 'a' : 'button';
  const h = href ? ` href="${u(href)}"` : ' type="button"';
  const e = ext ? ' target="_blank" rel="noopener"' : '';
  return `<${tag} class="btn btn--${variant}${cls ? ' ' + cls : ''}"${h}${e} ${attrs}><span>${label}</span>${iconName ? icon(ext ? 'ext' : iconName) : ''}</${tag}>`;
};

/** Button that opens the lead modal with a preset purpose/brand. */
export const leadBtn = (label, { purpose = '', brand = '', variant = 'primary', cls = '', source = '' } = {}) =>
  `<button type="button" class="btn btn--${variant}${cls ? ' ' + cls : ''}" data-lead="${purpose}" data-lead-brand="${esc(brand)}" data-lead-source="${esc(source)}"><span>${label}</span>${icon('arrow')}</button>`;

export const telLink = (label, href, cls = 'tel') => `<a class="${cls}" href="${href}">${label}</a>`;

// ——— Lead form (used inline and in modal) ———
let formSeq = 0;
export function leadForm({ id, title = '', purpose = '', purposes = true, brand = true, comment = true, fields = '', submit = 'Надіслати заявку', source = '', compact = false, dark = false } = {}) {
  const fid = id || `lf${++formSeq}`;
  const purposeChips = purposes
    ? `<fieldset class="field field--chips"><legend class="field__label">Що вас цікавить?</legend><div class="chips">${leadPurposes
        .map((p) => `<label class="chip"><input type="radio" name="purpose" value="${esc(p.label)}"${p.id === purpose ? ' checked' : ''}><span>${p.label}</span></label>`)
        .join('')}</div></fieldset>`
    : purpose
      ? `<input type="hidden" name="purpose" value="${esc(purpose)}">`
      : '';
  const brandSel = brand
    ? `<div class="field"><label class="field__label" for="${fid}-brand">Марка автомобіля</label><div class="select"><select id="${fid}-brand" name="brand"><option value="">Оберіть марку</option>${leadBrands
        .map((b) => `<option>${b}</option>`)
        .join('')}</select>${icon('chevron')}</div></div>`
    : '';
  return `<form class="lead-form${compact ? ' lead-form--compact' : ''}${dark ? ' lead-form--dark' : ''}" data-lead-form data-source="${esc(source)}" novalidate>
  ${title ? `<p class="lead-form__title">${title}</p>` : ''}
  <div class="lead-form__grid">
    <div class="field"><label class="field__label" for="${fid}-name">Ваше ім’я</label><input id="${fid}-name" name="name" type="text" autocomplete="name" placeholder="Як до вас звертатися" required minlength="2"><span class="field__error">Вкажіть, будь ласка, ім’я</span></div>
    <div class="field"><label class="field__label" for="${fid}-phone">Телефон</label><input id="${fid}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___ __ __" required data-phone><span class="field__error">Вкажіть номер у форматі +38 (0XX) XXX XX XX</span></div>
  </div>
  ${purposeChips}
  <div class="lead-form__grid">
    ${brandSel}
    ${fields}
    ${comment ? `<div class="field field--full"><label class="field__label" for="${fid}-msg">Коментар <span class="opt">необов’язково</span></label><textarea id="${fid}-msg" name="message" rows="3" placeholder="Модель, зручний час для дзвінка, питання"></textarea></div>` : ''}
  </div>
  <input type="text" name="company_website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="lead-form__foot">
    <button class="btn btn--primary btn--lg" type="submit"><span>${submit}</span>${icon('arrow')}</button>
    <p class="lead-form__note">Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних для зворотного зв’язку.</p>
  </div>
  <div class="lead-form__status" role="status" aria-live="polite"></div>
</form>`;
}

export const sectionHead = ({ eb, title, text = '', cls = '', action = '' }) => `<div class="section-head ${cls}">
  <div class="section-head__main">${eb ? eyebrow(eb) : ''}<h2 class="h2">${title}</h2></div>
  ${text || action ? `<div class="section-head__aside">${text ? `<p class="lead">${text}</p>` : ''}${action}</div>` : ''}
</div>`;

export const contactChannels = (dark = false, addr = null) => `<ul class="channels${dark ? ' channels--dark' : ''}">
  <li><a href="${site.phone.href}" class="channel">${icon('phone')}<span><small>Телефон</small><strong>${site.phone.label}</strong></span></a></li>
  <li><a href="mailto:${site.email}" class="channel">${icon('mail')}<span><small>E-mail</small><strong>${site.email}</strong></span></a></li>
  <li><a href="${u('/contacts/')}" class="channel">${icon('pin')}<span><small>${addr ? 'Адреса сервісного центру' : 'Адреса'}</small><strong>${addr || site.address.replace('м. ', '')}</strong></span></a></li>
</ul>`;

export const mapFacade = (query, label = 'Показати карту') => {
  const q = encodeURIComponent(query);
  return `<div class="map" data-map="${q}">
  <div class="map__facade">
    <div class="map__grid" aria-hidden="true"></div>
    <div class="map__pin" aria-hidden="true">${icon('pin')}</div>
    <div class="map__actions">
      <button type="button" class="btn btn--light" data-map-load>${icon('map')}<span>${label}</span></button>
      <a class="btn btn--ghost-dark" href="https://www.google.com/maps/dir/?api=1&amp;destination=${q}" target="_blank" rel="noopener"><span>Прокласти маршрут</span>${icon('ext')}</a>
    </div>
  </div>
</div>`;
};

/** Inner page hero. variant: 'light' | 'dark' | 'img' */
export function pageHero({ crumb, eb, title, lead = '', actions = '', variant = 'light', bg = null, bgAlt = '', facts = null, id = 'page-title' }) {
  const cls = variant === 'img' ? 'phero phero--dark phero--img' : variant === 'dark' ? 'phero phero--dark' : 'phero';
  return `<section class="${cls}" aria-labelledby="${id}">
  ${bg ? `<div class="phero__bg">${img(bg, bgAlt, { eager: true, sizes: '100vw' })}</div>` : ''}
  <div class="container">
    <div class="phero__inner${variant !== 'light' ? ' on-dark' : ''}">
      <nav class="phero__crumbs" aria-label="Хлібні крихти"><a href="${u('/')}">Головна</a><span aria-hidden="true">/</span><span aria-current="page">${crumb}</span></nav>
      ${eb ? eyebrow(eb) : ''}
      <h1 class="h1" id="${id}">${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
      ${actions ? `<div class="btn-row">${actions}</div>` : ''}
    </div>
    ${facts ? `<div class="phero__facts">${facts.map((f) => `<div><strong>${f[0]}</strong><span>${f[1]}</span></div>`).join('')}</div>` : ''}
  </div>
</section>`;
}

/** Breadcrumb JSON-LD */
export const crumbsLd = (name, path, siteUrl) => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Головна', item: siteUrl + '/' },
    { '@type': 'ListItem', position: 2, name, item: siteUrl + path },
  ],
})}</script>`;

/** URL of the largest rendition of a photo (for OG / lightbox). */
export const largest = (name, abs = '') => {
  const m = meta[name];
  return abs + u(`/img/photo/${name}-${m.sizes[m.sizes.length - 1]}.webp`);
};
