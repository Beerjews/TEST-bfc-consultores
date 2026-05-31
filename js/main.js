/* ============================================================
   BFC CONSULTORA — main.js · FUTURISTA MAX
   ============================================================ */
'use strict';

const CONFIG = {
  dataPath:       '/_data/content.json',
  brevoEndpoint:  'https://api.brevo.com/v3/smtp/email',
  brevoApiKey:    '',
  brevoSender:    { name:'BFC Consultora Web', email:'contacto@bfcconsultora.cl' },
  brevoRecipient: { name:'BFC Consultora',     email:'contacto@bfcconsultora.cl' },
  navHeight:      68,
};

const SERVICIO_LABELS = {
  capacitacion:'Capacitación de Líneas de Mando',
  diagnostico:'Diagnóstico Operacional',
  licitaciones:'Asesoría en Licitaciones',
  contratos:'Optimización de Contratos',
  auditoria:'Auditorías Operacionales en Terreno',
  kpi:'Desarrollo de KPI Operacional',
  otro:'Otro',
};

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initWaveCanvas();
  initParticles();
  initNavbar();
  initSmoothScroll();
  initScrollSpy();
  initReveal();
  initStagger();
  initCounters();
  initParallax();
  initButtonRipple();
  initForm();
  loadContent();
});

/* ============================================================
   WAVE CANVAS — ondas expansivas
   ============================================================ */
function initWaveCanvas() {
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const canvas = document.getElementById('wave-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, waves, raf;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildWaves();
  }

  function buildWaves() {
    waves = [
      { x:W*.12, y:H*.85, r:0, max:W*.65, spd:.5,  a:.06, col:'201,169,96' },
      { x:W*.88, y:H*.15, r:0, max:W*.58, spd:.38, a:.05, col:'26,58,82'   },
      { x:W*.5,  y:H*.5,  r:0, max:W*.48, spd:.28, a:.04, col:'201,169,96' },
      { x:W*.75, y:H*.75, r:0, max:W*.4,  spd:.22, a:.04, col:'26,58,82'   },
      { x:W*.22, y:H*.3,  r:0, max:W*.36, spd:.32, a:.03, col:'201,169,96' },
    ];
    /* Stagger inicial */
    waves.forEach((w, i) => { w.r = (w.max / waves.length) * i; });
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    waves.forEach(w => {
      w.r += w.spd;
      if (w.r > w.max) w.r = 0;
      const alpha = (1 - w.r / w.max) * w.a;
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${w.col},${alpha})`;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
    });
    raf = requestAnimationFrame(tick);
  }

  resize();
  tick();
  window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); tick(); }, { passive:true });
}

/* ============================================================
   FLOATING PARTICLES
   ============================================================ */
function initParticles() {
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if (window.innerWidth < 768) return;

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const COUNT = 18;
  const frag  = document.createDocumentFragment();

  for (let i = 0; i < COUNT; i++) {
    const p   = document.createElement('span');
    const size = Math.random() * 3 + 1;
    const x    = Math.random() * 100;
    const delay= Math.random() * 8;
    const dur  = 8 + Math.random() * 12;
    const gold = Math.random() > .5;

    Object.assign(p.style, {
      position:  'absolute',
      width:     `${size}px`,
      height:    `${size}px`,
      borderRadius: '50%',
      left:      `${x}%`,
      bottom:    `${Math.random() * 30}%`,
      background: gold ? 'rgba(201,169,96,.6)' : 'rgba(100,160,220,.4)',
      boxShadow:  gold ? '0 0 6px rgba(201,169,96,.4)' : 'none',
      pointerEvents: 'none',
      animation: `particleFloat ${dur}s ${delay}s ease-in-out infinite`,
      zIndex: '1',
    });

    frag.appendChild(p);
  }

  /* Keyframe inline */
  if (!document.getElementById('particle-kf')) {
    const style = document.createElement('style');
    style.id = 'particle-kf';
    style.textContent = `
      @keyframes particleFloat {
        0%   { transform:translateY(0)   rotate(0deg);   opacity:0; }
        10%  { opacity:1; }
        90%  { opacity:.6; }
        100% { transform:translateY(-80vh) rotate(360deg); opacity:0; }
      }
    `;
    document.head.appendChild(style);
  }

  hero.appendChild(frag);
}

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('main-nav');

  const updateScrolled = () =>
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', updateScrolled, { passive:true });
  updateScrolled();

  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', close));
  document.addEventListener('click', e => { if (!navbar.contains(e.target)) close(); });

  function close() {
    nav.classList.remove('is-open');
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - CONFIG.navHeight, behavior:'smooth' });
    });
  });
}

/* ============================================================
   SCROLL SPY
   ============================================================ */
function initScrollSpy() {
  const secs  = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav__link');
  if (!secs.length || !links.length) return;

  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin:`-${CONFIG.navHeight}px 0px -50% 0px`, threshold:0 }).observe
    || secs.forEach(s => new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
      });
    }, { rootMargin:`-${CONFIG.navHeight}px 0px -50% 0px`, threshold:0 }).observe(s));

  /* Correct single observer */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin:`-${CONFIG.navHeight}px 0px -50% 0px`, threshold:0 });
  secs.forEach(s => obs.observe(s));
}

/* ============================================================
   SCROLL REVEAL — escala + fade + translate
   ============================================================ */
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.dataset.revealDelay || 0);
      setTimeout(() => entry.target.classList.add('is-visible'), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold:0.1 });

  els.forEach(el => obs.observe(el));
}

/* ============================================================
   STAGGER — efecto onda
   ============================================================ */
function initStagger() {
  document.querySelectorAll('[data-stagger]').forEach(c => triggerStagger(c));
}

function triggerStagger(container) {
  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      Array.from(entry.target.children).forEach((child, i) =>
        setTimeout(() => child.classList.add('is-visible'), i * 100)
      );
      entries[0].target.parentNode && entries[0].target; // keep ref
    });
  }, { threshold:0.07 }).observe(container);
}

/* ============================================================
   ANIMATED COUNTERS — easeOutExpo dramático
   ============================================================ */
function initCounters() {
  const stats = document.querySelectorAll('.stat__number[id]');
  if (!stats.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      runCounter(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold:0.6 });

  stats.forEach(el => obs.observe(el));
}

function runCounter(el) {
  const raw    = el.textContent.trim();
  const prefix = raw.match(/^[^0-9]*/)[0];
  const suffix = raw.match(/[^0-9]*$/)[0];
  const target = parseInt(raw.replace(/\D/g,''), 10);
  if (isNaN(target) || target === 0) return;

  const DURATION = 2200;
  const start    = performance.now();

  function easeOutExpo(t) { return t===1?1:1-Math.pow(2,-10*t); }

  el.textContent = `${prefix}0${suffix}`;

  function frame(now) {
    const progress = Math.min((now - start) / DURATION, 1);
    el.textContent = `${prefix}${Math.round(easeOutExpo(progress) * target)}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ============================================================
   PARALLAX
   ============================================================ */
function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if (window.innerWidth < 768) return;

  const heroImg = document.querySelector('.hero__media img');
  const ctaImg  = document.querySelector('.cta-strip__bg img');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (heroImg) heroImg.style.transform = `translateY(${y * .24}px) scale(1.07)`;
      if (ctaImg) {
        const rect = ctaImg.closest('.cta-strip').getBoundingClientRect();
        ctaImg.style.transform = `translateY(${-rect.top * .18}px)`;
      }
      ticking = false;
    });
  }, { passive:true });
}

