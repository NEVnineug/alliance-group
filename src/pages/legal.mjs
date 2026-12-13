import { readFileSync } from 'node:fs';
import { site, centers, tel } from '../data.mjs';
import { u, icon, pageHero, crumbsLd, sectionHead, btn } from '../lib.mjs';

const docs = [
  { path: '/bmw_info/', file: 'bmw', name: 'Альянс Преміум (BMW)', desc: 'Умови та правила обслуговування автомобілів BMW, MINI, Alpina, Rolls-Royce і мотоциклів BMW на СТО ТОВ «Альянс Преміум».' },
  { path: '/vw_info/', file: 'vw', name: 'Альянс-ІФ (Volkswagen)', desc: 'Умови та правила обслуговування автомобіля на СТО — Volkswagen.' },
  { path: '/nissan_info/', file: 'nissan', name: 'Альянс-А (Nissan)', desc: 'Умови та правила обслуговування автомобіля на СТО — Nissan.' },
  { path: '/legal_info/', file: 'general', name: 'Автоцентри групи', desc: 'Умови та правила обслуговування автомобіля на СТО — Škoda, Mazda, Suzuki, Mitsubishi, MG, Ford, BMW Premium Selection, малярно-кузовний цех.' },
];

const slugify = (s, i) => 'p' + (i + 1);

function docPage(d) {
  let html = readFileSync(new URL(`../content/legal/${d.file}.html`, import.meta.url), 'utf8');
  const toc = [];
  let n = 0;
  html = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => { const id = slugify(t, n++); toc.push([id, t]); return `<h2 id="${id}">${t}</h2>`; });
  const body = `
${pageHero({ crumb: 'Правила обслуговування', eb: 'Юридична інформація · ' + d.name, title: 'Умови та правила обслуговування автомобіля на СТО', lead: d.desc,
  actions: btn('Уся юридична інформація', '/service-info/', { variant: 'outline', iconName: 'arrow' }) })}
<section class="section">
  <div class="container doc">
    <aside class="doc__toc" data-toc aria-label="Зміст"><p>Зміст</p>${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</aside>
    <article class="doc__body">${html}</article>
  </div>
</section>`;
  return { path: d.path, slug: 'doc', title: `Правила обслуговування на СТО — ${d.name}`, description: d.desc, body, extraHead: crumbsLd('Правила обслуговування', d.path, site.url) };
}

const hub = {
  path: '/service-info/',
  slug: 'legal',
  title: 'Юридична інформація',
  description: 'Юридична інформація ГК «Альянс»: автоцентри, адреси, гарячі лінії та умови і правила обслуговування автомобіля на СТО.',
  extraHead: crumbsLd('Юридична інформація', '/service-info/', site.url),
  body: `
${pageHero({ crumb: 'Юридична інформація', eb: 'Документи', title: 'Юридична інформація', lead: 'Адреси та гарячі лінії автоцентрів групи, а також умови й правила обслуговування автомобіля на СТО кожного з них.' })}
<section class="section">
  <div class="container">
    ${sectionHead({ eb: 'Правила обслуговування', title: 'Документи для клієнтів СТО' })}
    <div class="features features--4">
      ${docs.map((d, i) => `<a class="feature" href="${u(d.path)}" data-reveal style="--d:${i}"><span class="feature__ic">${icon('doc')}</span><h3 class="h4">${d.name}</h3><p>${d.desc}</p><span class="link">Читати ${icon('arrow')}</span></a>`).join('')}
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    ${sectionHead({ eb: 'Автоцентри', title: 'Адреси та гарячі лінії' })}
    <div class="centers">
      ${centers.map((c, i) => `<div class="center" data-reveal style="--d:${i % 3}"><p class="center__n">${c.name}</p><p class="center__a">${icon('pin')}м. Івано-Франківськ, ${c.address}</p><a class="center__t" href="${tel(c.hotline)}">${icon('phone')}${c.hotline}</a>${c.rules ? `<a class="center__l" href="${u(c.rules)}">${icon('doc')}Умови та правила обслуговування на СТО</a>` : `<a class="center__l" href="${u('/detailing-alliance/')}">${icon('arrow')}Про детейлінг</a>`}</div>`).join('')}
    </div>
  </div>
</section>`,
};

export default [hub, ...docs.map(docPage)];
