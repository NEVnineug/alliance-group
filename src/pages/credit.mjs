import { site, credit } from '../data.mjs';
import { u, icon, btn, leadBtn, leadForm, sectionHead, pageHero, crumbsLd, eyebrow, contactChannels, esc } from '../lib.mjs';

// Rate table from the current site (image "Умови кредитування нових авто для клієнтів ПриватБанку")
const terms = [12, 24, 36, 48, 60];
const rates = {
  20: ['8,0%', '11,0%', '12,0%', '14,0%', '14,5%'],
  30: ['7,0%', '10,0%', '11,5%', '12,5%', '13,0%'],
  40: ['4,5%', '8,0%', '9,5%', '11,5%', '12,5%'],
  50: ['2,0%', '5,5%', '7,0%', '9,5%', '10,5%'],
  60: ['0,01%', '2,0%', '4,0%', '6,5%', '8,0%'],
  70: ['0,01%*', '0,01%', '0,01%', '2,5%', '3,5%'],
};

const table = `<div class="table-wrap" data-reveal>
<table class="rates">
  <caption>Умови кредитування нових авто для клієнтів ПриватБанку</caption>
  <thead>
    <tr><th rowspan="2" scope="col" style="background:var(--ink);color:#fff;text-transform:none;letter-spacing:0">Авансовий внесок</th><th colspan="5" scope="colgroup">Строк кредитування, річна процентна ставка в гривнях</th></tr>
    <tr>${terms.map((t) => `<th scope="col">${t} міс.</th>`).join('')}</tr>
  </thead>
  <tbody>
    ${Object.entries(rates).map(([dp, r]) => `<tr><th scope="row">${dp}%</th>${r.map((v) => `<td${v.startsWith('0,01') ? ' class="best"' : ''}>${v}</td>`).join('')}</tr>`).join('')}
  </tbody>
  <tfoot>
    <tr><th scope="row">Разова комісія</th><td colspan="3">1,5%, *0,0%</td><td colspan="2">0,0%</td></tr>
    <tr><td colspan="6">Страховий тариф КАСКО — 6,99%</td></tr>
  </tfoot>
</table>
</div>`;

const finder = `<div class="rate-finder" data-rate-finder='${esc(JSON.stringify({ terms, rates }))}'>
  <div class="rate-finder__controls">
    <fieldset class="field field--chips"><legend class="field__label">Авансовий внесок</legend><div class="chips">${Object.keys(rates).map((dp, i) => `<label class="chip"><input type="radio" name="rf-dp" value="${dp}"${i === 0 ? ' checked' : ''}><span>${dp}%</span></label>`).join('')}</div></fieldset>
    <fieldset class="field field--chips"><legend class="field__label">Строк кредиту</legend><div class="chips">${terms.map((t, i) => `<label class="chip"><input type="radio" name="rf-term" value="${t}"${i === 4 ? ' checked' : ''}><span>${t} міс.</span></label>`).join('')}</div></fieldset>
  </div>
  <div class="rate-finder__out" aria-live="polite">
    <span class="small">Річна процентна ставка</span>
    <strong data-rf-rate>14,5%</strong>
    <span class="small" data-rf-note>Авансовий внесок 20%, строк 60 міс.</span>
    ${leadBtn('Отримати консультацію', { purpose: 'credit', source: 'credit-finder', cls: 'btn--block' })}
  </div>
</div>`;

const docs = [
  ['Для фізичних осіб', 'Довідка про нарахування заробітної плати за останні шість місяців, завірена виписка по зарплатному рахунку в іншому банку або виписка з ПФУ (ОК-7).'],
  ['Для фізичних осіб, які отримують пенсію', 'Довідка про нарахування пенсії за останні 6 місяців.'],
  ['Для ФОП з оборотами на рахунку ПриватБанку', 'Податкова декларація платника єдиного податку за останній звітний рік.'],
  ['Для ФОП IT-сфери з оборотами в інших банках', 'Податкова декларація платника єдиного податку фізичної особи — підприємця за останній звітний рік та завірена виписка по рахунку ФОП за 6 місяців.'],
  ['Для ФОП з оборотами в інших банках', 'Податкова декларація платника єдиного податку фізичної особи — підприємця за останній звітний рік та завірена виписка по рахунку ФОП за 6 місяців. Авансовий платіж — від 40% від вартості автомобіля.'],
];

