import { mountLayout, observeReveal, observeCount, countUp, reducedMotion, arrow } from '../site/layout.js';
import { falls } from '../site/data.js';
import { createSequence } from '../scenes/sequence.js';
import { createSpiral3D } from '../scenes/spiral3d.js';
import '../styles/cataratas.css';

mountLayout();

// ---------- portada: vuelo real que sigue al cursor ----------
const flight = document.getElementById('flight');
const fBar = flight.querySelector('.flight__bar b');
// AVIF en alta definición (nítido y liviano); si el navegador no lo soporta, WebP
const fSeq = { setProgress() {}, start() {}, stop() {} };
const avifOk = new Promise((res) => { const i = new Image(); i.onload = () => res(i.width > 0); i.onerror = () => res(false); i.src = '/seq/vuelo-hd/001.avif'; });
avifOk.then((ok) => {
  const real = createSequence(flight.querySelector('.flight__canvas'), {
    ...(ok ? { path: '/seq/vuelo-hd', count: 124, ext: 'avif' } : { path: '/seq/vuelo', count: 99 }),
    onReady: () => flight.classList.add('is-live'),
  });
  Object.assign(fSeq, { setProgress: real.setProgress, start: real.start, stop: real.stop });
  flightUpdate();
  if (flight.getBoundingClientRect().bottom > 0) real.start();
});
let cursorP = 0, usingMouse = false, autoRaf = 0, autoStart = 0;
const flightScroll = () => Math.min(1, Math.max(0, -flight.getBoundingClientRect().top / flight.offsetHeight));
function flightUpdate() {
  // el cursor manda el vuelo; al bajar con el scroll también avanza hasta el final
  const p = Math.min(1, cursorP + flightScroll() * 1.6 * (1 - cursorP));
  fSeq.setProgress(p);
  fBar.style.transform = `scaleX(${p})`;
}
flight.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  if (!usingMouse) { usingMouse = true; flight.classList.add('is-steering'); cancelAnimationFrame(autoRaf); autoRaf = 0; }
  const r = flight.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  cursorP = Math.min(1, Math.max(0, (x - .08) / .84));
  flight.style.setProperty('--mx', (x - .5).toFixed(3));
  flight.style.setProperty('--my', (y - .5).toFixed(3));
  flightUpdate();
});
addEventListener('scroll', flightUpdate, { passive: true });
// en pantallas táctiles el vuelo avanza solo, ida y vuelta
const auto = (now) => {
  if (usingMouse) { autoRaf = 0; return; }
  autoStart ||= now;
  cursorP = (1 - Math.cos(((now - autoStart) / 14000) * Math.PI)) / 2;
  flightUpdate();
  autoRaf = requestAnimationFrame(auto);
};
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) {
    fSeq.start();
    if (!reducedMotion() && !usingMouse && !autoRaf && !matchMedia('(pointer: fine)').matches) autoRaf = requestAnimationFrame(auto);
  } else { fSeq.stop(); cancelAnimationFrame(autoRaf); autoRaf = 0; }
}).observe(flight);
flightUpdate();
observeCount(flight);

