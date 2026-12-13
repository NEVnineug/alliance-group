import { site, dealers } from '../data.mjs';
import { u, img, icon, eyebrow, btn, leadBtn, leadForm, sectionHead, contactChannels, mapFacade, brandLogo, esc } from '../lib.mjs';
import { tel } from '../data.mjs';

const heroLines = `<svg viewBox="0 0 1600 600" fill="none" aria-hidden="true">
  <path d="M-40 430C240 300 520 150 820 118c260-28 470 40 640 170" stroke="url(#gr)" stroke-width="2"/>
  <path d="M-40 470C300 380 620 300 980 280c230-12 420 40 560 120" stroke="rgba(255,255,255,.08)" stroke-width="2"/>
  <path d="M-40 505c420-60 800-90 1180-70" stroke="rgba(255,255,255,.05)" stroke-width="1.5"/>
  <defs><linearGradient id="gr" x1="0" x2="1600" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#b80000" stop-opacity="0"/><stop offset=".45" stop-color="#b80000" stop-opacity=".55"/><stop offset="1" stop-color="#b80000" stop-opacity="0"/></linearGradient></defs>
</svg>`;

const intents = [
  { ic: 'car', t: 'Новий автомобіль', d: 'Офіційні дилери 9 світових брендів в Івано-Франківську', href: '/avtocentry/' },
  { ic: 'used', t: 'Авто з пробігом', d: 'Das WeltAuto та мультибрендовий Альянс Маркет', href: '/avtocentry/#used' },
  { ic: 'wrench', t: 'Сервіс і ремонт', d: 'ТО, діагностика, кузовний ремонт і фарбування', href: '/service/' },
  { ic: 'sparkle', t: 'Детейлінг', d: 'Захисні плівки, полірування, покриття кузова', href: '/detailing-alliance/' },
  { ic: 'percent', t: 'Автокредит', d: 'Спеціальна програма ПриватБанку для нових авто', href: '/credit/' },
  { ic: 'card', t: 'Програма лояльності', d: 'Дисконтна картка для клієнтів автоцентрів і СТО', href: '/loyalty/' },
];

function dealerTabs() {
  const groups = [
    { label: 'Нові автомобілі', list: dealers.filter((d) => d.type === 'new') },
    { label: 'З пробігом', list: dealers.filter((d) => d.type === 'used') },
  ];
  let first = true;
  const tabs = groups
    .map((g) => `<p class="dtabs__group" aria-hidden="true">${g.label}</p>` + g.list
      .map((d) => {
        const sel = first; first = false;
        return `<button type="button" role="tab" class="dtab" id="tab-${d.id}" aria-controls="dp-${d.id}" aria-selected="${sel}" tabindex="${sel ? 0 : -1}">${d.brand}<small>${d.company}</small></button>`;
      })
      .join(''))
    .join('');
  const panels = dealers
    .map((d, i) => `<article class="dpanel" id="dp-${d.id}" role="tabpanel" aria-labelledby="tab-${d.id}"${i ? ' hidden' : ''}>
  <div class="dpanel__media">${img(d.photo, `Автоцентр ${d.company} — ${d.role}`, { sizes: '(min-width: 1100px) 460px, (min-width: 760px) 50vw, 100vw' })}
    <div class="dpanel__logo">${brandLogo(d.logo, d.brand)}</div></div>
  <div class="dpanel__body">
    <p class="dpanel__role">${d.role}</p>
    <h3 class="h3 dpanel__name">${d.company}</h3>
    <p class="dpanel__lead">${d.lead}</p>
    <ul class="checks">${d.services.map((s) => `<li>${icon('check')}<span>${s}</span></li>`).join('')}</ul>
    <div class="dpanel__meta">
      ${d.address ? `<div class="meta"><small>Адреса</small><strong>${d.address}</strong></div>` : `<div class="meta"><small>Сайт</small><a href="${d.site}" target="_blank" rel="noopener">${d.siteLabel}</a></div>`}
      ${d.hotline ? `<div class="meta"><small>Гаряча лінія</small><a href="${tel(d.hotline)}">${d.hotline}</a></div>` : `<div class="meta"><small>Єдиний номер</small><a href="${site.phone.href}">${site.phone.label}</a></div>`}
    </div>
    <div class="btn-row">
      ${leadBtn(d.type === 'used' ? 'Підібрати авто' : 'Залишити заявку', { purpose: d.type === 'used' ? 'used' : 'new', brand: d.type === 'new' ? d.brand.replace('Škoda', 'Škoda') : '', source: 'home-dealer-' + d.id })}
      ${d.site ? btn('Сайт дилера', d.site, { variant: 'outline', ext: true }) : btn(d.hotline, tel(d.hotline), { variant: 'outline', iconName: 'phone' })}
    </div>
  </div>
</article>`)
    .join('');
  return `<div class="dealers">
  <div class="dtabs" role="tablist" aria-label="Автоцентри групи" aria-orientation="vertical">${tabs}</div>
  <div class="dpanels">${panels}</div>
</div>`;
}