const body = `
${pageHero({
  crumb: 'Автокредит',
  variant: 'dark',
  eb: 'Спеціальна кредитна програма від ПриватБанку',
  title: 'Новий автомобіль у кредит — рішення за 2 хвилини<span class="accent">*</span>',
  lead: 'Фіксована ставка у гривні на весь період, рівні щомісячні платежі та дострокове погашення без штрафних санкцій.',
  actions: leadBtn('Отримати консультацію', { purpose: 'credit', cls: 'btn--lg', source: 'credit-hero' }) + btn('Кредитний калькулятор ПриватБанку', credit.calculator, { variant: 'ghost', ext: true, cls: 'btn--lg' }),
  facts: [['від 20%', 'авансовий платіж від вартості авто'], ['1–5 років', 'період кредитування'], ['5 млн ₴', 'максимальна сума кредиту (від 100 000 ₴)'], ['0 ₴', 'штрафів за дострокове погашення']],
})}

<section class="section" aria-labelledby="rates-title">
  <div class="container">
    ${sectionHead({ eb: 'Ставки', title: 'Підберіть свої умови', text: 'Оберіть авансовий внесок і строк — покажемо річну процентну ставку за програмою для клієнтів ПриватБанку.' })}
    <div data-reveal>${finder}</div>
    <div class="mt-l">${table}</div>
    <p class="fine mt-s">* Попереднє рішення щодо кредитування ухвалюється за 2 хвилини. Детальні умови — на сайті pb.ua/avtocredit.</p>
  </div>
</section>

<section class="section section--paper" aria-labelledby="cond-title">
  <div class="container">
    ${sectionHead({ eb: 'Умови', title: 'Умови спеціальної кредитної програми' })}
    <div class="features">
      ${[
        ['percent', 'Авансовий платіж', 'Від 20% від вартості автомобіля.'],
        ['calendar', 'Період кредитування', 'Від 1 до 5 років.'],
        ['shield', 'Фіксована ставка', 'Процентна ставка фіксована на весь період у гривні. Проценти нараховуються на залишок заборгованості.'],
        ['layers', 'Ануїтетне погашення', 'Щомісячне погашення кредиту рівними платежами.'],
        ['card', 'Сума кредиту', 'Від 100 000 до 5 000 000 грн.'],
        ['check', 'Дострокове погашення', 'Без штрафних санкцій. Платежі — через Приват24, термінали самообслуговування, каси у відділеннях.'],
      ].map(([ic, t, d], i) => `<div class="feature" data-reveal style="--d:${i % 3}"><span class="feature__ic">${icon(ic)}</span><h3 class="h4">${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="req-title">
  <div class="container split" style="align-items:start">
    <div data-reveal>
      ${eyebrow('Документи')}
      <h2 class="h2" id="req-title">Вимоги до клієнта та документи</h2>
      <p class="lead mt-s">Фізична особа або фізична особа — підприємець, резидент віком від 21 до 67 років (на момент закінчення кредитного договору).</p>
      <div class="note-box mt-m"><strong>Клієнтам ПриватБанку простіше</strong><p class="muted mt-s" style="margin-top:6px">Для позичальників, які отримують заробітну плату або пенсію на картку ПриватБанку, довідка та виписка не потрібні.</p></div>
      <h3 class="h4 mt-l">Переваги для клієнта</h3>
      <ul class="checks">
        <li>${icon('check')}<span>Попереднє рішення щодо кредитування ухвалюється за 2 хвилини</span></li>
        <li>${icon('check')}<span>Зручне керування послугою через Приват24</span></li>
        <li>${icon('check')}<span>Мінімальний набір документів для клієнтів ПриватБанку</span></li>
        <li>${icon('check')}<span>Відсутність прихованих комісій</span></li>
      </ul>
    </div>
    <div class="acc" data-reveal style="--d:1">
      ${docs.map(([t, d], i) => `<details${i === 0 ? ' open' : ''}><summary>${t}<span class="pm">${icon('plus')}</span></summary><div class="acc__body"><p>${d}</p></div></details>`).join('')}
      <details><summary>Додаткові витрати<span class="pm">${icon('plus')}</span></summary><div class="acc__body">
        <p>Нотаріальні послуги — відповідно до тарифів нотаріусів у вашому регіоні (орієнтовна вартість 3 500 грн).</p>
        <p>Страхування КАСКО здійснюється в акредитованих банком страхових компаніях, перелік яких розміщено на сайті банку.</p>
        <p>Витрати на реєстрацію автомобіля, пенсійний збір, страхування цивільно-правової відповідальності власників наземних транспортних засобів — відповідно до чинного законодавства України.</p>
        <p>Щорічний страховий платіж сплачується клієнтом самостійно на транзитний рахунок Банку, з наступним перерахуванням Банком коштів на рахунок Страхової компанії.</p>
      </div></details>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="clead-title">
  <div class="container lead-sec">
    <div class="lead-sec__aside" data-reveal>
      ${eyebrow('Консультація')}
      <h2 class="h2" id="clead-title">Консультація щодо автокредиту</h2>
      <p class="lead">Залиште заявку — менеджер зв’яжеться з вами, допоможе обрати автомобіль і проконсультує щодо умов кредитування.</p>
      <div class="btn-row mt-m">${btn('Кредитний калькулятор ПриватБанку', credit.calculator, { variant: 'outline', ext: true })}</div>
      <div class="mt-m">${contactChannels()}</div>
    </div>
    <div class="lead-card" data-reveal style="--d:1">${leadForm({ id: 'cr', purposes: false, purpose: 'Кредит / лізинг', source: 'credit-form', submit: 'Отримати консультацію' })}</div>
  </div>
</section>

<section class="section section--tight" aria-label="Юридична інформація про кредитування">
  <div class="container fine">
    <p>Ліцензія НБУ № 22 від 05.10.2011 р. Запис № 92 від 19 березня 1992 р. в Державному реєстрі банків. Послуга кредитування надається ПриватБанком по всій території України за винятком територій ведення активних бойових дій, АР Крим та населених пунктів, які є тимчасово окупованими та території яких є не підконтрольними органам державної влади України.</p>
    <p>Реальна річна процентна ставка з урахуванням платежів за супровідні послуги (нотаріус, реєстрація автомобіля, оплата пенсійного збору, страхування авто) становить 36,89% річних за умови суми кредиту 5 000 000 грн, першого внеску — 20%, строку 5 років. Реальна річна процентна ставка залежить від вибраних споживачем умов кредитування. Умови кредитування діють з 22 листопада 2023 року. Банк залишає за собою право змінювати умови кредитування.</p>
    <p>* Попереднє рішення щодо кредитування ухвалюється за 2 хвилини. Про детальні умови кредитування дізнавайтеся на сайті pb.ua/avtocredit.</p>
  </div>
</section>`;

export default {
  path: '/credit/',
  slug: 'credit',
  theme: 'dark',
  title: 'Автокредит від ПриватБанку на нові автомобілі',
  description: 'Спеціальна кредитна програма ПриватБанку в ГК «Альянс»: авансовий платіж від 20%, строк 1–5 років, сума 100 000 – 5 000 000 грн, фіксована ставка, попереднє рішення за 2 хвилини.',
  og: 'loyalty',
  extraHead: crumbsLd('Автокредит', '/credit/', site.url),
  body,
};