/* ============================================================
   BUTTON RIPPLE — click effect
   ============================================================ */
function initButtonRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ring = document.createElement('span');
      ring.className = 'ripple-ring';
      this.appendChild(ring);
      setTimeout(() => ring.remove(), 700);
    });
  });
}

/* ============================================================
   LOAD CONTENT
   ============================================================ */
async function loadContent() {
  try {
    const res  = await fetch(CONFIG.dataPath);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.brand)    applyBrand(data.brand);
    if (data.services) renderServices(data.services);
    if (data.cases)    renderCases(data.cases);
    if (data.team)     renderTeam(data.team);
  } catch (err) {
    console.warn('[BFC] Usando contenido por defecto:', err.message);
    renderServices(DEFAULT_SERVICES);
  }
}

function applyBrand(b) {
  const map = {
    'logo-name':b.logoName,'logo-sub':b.logoTagline,
    'footer-logo-name':b.logoName,'footer-logo-sub':b.logoTagline,
    'hero-eyebrow':b.heroEyebrow,'hero-title':b.heroTitle,'hero-subtitle':b.heroSubtitle,
    'about-title':b.aboutTitle||b.aboutIntro,'about-lead':b.aboutLead||b.aboutIntro,
    'about-body':b.aboutBody||b.aboutDescription,'about-body-2':b.aboutBody2,
    'stat-1-number':b.stat1Number,'stat-1-unit':b.stat1Unit,'stat-1-label':b.stat1Label,
    'stat-2-number':b.stat2Number,'stat-2-unit':b.stat2Unit,'stat-2-label':b.stat2Label,
    'stat-3-number':b.stat3Number,'stat-3-unit':b.stat3Unit,'stat-3-label':b.stat3Label,
    'footer-slogan':b.slogan,'contact-email':b.email,'contact-phone':b.phone,
    'contact-location':b.location,'footer-email':b.email,'footer-phone':b.phone,
    'footer-location':b.location,'footer-copy':b.footerCopy,
  };
  Object.entries(map).forEach(([id,val]) => { if(!val)return; const el=document.getElementById(id); if(el)el.textContent=val; });
  if (b.email) document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href=`mailto:${b.email}`;a.textContent=b.email;});
  if (b.phone) { const tel=b.phone.replace(/\s/g,''); document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href=`tel:${tel}`;a.textContent=b.phone;}); }
  if (b.siteTitle) document.title = b.siteTitle;
}

