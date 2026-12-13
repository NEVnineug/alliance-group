import { site } from '../data.mjs';
import { img, icon, btn, leadForm, pageHero, crumbsLd, eyebrow, contactChannels } from '../lib.mjs';

const fields = `<div class="field"><label class="field__label" for="cv-email">E-mail</label><input id="cv-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><span class="field__error">Вкажіть коректний e-mail</span></div>
<div class="field"><label class="field__label" for="cv-pos">Бажана посада</label><input id="cv-pos" name="position" type="text" placeholder="Напр., менеджер з продажу" required><span class="field__error">Вкажіть бажану посаду</span></div>
<div class="field field--full"><label class="field__label" for="cv-link">Посилання на резюме <span class="opt">необов’язково</span></label><input id="cv-link" name="cv" type="url" placeholder="Work.ua, LinkedIn, Google Drive тощо"></div>`;

const body = `
${pageHero({
  crumb: 'Кар’єра',
  variant: 'img', bg: 'team', bgAlt: 'Команда ГК Альянс біля автоцентру',
  eb: 'Кар’єра в ГК «Альянс»',
  title: 'Приєднуйся до успішних!',
  lead: 'Наша команда — це позитивні, активні та успішні співробітники. Кожен унікальний і цінний, незамінний ресурс у досягненні цілей компанії.',
  actions: btn('Надіслати резюме', '#cv', { variant: 'primary', cls: 'btn--lg' }),
})}

<section class="section" aria-labelledby="team-title">
  <div class="container split">
    <div data-reveal>
      ${eyebrow('Наша команда')}
      <h2 class="h2" id="team-title">Розвиваємося разом</h2>
      <p class="lead mt-s">Розвиваючись разом, ми стрімко рухаємося до найкращих результатів.</p>
      <p class="lead mt-s">Ми любимо життя, свою роботу і наших клієнтів. У цьому головний успіх команди.</p>
    </div>
    <div class="features features--2" data-reveal style="--d:1">
      <div class="feature"><span class="feature__ic">${icon('car')}</span><h3 class="h4">10 світових брендів</h3><p>Офіційні дилерські центри групи.</p></div>
      <div class="feature"><span class="feature__ic">${icon('clock')}</span><h3 class="h4">17 років</h3><p>досвіду на автомобільному ринку.</p></div>
      <div class="feature"><span class="feature__ic">${icon('users')}</span><h3 class="h4">60 000+ клієнтів</h3><p>довіряють нашій команді.</p></div>
      <div class="feature"><span class="feature__ic">${icon('layers')}</span><h3 class="h4">10 000+ м²</h3><p>загальної площі автоцентрів.</p></div>
    </div>
  </div>
</section>

<section class="section section--paper" id="cv" aria-labelledby="cv-title">
  <div class="container lead-sec">
    <div class="lead-sec__aside" data-reveal>
      ${eyebrow('Заявка на вакансію')}
      <h2 class="h2" id="cv-title">Надішліть резюме</h2>
      <p class="lead">Розкажіть про себе та посаду, яка вас цікавить. Ми розглянемо вашу кандидатуру та зв’яжемося з вами.</p>
      ${contactChannels()}
    </div>
    <div class="lead-card" data-reveal style="--d:1">${leadForm({ id: 'cv', purposes: false, purpose: 'Вакансія', brand: false, fields, source: 'careers', submit: 'Надіслати резюме' }).replace('placeholder="Модель, зручний час для дзвінка, питання"', 'placeholder="Досвід, коротко про себе"')}</div>
  </div>
</section>`;

export default {
  path: '/careers/',
  slug: 'careers',
  theme: 'dark',
  title: 'Кар’єра та вакансії',
  description: 'Вакансії в групі компаній «Альянс», Івано-Франківськ. Приєднуйся до команди офіційних автодилерів — надішли резюме онлайн.',
  og: 'team',
  extraHead: crumbsLd('Кар’єра', '/careers/', site.url),
  body,
};
