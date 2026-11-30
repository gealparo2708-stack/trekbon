import { mountLayout, reducedMotion, arrow } from '../site/layout.js';
import { species } from '../site/data.js';
import '../styles/naturaleza.css';

mountLayout();

const grid = document.getElementById('species-grid');
const sheet = document.getElementById('species-sheet');
document.getElementById('count-fauna').textContent = species.filter((s) => s.kind === 'fauna').length;
document.getElementById('count-flora').textContent = species.filter((s) => s.kind === 'flora').length;

grid.innerHTML = species.map((s, i) => `
  <button class="sp" data-kind="${s.kind}" data-i="${i}" style="--d:${(i % 4) * .06}s">
    <img src="/img/${s.img}.webp" alt="" loading="lazy">
    <span class="sp__kind">${s.kind === 'fauna' ? 'Fauna' : 'Flora'}</span>
    <span class="sp__body"><b>${s.name}</b><i>${s.latin}</i></span>
  </button>`).join('');

// filtro con transición FLIP para que el cambio se vea, no solo ocurra
const filters = document.querySelectorAll('.filters button');
filters.forEach((btn) => btn.addEventListener('click', () => {
  filters.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
  const f = btn.dataset.f;
  const cards = [...grid.children];
  const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
  cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.kind !== f; });
  if (reducedMotion()) return;
  cards.filter((c) => !c.hidden).forEach((c) => {
    const a = first.get(c), b = c.getBoundingClientRect();
    if (!a.width) { c.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' }); return; }
    c.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
}));

grid.addEventListener('click', (e) => {
  const card = e.target.closest('.sp'); if (!card) return;
  const s = species[card.dataset.i];
  sheet.innerHTML = `<button class="sheet__close" aria-label="Cerrar">×</button>
    <div class="ss"><figure><img src="/img/${s.img}.webp" alt="${s.name}"><figcaption>${s.credit}</figcaption></figure>
    <div class="ss__body"><span class="sp__kind">${s.kind === 'fauna' ? 'Fauna' : 'Flora'}</span>
      <h2 id="sheet-title">${s.name}</h2><p class="ss__latin">${s.latin}</p><p>${s.text}</p>
      <div class="ss__tip"><b>Al observar</b><p>${s.tip}</p></div>
      <a class="fall-link" href="${s.source}" target="_blank" rel="noopener">Fuente del registro ${arrow}</a></div></div>`;
  sheet.querySelector('.sheet__close').onclick = () => sheet.close();
  sheet.showModal();
});
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });

// ---------- compromisos ----------
const pledges = [
  'Camino solo por el sendero marcado.',
  'Me llevo toda mi basura de vuelta.',
  'Observo sin flash, sin ruido y a distancia.',
  'No recolecto plantas, flores ni animales.',
  'Contrato guías y servicios de la comunidad.',
];
const KEY = 'trekbon-pledge';
let state = [];
try { state = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
const list = document.getElementById('pledge-list');
list.innerHTML = pledges.map((p, i) => `<li><label><input type="checkbox" data-i="${i}" ${state[i] ? 'checked' : ''}><span class="pl-box" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></span>${p}</label></li>`).join('');
const badge = document.getElementById('pledge-badge');
function update() {
  state = [...list.querySelectorAll('input')].map((x) => x.checked);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  const n = state.filter(Boolean).length;
  document.getElementById('pledge-status').textContent = n === 5 ? 'Sello TREKBON obtenido' : `${n} de 5`;
  document.getElementById('pledge-msg').textContent = n === 5 ? 'Gracias. Comparte el bosque como lo encontraste.' : 'Marca los compromisos para obtener tu sello.';
  badge.style.setProperty('--n', n / 5);
  badge.classList.toggle('is-done', n === 5);
}
list.addEventListener('change', update);
update();