const insta = dealers.filter((d) => d.instagram);
const instaPhoto = { bmw: 'bmw-5', vw: 'vw-touareg', skoda: 'skoda-kodiaq', mazda: 'hero-mazda', suzuki: 'suzuki-scross', ford: 'ford-ranger', nissan: 'nissan-qashqai', mitsubishi: 'mitsubishi-l200' };

const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__lines">${heroLines}</div>
  <div class="container">
    <div class="hero__grid">
      <div class="hero__copy on-dark">
        ${eyebrow('Група компаній «Альянс» · Івано-Франківськ')}
        <h1 class="h1" id="hero-title">Лідер автомобільного ринку <em>Івано-Франків&shy;щини</em></h1>
        <p class="lead">Офіційні дилерські центри 9 світових брендів, авто з пробігом, власний сервіс, детейлінг і автокредит — в одній групі компаній, якій довіряють понад 60&nbsp;000 клієнтів.</p>
        <div class="btn-row">
          ${leadBtn('Підібрати автомобіль', { purpose: 'new', cls: 'btn--lg', source: 'home-hero' })}
          ${leadBtn('Записатися на сервіс', { purpose: 'service', variant: 'ghost', cls: 'btn--lg', source: 'home-hero-service' })}
        </div>
        <p class="hero__trust"><span class="speed" aria-hidden="true" style="color:var(--red-on-dark)"></span><span><strong>Гарантуємо враження</strong> — від тест-драйву до сервісу</span></p>
      </div>
      <div class="hero__media">
        ${img('hero-mazda', 'Червона Mazda CX-5 у шоурумі автоцентру Альянс', { eager: true, sizes: '(min-width: 960px) 55vw, 100vw' })}
        <a class="hero__tag" href="${u('/avtocentry/#mazda')}">${brandLogo('mazda', 'Mazda', '')}<span>Mazda CX-5<small>Офіційний дилер Mazda</small></span></a>
      </div>
    </div>
    <dl class="stats">
      ${site.stats.map((s) => `<div class="stat"><dt class="sr-only">${s.label}</dt><dd><div class="stat__v"><span data-count="${s.value}">${s.display.replace('+', '')}</span>${s.suffix ? '<span class="plus">+</span>' : ''}</div><div class="stat__l">${s.label}</div></dd></div>`).join('')}
    </dl>
  </div>
</section>

