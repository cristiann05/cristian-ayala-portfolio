/* Portfolio · Cristian Ayala Sánchez — JavaScript sin dependencias */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const EMAIL = 'ayalasanchezcristian2000@gmail.com';

  /* ---------- idioma ---------- */
  let lang = store.get('lang') === 'en' ? 'en' : 'es';
  const t = (k) => (window.I18N[lang] && window.I18N[lang][k]) || k;

  function applyLang(l, silent) {
    lang = l; root.lang = l; store.set('lang', l);
    $$('[data-i18n]').forEach((el) => { const v = window.I18N[l][el.dataset.i18n]; if (v != null) el.innerHTML = v; });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':'); const v = window.I18N[l][key];
        if (attr && v != null) el.setAttribute(attr, v);
      });
    });
    $$('.seg [data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    if (!silent) restartTyping();
    // el detalle abierto de un proyecto se actualiza
    if (dlg.open && currentProj) openProject(currentProj, true);
  }

  /* ---------- tema ---------- */
  function applyTheme(th) {
    root.setAttribute('data-theme', th); store.set('theme', th);
    const m = $('meta[name="theme-color"]'); if (m) m.content = th === 'dark' ? '#0a0c10' : '#f6f8fb';
  }
  const toggleTheme = () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  $('#theme-toggle').addEventListener('click', toggleTheme);
  $$('.seg [data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------- cabecera, progreso, menú ---------- */
  const header = $('#header'), prog = $('#progress'), toTop = $('#to-top');
  let ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    header.classList.toggle('is-stuck', y > 8);
    toTop.classList.toggle('is-on', y > 700);
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  const nav = $('#nav'), menuBtn = $('#menu-btn');
  const closeMenu = () => { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('is-open'); menuBtn.setAttribute('aria-expanded', String(o)); });
  $$('a', nav).forEach((a) => a.addEventListener('click', closeMenu));

  // scroll-spy
  const spyLinks = $$('[data-spy]');
  const spy = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) spyLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.spy === e.target.id)); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'skills', 'projects', 'experience', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- aparición al hacer scroll + contadores ---------- */
  function countUp(el) {
    const to = +el.dataset.to; if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), d = 1100;
    (function step(n) { const p = Math.min(1, (n - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
  }
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in'); io.unobserve(e.target);
      $$('.count', e.target).forEach(countUp);
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- texto que se escribe ---------- */
  const typed = $('#typed'); let typeTimer, typeGen = 0;
  function restartTyping() {
    clearTimeout(typeTimer); typeGen++;
    const roles = t('hero.roles').split('|'); const gen = typeGen;
    if (reduce) { typed.textContent = roles[0]; return; }
    let i = 0, j = 0, del = false;
    (function tick() {
      if (gen !== typeGen) return;
      const w = roles[i];
      typed.textContent = w.slice(0, j);
      let delay = del ? 28 : 64;
      if (!del && j === w.length) { del = true; delay = 1700; }
      else if (del && j === 0) { del = false; i = (i + 1) % roles.length; delay = 350; }
      else j += del ? -1 : 1;
      typeTimer = setTimeout(tick, delay);
    })();
  }

  /* ---------- fondo del hero: red de partículas ---------- */
  (function particles() {
    const cv = $('#hero-canvas'); if (!cv || reduce) return;
    const ctx = cv.getContext('2d'); let w, h, dpr, pts = [], on = true, raf;
    const mouse = { x: -999, y: -999 };
    const hero = $('#top');
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); w = hero.clientWidth; h = hero.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.round((w * h) / 17000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }));
    }
    function color() { return getComputedStyle(root).getPropertyValue('--accent').trim() || '#3aa0ff'; }
    function frame() {
      if (!on) return;
      ctx.clearRect(0, 0, w, h); const c = color();
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
      }
      ctx.fillStyle = c;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]; ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 6.283); ctx.fill();
        for (let k = i + 1; k < pts.length; k++) {
          const b = pts[k], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.globalAlpha = (1 - d / 130) * .28; ctx.strokeStyle = c; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      raf = requestAnimationFrame(frame);
    }
    size(); frame();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 200); });
    new IntersectionObserver((es) => { on = es[0].isIntersecting; if (on) { cancelAnimationFrame(raf); frame(); } }).observe(hero);
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      hero.style.setProperty('--gx', mouse.x + 'px'); hero.style.setProperty('--gy', mouse.y + 'px');
    });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  })();

  /* ---------- desplegable del CV ---------- */
  const dd = $('#cv-dd'), ddBtn = $('#cv-btn');
  const setDD = (o) => { dd.classList.toggle('is-open', o); ddBtn.setAttribute('aria-expanded', String(o)); };
  ddBtn.addEventListener('click', (e) => { e.stopPropagation(); setDD(!dd.classList.contains('is-open')); });
  document.addEventListener('click', (e) => { if (!dd.contains(e.target)) setDD(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setDD(false); });

  /* ---------- filtros ---------- */
  function filterGroup(container, items, attr, onShow) {
    $$('button', container).forEach((b) => b.addEventListener('click', () => {
      $$('button', container).forEach((x) => x.classList.toggle('is-on', x === b));
      const f = b.dataset.filter; let n = 0;
      items.forEach((it) => {
        const ok = f === 'all' || (it.dataset[attr] || '').split(' ').includes(f);
        it.classList.toggle('is-off', !ok);
        if (ok && !reduce) { it.classList.remove('is-pop'); void it.offsetWidth; it.style.animationDelay = (n++ * 35) + 'ms'; it.classList.add('is-pop'); }
      });
    }));
  }
  filterGroup($('#skill-filters'), $$('.chip'), 'cat');
  filterGroup($('#proj-filters'), $$('.proj'), 'cat');

  /* ---------- tarjetas de proyecto: inclinación + foco de luz ---------- */
  $$('.proj').forEach((card) => {
    if (finePointer && !reduce) {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (x * 100) + '%'); card.style.setProperty('--my', (y * 100) + '%');
        card.style.transform = `perspective(900px) rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 7}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    }
    card.addEventListener('click', (e) => { if (!e.target.closest('a')) openProject(card); });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(card); } });
  });

  /* ---------- detalle de proyecto (modal) ---------- */
  const dlg = $('#proj-dialog'), pdContent = $('#pd-content'); let currentProj = null;
  function openProject(card, refresh) {
    currentProj = card;
    const cover = $('.proj__cover', card), detail = $('.proj__detail', card);
    const cls = [...cover.classList].find((c) => c.startsWith('cover--'));
    pdContent.innerHTML =
      `<div class="pd__cover ${cls}">${$('.proj__logos', card).outerHTML}</div>` +
      `<div class="pd__body"><p class="proj__meta">${$('.proj__meta', card).innerHTML}</p>` +
      `<h2 id="pd-title">${$('h3', card).innerHTML}</h2><p class="proj__sub">${$('.proj__sub', card).innerHTML}</p>` +
      detail.innerHTML.replace('<div class="proj__stack">', `<p class="pd__label">${t('proj.stack')}</p><div class="proj__stack">`) + `</div>`;
    if (!refresh && !dlg.open) { dlg.showModal(); document.body.style.overflow = 'hidden'; }
  }
  const closeProject = () => { dlg.close(); };
  $('#pd-close').addEventListener('click', closeProject);
  dlg.addEventListener('click', (e) => { if (!e.target.closest('.modal__box')) closeProject(); });
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; currentProj = null; });

  /* ---------- trayectoria: acordeón ---------- */
  $$('.tl__head').forEach((b) => b.addEventListener('click', () => {
    const li = b.closest('.tl'), open = !li.classList.contains('is-open');
    li.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open));
  }));

  /* ---------- contacto ---------- */
  const toast = $('#toast'); let toastT;
  function say(msg) { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 2200); }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = EMAIL; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); }
    say(t('ui.copied'));
  }
  $('#copy-email').addEventListener('click', copyEmail);

  $('#contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, name = f.name.value.trim(), mail = f.email.value.trim(), msg = f.msg.value.trim();
    let ok = true;
    [[f.name, !!name], [f.email, /^\S+@\S+\.\S+$/.test(mail)], [f.msg, !!msg]].forEach(([el, v]) => { el.classList.toggle('is-bad', !v); if (!v) ok = false; });
    if (!ok) return;
    const body = `${msg}\n\n— ${name} (${mail})`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t('contact.subject'))}&body=${encodeURIComponent(body)}`;
  });
  $$('#contact-form input, #contact-form textarea').forEach((el) => el.addEventListener('input', () => el.classList.remove('is-bad')));

  /* ---------- inicio ---------- */
  $('#year').textContent = new Date().getFullYear();
  applyLang(lang, true);
  restartTyping();
})();
