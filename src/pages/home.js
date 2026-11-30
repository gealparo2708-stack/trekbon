import { mountLayout, stages, reducedMotion, observeReveal } from '../site/layout.js';
import { createSequence } from '../scenes/sequence.js';
import { falls } from '../site/data.js';
import '../styles/home.css';

mountLayout();

// ---------- Portada: video real por fotogramas (scroll + cursor) ----------
const hero = document.getElementById('hero');
const canvas = hero.querySelector('.hero__canvas');
const depthValue = hero.querySelector('.hero__depth-value b');
const depthBar = hero.querySelector('.hero__depth-bar i');
const reduced = reducedMotion();
let seq, nudge = 0;

const heroProgress = () => {
  const r = hero.getBoundingClientRect();
  return Math.min(1, Math.max(0, -r.top / Math.max(1, hero.offsetHeight - innerHeight)));
};
function update() {
  const p = heroProgress();
  hero.style.setProperty('--p', p.toFixed(4));
  depthValue.textContent = Math.round(p * 771);
  depthBar.style.transform = `scaleY(${p})`;
  // el scroll manda; el cursor empuja la caída unos fotogramas hacia adelante o atrás
  seq?.setProgress(p * .9 + nudge * .1);
}
addEventListener('scroll', update, { passive: true });
update();

seq = createSequence(canvas, {
  path: '/seq/descenso', count: 120,
  onReady: () => { hero.classList.add('is-live'); update(); },
});
if (!reduced) {
  new IntersectionObserver(([e]) => (e.isIntersecting ? seq.start() : seq.stop())).observe(hero);
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const x = e.clientX / innerWidth, y = e.clientY / innerHeight;
    nudge = y;
    hero.style.setProperty('--mx', (x - .5).toFixed(3));
    hero.style.setProperty('--my', (y - .5).toFixed(3));
    hero.style.setProperty('--lx', (x * 100).toFixed(1) + '%');
    hero.style.setProperty('--ly', (y * 100).toFixed(1) + '%');
    update();
  });
  hero.addEventListener('pointerleave', () => { nudge = 0; ['--mx', '--my'].forEach((k) => hero.style.setProperty(k, 0)); update(); });
}
// sin fotogramas a los 8 s: foto fija
setTimeout(() => { if (!hero.classList.contains('is-live')) { canvas.hidden = true; hero.querySelector('.hero__fallback').hidden = false; hero.classList.add('is-live'); } }, 8000);

// ---------- Etapas con vista previa que sigue al cursor ----------
const list = document.getElementById('stage-list');
const stageText = {
  inicio: 'Estás aquí. Un descenso por la catarata, cuadro a cuadro.',
  cataratas: 'Gocta, Yumbilla, Chinata y Pabellón: altura, acceso y dificultad.',
  mapa: 'La provincia en relieve. Gira, acerca y toca cada catarata.',
  naturaleza: 'Aves, mamíferos y orquídeas registrados cerca de los senderos.',
  planifica: 'Un día tipo, lista de equipo y respuestas antes de salir.',
};
list.innerHTML = stages.map((s, i) => `<li data-reveal style="--d:${i * .06}s"><a href="${s.href}" data-img="${s.img}">
  <span class="stage-num">${String(i + 1).padStart(2, '0')}</span><strong>${s.label}</strong><span class="stage-text">${stageText[s.id]}</span>
  <span class="stage-go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></li>`).join('');
observeReveal(list);
const preview = document.querySelector('.stage-preview');
const previewImg = preview.querySelector('img');
let px = 0, py = 0, tx = 0, ty = 0, pRaf = 0;
const follow = () => { px += (tx - px) * .14; py += (ty - py) * .14; preview.style.transform = `translate(${px}px, ${py}px) translate(-50%, -50%) rotate(${(tx - px) * .03}deg)`; pRaf = Math.abs(tx - px) + Math.abs(ty - py) > .5 ? requestAnimationFrame(follow) : 0; };
list.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; if (!pRaf) pRaf = requestAnimationFrame(follow); });
list.querySelectorAll('a').forEach((a) => {
  a.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; previewImg.src = a.dataset.img; preview.classList.add('is-on'); });
  a.addEventListener('pointerleave', () => preview.classList.remove('is-on'));
});

// ---------- Mazo de fotos ----------
const deck = document.getElementById('deck');
const heights = { gocta: '771 m', yumbilla: '895 m', chinata: 'San Carlos', pabellon: 'En ruta a Yumbilla' };
deck.innerHTML = falls.map((f, i) => `<figure class="deck-card" data-i="${i}"><img src="${f.img}" alt="Catarata ${f.name}" loading="lazy"><figcaption>${f.name}<small>${f.credit}</small></figcaption></figure>`).join('');
let order = falls.map((_, i) => i);
function layout() {
  order.forEach((idx, pos) => {
    const card = deck.children[idx];
    card.style.setProperty('--pos', pos);
    card.style.zIndex = falls.length - pos;
    card.setAttribute('aria-hidden', String(pos !== 0));
  });
  const f = falls[order[0]];
  document.getElementById('deck-current').textContent = f.name;
  document.getElementById('deck-meta').textContent = `${f.district} · ${heights[f.id]}`;
}
function nextCard() {
  const top = deck.children[order[0]];
  top.classList.add('is-leaving');
  setTimeout(() => { top.classList.remove('is-leaving'); order.push(order.shift()); layout(); }, reducedMotion() ? 0 : 380);
}
document.getElementById('deck-next').onclick = nextCard;
deck.addEventListener('click', nextCard);
deck.addEventListener('pointermove', (e) => {
  const r = deck.getBoundingClientRect();
  deck.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -10 + 'deg');
  deck.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg');
});
deck.addEventListener('pointerleave', () => { deck.style.removeProperty('--rx'); deck.style.removeProperty('--ry'); });
layout();
