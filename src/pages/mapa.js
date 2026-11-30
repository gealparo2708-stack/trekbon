import { mountLayout, reducedMotion, webglAvailable, arrow } from '../site/layout.js';
import { falls } from '../site/data.js';
import geo from '../bongara.json';
import '../styles/mapa.css';

mountLayout();

const canvas = document.querySelector('.map-canvas');
const list = document.getElementById('map-list');
const card = document.getElementById('map-card');
const labelsRoot = document.querySelector('.map-labels');
let map;

list.innerHTML = falls.map((f) => `<button role="listitem" data-id="${f.id}"><img src="${f.img}" alt="" loading="lazy"><span><b>${f.name}</b><small>${f.district}</small></span></button>`).join('');
labelsRoot.innerHTML = falls.map((f) => `<span class="map-label" data-id="${f.id}">${f.name}</span>`).join('');

function select(id, fromMap = false) {
  const f = falls.find((x) => x.id === id);
  if (!f) return;
  list.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
  labelsRoot.querySelectorAll('.map-label').forEach((l) => l.classList.toggle('is-active', l.dataset.id === id));
  card.hidden = false;
  card.innerHTML = `<img src="${f.img}" alt="Catarata ${f.name}"><div><h2>${f.name}</h2><p class="muted">${f.line}</p>
    <dl>${f.facts.slice(0, 2).map(([v, l]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}<div><dt>coordenadas</dt><dd>${Math.abs(f.lat).toFixed(3)}° S, ${Math.abs(f.lon).toFixed(3)}° O</dd></div></dl>
    <a class="btn" href="/cataratas.html#${f.id}">Ver ficha completa ${arrow}</a></div>`;
  card.animate?.([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: reducedMotion() ? 0 : 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
  if (!fromMap) map?.focus(id);
  history.replaceState(null, '', '#' + id);
}
list.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) select(b.dataset.id); });
document.getElementById('map-reset').onclick = () => {
  map?.reset(); card.hidden = true; history.replaceState(null, '', location.pathname);
  list.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  labelsRoot.querySelectorAll('.map-label').forEach((l) => l.classList.remove('is-active'));
};

if (webglAvailable()) {
  import('../scenes/map3d.js').then(({ createMap }) => {
    map = createMap(canvas, { boundary: geo.boundary, points: falls, reduced: reducedMotion(), onSelect: (id) => select(id, true), onWheelHint: showHint });
    document.getElementById('zoom-in').onclick = () => map.zoom(.8);
    document.getElementById('zoom-out').onclick = () => map.zoom(1.25);
    labelsRoot.querySelectorAll('.map-label').forEach((el) => map.attachLabel(el.dataset.id, el));
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? map.start() : map.stop()));
    io.observe(canvas);
    const initial = location.hash.slice(1);
    if (falls.some((f) => f.id === initial)) setTimeout(() => select(initial), 400);
  });
} else {
  canvas.replaceWith(Object.assign(document.createElement('img'), { src: '/admin/assets/bongara-satelitee.webp', alt: 'Vista satelital de Bongará', className: 'map-canvas' }));
}

// ---------- distancias (haversine sobre las coordenadas publicadas) ----------
const km = (a, b) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const picker = document.getElementById('dist-picker');
const board = document.getElementById('dist-board');
picker.innerHTML = falls.map((f, i) => `<button role="radio" aria-checked="${i === 0}" data-id="${f.id}">${f.name}</button>`).join('');
function drawDistances(id) {
  const from = falls.find((f) => f.id === id);
  const rows = falls.filter((f) => f.id !== id).map((f) => ({ f, d: km(from, f) })).sort((a, b) => a.d - b.d);
  const maxD = 15;
  board.innerHTML = `<p class="dist-from">Desde <b>${from.name}</b></p>` + rows.map(({ f, d }, i) => `
    <div class="dist-row" style="--w:${Math.min(1, d / maxD)};--i:${i}">
      <span class="dist-name">${f.name}<small>${f.district}</small></span>
      <span class="dist-track"><i></i></span>
      <span class="dist-km">${d.toFixed(1)} km</span>
    </div>`).join('') + `<p class="dist-scale"><span>0 km</span><span>${maxD} km</span></p>`;
}
picker.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  picker.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  drawDistances(b.dataset.id);
});
drawDistances(falls[0].id);

// aviso breve: la rueda desplaza la página, Ctrl + rueda acerca
const hint = document.getElementById('map-hint');
let hintTimer = 0, hintShown = 0;
function showHint() {
  if (hintShown > 2) return;
  if (!hint.classList.contains('is-on')) hintShown++;
  hint.classList.add('is-on');
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => hint.classList.remove('is-on'), 1600);
}
document.querySelector('.map-canvas').addEventListener('touchstart', (e) => { if (e.touches.length === 1) showHint(); }, { passive: true });
