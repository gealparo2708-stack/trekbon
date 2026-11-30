import { mountLayout, reducedMotion, countUp } from '../site/layout.js';
import { app } from '../site/data.js';
import qrcode from 'qrcode-generator';
import '../styles/planifica.css';

mountLayout();

// ---------- jornada ----------
const moments = [
  { h: 6, title: 'El bosque despierta.', text: 'Empieza temprano. Confirma el acceso, registra tu ingreso y prepara la caminata con la comunidad local.' },
  { h: 9, title: 'El agua marca el camino.', text: 'Camina a tu ritmo. Detente, escucha y deja tiempo para contemplar la catarata desde los miradores.' },
  { h: 12.5, title: 'Al pie de la caída.', text: 'Descansa, hidrátate y come algo ligero. Inicia el regreso antes de las 14:00 para volver con luz.' },
  { h: 16, title: 'El placer de volver.', text: 'De regreso al pueblo, reserva tiempo para comer y conocer su vida cotidiana.' },
  { h: 19, title: 'Quédate con la calma.', text: 'Descansa en el pueblo. Deja el sendero para las horas de luz y guarda energía para mañana.' },
];
const range = document.getElementById('day-range');
const stage = document.getElementById('day-stage');
const fmt = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
document.getElementById('day-marks').innerHTML = moments.map((m, i) => `<li style="--x:${(m.h - 5) / 15}"><button type="button" data-h="${m.h}"><span>${i + 1}</span>${fmt(m.h)}</button></li>`).join('');
const skyStops = [
  [0, '#f79a6a', '#3a4f7a', '#ffb36b'], [.3, '#5cc8ef', '#bfeee6', '#ffe9a8'], [.62, '#3fb0e6', '#a6e3d4', '#ffe08a'],
  [.82, '#f2784b', '#4a3b6b', '#ff8f4a'], [1, '#061a2e', '#02101a', '#c9d8ff'],
];
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => 'rgb(' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * k)).join(',') + ')';
function sky(t) {
  let i = 0; while (i < skyStops.length - 2 && t > skyStops[i + 1][0]) i++;
  const [t0, ...A] = skyStops[i], [t1, ...B] = skyStops[i + 1];
  const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
  return A.map((c, j) => mix(c, B[j], k));
}
let current = -1;
function paint() {
  const h = Number(range.value);
  const t = (h - 5) / 15; // 0 amanecer → 1 noche
  stage.style.setProperty('--t', t.toFixed(3));
  stage.style.setProperty('--sun', Math.sin(t * Math.PI).toFixed(3));
  const [top, bottom, sun] = sky(t);
  stage.style.setProperty('--sky-top', top);
  stage.style.setProperty('--sky-bottom', bottom);
  stage.style.setProperty('--sun-c', sun);
  document.getElementById('day-time').textContent = fmt(h);
  let idx = 0;
  moments.forEach((m, i) => { if (h >= m.h - 1.4) idx = i; });
  if (idx !== current) {
    current = idx;
    document.getElementById('day-heading').textContent = moments[idx].title;
    document.getElementById('day-text').textContent = moments[idx].text;
    stage.querySelectorAll('.day-marks button').forEach((b, i) => b.classList.toggle('is-on', i === idx));
  }
}
range.addEventListener('input', paint);
stage.querySelector('.day-marks').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const from = Number(range.value), to = Number(b.dataset.h), t0 = performance.now();
  const step = (now) => { const k = Math.min(1, (now - t0) / 700); range.value = from + (to - from) * (1 - Math.pow(1 - k, 3)); paint(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
});
paint();

