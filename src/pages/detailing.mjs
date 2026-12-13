import { site, detailing, tel } from '../data.mjs';
import { u, img, icon, btn, leadBtn, leadForm, sectionHead, pageHero, crumbsLd, eyebrow, mapFacade, largest } from '../lib.mjs';

const services = [
  ['drop', 'Мийка та очистка кузова', 'Детейлінг-мийка, очищення кузова та комплектуючих.'],
  ['sparkle', 'Полірування кузова і стекол', 'Полірування лакофарбового покриття та скла.'],
  ['film', 'Декоративні та захисні плівки', 'Антигравійні та декоративні плівки для кузова.'],
  ['shield', 'Захисне покриття кузова', 'Професійні засоби для довговічного та доглянутого вигляду кузова.'],
];

const advantages = [
  ['key', 'Підмінний автомобіль на час робіт', 'Залишайтеся мобільними на час ремонту вашого автомобіля!', '* За додаткову плату'],
  ['shield', 'Гарантія на плівку 7 років*', 'Гарантія на роботи — 1 рік.', '* Гарантія на плівку надається від виробника.'],
  ['card', 'Розтермінування оплати', 'Оплачуйте послуги кількома платежами.', ''],
  ['wrench', 'Усунення дефектів', 'Усуваємо дефекти від попереднього ремонту або виробника.', ''],
];

const gallery = [
  ['det-gwagen', 'Позашляховик після оклеювання антигравійною плівкою'],
  ['det-4', 'Капот Volkswagen з антигравійною плівкою'],
  ['det-2', 'Нанесення антигравійної плівки на бампер'],
  ['det-1', 'Volkswagen Touareg після детейлінгу'],
];

const svcSelect = `<div class="field"><label class="field__label" for="det-svc">Послуга</label><div class="select"><select id="det-svc" name="service"><option value="">Оберіть послугу</option>${services.map((s) => `<option>${s[1]}</option>`).join('')}<option>Прайс-лист на всі послуги</option><option>Потрібна консультація</option></select>${icon('chevron')}</div></div>`;