function renderServices(services) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  grid.setAttribute('data-stagger','');
  grid.innerHTML = services.map((s,i) => `
    <article class="s-card">
      ${(s.image||s.imagen)?`<div class="s-card__img-wrap"><img class="s-card__img" src="${esc(s.image||s.imagen)}" alt="${esc(s.title||s.titulo)}" loading="lazy"/></div>`:''}
      <span class="s-card__num">0${i+1}</span>
      <h3 class="s-card__title">${esc(s.title||s.titulo)}</h3>
      <p class="s-card__desc">${esc(s.description||s.descripcion)}</p>
      <a href="#contacto" class="s-card__cta">Solicitar servicio</a>
    </article>`).join('');
  triggerStagger(grid);
  /* Ripple on new buttons */
  grid.querySelectorAll('.btn').forEach(btn =>
    btn.addEventListener('click', function() {
      const r = document.createElement('span');
      r.className = 'ripple-ring';
      this.appendChild(r);
      setTimeout(()=>r.remove(),700);
    })
  );
}

function renderCases(cases) {
  const grid = document.getElementById('cases-grid');
  if (!grid||!cases?.length) return;
  grid.setAttribute('data-stagger','');
  grid.innerHTML = cases.map((c,i)=>`
    <article class="c-card">
      ${(c.image||c.imagen)?`<img class="c-card__img" src="${esc(c.image||c.imagen)}" alt="${esc(c.title||c.titulo)}" loading="lazy"/>`:''}
      <p class="c-card__tag">Caso ${String(i+1).padStart(2,'0')}</p>
      <h3 class="c-card__title">${esc(c.title||c.titulo)}</h3>
      <p class="c-card__result">${esc(c.result||c.resultado)}</p>
    </article>`).join('');
  triggerStagger(grid);
}

function renderTeam(members) {
  const grid = document.getElementById('team-grid');
  if (!grid || !members?.length) return;
  grid.setAttribute('data-stagger', '');
  grid.innerHTML = members.map(m => `
    <article class="tm-card" data-reveal>
      <div class="tm-card__img-wrap">
        ${m.image
          ? `<img class="tm-card__img" src="${esc(m.image)}" alt="Foto de ${esc(m.name)}" loading="lazy" />`
          : `<div class="tm-card__img-placeholder" aria-hidden="true"></div>`}
        <div class="tm-card__img-overlay" aria-hidden="true"></div>
      </div>
      <div class="tm-card__body">
        <h3 class="tm-card__name">${esc(m.name)}</h3>
        <p class="tm-card__role">${esc(m.role)}</p>
        <p class="tm-card__desc">${esc(m.description)}</p>
      </div>
    </article>`).join('');
  triggerStagger(grid);
}

const DEFAULT_SERVICES = [
  {title:'Capacitación de Líneas de Mando en Transporte',description:'Formación práctica para supervisores, administradores de contrato y jefaturas operacionales. Contenidos basados en situaciones reales de la operación minera e industrial.',image:''},
  {title:'Diagnóstico Operacional de Empresas de Transporte',description:'Análisis integral de procesos internos: seguridad, gestión, mantenimiento y planificación. Identificamos brechas con criterio operacional, no académico.',image:''},
  {title:'Asesoría en Licitaciones de Transporte',description:'Evaluación de propuestas y contratos con mandantes mineros. Análisis técnico y operacional para competir con ventaja real en cada proceso licitatorio.',image:''},
  {title:'Optimización de Gestión de Contratos',description:'Control de KPIs, cumplimiento y gestión activa del servicio contratado. Proteja su posición contractual con indicadores operacionales reales.',image:''},
  {title:'Auditorías Operacionales en Terreno',description:'Evaluación directa de la operación real: seguridad, flota, conducta operacional y gestión administrativa. Sin filtros, con criterio de quien ha operado.',image:''},
  {title:'Desarrollo de Modelos de Control y KPI Operacional',description:'Diseño de indicadores de desempeño y dashboards para el control real y continuo de la operación. Datos que se usan para decidir, no para reportar.',image:''},
];

