import { site } from '../data.mjs';
import { u, img, icon, btn, leadBtn, leadForm, sectionHead, brandLogo, pageHero, crumbsLd, eyebrow, contactChannels, mapFacade } from '../lib.mjs';

const serviced = [['bmw', 'BMW'], ['vw', 'Volkswagen'], ['skoda', 'Škoda'], ['mazda', 'Mazda'], ['suzuki', 'Suzuki'], ['nissan', 'Nissan'], ['mg', 'MG'], ['ford', 'Ford'], ['mitsubishi', 'Mitsubishi'], ['fiat', 'Fiat']];

const spectrum = [
  ['calendar', 'Планове і гарантійне ТО', 'Обслуговування згідно з вимогами брендів — у зручний для вас час.'],
  ['gauge', 'Діагностика та ремонт усіх систем', 'Двигун, трансмісія, паливна апаратура, електронні системи.'],
  ['spray', 'Кузовний і малярний ремонт', 'Кузовні та фарбувальні роботи будь-якої складності.'],
  ['bolt', 'Електрика, ходова, кондиціонери', 'Регулювання світлотехніки, заправка та ремонт кондиціонерів.'],
  ['tire', 'Шиномонтаж, зберігання шин, мийка', 'Балансування коліс, шинний готель, безконтактна мийка, хімчистка салону.'],
  ['plus', 'Встановлення додаткового обладнання', 'Охоронні системи, тонування, музичні системи, зовнішній тюнінг.'],
];

const works = [
  { t: 'Слюсарно-механічні', ic: 'wrench', photo: 'service-1', items: [
    'Перевірка та регулювання кутів установки коліс на тривимірному комп’ютерному стенді',
    'Передпродажна підготовка автомобіля',
    'Регулювання та встановлення світлотехніки',
    'Перевірка та ремонт паливної апаратури бензинових двигунів',
    'Шиномонтаж та балансування коліс',
    'Заправка та ремонт кондиціонерів',
    'Ремонт двигунів, діагностика агрегатів силової установки',
    'Діагностика електронних систем автомобілів Nissan на оригінальному діагностичному обладнанні',
    'Діагностика та ремонт трансмісії',
    'Безконтактна мийка автомобіля, мийка двигуна, хімчистка салону',
  ] },
  { t: 'Кузовні', ic: 'car', photo: 'service-3', items: ['Кузовні роботи будь-якої складності'] },
  { t: 'Фарбувальні', ic: 'spray', photo: 'service-4', items: ['Фарбувальні роботи будь-якого ступеня складності', 'Фарбувальна та підготовча камера', 'Фотоспектроаналізатор auto mathic'] },
  { t: 'Доукомплектація', ic: 'plus', photo: 'service-2', items: [
    'Установка електронних охоронних та протиугінних систем',
    'Тонування скла сертифікованими плівками виробництва США',
    'Установка механічних протиугінних систем MTL і Construct',
    'Підбір та інсталяція музичних систем відомих фірм-виробників',
    'Зовнішній тюнінг',
  ] },
];

const workSelect = `<div class="field"><label class="field__label" for="svc-work">Вид робіт</label><div class="select"><select id="svc-work" name="work"><option value="">Оберіть вид робіт</option>${['Планове ТО', 'Гарантійне обслуговування', 'Діагностика', 'Ремонт', 'Кузовний ремонт', 'Фарбування', 'Шиномонтаж / шинний готель', 'Мийка / хімчистка', 'Встановлення обладнання', 'Інше'].map((o) => `<option>${o}</option>`).join('')}</select>${icon('chevron')}</div></div>
<div class="field"><label class="field__label" for="svc-model">Модель і рік <span class="opt">необов’язково</span></label><input id="svc-model" name="model" type="text" placeholder="Напр., Škoda Kodiaq 2021"></div>`;