// ---------- espiral 3D: las cataratas giran alrededor de una cascada ----------
// Las cataratas y sus fotos vienen de la base (vistas públicas de Supabase vía el backend).
// Si el backend no responde, se usan las cuatro fichas guardadas en el sitio.
const s3 = document.getElementById('falls');
const s3scene = s3.querySelector('.s3-scene');
const s3panel = s3.querySelector('.s3-panel');
const s3label = s3.querySelector('.s3-nav__label');
const s3count = s3.querySelector('.s3-nav__count');
const s3bar = s3.querySelector('.s3-nav__bar i');
const s3anchors = s3.querySelector('.s3-anchors');
const pad = (n) => String(n).padStart(2, '0');
const words = ['cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// dirección pública de una foto registrada en activos_multimedia
function mediaUrl(m) {
  if (!m?.clave_objeto) return '';
  if (m.clave_objeto.startsWith('/') || /^https?:/.test(m.clave_objeto)) return m.clave_objeto;
  if (m.contenedor === 'commons.wikimedia.org') return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(m.clave_objeto.replace(/^File:/, ''))}?width=1000`;
  return '';
}
// copias locales de las fotos de portada (se usan si el backend aún no expone /public/multimedia)
const localPhotos = ['golondrina', 'ashpachaca', 'medio-cerro', 'cristal', 'chinata'];
const getJSON = (p) => fetch(`/api/bongara/public/${p}`, { credentials: 'omit' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

async function loadFalls() {
  try {
    const [cat, media] = await Promise.all([getJSON('cataratas'), getJSON('multimedia').catch(() => ({ rows: [] }))]);
    const bySlug = Object.fromEntries(falls.map((f) => [f.id, f]));
    const byId = Object.fromEntries((media.rows || []).map((m) => [m.id, m]));
    const rows = (cat.rows || []).filter((r) => r.estado_activo !== false);
    if (!rows.length) return falls;
    // primero las que el sitio ya conocía (Gocta, Yumbilla, Chinata), luego el resto por nombre
    const order = (r) => { const i = falls.findIndex((f) => f.id === r.slug); return i < 0 ? 100 : i; };
    rows.sort((a, b) => order(a) - order(b) || a.nombre.localeCompare(b.nombre, 'es'));
    return rows.map((r) => {
      const known = bySlug[r.slug];
      const m = byId[r.foto_portada_id];
      const h = r.altura_catarata_m ? `${Math.round(r.altura_catarata_m)} m` : null;
      return {
        id: r.slug,
        name: r.nombre,
        img: mediaUrl(m) || (localPhotos.includes(r.slug) ? `/img/cataratas/${r.slug}.webp` : known?.img) || '/img/gocta-panoramica.webp',
        alt: m?.alt_texto || `Catarata ${r.nombre}`,
        level: r.nivel_dificultad || known?.level || r.categoria || 'Catarata',
        district: known ? `${known.district},` : 'Provincia de',
        line: known?.line || (r.nombre_alternativo ? `También llamada ${r.nombre_alternativo}.` : ''),
        text: r.descripcion_general || known?.text || '',
        facts: known?.facts || [
          [h || '—', 'altura de la caída'],
          [r.altitud_msnm ? `${r.altitud_msnm} m` : '—', 'altitud sobre el mar'],
          [r.categoria || '—', 'tipo de caída'],
        ],
        source: known?.source || '',
        credit: m?.atribucion || (localPhotos.includes(r.slug) ? 'Equipo TREKBON' : known?.credit) || '',
      };
    });
  } catch {
    return falls.map((f) => ({ ...f, alt: `Catarata ${f.name}` }));
  }
}

let s3goto = () => {};
loadFalls().then((list) => {
  const n = list.length;
  // los textos que mencionan cuántas cataratas hay se ajustan a la base
  const w = words[n] || String(n);
  document.querySelector('.page-hero h1').textContent = `${cap(w)} caídas, ${w} caminos.`;
  s3.querySelector('.s3-head .tag').textContent = `${cap(w)} cataratas, una espiral`;
  const countEl = document.getElementById('falls-count');
  if (countEl) { countEl.dataset.countText = String(n); countEl.textContent = String(n); }

  s3anchors.innerHTML = list.map((f) => `<span id="${esc(f.id)}"></span>`).join('');
  s3scene.insertAdjacentHTML('beforeend', list.map((f, i) => `
    <button type="button" class="s3-card" data-i="${i}" aria-label="Ver ${esc(f.name)}">
      <img src="${esc(f.img)}" alt="${esc(f.alt)}" loading="${i < 3 ? 'eager' : 'lazy'}" draggable="false" referrerpolicy="no-referrer">
      <span class="s3-card__meta"><span>${pad(i + 1)} / ${pad(n)}</span><span>${esc(f.level)}</span></span>
      <strong>${esc(f.name)}</strong>
    </button>`).join(''));

  const s3span = () => s3.offsetHeight - innerHeight;
  s3goto = (i, smooth = true) => scrollTo({ top: s3.offsetTop + s3span() * (i / Math.max(1, n - 1)) + 1, behavior: smooth && !reducedMotion() ? 'smooth' : 'instant' });
  const spiral = createSpiral3D(s3scene, {
    count: n,
    onActive(i) {
      const f = list[i];
      if (!f) return;
      s3label.textContent = `${pad(i + 1)}. ${f.name}`;
      s3count.textContent = `${i + 1} / ${n}`;
      s3panel.innerHTML = `
        <div class="s3-panel__in">
          <p class="fall__where"><span class="fall__level" data-level="${esc(f.level)}">${esc(f.level)}</span>${esc(f.district)} Bongará</p>
          <h3>${esc(f.name)}</h3>
          ${f.line ? `<p class="fall__line">${esc(f.line)}</p>` : ''}
          <p class="muted s3-panel__text">${esc(f.text)}</p>
          <dl class="fall__facts">${f.facts.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          <div class="fall__actions">
            <a class="btn btn--ghost" href="/mapa.html#${esc(f.id)}">Ver en el mapa 3D</a>
            ${f.source ? `<a class="fall__source" href="${esc(f.source)}" target="_blank" rel="noopener">Ficha oficial ${arrow}</a>` : ''}
          </div>
          ${f.credit ? `<p class="s3-panel__credit">Foto: ${esc(f.credit)}</p>` : ''}
        </div>`;
      s3panel.querySelectorAll('.fall__facts dd').forEach((dd) => countUp(dd, 1100));
    },
  });
  s3scene.querySelectorAll('.s3-card').forEach((c) => c.addEventListener('click', () => s3goto(+c.dataset.i)));
  s3.querySelector('.s3-prev').onclick = () => s3goto(Math.max(0, spiral.active - 1));
  s3.querySelector('.s3-next').onclick = () => s3goto(Math.min(n - 1, spiral.active + 1));
  function s3scroll() {
    const span = s3span();
    const p = span > 0 ? Math.min(1, Math.max(0, -s3.getBoundingClientRect().top / span)) : 0;
    spiral.setProgress(p);
    s3bar.style.transform = `scaleX(${p})`;
    [...s3anchors.children].forEach((a, i) => { a.style.top = `${span * (i / Math.max(1, n - 1))}px`; });
  }
  addEventListener('scroll', s3scroll, { passive: true });
  addEventListener('resize', s3scroll);
  s3scroll();

  // enlaces como /cataratas.html#yumbilla: gira la espiral hasta esa catarata
  if (location.hash) {
    history.scrollRestoration = 'manual';
    const i = list.findIndex((f) => `#${f.id}` === location.hash);
    const goHash = () => setTimeout(() => (i >= 0 ? s3goto(i, false) : document.querySelector(location.hash)?.scrollIntoView({ block: 'start', behavior: 'instant' })), 60);
    goHash();
    if (document.readyState !== 'complete') addEventListener('load', goHash, { once: true });
  }
});

