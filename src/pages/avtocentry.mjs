import { site, dealers, tel } from '../data.mjs';
import { u, img, icon, btn, leadBtn, leadForm, sectionHead, brandLogo, pageHero, crumbsLd, eyebrow, contactChannels } from '../lib.mjs';

const card = (d, i) => `<article class="dcard" id="${d.id}" data-type="${d.type}" data-reveal style="--d:${i % 3}">
  <div class="dcard__media">${img(d.photo, `${d.company} — ${d.role}`, { sizes: '(min-width: 1060px) 33vw, (min-width: 640px) 50vw, 100vw' })}
    <div class="dcard__logo">${brandLogo(d.logo, d.brand, '')}</div></div>
  <div class="dcard__body">
    <p class="dcard__role">${d.role}</p>
    <h3 class="dcard__name">${d.brand}<small>${d.company}</small></h3>
    <p class="muted small mt-s">${d.lead}</p>
    <ul class="checks">${d.services.map((s) => `<li>${icon('check')}<span>${s}</span></li>`).join('')}</ul>
    <div class="dcard__meta">
      ${d.address ? `<span>${icon('pin')}м. Івано-Франківськ, ${d.address}</span>` : ''}
      ${d.hotline ? `<a href="${tel(d.hotline)}">${icon('phone')}<span>Гаряча лінія <strong>${d.hotline}</strong></span></a>` : ''}
      ${d.site ? `<a href="${d.site}" target="_blank" rel="noopener">${icon('ext')}<span>${d.siteLabel}</span></a>` : ''}
      ${d.instagram ? `<a href="${d.instagram}" target="_blank" rel="noopener">${icon('instagram')}<span>@${d.insta}</span></a>` : ''}
    </div>
    <div class="dcard__actions">
      ${leadBtn(d.type === 'used' ? 'Підібрати авто' : 'Залишити заявку', { purpose: d.type === 'used' ? 'used' : 'new', brand: d.type === 'new' ? d.brand : '', source: 'dealers-' + d.id })}
      ${d.site ? `<a class="btn btn--outline" href="${d.site}" target="_blank" rel="noopener" aria-label="Сайт дилера ${d.brand}">${icon('ext')}</a>` : `<a class="btn btn--outline" href="${tel(d.hotline)}" aria-label="Зателефонувати ${d.brand}">${icon('phone')}</a>`}
    </div>
  </div>
</article>`;

const nNew = dealers.filter((d) => d.type === 'new').length;
const nUsed = dealers.filter((d) => d.type === 'used').length;

const body = `
${pageHero({
  crumb: 'Автоцентри',
  eb: 'Автоцентри групи',
  title: 'Офіційні дилери 9 брендів в Івано-Франківську',
  lead: 'BMW, Volkswagen, Škoda, Mazda, Suzuki, Ford, Nissan, Mitsubishi та MG — продаж нових автомобілів, trade-in, сервіс і фінансування. А також автомобілі з пробігом — BMW Premium Selection, Das WeltAuto та Альянс Маркет.',
  actions: leadBtn('Підібрати автомобіль', { purpose: 'new', cls: 'btn--lg', source: 'dealers-hero' }) + btn('Зателефонувати', site.phone.href, { variant: 'outline', iconName: 'phone', cls: 'btn--lg' }),
})}

<section class="section" aria-label="Список автоцентрів">
  <div class="container">
    <div class="filter" data-filter role="group" aria-label="Фільтр автоцентрів">
      <button type="button" data-value="all" aria-pressed="true">Усі<span>${dealers.length}</span></button>
      <button type="button" data-value="new" aria-pressed="false">Нові автомобілі<span>${nNew}</span></button>
      <button type="button" data-value="used" aria-pressed="false" id="used">З пробігом<span>${nUsed}</span></button>
    </div>
    <div class="dgrid">${dealers.map(card).join('')}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="addr-title">
  <div class="container">
    ${sectionHead({ eb: 'Як нас знайти', title: 'Юридичні особи та адреси', text: 'Автоцентри групи працюють як окремі компанії — ТОВ «Альянс Преміум», ТОВ «Альянс-ІФ» та ТОВ «Альянс-А».' })}
    <div class="features">
      <div class="feature" data-reveal><span class="feature__ic">${icon('pin')}</span><h3 class="h4">Калуське шосе, 2Н</h3><p>Альянс Преміум — BMW, BMW Premium Selection, Альянс Детейлінг</p></div>
      <div class="feature" data-reveal style="--d:1"><span class="feature__ic">${icon('pin')}</span><h3 class="h4">Калуське шосе, 2М</h3><p>Альянс-ІФ — Škoda, Mazda, Suzuki; сервісний центр ГК «Альянс»</p></div>
      <div class="feature" data-reveal style="--d:2"><span class="feature__ic">${icon('pin')}</span><h3 class="h4">Калуське шосе, 2К</h3><p>Альянс-А — Ford, Nissan, Mitsubishi, MG; малярно-кузовний цех</p></div>
      <div class="feature" data-reveal><span class="feature__ic">${icon('pin')}</span><h3 class="h4">вул. Надрічна, 7</h3><p>Альянс-ІФ — Volkswagen</p></div>
      <div class="feature" data-reveal style="--d:1"><span class="feature__ic">${icon('phone')}</span><h3 class="h4">${site.phone.label}</h3><p>Єдиний номер групи компаній. Гарячі лінії автоцентрів — у картках вище.</p></div>
      <div class="feature" data-reveal style="--d:2"><span class="feature__ic">${icon('doc')}</span><h3 class="h4">Правила обслуговування</h3><p>Умови та правила обслуговування автомобіля на СТО для кожного автоцентру.</p><a class="link" href="${u('/service-info/')}">Юридична інформація ${icon('arrow')}</a></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="dlead-title">
  <div class="container lead-sec">
    <div class="lead-sec__aside" data-reveal>
      ${eyebrow('Не знаєте, що обрати?')}
      <h2 class="h2" id="dlead-title">Допоможемо підібрати автомобіль</h2>
      <p class="lead">Розкажіть, яку модель чи бюджет розглядаєте — менеджер автоцентру зв’яжеться з вами, проконсультує щодо комплектацій, trade-in та фінансування.</p>
      ${contactChannels()}
    </div>
    <div class="lead-card" data-reveal style="--d:1">${leadForm({ id: 'dl', purpose: 'new', source: 'dealers-form' })}</div>
  </div>
</section>`;

export default {
  path: '/avtocentry/',
  slug: 'dealers',
  title: 'Автоцентри та офіційні дилери в Івано-Франківську',
  description: 'Офіційні дилери BMW, Volkswagen, Škoda, Mazda, Suzuki, Ford, Nissan, Mitsubishi, MG в Івано-Франківську та авто з пробігом Das WeltAuto і Альянс Маркет. Адреси, гарячі лінії, послуги.',
  og: 'dc-bmw',
  extraHead: crumbsLd('Автоцентри', '/avtocentry/', site.url),
  body,
};
