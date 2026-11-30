// Cabecera, pie y "siguiente etapa" compartidos. Cada página es una etapa del trek.
import '../styles/base.css';
import { mountAssistant } from './assistant.js';

export const stages = [
  { id: 'inicio', href: '/', label: 'Inicio', img: '/img/hero.webp' },
  { id: 'cataratas', href: '/cataratas.html', label: 'Cataratas', img: '/img/gocta-panoramica.webp' },
  { id: 'mapa', href: '/mapa.html', label: 'Mapa 3D', img: '/img/gocta-bosque.webp' },
  { id: 'naturaleza', href: '/naturaleza.html', label: 'Naturaleza', img: '/img/gallito.webp' },
  { id: 'planifica', href: '/planifica.html', label: 'Planifica', img: '/img/portal.webp' },
];

export const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const lock = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3"/></svg>';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountLayout() {
  const current = document.body.dataset.page;
  const index = stages.findIndex((s) => s.id === current);

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="/" aria-label="TREKBON, ir al inicio"><img src="/brand/trekbon-mark-96.webp" width="44" height="44" alt=""><b>TREK<span>BON</span></b></a>
    <nav class="nav" id="site-nav" aria-label="Etapas del sitio">
      ${stages.map((s, i) => `<a href="${s.href}" ${s.id === current ? 'aria-current="page"' : ''}><span class="nav-step">${String(i + 1).padStart(2, '0')}</span>${s.label}</a>`).join('')}
      <a class="nav-admin" href="/admin/index.html">Acceso administrador</a>
    </nav>
    <a class="header-cta" href="/admin/index.html">${lock}Administrador</a>
    <button class="menu-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="Abrir menú"><span></span><span></span><span></span></button>
  </div>`;
  document.body.prepend(header);
  const skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Saltar al contenido';
  document.body.prepend(skip);

  const toggle = header.querySelector('.menu-toggle');
  toggle.onclick = () => {
    const open = document.body.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  // Cabecera: se vuelve sólida al bajar y se oculta mientras bajas rápido.
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
    if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Siguiente etapa
  const main = document.querySelector('main');
  const next = stages[(index + 1) % stages.length];
  const link = document.createElement('a');
  link.className = 'next-stage';
  link.href = next.href;
  link.innerHTML = `<div class="next-stage__img" aria-hidden="true"><img src="${next.img}" alt="" loading="lazy"></div>
    <div class="wrap"><span class="ns-num">${String(((index + 1) % stages.length) + 1).padStart(2, '0')}</span>
    <div><small>${index === stages.length - 1 ? 'Vuelve al principio' : 'Siguiente etapa del recorrido'}</small><strong>${next.label}</strong></div>
    <span class="ns-arrow">${arrow}</span></div>`;
  main.after(link);

  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `<div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand"><img src="/brand/trekbon-logo-192.webp" width="88" height="88" alt="Logo de TREKBON"><p>Rutas, cataratas y bosque de neblina en la provincia de Bongará, Amazonas, Perú.</p></div>
      <div><h4>Recorrido</h4><ul>${stages.map((s) => `<li><a href="${s.href}">${s.label}</a></li>`).join('')}</ul></div>
      <div><h4>Destinos</h4><ul><li><a href="/cataratas.html#gocta">Gocta</a></li><li><a href="/cataratas.html#yumbilla">Yumbilla</a></li><li><a href="/cataratas.html#chinata">Chinata</a></li><li><a href="/mapa.html">Pabellón</a></li></ul></div>
      <div><h4>Equipo</h4><ul><li><a href="/planifica.html#app">Descargar la app</a></li><li><a href="/admin/index.html">Panel administrador</a></li><li><a href="https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=2191" rel="noopener">Inventario MINCETUR</a></li></ul></div>
    </div>
    <div class="footer-word metal" aria-hidden="true">TREKBON</div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} TREKBON · Bongará, Amazonas</span><span>Fotografías con licencia Creative Commons; créditos en cada ficha.</span><button type="button" data-top>Volver arriba</button></div>
  </div>`;
  link.after(footer);
  footer.querySelector('[data-top]').onclick = () => scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });

  observeReveal();
  mountAssistant();
}

export function observeReveal(root = document) {
  const items = root.querySelectorAll('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window) || reducedMotion()) { items.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => io.observe(el));
}

// Carga Three.js solo cuando el lienzo se acerca a la pantalla.
export function whenNear(el, cb, margin = '300px') {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); cb(); }
  }, { rootMargin: margin });
  io.observe(el);
}

export function webglAvailable() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

// Contador: anima cada número del texto desde 0 hasta su valor ("771 m", "5–6 h").
const NUM = /\d+(?:[.,]\d+)?/g;
export function countUp(el, duration = 1600) {
  const text = el.dataset.countText || (el.dataset.countText = el.textContent);
  const nums = text.match(NUM);
  if (!nums || reducedMotion()) { el.textContent = text; return; }
  const t0 = performance.now();
  const step = (now) => {
    const k = 1 - Math.pow(1 - Math.min(1, (now - t0) / duration), 4);
    let i = 0;
    el.textContent = text.replace(NUM, () => {
      const raw = nums[i++];
      const dec = (raw.split(/[.,]/)[1] || '').length;
      return (parseFloat(raw.replace(',', '.')) * k).toFixed(dec);
    });
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
export function observeCount(root = document) {
  const items = [...root.querySelectorAll('[data-count]')].filter((el) => /\d/.test(el.textContent));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { countUp(e.target, +e.target.dataset.count || 1600); io.unobserve(e.target); }
  }, { threshold: .5 });
  items.forEach((el) => {
    el.dataset.countText = el.textContent;
    if (!reducedMotion()) el.textContent = el.textContent.replace(NUM, '0');
    io.observe(el);
  });
}