// ---------- comparación de alturas ----------
const items = [
  { name: 'Yumbilla', h: 895, kind: 'water', note: 'Cuispes · cuatro caídas' },
  { name: 'Gocta', h: 771, kind: 'water', note: 'Valera · dos caídas' },
  { name: 'Torre Eiffel', h: 330, kind: 'ref', note: 'París · referencia' },
];
const max = 1000;
const chart = document.getElementById('heights');
chart.innerHTML = `
  <div class="hc-axis" aria-hidden="true">${[1000, 750, 500, 250, 0].map((v) => `<span style="--v:${v / max}">${v} m</span>`).join('')}</div>
  <div class="hc-cols">${items.map((it, i) => `
    <button class="hc-col hc-col--${it.kind}" style="--h:${it.h / max};--i:${i}" aria-label="${it.name}: ${it.h} metros">
      <span class="hc-bar">${it.kind === 'water' ? '<i></i><i></i><i></i>' : ''}</span>
      <span class="hc-value">${it.h} m</span>
      <span class="hc-name">${it.name}<small>${it.note}</small></span>
    </button>`).join('')}</div>`;
const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { chart.classList.add('is-in'); io.disconnect(); chart.querySelectorAll('.hc-value').forEach((v) => countUp(v, 1800)); } }, { threshold: .35 });
io.observe(chart);
chart.querySelectorAll('.hc-col').forEach((c) => {
  const on = () => { chart.querySelectorAll('.hc-col').forEach((x) => x.classList.toggle('is-active', x === c)); };
  c.addEventListener('pointerenter', on); c.addEventListener('focus', on); c.addEventListener('click', on);
});
chart.addEventListener('pointerleave', () => chart.querySelectorAll('.hc-col').forEach((x) => x.classList.remove('is-active')));

