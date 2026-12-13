(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CFG = window.ALLIANCE_CONFIG || {};

  /* ---------- header ---------- */
  const hdr = $('[data-header]');
  const mbar = $('[data-mbar]');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle('is-scrolled', y > 8);
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (goingDown && y > 520 && !document.body.classList.contains('is-locked')) hdr.classList.add('is-hidden');
      else if (goingUp || y < 520) hdr.classList.remove('is-hidden');
    }
    if (mbar) mbar.classList.toggle('is-visible', y > 420);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- scroll lock helpers ---------- */
  let locks = 0;
  const lock = () => { if (locks++ === 0) document.body.classList.add('is-locked'); };
  const unlock = () => { if (--locks <= 0) { locks = 0; document.body.classList.remove('is-locked'); } };

  /* ---------- mobile menu ---------- */
  const menu = $('[data-menu]');
  const openBtn = $('[data-menu-open]');
  let lastFocus = null;
  const focusables = (el) => $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', el).filter((e) => e.offsetParent !== null);
  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    openBtn && openBtn.setAttribute('aria-expanded', 'true');
    lock();
    setTimeout(() => { const f = focusables(menu)[0]; f && f.focus(); }, 60);
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.classList.remove('is-open');
    openBtn && openBtn.setAttribute('aria-expanded', 'false');
    unlock();
    setTimeout(() => { menu.hidden = true; }, reduce ? 0 : 420);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  openBtn && openBtn.addEventListener('click', openMenu);
  $$('[data-menu-close]').forEach((b) => b.addEventListener('click', closeMenu));
  menu && menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab') {
      const f = focusables(menu); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  menu && $$('a', menu).forEach((a) => a.addEventListener('click', () => closeMenu()));
  window.addEventListener('resize', () => { if (window.innerWidth > 1279) closeMenu(); });

  /* ---------- lead modal ---------- */
  const modal = $('#lead-modal');
  const supportsDialog = modal && typeof modal.showModal === 'function';
  function openLead(opts = {}) {
    if (!modal) return;
    const form = $('form', modal);
    resetForm(form);
    if (opts.purpose) {
      const r = $$('input[name="purpose"]', form).find((i) => i.dataset.id === opts.purpose || i.value === opts.purposeLabel);
      $$('input[name="purpose"]', form).forEach((i) => { i.checked = i === r; });
    } else {
      $$('input[name="purpose"]', form).forEach((i) => { i.checked = false; });
    }
    const sel = $('select[name="brand"]', form);
    if (sel) sel.value = opts.brand && [...sel.options].some((o) => o.value === opts.brand) ? opts.brand : '';
    form.dataset.source = opts.source || 'modal';
    if (menu && !menu.hidden) closeMenu();
    lastFocus = document.activeElement;
    if (supportsDialog) modal.showModal(); else modal.setAttribute('open', '');
    lock();
    setTimeout(() => { const n = $('input[name="name"]', form); n && n.focus({ preventScroll: true }); }, 80);
  }
  function closeLead() {
    if (!modal || !modal.open) return;
    if (supportsDialog) modal.close(); else modal.removeAttribute('open');
  }
  if (modal) {
    // map purpose ids onto radio inputs
    const ids = ['new', 'used', 'service', 'body', 'detailing', 'credit', 'tradein'];
    $$('input[name="purpose"]', modal).forEach((i, n) => { i.dataset.id = ids[n]; });
    modal.addEventListener('close', () => { unlock(); lastFocus && lastFocus.focus && lastFocus.focus(); });
    modal.addEventListener('click', (e) => { if (e.target === modal) closeLead(); });
    $$('[data-modal-close]', modal).forEach((b) => b.addEventListener('click', closeLead));
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead]');
    if (!t) return;
    e.preventDefault();
    openLead({ purpose: t.dataset.lead, brand: t.dataset.leadBrand, source: t.dataset.leadSource || location.pathname });
  });

  /* ---------- forms ---------- */
  const digits = (v) => v.replace(/\D/g, '');
  function formatPhone(v) {
    let d = digits(v);
    if (d.startsWith('380')) d = d.slice(2);
    else if (d.startsWith('80')) d = d.slice(1);
    else if (d.startsWith('38')) d = d.slice(2);
    if (d && d[0] !== '0') d = '0' + d;
    if (d.startsWith('00')) d = d.slice(1); // user typed the leading 0 after the "+38 (0" prefill
    d = d.slice(0, 10);
    if (!d) return '';
    let out = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += ' ' + d.slice(6, 8);
    if (d.length > 8) out += ' ' + d.slice(8, 10);
    return out;
  }
  $$('input[data-phone]').forEach((inp) => {
    inp.addEventListener('focus', () => { if (!inp.value) inp.value = '+38 (0'; });
    inp.addEventListener('blur', () => { if (digits(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', (e) => {
      if (e.inputType && e.inputType.startsWith('delete')) return;
      inp.value = formatPhone(inp.value);
    });
  });
  const phoneValid = (v) => /^380\d{9}$/.test(digits(v));

  function validate(form) {
    let ok = true;
    $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
    const name = $('input[name="name"]', form);
    if (name && name.value.trim().length < 2) { name.closest('.field').classList.add('is-invalid'); ok = false; }
    const phone = $('input[name="phone"]', form);
    if (phone && !phoneValid(phone.value)) { phone.closest('.field').classList.add('is-invalid'); ok = false; }
    $$('[required]', form).forEach((el) => {
      if (el === name || el === phone) return;
      if (!el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value))) { el.closest('.field') && el.closest('.field').classList.add('is-invalid'); ok = false; }
    });
    if (!ok) { const bad = $('.is-invalid input, .is-invalid textarea, .is-invalid select', form); bad && bad.focus(); }
    return ok;
  }
  $$('form[data-lead-form] input, form[data-lead-form] textarea').forEach((el) =>
    el.addEventListener('input', () => { const f = el.closest('.field'); f && f.classList.remove('is-invalid'); }));

  function resetForm(form) {
    if (!form) return;
    form.classList.remove('is-sent', 'is-loading');
    const done = $('.lead-form__done', form); done && done.remove();
    const st = $('.lead-form__status', form); if (st) { st.textContent = ''; st.className = 'lead-form__status'; }
    $$('.field', form).forEach((f) => f.classList.remove('is-invalid'));
  }

  function utm() {
    try {
      const p = new URLSearchParams(location.search);
      const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
      const now = {}; keys.forEach((k) => { if (p.get(k)) now[k] = p.get(k); });
      if (Object.keys(now).length) sessionStorage.setItem('ag_utm', JSON.stringify(now));
      return JSON.parse(sessionStorage.getItem('ag_utm') || '{}');
    } catch (e) { return {}; }
  }
  utm();

  function collect(form) {
    const fd = new FormData(form);
    const data = {};
    fd.forEach((v, k) => { if (k !== 'company_website' && String(v).trim()) data[k] = String(v).trim(); });
    data.source = form.dataset.source || '';
    data.page = document.title;
    data.url = location.href;
    data.utm = utm();
    return data;
  }

  const LABELS = { purpose: 'Мета звернення', brand: 'Марка', name: 'Ім’я', phone: 'Телефон', message: 'Коментар', model: 'Модель / рік', work: 'Вид робіт', date: 'Бажана дата', service: 'Послуга', email: 'E-mail', position: 'Бажана посада', cv: 'Резюме / профіль' };
  const toText = (d) => Object.keys(LABELS).filter((k) => d[k]).map((k) => `${LABELS[k]}: ${d[k]}`).join('\n') + `\nСторінка: ${d.page}\n${d.url}`;

  async function deliver(d) {
    const title = `Заявка з сайту: ${d.purpose || 'загальна'}${d.brand ? ' — ' + d.brand : ''}`;
    if (CFG.bitrix24Webhook) {
      const hook = CFG.bitrix24Webhook.replace(/\/?$/, '/');
      const u = d.utm || {};
      const res = await fetch(hook + 'crm.lead.add.json', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: {
          TITLE: title, NAME: d.name, PHONE: [{ VALUE: d.phone, VALUE_TYPE: 'WORK' }],
          EMAIL: d.email ? [{ VALUE: d.email, VALUE_TYPE: 'WORK' }] : undefined,
          COMMENTS: toText(d).replace(/\n/g, '<br>'), SOURCE_ID: 'WEB', SOURCE_DESCRIPTION: `${d.source} | ${d.url}`,
          UTM_SOURCE: u.utm_source, UTM_MEDIUM: u.utm_medium, UTM_CAMPAIGN: u.utm_campaign, UTM_CONTENT: u.utm_content, UTM_TERM: u.utm_term,
        }, params: { REGISTER_SONET_EVENT: 'Y' } }),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json().catch(() => ({}));
      if (j.error) throw new Error(j.error_description || j.error);
      return 'sent';
    }
    if (CFG.endpoint) {
      const res = await fetch(CFG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, ...d }) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return 'sent';
    }
    const mail = CFG.fallbackEmail || 'office@alliance-group.if.ua';
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(toText(d))}`;
    return 'mail';
  }

  $$('form[data-lead-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('.lead-form__status', form);
      status.textContent = ''; status.className = 'lead-form__status';
      if ($('input[name="company_website"]', form).value) return; // honeypot
      if (!validate(form)) return;
      form.classList.add('is-loading');
      const data = collect(form);
      try {
        const how = await deliver(data);
        form.classList.remove('is-loading');
        form.classList.add('is-sent');
        const done = document.createElement('div');
        done.className = 'lead-form__done';
        done.innerHTML = how === 'mail'
          ? `<span class="ok">${CHECK}</span><p class="h3">Майже готово</p><p class="muted">Ми відкрили лист із вашою заявкою у поштовій програмі — надішліть його. Або зателефонуйте нам: <a href="tel:+380342744600"><strong>+38 0342 74 46 00</strong></a>.</p>`
          : `<span class="ok">${CHECK}</span><p class="h3">Дякуємо, ${escapeHtml(data.name || '')}!</p><p class="muted">Заявку отримано. Менеджер зв’яжеться з вами найближчим часом за номером ${escapeHtml(data.phone || '')}.</p>`;
        form.appendChild(done);
        window.dataLayer && window.dataLayer.push({ event: 'lead_submit', lead_purpose: data.purpose || '', lead_source: data.source || '' });
      } catch (err) {
        form.classList.remove('is-loading');
        status.classList.add('is-error');
        status.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380342744600"><strong>+38 0342 74 46 00</strong></a>.';
      }
    });
  });
  const CHECK = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- tabs (dealers + generic) ---------- */
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        const p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) { p.hidden = !on; if (on) { p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in'); } }
      });
      if (focus) tab.focus();
      if (list.dataset.hash !== undefined && tab.dataset.key) history.replaceState(null, '', '#' + tab.dataset.key);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const vertical = list.getAttribute('aria-orientation') === 'vertical' && window.innerWidth > 1100;
        const next = vertical ? 'ArrowDown' : 'ArrowRight', prev = vertical ? 'ArrowUp' : 'ArrowLeft';
        let j = null;
        if (e.key === next) j = (i + 1) % tabs.length;
        if (e.key === prev) j = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); tabs[j].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' }); }
      });
    });
  });

  /* ---------- dealership filter ---------- */
  const filter = $('[data-filter]');
  if (filter) {
    const btns = $$('button', filter);
    const cards = $$('[data-type]');
    const apply = (v) => {
      btns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.value === v ? 'true' : 'false'));
      cards.forEach((c) => { c.hidden = v !== 'all' && c.dataset.type !== v; });
    };
    btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.value)));
    if (location.hash === '#used') apply('used');
  }

  /* ---------- reveal ---------- */
  const rev = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rev.forEach((el) => io.observe(el));
  } else rev.forEach((el) => el.classList.add('is-in'));

  /* ---------- counters ---------- */
  const fmt = (n) => n.toLocaleString('uk-UA').replace(/ /g, ' ');
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target, to = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(to * e));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.4 });
    counters.forEach((c) => io.observe(c));
  }

  /* ---------- map facade ---------- */
  $$('[data-map]').forEach((m) => {
    const b = $('[data-map-load]', m);
    b && b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.google.com/maps?q=${m.dataset.map}&hl=uk&z=15&output=embed`;
      f.title = 'Карта проїзду';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      m.appendChild(f);
      const fac = $('.map__facade', m); fac && fac.remove();
    });
  });

  /* ---------- lightbox ---------- */
  const lb = $('#lightbox');
  if (lb) {
    const im = $('[data-lightbox-img]', lb);
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-zoom]');
      if (!t) return;
      im.src = t.dataset.zoom; im.alt = t.dataset.alt || '';
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
      lock();
    });
    lb.addEventListener('close', unlock);
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('[data-lightbox-close]')) lb.close(); });
  }

  /* ---------- credit rate finder ---------- */
  $$('[data-rate-finder]').forEach((rf) => {
    const d = JSON.parse(rf.dataset.rateFinder);
    const out = $('[data-rf-rate]', rf), note = $('[data-rf-note]', rf);
    const upd = () => {
      const dp = ($('input[name="rf-dp"]:checked', rf) || {}).value;
      const t = +($('input[name="rf-term"]:checked', rf) || {}).value;
      const r = d.rates[dp] && d.rates[dp][d.terms.indexOf(t)];
      if (!r) return;
      out.textContent = r;
      note.textContent = `Авансовий внесок ${dp}%, строк ${t} міс.` + (r.endsWith('*') ? ' * Разова комісія 0,0%' : '');
    };
    rf.addEventListener('change', upd); upd();
  });

  /* ---------- doc TOC active ---------- */
  const toc = $('[data-toc]');
  if (toc && 'IntersectionObserver' in window) {
    const links = $$('a', toc);
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { links.forEach((l) => l.classList.remove('is-active')); const a = map.get(en.target.id); a && a.classList.add('is-active'); }
    }), { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const h = document.getElementById(id); h && io.observe(h); });
  }
})();