<section class="brandbar" aria-label="Бренди групи">
  <div class="container brandbar__in">
    <p class="brandbar__label">Офіційний дилер у регіоні</p>
    <div class="brandbar__list">
      ${dealers.filter((d) => d.id !== 'bmwps').map((d) => `<a href="${u('/avtocentry/#' + d.id)}"${d.type === 'used' ? ' class="wide"' : ''} title="${esc(d.brand)}">${brandLogo(d.logo, d.brand, '')}</a>`).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="intents-title">
  <div class="container">
    <div class="section-head" data-reveal>
      <div class="section-head__main">${eyebrow('З чого почнемо')}<h2 class="h2" id="intents-title">Усе для вашого автомобіля — в одній групі компаній</h2></div>
      <div class="section-head__aside"><p class="lead">Купівля нового чи вживаного авто, обслуговування, догляд і фінансування. Оберіть, що вам потрібно, — ми підкажемо наступний крок.</p></div>
    </div>
    <div class="intents">
      ${intents.map((it, i) => `<a class="intent" href="${u(it.href)}" data-reveal style="--d:${i % 3}"><span class="intent__n">0${i + 1}</span><span class="intent__ic">${icon(it.ic)}</span><span class="intent__t">${it.t}</span><span class="intent__d">${it.d}</span><span class="intent__go">${icon('arrow')}</span></a>`).join('')}
    </div>
  </div>
</section>

<section class="section section--dark" id="dealers" aria-labelledby="dealers-title">
  <div class="container">
    <div class="section-head" data-reveal>
      <div class="section-head__main">${eyebrow('Автоцентри групи')}<h2 class="h2" id="dealers-title">9 офіційних дилерів і авто з пробігом</h2></div>
      <div class="section-head__aside"><p class="lead">Оберіть бренд — покажемо, що пропонує автоцентр, адресу та гарячу лінію. Залиште заявку, і менеджер дилера зв’яжеться з вами.</p>${btn('Усі автоцентри', '/avtocentry/', { variant: 'ghost' })}</div>
    </div>
    <div data-reveal>${dealerTabs()}</div>
  </div>
</section>

<section class="band section" aria-labelledby="band-title">
  <div class="band__bg">${img('service-hall-2', 'Сервісна зона ГК Альянс з підйомниками', { sizes: '100vw' })}</div>
  <div class="container on-dark" style="color:#fff">
    <div class="band__in" data-reveal>
      ${eyebrow('Сервісний центр ГК «Альянс»')}
      <h2 class="h2" id="band-title">Комплексне обслуговування легкових та вантажних автомобілів до 5 тонн</h2>
      <ul class="band__list">
        <li>${icon('wrench')}Ремонт</li>
        <li>${icon('spray')}Фарбування</li>
        <li>${icon('gauge')}Діагностика</li>
      </ul>
      <p class="band__note">* У тому числі для транспорту на довгій базі.</p>
      <div class="btn-row">
        ${leadBtn('Записатися на сервіс', { purpose: 'service', cls: 'btn--lg', source: 'home-service-band' })}
        ${btn('Про сервісний центр', '/service/', { variant: 'ghost', cls: 'btn--lg' })}
      </div>
      <p class="band__brands">Обслуговуємо <strong>BMW, Volkswagen, Škoda, Mazda, Suzuki, Nissan, MG, Ford, Mitsubishi та Fiat</strong> — згідно з вимогами брендів.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="promos-title">
  <div class="container">
    <h2 class="sr-only" id="promos-title">Детейлінг і кредитування</h2>
    <div class="promos">
      <article class="promo" data-reveal>
        <div class="promo__bg">${img('det-1', 'Автомобіль у процесі нанесення захисної плівки', { sizes: '(min-width: 860px) 50vw, 100vw' })}</div>
        <span class="promo__kicker">${icon('sparkle')}Альянс Детейлінг</span>
        <div class="promo__body">
          <p class="promo__big">7 років<sup>*</sup></p>
          <p class="promo__t">Гарантія на захисну плівку</p>
          <p class="promo__d">Антигравійні та декоративні плівки, полірування кузова і стекол, захисні покриття, мийка та очистка кузова.</p>
          <div class="btn-row">${btn('Про детейлінг', '/detailing-alliance/', { variant: 'light' })}${leadBtn('Консультація', { purpose: 'detailing', variant: 'ghost', source: 'home-promo-detailing' })}</div>
          <p class="promo__fn">* Гарантія на плівку надається від виробника. Гарантія на роботи — 1 рік.</p>
        </div>
      </article>
      <article class="promo" data-reveal style="--d:1">
        <div class="promo__bg">${img('loyalty', 'Щасливі клієнти отримують новий автомобіль у салоні', { sizes: '(min-width: 860px) 50vw, 100vw' })}</div>
        <span class="promo__kicker">${icon('percent')}Автокредит від ПриватБанку</span>
        <div class="promo__body">
          <p class="promo__big">2 хв<sup>*</sup></p>
          <p class="promo__t">Попереднє рішення щодо кредиту</p>
          <p class="promo__d">Авансовий платіж від 20%, строк від 1 до 5 років, фіксована ставка у гривні та дострокове погашення без штрафів.</p>
          <div class="btn-row">${btn('Умови кредитування', '/credit/', { variant: 'light' })}${leadBtn('Консультація', { purpose: 'credit', variant: 'ghost', source: 'home-promo-credit' })}</div>
          <p class="promo__fn">* Попереднє рішення щодо кредитування ухвалюється за 2 хвилини. Кредитування надає ПриватБанк.</p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="more-title">
  <div class="container">
    ${sectionHead({ eb: 'Більше, ніж продаж', title: 'Вигідно залишатися з «Альянсом»', text: 'Сервіси, які роблять володіння автомобілем простішим та економнішим.' })}
    <div class="features">
      <a class="feature" href="${u('/loyalty/')}" data-reveal><span class="feature__ic">${icon('card')}</span><h3 class="h4">Програма лояльності</h3><p>Купуючи автомобіль у нашій групі або обслуговуючись на СТО, ви отримуєте дисконтну картку. Знижка зростає разом із накопиченою сумою.</p><span class="link">Стати учасником ${icon('arrow')}</span></a>
      <a class="feature" href="${u('/service/#tire-hotel')}" data-reveal style="--d:1"><span class="feature__ic">${icon('tire')}</span><h3 class="h4">Шинний готель</h3><p>Мийка, сушка та зберігання шин у спеціальних умовах протягом усього сезону. Усі документи підготуємо самі.</p><span class="link">Детальніше ${icon('arrow')}</span></a>
      <a class="feature" href="${u('/avtocentry/')}" data-reveal style="--d:2"><span class="feature__ic">${icon('swap')}</span><h3 class="h4">Trade-in</h3><p>Обміняйте свій автомобіль на новий в автоцентрах групи — програма діє в дилерських центрах наших брендів.</p><span class="link">Обрати автоцентр ${icon('arrow')}</span></a>
    </div>
  </div>
</section>

<section class="section" id="zayavka" aria-labelledby="lead-title">
  <div class="container lead-sec">
    <div class="lead-sec__aside" data-reveal>
      ${eyebrow('Заявка')}
      <h2 class="h2" id="lead-title">Підберемо авто або запишемо на сервіс</h2>
      <p class="lead">Залиште контакти — менеджер потрібного автоцентру зв’яжеться з вами та відповість на всі запитання.</p>
      <ul class="bullets">
        <li>${icon('check')}<span>Нові автомобілі 9 брендів та авто з пробігом</span></li>
        <li>${icon('check')}<span>Trade-in, кредит, лізинг і страхування</span></li>
        <li>${icon('check')}<span>Сервіс, кузовний ремонт, фарбування та детейлінг</span></li>
      </ul>
      ${contactChannels()}
    </div>
    <div class="lead-card" data-reveal style="--d:1">${leadForm({ id: 'home', source: 'home-form' })}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="insta-title">
  <div class="container">
    ${sectionHead({ eb: 'Instagram', title: 'Живі новини наших автоцентрів', text: 'Нові моделі, події та вигідні пропозиції — першими в Instagram кожного бренду.' })}
    <div class="insta">
      ${insta.map((d, i) => `<a href="${d.instagram}" target="_blank" rel="noopener" data-reveal style="--d:${i % 4}">${img(instaPhoto[d.id], `${d.brand} в автоцентрі Альянс`, { sizes: '(min-width: 1000px) 25vw, 50vw' })}<span class="insta__h">${icon('instagram')}@${d.insta}</span><span class="insta__t">${d.instaText}</span></a>`).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="careers-title">
  <div class="container">
    <div class="careers" data-reveal>
      <div class="careers__media">${img('team', 'Команда ГК Альянс біля автоцентру', { sizes: '(min-width: 860px) 55vw, 100vw' })}</div>
      <div class="careers__body on-dark">
        ${eyebrow('Кар’єра')}
        <h2 class="h2" id="careers-title">Приєднуйся до успішних!</h2>
        <p>Наша команда — це позитивні, активні та успішні співробітники. Кожен унікальний і цінний. Розвиваючись разом, ми стрімко рухаємося до найкращих результатів.</p>
        <div class="btn-row">${btn('Надіслати резюме', '/careers/', { variant: 'primary' })}</div>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight section--paper" aria-labelledby="contacts-title">
  <div class="container contact-grid">
    <div data-reveal>
      ${eyebrow('Контакти')}
      <h2 class="h2" id="contacts-title">Приїжджайте на Калуське шосе</h2>
      <p class="lead mt-s">Більшість автоцентрів групи, сервіс і детейлінг розташовані поруч — на Калуському шосе в Івано-Франківську.</p>
      <div class="mt-m">${contactChannels()}</div>
      <div class="btn-row mt-m">${btn('Усі адреси та гарячі лінії', '/contacts/', { variant: 'outline' })}</div>
    </div>
    <div data-reveal style="--d:1">${mapFacade(site.mapQuery)}</div>
  </div>
</section>
`;

export default {
  path: '/',
  slug: 'home',
  theme: 'dark',
  title: 'ГК «Альянс» — офіційні автодилери в Івано-Франківську: BMW, VW, Škoda, Mazda, Ford, Nissan',
  description: 'Група компаній «Альянс» — лідер автомобільного ринку Івано-Франківського регіону. Офіційні дилери BMW, Volkswagen, Škoda, Mazda, Suzuki, Ford, Nissan, Mitsubishi, MG, авто з пробігом, сервіс, детейлінг, автокредит.',
  body,
};