// ---------- mochila ----------
const groups = {
  'Ropa': ['Casaca impermeable', 'Capa térmica ligera', 'Pantalón de secado rápido', 'Medias de repuesto'],
  'Calzado': ['Botas con buena suela', 'Sandalias para el pueblo'],
  'Mochila': ['Agua (2 litros)', 'Snacks energéticos', 'Bloqueador y repelente', 'Bolsa para tu basura', 'Botiquín básico'],
  'Documentos': ['DNI o pasaporte', 'Efectivo para ingreso y guía', 'Linterna frontal'],
};
const KEY = 'trekbon-pack';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const wrap = document.getElementById('pack-groups');
wrap.innerHTML = Object.entries(groups).map(([g, items]) => `<fieldset class="pack-group"><legend>${g}</legend>${items.map((it) => `<label><input type="checkbox" value="${it}" ${saved[it] ? 'checked' : ''}><span>${it}</span></label>`).join('')}</fieldset>`).join('');
const all = () => [...wrap.querySelectorAll('input')];
function sync() {
  const boxes = all(); const done = boxes.filter((b) => b.checked);
  saved = Object.fromEntries(done.map((b) => [b.value, true]));
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {}
  document.getElementById('pack-count').textContent = `${done.length}/${boxes.length}`;
  document.getElementById('pack-label').textContent = done.length === boxes.length ? '¡Mochila lista!' : 'artículos listos';
  document.getElementById('pack-meter').style.setProperty('--v', done.length / boxes.length);
}
wrap.addEventListener('change', sync);
document.getElementById('pack-reset').onclick = () => { all().forEach((b) => (b.checked = false)); sync(); };
document.getElementById('pack-download').onclick = () => {
  const text = 'TREKBON · Lista de equipo\n\n' + Object.entries(groups).map(([g, items]) => `${g}\n${items.map((i) => `${saved[i] ? '[x]' : '[ ]'} ${i}`).join('\n')}`).join('\n\n') + '\n';
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  Object.assign(document.createElement('a'), { href: url, download: 'trekbon-lista-de-equipo.txt' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
sync();

// ---------- preguntas ----------
const faqs = [
  ['¿Necesito guía?', 'Recomendamos contratar un guía local: conoce el estado del sendero, el clima y apoya a la economía de la comunidad. En algunos accesos es obligatorio.'],
  ['¿Cuál es la mejor época?', 'De mayo a septiembre llueve menos y los senderos están más secos. En temporada de lluvias las cataratas tienen más caudal, pero el barro aumenta.'],
  ['¿Qué tan difícil es la caminata?', 'Las rutas a Gocta y Yumbilla son de dificultad moderada, con subidas y bajadas sostenidas. Si caminas poco, considera un caballo para parte del trayecto.'],
  ['¿Hay que pagar ingreso?', 'Sí, cada comunidad cobra un ingreso que se paga en el punto de registro. Lleva efectivo: no siempre hay señal ni pagos con tarjeta.'],
  ['¿Puedo bañarme en las cataratas?', 'Al pie de las caídas el agua es muy fría y puede haber desprendimientos. Sigue siempre las indicaciones de tu guía y la señalización.'],
];
document.getElementById('faq-list').innerHTML = faqs.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}<span aria-hidden="true"></span></summary><p class="muted">${a}</p></details>`).join('');

// ---------- descarga de la app ----------
const osIcon = {
  android: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.86 3.22A11.4 11.4 0 0 0 12 8.1c-1.77 0-3.43.38-4.92 1.04L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>',
  ios: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46a4.2 4.2 0 0 0-3.32-1.8c-1.4-.14-2.75.83-3.46.83-.72 0-1.82-.81-3-.79a4.43 4.43 0 0 0-3.73 2.27c-1.6 2.77-.41 6.86 1.14 9.1.76 1.1 1.66 2.33 2.84 2.29 1.14-.05 1.57-.74 2.95-.74 1.37 0 1.76.74 2.96.71 1.23-.02 2-1.11 2.75-2.22a9.6 9.6 0 0 0 1.25-2.57 3.97 3.97 0 0 1-2.34-3.62zM14.1 5.86A3.94 3.94 0 0 0 15.04 3a4.02 4.02 0 0 0-2.6 1.34 3.75 3.75 0 0 0-.96 2.76 3.32 3.32 0 0 0 2.62-1.24z"/></svg>',
};
const osName = { android: 'Android', ios: 'iPhone' };
function qrSvg(text) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}
document.getElementById('app-stores').innerHTML = Object.entries(app).map(([os, a]) => {
  const ready = Boolean(a.url);
  const abs = ready ? new URL(a.url, location.origin).href : '';
  return `<article class="store ${ready ? 'is-ready' : 'is-soon'}">
    <div class="store__qr">${ready ? qrSvg(abs) : `<span>${osIcon[os]}<small>QR al publicarse</small></span>`}</div>
    <div class="store__body">
      <p class="store__os">${osIcon[os]}${osName[os]}</p>
      <strong>${ready ? `Descargar en ${a.store}` : `Próximamente en ${a.store}`}</strong>
      ${ready
        ? `<a class="btn" href="${a.url}" ${a.url.endsWith('.apk') ? 'download' : 'target="_blank" rel="noopener"'}>Descargar para ${osName[os]}</a>`
        : `<span class="store__soon">Estamos preparando la versión para ${osName[os]}.</span>`}
    </div>
  </article>`;
}).join('');

// teléfono: se inclina con el cursor y su ruta se dibuja al aparecer
const phoneWrap = document.getElementById('phone-wrap');
phoneWrap.parentElement.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || reducedMotion()) return;
  const r = phoneWrap.getBoundingClientRect();
  phoneWrap.style.setProperty('--ry', ((e.clientX - (r.left + r.width / 2)) / innerWidth * 30).toFixed(2) + 'deg');
  phoneWrap.style.setProperty('--rx', ((e.clientY - (r.top + r.height / 2)) / innerHeight * -20).toFixed(2) + 'deg');
});
new IntersectionObserver(([e], io) => {
  if (!e.isIntersecting) return;
  io.disconnect();
  phoneWrap.classList.add('is-in');
  const km = document.getElementById('phone-km');
  km.textContent = '3.2';
  countUp(km, 2400);
}, { threshold: .4 }).observe(phoneWrap);

if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ block: 'start' }), 150);
