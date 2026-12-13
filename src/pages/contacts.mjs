import { site, centers, detailing, tel } from '../data.mjs';
import { u, icon, leadForm, sectionHead, pageHero, crumbsLd, eyebrow, contactChannels, mapFacade } from '../lib.mjs';

const body = `
${pageHero({
  crumb: 'Контакти',
  eb: 'Контакти',
  title: 'Зв’яжіться з нами',
  lead: 'Єдиний номер групи компаній, e-mail та гарячі лінії кожного автоцентру. Більшість автоцентрів розташовані на Калуському шосе в Івано-Франківську.',
})}

<section class="section section--tight" aria-labelledby="main-c">
  <div class="container contact-grid">
    <div data-reveal>
      <h2 class="h3" id="main-c">Головний офіс</h2>
      <div class="mt-m">${contactChannels()}</div>
      <div class="mt-m">${leadForm({ id: 'ct', source: 'contacts', compact: true, purposes: false, title: 'Напишіть нам' })}</div>
    </div>
    <div data-reveal style="--d:1;min-height:520px">${mapFacade(site.mapQuery)}</div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="hot-title">
  <div class="container">
    ${sectionHead({ eb: 'Гарячі лінії', title: 'Автоцентри та підрозділи', text: 'Телефонуйте напряму до потрібного автоцентру.' })}
    <div class="centers">
      ${centers.map((c, i) => `<div class="center" data-reveal style="--d:${i % 3}"><p class="center__n">${c.name}</p><p class="center__a">${icon('pin')}${c.address}</p><a class="center__t" href="${tel(c.hotline)}">${icon('phone')}${c.hotline}</a>${c.rules ? `<a class="center__l" href="${u(c.rules)}">${icon('doc')}Правила обслуговування на СТО</a>` : `<a class="center__l" href="viber://chat?number=%2B${detailing.viber.replace('+', '')}">${icon('viber')}Viber ${detailing.viberLabel}</a>`}</div>`).join('')}
    </div>
  </div>
</section>`;

export default {
  path: '/contacts/',
  slug: 'contacts',
  title: 'Контакти, адреси та гарячі лінії автоцентрів',
  description: 'Контакти ГК «Альянс»: +38 0342 74 46 00, office@alliance-group.if.ua, м. Івано-Франківськ, Калуське шосе, 2К. Гарячі лінії BMW, VW, Škoda, Mazda, Suzuki, Nissan, Mitsubishi, MG, Ford, детейлінгу.',
  extraHead: crumbsLd('Контакти', '/contacts/', site.url),
  body,
};