/* ============================================================
   FORMULARIO
   ============================================================ */
function initForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const submit = document.getElementById('form-submit');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearErrors(form);
    if (!validate(form)) return;
    submit.disabled=true; submit.textContent='Enviando...';
    setStatus(status,'',null);
    const data = getData(form);
    try {
      if (CONFIG.brevoApiKey) await sendBrevo(data);
      else { console.log('[BFC dev]',data); await delay(900); }
      setStatus(status,'Solicitud enviada. Le responderemos en menos de 24 horas hábiles.','is-success');
      form.reset();
    } catch(err) {
      console.error(err);
      setStatus(status,'Error al enviar. Escríbanos a contacto@bfcconsultora.cl','is-error');
    } finally {
      submit.disabled=false; submit.textContent='Enviar solicitud';
    }
  });

  form.querySelectorAll('.form-input,.form-select,.form-textarea')
    .forEach(f=>f.addEventListener('input',()=>f.classList.remove('is-error')));
}

function validate(form) {
  let ok=true;
  form.querySelectorAll('[required]').forEach(f=>{
    if(!f.value.trim()||(f.type==='email'&&!validEmail(f.value.trim()))){f.classList.add('is-error');ok=false;}
  });
  if(!ok){const first=form.querySelector('.is-error');if(first){first.scrollIntoView({behavior:'smooth',block:'center'});first.focus();}}
  return ok;
}
function clearErrors(f){f.querySelectorAll('.is-error').forEach(el=>el.classList.remove('is-error'))}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
function getData(form){
  const fd=new FormData(form);
  return {nombre:fd.get('nombre')||'',empresa:fd.get('empresa')||'',cargo:fd.get('cargo')||'',correo:fd.get('correo')||'',telefono:fd.get('telefono')||'',servicio:fd.get('servicio')||'',mensaje:fd.get('mensaje')||''};
}
async function sendBrevo(d){
  const label=SERVICIO_LABELS[d.servicio]||d.servicio;
  const res=await fetch(CONFIG.brevoEndpoint,{
    method:'POST',
    headers:{'Content-Type':'application/json','api-key':CONFIG.brevoApiKey},
    body:JSON.stringify({
      sender:CONFIG.brevoSender,to:[CONFIG.brevoRecipient],
      replyTo:{email:d.correo,name:d.nombre},
      subject:`[BFC Web] ${label} — ${d.empresa}`,
      htmlContent:`<h2 style="font-family:Sora,sans-serif;color:#1a3a52">Nueva solicitud — bfcconsultora.cl</h2>
        <table style="font-size:14px;border-collapse:collapse;width:100%">
          <tr><td style="padding:8px;font-weight:600;color:#555;width:110px">Nombre</td><td style="padding:8px">${d.nombre}</td></tr>
          <tr><td style="padding:8px;font-weight:600;color:#555">Empresa</td><td style="padding:8px">${d.empresa}</td></tr>
          <tr><td style="padding:8px;font-weight:600;color:#555">Cargo</td><td style="padding:8px">${d.cargo}</td></tr>
          <tr><td style="padding:8px;font-weight:600;color:#555">Correo</td><td style="padding:8px">${d.correo}</td></tr>
          <tr><td style="padding:8px;font-weight:600;color:#555">Teléfono</td><td style="padding:8px">${d.telefono||'—'}</td></tr>
          <tr><td style="padding:8px;font-weight:600;color:#555">Servicio</td><td style="padding:8px">${label}</td></tr>
          <tr><td style="padding:8px;font-weight:600;color:#555;vertical-align:top">Mensaje</td><td style="padding:8px">${d.mensaje.replace(/\n/g,'<br>')}</td></tr>
        </table>`,
    }),
  });
  if(!res.ok) throw new Error(`Brevo ${res.status}: ${await res.text()}`);
}
function setStatus(el,msg,cls){if(!el)return;el.textContent=msg;el.className='form-status';if(cls)el.classList.add(cls);}
function esc(s){if(!s)return'';return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');}
function delay(ms){return new Promise(r=>setTimeout(r,ms))}