const body = `
${pageHero({
  crumb: 'Сервісний центр',
  variant: 'img', bg: 'service-hall', bgAlt: 'Сервісний центр ГК Альянс — робоча зона з підйомниками',
  eb: 'Офіційний сервісний центр',
  title: 'Сервісний центр ГК «Альянс»',
  lead: 'Досвід, команда сертифікованих майстрів та сучасне обладнання — гарантія високоякісного обслуговування в офіційному сервісному центрі на Калуському шосе.',
  actions: leadBtn('Записатися на сервіс', { purpose: 'service', cls: 'btn--lg', source: 'service-hero' }) + btn(site.phone.label, site.phone.href, { variant: 'ghost', iconName: 'phone', cls: 'btn--lg' }),
  facts: [['10 брендів', 'обслуговуємо згідно з вимогами виробників'], ['до 5 тонн', 'легкові та вантажні авто, зокрема на довгій базі'], ['Повний цикл', 'від ТО і діагностики до фарбування'], ['Шинний готель', 'сезонне зберігання шин']],
})}

<section class="section section--tight" aria-labelledby="brands-title">
  <div class="container">
    ${sectionHead({ eb: 'Марки', title: 'Обслуговуємо 10 брендів', text: 'Планове та профілактичне обслуговування — швидко, якісно і згідно з вимогами брендів.' })}
    <ul class="logos" data-reveal>${serviced.map(([id, n]) => `<li title="${n}">${brandLogo(id, n, '')}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section--paper" aria-labelledby="spec-title">
  <div class="container">
    ${sectionHead({ eb: 'Що ми робимо', title: 'Повний спектр робіт в одному сервісі', text: 'Обслуговуємо легкові та вантажні автомобілі до 5 тонн, у тому числі транспорт на довгій базі.', action: leadBtn('Записатися на сервіс', { purpose: 'service', source: 'service-spectrum' }) })}
    <div class="features">${spectrum.map(([ic, t, d], i) => `<div class="feature" data-reveal style="--d:${i % 3}"><span class="feature__ic">${icon(ic)}</span><h3 class="h4">${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section" aria-labelledby="works-title">
  <div class="container">
    ${sectionHead({ eb: 'Види робіт', title: 'Детально про роботи', text: 'Оберіть напрям, щоб переглянути перелік робіт.' })}
    <div class="tabs" data-reveal>
      <div class="tabs__list" role="tablist" aria-label="Види робіт" aria-orientation="vertical">
        ${works.map((w, i) => `<button type="button" class="tabs__btn" role="tab" id="wt-${i}" aria-controls="wp-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span class="n">0${i + 1}</span>${w.t}${icon('arrow')}</button>`).join('')}
        <div class="mt-m">${btn('Правила обслуговування на СТО', '/service-info/', { variant: 'outline', iconName: 'doc' })}</div>
      </div>
      <div>
        ${works.map((w, i) => `<div class="tabs__panel" role="tabpanel" id="wp-${i}" aria-labelledby="wt-${i}"${i ? ' hidden' : ''}>
          <div class="split" style="grid-template-columns:1fr;gap:24px">
            <div class="split__media">${img(w.photo, `${w.t} роботи в сервісному центрі Альянс`, { sizes: '(min-width: 860px) 55vw, 100vw' })}</div>
            <div><h3 class="h3">${w.t} роботи</h3><ul class="checks">${w.items.map((s) => `<li>${icon('check')}<span>${s}</span></li>`).join('')}</ul>
            <div class="btn-row mt-m">${leadBtn('Замовити послугу', { purpose: w.t === 'Кузовні' || w.t === 'Фарбувальні' ? 'body' : 'service', source: 'service-works-' + i })}</div></div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section section--dark" aria-labelledby="truck-title">
  <div class="container split">
    <div class="split__media" data-reveal>${img('service-hall-3', 'Простора сервісна зона для легкових і вантажних автомобілів', { cls: 'cut', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
    <div data-reveal style="--d:1">
      ${eyebrow('Комерційний транспорт')}
      <h2 class="h2" id="truck-title">Легкові та вантажні автомобілі до 5 тонн</h2>
      <p class="lead mt-s">Комплексне обслуговування — у тому числі для транспорту на довгій базі.</p>
      <ul class="numlist mt-m">
        <li><div><strong>Ремонт</strong><p>Слюсарно-механічні та кузовні роботи.</p></div></li>
        <li><div><strong>Фарбування</strong><p>Фарбувальна та підготовча камера.</p></div></li>
        <li><div><strong>Діагностика</strong><p>Сучасне обладнання та сертифіковані майстри.</p></div></li>
      </ul>
      <div class="btn-row mt-m">${leadBtn('Записатися на сервіс', { purpose: 'service', source: 'service-trucks' })}${btn('Зателефонувати', site.phone.href, { variant: 'ghost', iconName: 'phone' })}</div>
    </div>
  </div>
</section>

<section class="section" id="tire-hotel" aria-labelledby="tire-title">
  <div class="container split split--rev">
    <div class="split__media" data-reveal>${img('tire-hotel', 'Шинний готель ГК Альянс — стелажі для зберігання шин', { cls: 'cut', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
    <div data-reveal style="--d:1">
      ${eyebrow('Шинний готель')}
      <h2 class="h2" id="tire-title">Зберігання шин без клопоту</h2>
      <p class="lead mt-s">Велика кількість власників автомобілів стикається з проблемою зберігання шин при сезонній зміні коліс. Ми беремо це на себе.</p>
      <ul class="checks mt-m">
        <li>${icon('check')}<span>Підготуємо всі необхідні документи</span></li>
        <li>${icon('check')}<span>Очищення, догляд та підготовка шин до зберігання</span></li>
        <li>${icon('check')}<span>Мийка, сушка та зберігання протягом усього сезону</span></li>
        <li>${icon('check')}<span>Спеціальні умови, що захищають від негативного впливу та деформацій</span></li>
      </ul>
      <div class="note-box mt-m"><strong>Послуга безкоштовна*</strong><p class="fine">* Мається на увазі зберігання шин за 1,2 грн з ПДВ.</p></div>
      <div class="btn-row mt-m">${leadBtn('Залишити заявку', { purpose: 'service', source: 'service-tire-hotel' })}${btn('Дізнатися більше', site.phone.href, { variant: 'outline', iconName: 'phone' })}</div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="loy-title">
  <div class="container split">
    <div class="split__media" data-reveal>${img('loyalty', 'Клієнти ГК Альянс біля нового автомобіля', { cls: 'cut', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
    <div data-reveal style="--d:1">
      ${eyebrow('Програма лояльності ГК «Альянс»')}
      <h2 class="h2" id="loy-title">Обслуговуйтеся — і заощаджуйте більше</h2>
      <p class="lead mt-s">Придбавши автомобіль в одному з автоцентрів групи або скориставшись послугами СТО, ви отримуєте картку з правом на покупку товарів і послуг за вигідними цінами.</p>
      <p class="prose mt-s">Що регулярніше ви обслуговуєтесь або купуєте другий і наступні автомобілі — то більший відсоток знижки на сервіс і запасні частини (залежно від накопиченої суми).</p>
      <div class="btn-row mt-m">${btn('Про програму лояльності', '/loyalty/', { variant: 'dark' })}</div>
    </div>
  </div>
</section>

<section class="section" id="booking" aria-labelledby="book-title">
  <div class="container lead-sec">
    <div class="lead-sec__aside" data-reveal>
      ${eyebrow('Запис на сервіс')}
      <h2 class="h2" id="book-title">Запишіться на обслуговування</h2>
      <p class="lead">Залиште заявку — сервісний консультант зв’яжеться з вами, уточнить деталі та підбере зручний час.</p>
      ${contactChannels(false, 'Івано-Франківськ, Калуське шосе, 2М')}
    </div>
    <div class="lead-card" data-reveal style="--d:1">${leadForm({ id: 'svc', purposes: false, purpose: 'Сервіс / ТО', fields: workSelect, source: 'service-booking', submit: 'Записатися на сервіс' })}</div>
  </div>
</section>

<section class="section section--tight section--paper" aria-label="Карта">
  <div class="container" style="height:440px">${mapFacade('Калуське шосе 2М, Івано-Франківськ')}</div>
</section>`;

export default {
  path: '/service/',
  slug: 'service',
  theme: 'dark',
  title: 'Сервісний центр: ТО, ремонт, кузовні роботи, шинний готель',
  description: 'Офіційний сервісний центр ГК «Альянс» в Івано-Франківську, Калуське шосе. ТО, діагностика, ремонт, кузовні та фарбувальні роботи для BMW, VW, Škoda, Mazda, Suzuki, Nissan, MG, Ford, Mitsubishi, Fiat. Авто до 5 тонн.',
  og: 'service-hall',
  extraHead: crumbsLd('Сервісний центр', '/service/', site.url),
  body,
};
