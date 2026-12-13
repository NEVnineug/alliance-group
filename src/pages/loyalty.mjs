import { site, loyaltyForm } from '../data.mjs';
import { u, img, icon, btn, leadBtn, sectionHead, pageHero, crumbsLd, eyebrow } from '../lib.mjs';

const body = `
${pageHero({
  crumb: 'Програма лояльності',
  eb: 'Програма лояльності ГК «Альянс»',
  title: 'Дисконтна картка, яка працює на вас',
  lead: 'Дякуємо за вибір сервісного обслуговування в ГК «Альянс»! Щоб наша співпраця була стабільною та вигідною, ми розробили Програму лояльності — вона дозволяє економити, зберігаючи високу якість послуг і товарів.',
  actions: btn('Стати учасником', loyaltyForm, { variant: 'primary', ext: true, cls: 'btn--lg' }) + btn('Зателефонувати', site.phone.href, { variant: 'outline', iconName: 'phone', cls: 'btn--lg' }),
})}

<section class="section" aria-labelledby="how-title">
  <div class="container">
    ${sectionHead({ eb: 'Як це працює', title: 'Три кроки до вигідного обслуговування' })}
    <ol class="steps">
      <li class="step" data-reveal><h3 class="h4">Станьте клієнтом групи</h3><p>Придбайте автомобіль в одному з автоцентрів ГК «Альянс» або скористайтеся послугами нашого СТО.</p></li>
      <li class="step" data-reveal style="--d:1"><h3 class="h4">Отримайте картку</h3><p>Картка дає право на покупку товарів та послуг за вигідними цінами.</p></li>
      <li class="step" data-reveal style="--d:2"><h3 class="h4">Накопичуйте знижку</h3><p>Обслуговуйтесь регулярно або купуйте другий і наступні автомобілі — відсоток знижки на сервіс і запчастини зростає залежно від накопиченої суми.</p></li>
    </ol>
  </div>
</section>

<section class="section section--dark" aria-labelledby="loyb-title">
  <div class="container split">
    <div class="split__media" data-reveal>${img('loyalty', 'Клієнти ГК Альянс отримують новий автомобіль', { cls: 'cut', sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
    <div data-reveal style="--d:1">
      ${eyebrow('Переваги учасника')}
      <h2 class="h2" id="loyb-title">Більше обслуговуєтесь — більше заощаджуєте</h2>
      <ul class="numlist mt-m">
        <li><div><strong>Знижки на сервісне обслуговування</strong><p>Для власників накопичувальних дисконтних карт.</p></div></li>
        <li><div><strong>Знижки на запасні частини</strong><p>Відсоток залежить від накопиченої суми.</p></div></li>
        <li><div><strong>Діє в усій групі</strong><p>Автоцентри групи та СТО ГК «Альянс».</p></div></li>
      </ul>
      <div class="btn-row mt-m">${btn('Стати учасником', loyaltyForm, { variant: 'primary', ext: true })}${btn('Записатися на сервіс', '/service/#booking', { variant: 'ghost' })}</div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="cta-strip" data-reveal>
      <div><h2 class="h3">Маєте запитання щодо програми?</h2><p>Зателефонуйте на єдиний номер групи або залиште заявку — ми все пояснимо.</p></div>
      <div class="btn-row">${btn(site.phone.label, site.phone.href, { variant: 'light', iconName: 'phone' })}${leadBtn('Залишити заявку', { purpose: 'service', variant: 'ghost', source: 'loyalty-cta' })}</div>
    </div>
  </div>
</section>`;

export default {
  path: '/loyalty/',
  slug: 'loyalty',
  title: 'Програма лояльності та дисконтні картки',
  description: 'Програма лояльності ГК «Альянс»: дисконтна картка для клієнтів автоцентрів і СТО. Накопичувальні знижки на сервісне обслуговування та запасні частини.',
  og: 'loyalty',
  extraHead: crumbsLd('Програма лояльності', '/loyalty/', site.url),
  body,
};