// ---------- galería: rollo de película que corre con el scroll ----------
const section = document.getElementById('gallery-section');
const gallery = document.getElementById('gallery');
const shots = [
  ['/img/gocta-panoramica.webp', 'Panorámica del valle', 'Elemaki · CC BY 3.0'],
  ['/img/gocta-bosque.webp', 'Desde el bosque', 'FranDa2001 · CC BY-SA 4.0'],
  ['/img/gocta-encuentro.webp', 'Al pie de la caída', 'J0EL 20001 · CC BY-SA 4.0'],
  ['/img/gocta.webp', 'Los dos saltos', 'Tanakochan · CC BY-SA 4.0'],
];
gallery.innerHTML = `
  <div class="film">
    <div class="film__leader film__leader--start"><span>TREKBON</span><small>Rollo 01 · Gocta</small></div>
    ${shots.map(([src, t], i) => `
      <figure class="frame" style="--i:${i}">
        <span class="frame__edge">TREKBON 400 · ${String(i + 1).padStart(2, '0')}A</span>
        <div class="frame__img"><img src="${src}" alt="Gocta: ${t}" draggable="false"></div>
        <span class="frame__edge frame__edge--b">▸ ${i * 2 + 12} &nbsp; ${t}</span>
      </figure>`).join('')}
    <div class="film__leader film__leader--end"><span>Fin del rollo</span><small>Sigue bajando</small></div>
  </div>
  <div class="film-gate" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
const film = gallery.querySelector('.film');
const frames = [...film.querySelectorAll('.frame')];
const caption = document.getElementById('gallery-caption');
const gN = document.getElementById('gallery-n');
const gBar = document.getElementById('gallery-bar');
const pinned = !reducedMotion();
let stops = [], gx = 0, gTarget = 0, gRaf = 0, current = -1;

// cada fotograma termina centrado en la ventanilla
function measure() {
  stops = frames.map((f) => f.offsetLeft + f.offsetWidth / 2 - gallery.clientWidth / 2);
  if (pinned) section.style.height = `${innerHeight + (stops.at(-1) - stops[0]) * 1.15}px`;
  gScroll();
}
function gScroll() {
  if (!pinned) return;
  const r = section.getBoundingClientRect();
  const span = section.offsetHeight - innerHeight;
  gTarget = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  if (!gRaf) gRaf = requestAnimationFrame(gTick);
}
function gTick() {
  const d = gTarget - gx;
  gx = Math.abs(d) < .0004 ? gTarget : gx + d * .1;
  const pos = gx * (frames.length - 1);
  const a = Math.floor(pos), t = pos - a;
  const x = stops[a] + ((stops[a + 1] ?? stops[a]) - stops[a]) * t;
  film.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
  // velocidad del rollo: desenfoque de movimiento leve mientras corre
  film.style.setProperty('--blur', Math.min(3, Math.abs(d) * 40).toFixed(2) + 'px');
  frames.forEach((f, i) => {
    const k = Math.max(-1, Math.min(1, pos - i));
    f.style.setProperty('--k', k.toFixed(3));
    f.style.setProperty('--a', Math.abs(k).toFixed(3));
  });
  gBar.style.transform = `scaleX(${gx})`;
  const n = Math.round(pos);
  if (n !== current) {
    current = n;
    gN.textContent = String(n + 1).padStart(2, '0');
    caption.innerHTML = `<b>${shots[n][1]}</b><small>${shots[n][2]}</small>`;
    caption.classList.remove('is-swap'); void caption.offsetWidth; caption.classList.add('is-swap');
  }
  gRaf = gx === gTarget ? 0 : requestAnimationFrame(gTick);
}
if (pinned) section.classList.add('is-pinned');
addEventListener('scroll', gScroll, { passive: true });
addEventListener('resize', measure);
film.querySelectorAll('img').forEach((img) => img.addEventListener('load', measure, { once: true }));
measure();
gTick();
// teclado: flechas avanzan un fotograma
gallery.addEventListener('keydown', (e) => {
  if (!pinned || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  e.preventDefault();
  const step = (section.offsetHeight - innerHeight) / (frames.length - 1);
  scrollBy({ top: e.key === 'ArrowRight' ? step : -step, behavior: 'smooth' });
});