const body = `
${pageHero({
  crumb: 'Альянс Детейлінг',
  variant: 'img', bg: 'det-1', bgAlt: 'Альянс Детейлінг — автомобіль у студії',
  eb: 'Альянс Детейлінг',
  title: 'Детейлінг, який оновлює ваш автомобіль',
  lead: 'Комплекс послуг з догляду за автомобілем: мийка і полірування лакофарбового покриття, покращення екстер’єру, відновлення днища та чистка комплектуючих. Ми не займаємося ремонтом — ми оновлюємо і покращуємо автомобілі.',
  actions: leadBtn('Записатися на консультацію', { purpose: 'detailing', cls: 'btn--lg', source: 'detailing-hero' }) + btn('Отримати прайс-лист', '#price', { variant: 'ghost', iconName: 'doc', cls: 'btn--lg' }),
  facts: [['7 років*', 'гарантія на плівку від виробника'], ['1 рік', 'гарантія на роботи'], ['Розтермінування', 'оплата кількома платежами'], [detailing.hotline, 'безкоштовно для всіх операторів']],
})}

<section class="section" aria-labelledby="dsvc-title">
  <div class="container">
    ${sectionHead({ eb: 'Послуги', title: 'Що ми робимо', text: 'У роботі використовуємо тільки високоякісні професійні засоби, які допоможуть продовжити термін експлуатації вашого авто і досягти ідеального зовнішнього вигляду.' })}
    <div class="features features--4">${services.map(([ic, t, d], i) => `<div class="feature" data-reveal style="--d:${i}"><span class="feature__ic">${icon(ic)}</span><h3 class="h4">${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="works-title">
  <div class="container">
    ${sectionHead({ eb: 'Портфоліо', title: 'Наші роботи з антигравійною плівкою', action: btn('YouTube-канал', detailing.youtube, { variant: 'outline', ext: true }) })}
    <div class="gallery gallery--wide" data-reveal>
      ${gallery.map(([n, a]) => `<button type="button" data-zoom="${largest(n)}" data-alt="${a}" aria-label="Збільшити фото: ${a}">${img(n, a, { sizes: '(min-width: 860px) 40vw, 50vw' })}${icon('zoom')}</button>`).join('')}
    </div>
  </div>
</section>

<section class="section section--dark" aria-labelledby="adv-title">
  <div class="container">
    ${sectionHead({ eb: 'Наші переваги', title: 'Чому нам довіряють клієнти', text: 'Ми виконуємо роботу як для себе. Над кожним автомобілем працює ціла команда професіоналів — без затримок і помилок. Чітко дотримуємося побажань клієнта та даємо свої рекомендації.' })}
    <div class="features features--4">${advantages.map(([ic, t, d, fn], i) => `<div class="feature" data-reveal style="--d:${i}"><span class="feature__ic">${icon(ic)}</span><h3 class="h4">${t}</h3><p>${d}</p>${fn ? `<p class="fn">${fn}</p>` : ''}</div>`).join('')}</div>
  </div>
</section>

<section class="section" id="price" aria-labelledby="price-title">
  <div class="container lead-sec">
    <div class="lead-sec__aside" data-reveal>
      ${eyebrow('Консультація і прайс-лист')}
      <h2 class="h2" id="price-title">Отримайте прайс-лист та консультацію</h2>
      <p class="lead">Залиште контакти — надішлемо актуальний прайс-лист і порадимо, яка послуга підійде саме вашому автомобілю.</p>
      <div class="split__media mt-m">${img('det-consult', 'Консультант Альянс Детейлінг оформлює замовлення', { cls: 'cut', sizes: '(min-width: 960px) 40vw, 100vw' })}</div>
    </div>
    <div class="lead-card" data-reveal style="--d:1">${leadForm({ id: 'det', purposes: false, purpose: 'Детейлінг', fields: svcSelect, source: 'detailing-price', submit: 'Отримати прайс і консультацію' })}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="dcont-title">
  <div class="container contact-grid">
    <div data-reveal>
      ${eyebrow('Контакти')}
      <h2 class="h2" id="dcont-title">Як нас знайти</h2>
      <ul class="channels mt-m">
        <li><a class="channel" href="${tel(detailing.hotline)}">${icon('phone')}<span><small>Безкоштовно для всіх операторів мобільного зв’язку</small><strong>${detailing.hotline}</strong></span></a></li>
        <li><a class="channel" href="viber://chat?number=%2B${detailing.viber.replace('+', '')}">${icon('viber')}<span><small>Viber</small><strong>${detailing.viberLabel}</strong></span></a></li>
        <li><span class="channel">${icon('pin')}<span><small>Адреса</small><strong>м. Івано-Франківськ, ${detailing.address}</strong></span></span></li>
        <li><a class="channel" href="${detailing.youtube}" target="_blank" rel="noopener">${icon('youtube')}<span><small>YouTube</small><strong>Відео наших робіт</strong></span></a></li>
      </ul>
    </div>
    <div data-reveal style="--d:1">${mapFacade('Калуське шосе 2Н, Івано-Франківськ')}</div>
  </div>
</section>`;

export default {
  path: '/detailing-alliance/',
  slug: 'detailing',
  theme: 'dark',
  title: 'Альянс Детейлінг: антигравійна плівка, полірування, захисні покриття',
  description: 'Альянс Детейлінг в Івано-Франківську, Калуське шосе 2Н: антигравійні та декоративні плівки (гарантія на плівку 7 років), полірування кузова і стекол, захисні покриття, мийка. Тел. 0 800 330 807.',
  og: 'det-1',
  extraHead: crumbsLd('Альянс Детейлінг', '/detailing-alliance/', site.url),
  body,
};
