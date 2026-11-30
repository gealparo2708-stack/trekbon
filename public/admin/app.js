/* TREKBON · Centro de mando
   La capa de datos (api, refresco de sesión, /tables, /upload, /media) es la misma del panel anterior:
   solo cambia la interfaz. No modificar rutas ni formatos sin revisar backend/worker.mjs. */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app'), editor = $('#editor');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = (n) => Number(n).toLocaleString('es-PE');
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let user = null, schema = {}, groups = [], page = 'overview', query = '', status = 'Todos', view = 'table',
  rows = [], total = 0, offset = 0, toastTimer, requestId = 0, timer, refreshPromise, records = null, unavailable = [];
const filters = { days: 'all', group: 'all', status: 'all' };

const states = ['borrador', 'revision', 'publicado', 'archivado'];
const stateLabel = { borrador: 'Borrador', revision: 'Revisión', publicado: 'Publicado', archivado: 'Archivado' };

// ---------- iconos ----------
const paths = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  water: 'M7 3v10c0 5-4 5-4 8M12 3v12c0 3 3 3 3 6M17 3v7c0 4 4 4 4 9',
  route: 'M4 5h4v4H4zM6 9v6c0 5 12 5 12 0V7M16 3h4v4h-4z',
  folder: 'M3 6h7l2 3h9v11H3z',
  globe: 'M12 2a10 10 0 1 0 .01 0M2 12h20M12 2c-5 6-5 14 0 20M12 2c5 6 5 14 0 20',
  bell: 'M5 17h14l-2-4V8a5 5 0 0 0-10 0v5zM10 21h4',
  pin: 'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13zM12 6a3 3 0 1 0 .01 0',
  users: 'M9 3a4 4 0 1 0 .01 0M2 22v-4a7 7 0 0 1 14 0v4M17 4a4 4 0 0 1 0 8M19 15c3 1 3 4 3 7',
  leaf: 'M5 21c0-9 5-15 16-17-1 11-7 16-16 17zM5 21l8-8',
  clock: 'M12 2a10 10 0 1 0 .01 0M12 6v6l4 3',
  layers: 'M12 3 2 8l10 5 10-5zM2 13l10 5 10-5M2 17l10 5 10-5',
  image: 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15 8a1.5 1.5 0 1 0 .01 0',
  cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z',
  text: 'M4 6h16M4 12h10M4 18h16',
  search: 'M11 4a7 7 0 1 0 .01 0M21 21l-5-5',
  sun: 'M12 7a5 5 0 1 0 .01 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',
  refresh: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
  plus: 'M12 5v14M5 12h14',
  out: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10',
  menu: 'M4 6h16M4 12h16M4 18h16',
  dock: 'M3 4h18v16H3zM3 9h18',
  sidebar: 'M3 4h18v16H3zM9 4v16',
  collapse: 'M4 6h16M4 12h10M4 18h16M18 9l-3 3 3 3',
  expand: 'M4 6h16M4 12h10M4 18h16M15 9l3 3-3 3',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  download: 'M12 3v12M7 10l5 5 5-5M4 21h16',
  upload: 'M12 21V9M7 14l5-5 5 5M4 3h16',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 .01 0',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  board: 'M3 4h5v16H3zM10 4h5v10h-5zM17 4h4v13h-4z',
  site: 'M7 17 17 7M8 7h9v9',
  shield: 'M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n] || paths.folder}"/></svg>`;
const groupIcon = { cataratas: 'water', rutas: 'route', puntos_interes: 'pin', especies: 'leaf', capas_geograficas: 'layers', panoramas_360: 'globe', experiencias_ra: 'eye', activos_multimedia: 'image', idiomas: 'text', servicios_ofrecidos: 'users', observaciones_clima: 'cloud', alertas: 'bell', contenido_web: 'site', itinerarios: 'route', preguntas_frecuentes: 'text', paquetes_offline: 'download', organizaciones: 'users', perfiles: 'users', auditoria_administrativa: 'shield' };
const primary = ['cataratas', 'rutas', 'puntos_interes', 'especies', 'capas_geograficas', 'panoramas_360', 'experiencias_ra', 'activos_multimedia', 'idiomas', 'servicios_ofrecidos', 'observaciones_clima', 'alertas', 'contenido_web', 'itinerarios', 'preguntas_frecuentes', 'paquetes_offline', 'organizaciones', 'perfiles', 'auditoria_administrativa'];

// ---------- tema ----------
try { document.documentElement.dataset.theme = localStorage.getItem('trekbon-admin-theme') || 'dark'; } catch { document.documentElement.dataset.theme = 'dark'; }
function toggleTheme(e) {
  // barrido suave: el tema nuevo entra como una escoba desde el botón hacia el otro lado
  const btn = e?.currentTarget?.getBoundingClientRect?.();
  const fromRight = btn ? btn.left + btn.width / 2 > innerWidth / 2 : true;
  document.documentElement.dataset.sweep = fromRight ? 'left' : 'right';
  const apply = () => {
    document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('trekbon-admin-theme', document.documentElement.dataset.theme); } catch {}
    const t = $('#theme'); if (t) t.innerHTML = icon(document.documentElement.dataset.theme === 'light' ? 'moon' : 'sun');
  };
  if (document.startViewTransition && !reducedMotion()) document.startViewTransition(apply); else apply();
}

// ---------- disposición del menú: lateral, compacto o superior ----------
const navModes = ['full', 'mini', 'top'];
try { document.documentElement.dataset.nav = navModes.includes(localStorage.getItem('trekbon-admin-nav')) ? localStorage.getItem('trekbon-admin-nav') : 'full'; } catch { document.documentElement.dataset.nav = 'full'; }
function setNav(mode) {
  const apply = () => {
    document.documentElement.dataset.nav = mode;
    try { localStorage.setItem('trekbon-admin-nav', mode); } catch {}
    syncNavButtons();
  };
  if (document.startViewTransition && !reducedMotion()) {
    document.documentElement.dataset.sweep = 'none';
    document.startViewTransition(apply);
  } else apply();
}
function syncNavButtons() {
  const mode = document.documentElement.dataset.nav;
  const c = $('#collapse'), d = $('#dock');
  if (c) {
    const mini = mode === 'mini';
    c.innerHTML = icon(mini ? 'expand' : 'collapse');
    c.setAttribute('aria-label', mini ? 'Extender menú' : 'Acoplar menú');
    c.title = mini ? 'Extender menú' : 'Acoplar menú';
    c.setAttribute('aria-pressed', String(mini));
  }
  if (d) {
    const top = mode === 'top';
    d.innerHTML = icon(top ? 'sidebar' : 'dock');
    d.setAttribute('aria-label', top ? 'Llevar menú al costado' : 'Llevar menú arriba');
    d.title = top ? 'Llevar menú al costado' : 'Llevar menú arriba';
  }
}

// ---------- utilidades ----------
function toast(message, kind = 'ok') {
  clearTimeout(toastTimer);
  const t = $('#toast');
  t.dataset.kind = kind;
  t.innerHTML = `${icon(kind === 'error' ? 'bell' : 'shield')}<span>${esc(message)}</span>`;
  t.classList.add('visible');
  toastTimer = setTimeout(() => t.classList.remove('visible'), 5000);
}
function error(message, target = '#error') {
  const el = $(target);
  if (el) { el.textContent = message; el.hidden = false; } else toast(message, 'error');
}
const label = (s) => s.replaceAll('_', ' ').replace(/^./, (x) => x.toUpperCase());
const badge = (s) => `<span class="pill pill--${esc(s || 'none')}">${esc(stateLabel[s] || s || 'Sin estado')}</span>`;
const recordName = (r) => r.nombre || r.titulo || r.nombre_visible || r.nombre_comun || r.nombre_cientifico || r.nombre_publico || r.clave || r.codigo || r.id || 'Registro';
const title = () => (page === 'overview' ? 'Vista general' : schema[page]?.label || 'Administración');
const isActive = (id) => id === page || (schema[id] && schema[page]?.group === schema[id].group);

// ---------- API (sin cambios de contrato) ----------
async function api(path, method = 'GET', body, retry = true) {
  const response = await fetch('/api/bongara' + path, {
    method, credentials: 'same-origin',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 401 && retry && !path.startsWith('/auth/')) {
    if (!refreshPromise) refreshPromise = api('/auth/refresh', 'POST', {}, false).finally(() => { refreshPromise = null; });
    try { await refreshPromise; return api(path, method, body, false); }
    catch (e) { if (e.status === 401 && user) login('Tu sesión terminó. Inicia sesión nuevamente.'); throw e; }
  }
  let result;
  try { result = await response.json(); } catch { throw Error('La API no está disponible. Inicia el servidor backend o revisa su ruta.'); }
  if (!response.ok) { const e = new Error(result.error || 'No se pudo completar la operación.'); e.status = response.status; throw e; }
  return result;
}

// ---------- acceso ----------
function login(message = '') {
  user = null; records = null; ++requestId;
  if (editor.open) editor.close();
  document.body.className = 'is-login';
  app.innerHTML = `
  <main class="access">
    <section class="access__art" aria-hidden="true">
      <svg class="access__topo" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 14 }, (_, i) => `<path d="M${-40 + i * 6} ${80 + i * 34} C ${140 + i * 8} ${10 + i * 40}, ${300 - i * 4} ${180 + i * 30}, ${640} ${60 + i * 38}" />`).join('')}</svg>
      <div class="access__orb"><span class="access__ring"></span><img src="/brand/trekbon-logo-512.webp" alt=""></div>
      <div class="access__caption"><b>TREKBON</b><span>Centro de mando de Bongará</span></div>
    </section>
    <section class="access__form" aria-labelledby="login-title">
      <a class="access__back" href="/">${icon('site')} Volver al sitio</a>
      <div class="access__inner">
        <img class="access__mark" src="/brand/trekbon-mark-96.webp" alt="" width="56" height="56">
        <h1 id="login-title">Inicia sesión</h1>
        <p class="access__sub">Usa la cuenta de personal que te asignó el responsable del proyecto.</p>
        <form id="login" novalidate>
          <label class="field"><span>Correo electrónico</span><input name="email" type="email" autocomplete="username" autocapitalize="none" placeholder="nombre@correo.com" required></label>
          <label class="field"><span>Contraseña</span><span class="field__pw"><input id="pw" name="password" type="password" autocomplete="current-password" placeholder="Tu contraseña" required><button type="button" class="field__eye" aria-label="Mostrar contraseña" aria-controls="pw">${icon('eye')}</button></span></label>
          <p role="alert" id="login-error" class="form-error" ${message ? '' : 'hidden'}>${esc(message)}</p>
          <button type="submit" class="btn btn--primary btn--block"><span>Entrar al panel</span>${icon('arrow')}</button>
        </form>
        <p class="access__note">${icon('shield')} Conexión protegida. Las sesiones usan cookies seguras del servidor.</p>
      </div>
    </section>
  </main>`;
  const form = $('#login'), submit = form.querySelector('[type=submit]'), eye = form.querySelector('.field__eye');
  eye.onclick = () => { const p = form.elements.password, show = p.type === 'password'; p.type = show ? 'text' : 'password'; eye.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña'); eye.classList.toggle('is-on', show); };
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    if (!form.reportValidity()) return;
    submit.disabled = true; submit.firstElementChild.textContent = 'Ingresando…'; $('#login-error').hidden = true;
    const values = Object.fromEntries(new FormData(form));
    try { await api('/auth/login', 'POST', values); markTabSession(); await initialize(); }
    catch (err) { error(err.message, '#login-error'); form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake'); }
    finally { values.password = ''; submit.disabled = false; if (submit.firstElementChild) submit.firstElementChild.textContent = 'Entrar al panel'; }
  };
}
async function logout() {
  clearTabSession();
  try { await api('/auth/logout', 'POST', {}); login(); } catch (e) { error('No se pudo cerrar la sesión en el servidor. ' + e.message); }
}
async function initialize() {
  const result = await api('/catalog');
  user = result.user;
  schema = Object.fromEntries(result.tables.map((t) => [t.name, t]));
  const seen = new Set();
  groups = primary.filter((k) => schema[k]).filter((k) => { const g = schema[k].group; if (seen.has(g)) return false; seen.add(g); return true; }).map((k) => ({ id: k, label: schema[k].group, icon: groupIcon[k] || 'folder' }));
  document.body.className = '';
  render();
}
function navigate(id) {
  if (id === 'recursos') id = 'activos_multimedia';
  page = id; offset = 0; query = ''; status = 'Todos';
  document.body.classList.remove('nav-open');
  render(); scrollTo(0, 0);
}

// ---------- estructura ----------
function render() {
  if (!user) return;
  const initials = esc(user.email.slice(0, 2).toUpperCase());
  const navItems = [{ id: 'overview', label: 'Vista general', icon: 'grid' }, ...groups];
  app.innerHTML = `<div class="shell">
    <aside class="side" aria-label="Navegación del panel">
      <a class="side__brand" href="/" aria-label="Ir al sitio TREKBON"><img src="/brand/trekbon-mark-96.webp" alt="" width="40" height="40"><span><b>TREK<i>BON</i></b><small>Centro de mando</small></span></a>
      <button class="side__search" id="open-palette">${icon('search')}<span>Buscar o saltar a…</span><kbd>Ctrl K</kbd></button>
      <nav class="side__nav">
        <small class="side__title">Panel</small>
        ${navItems.map((n, i) => `${i === 1 ? '<small class="side__title">Catálogos</small>' : ''}<button data-nav="${n.id}" title="${esc(n.label)}" class="${isActive(n.id) ? 'active' : ''}" ${isActive(n.id) ? 'aria-current="page"' : ''}>${icon(n.icon)}<span>${esc(n.label)}</span></button>`).join('')}
      </nav>
      <div class="side__foot">
        <div class="side__db"><i></i><span>Base central conectada<small>Supabase · ${user.write ? 'escritura' : 'solo lectura'}</small></span></div>
        <div class="side__user"><span class="avatar">${initials}</span><span class="side__email">${esc(user.email)}<small>${user.write ? 'Administrador' : 'Personal'}</small></span><button id="logout" class="icon-btn" aria-label="Cerrar sesión" title="Cerrar sesión">${icon('out')}</button></div>
      </div>
    </aside>
    <div class="main">
      <header class="top">
        <button class="icon-btn top__menu" id="menu" aria-label="Abrir menú">${icon('menu')}</button>
        <button class="icon-btn top__collapse" id="collapse"></button>
        <div class="crumbs"><span>Centro de mando</span>${icon('arrow')}<strong>${esc(title())}</strong></div>
        <div class="top__actions">
          <button class="icon-btn" id="palette-top" aria-label="Buscar (Ctrl K)">${icon('search')}</button>
          <button class="icon-btn top__dock" id="dock"></button>
          <button class="icon-btn" id="theme" aria-label="Cambiar tema">${icon(document.documentElement.dataset.theme === 'light' ? 'moon' : 'sun')}</button>
          ${schema.alertas ? `<button class="icon-btn" data-nav="alertas" aria-label="Ver alertas">${icon('bell')}</button>` : ''}
          <a class="btn btn--ghost btn--sm" href="/">${icon('site')}<span>Ver sitio</span></a>
        </div>
      </header>
      <div class="content">
        <div class="heading">
          <div><h1>${page === 'overview' ? greeting() : esc(title())}</h1><p>${page === 'overview' ? 'Así está el contenido de TREKBON hoy.' : esc(schema[page]?.group || '') + ' · ' + (user.write && !schema[page]?.readonly ? 'puedes crear y editar registros' : 'solo lectura')}</p></div>
          <div class="heading__actions">${page === 'overview'
            ? `<button class="btn btn--ghost" id="refresh-overview">${icon('refresh')}<span>Actualizar datos</span></button>`
            : `<button class="btn btn--ghost" id="export">${icon('download')}<span>Exportar página</span></button>${schema[page] && user.write && !schema[page].readonly ? `<button class="btn btn--primary" id="new">${icon('plus')}<span>Nuevo registro</span></button>` : ''}`}</div>
        </div>
        <p id="error" class="form-error" hidden role="alert"></p>
        <div id="page"></div>
      </div>
    </div>
  </div><div class="scrim" id="scrim"></div>`;
  app.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => navigate(b.dataset.nav)));
  $('#menu').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  $('#theme').onclick = toggleTheme;
  $('#collapse').onclick = () => setNav(document.documentElement.dataset.nav === 'mini' ? 'full' : 'mini');
  $('#dock').onclick = () => setNav(document.documentElement.dataset.nav === 'top' ? 'full' : 'top');
  syncNavButtons();
  $('#logout').onclick = logout;
  $('#open-palette').onclick = $('#palette-top').onclick = openPalette;
  if ($('#new')) $('#new').onclick = () => edit(null);
  if ($('#export')) $('#export').onclick = download;
  if ($('#refresh-overview')) $('#refresh-overview').onclick = () => { records = null; overview(); };
  page === 'overview' ? overview() : collection();
}
function greeting() {
  const h = new Date().getHours();
  const name = esc(user.email.split('@')[0].split(/[._-]/)[0].replace(/^./, (c) => c.toUpperCase()));
  return `${h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'}, ${name}`;
}

// ---------- panel lateral (editor) ----------
let panelAnim;
function openPanel() {
  panelAnim?.cancel();
  if (!editor.open) editor.showModal();
  if (!reducedMotion()) panelAnim = editor.animate([{ transform: 'translateX(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
}
async function closePanel() {
  panelAnim?.cancel();
  if (!editor.open) return;
  if (!reducedMotion()) { panelAnim = editor.animate([{ opacity: 1 }, { transform: 'translateX(40px)', opacity: 0 }], { duration: 220, easing: 'ease-in' }); try { await panelAnim.finished; } catch { return; } }
  editor.close();
}
editor.addEventListener('cancel', (e) => { e.preventDefault(); closePanel(); });
editor.addEventListener('click', (e) => { if (e.target === editor) closePanel(); });

// ---------- paleta de comandos ----------
const palette = document.createElement('dialog');
palette.className = 'palette';
document.body.append(palette);
function openPalette() {
  if (!user) return;
  const items = [
    { t: 'Vista general', s: 'Panel', run: () => navigate('overview'), i: 'grid' },
    ...Object.values(schema).filter((t) => primary.includes(t.name) || t.group !== 'Reservado').map((t) => ({ t: t.label, s: t.group, run: () => navigate(t.name), i: groupIcon[t.name] || 'folder' })),
    { t: 'Cambiar tema claro / oscuro', s: 'Acción', run: toggleTheme, i: 'sun' },
    { t: 'Menú lateral extendido', s: 'Disposición', run: () => setNav('full'), i: 'sidebar' },
    { t: 'Menú lateral acoplado (solo iconos)', s: 'Disposición', run: () => setNav('mini'), i: 'collapse' },
    { t: 'Menú en la parte superior', s: 'Disposición', run: () => setNav('top'), i: 'dock' },
    { t: 'Ver el sitio público', s: 'Acción', run: () => (location.href = '/'), i: 'site' },
    { t: 'Cerrar sesión', s: 'Acción', run: logout, i: 'out' },
  ];
  palette.innerHTML = `<div class="palette__box"><label class="palette__search">${icon('search')}<input id="pal-q" placeholder="Busca un catálogo o una acción" autocomplete="off" aria-label="Buscar"></label><ul id="pal-list" role="listbox"></ul><p class="palette__hint"><kbd>↑</kbd><kbd>↓</kbd> moverse · <kbd>Enter</kbd> abrir · <kbd>Esc</kbd> cerrar</p></div>`;
  let sel = 0, shown = items;
  const list = $('#pal-list', palette), q = $('#pal-q', palette);
  const draw = () => {
    const n = q.value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    shown = items.filter((it) => (it.t + ' ' + it.s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').includes(n)).slice(0, 12);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = shown.length ? shown.map((it, i) => `<li role="option" aria-selected="${i === sel}" data-i="${i}">${icon(it.i)}<span>${esc(it.t)}</span><small>${esc(it.s)}</small></li>`).join('') : '<li class="palette__empty">Sin resultados. Prueba con otra palabra.</li>';
  };
  q.oninput = () => { sel = 0; draw(); };
  q.onkeydown = (e) => {
    if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
    if (e.key === 'Enter' && shown[sel]) { palette.close(); shown[sel].run(); }
  };
  list.onclick = (e) => { const li = e.target.closest('[data-i]'); if (li) { palette.close(); shown[li.dataset.i].run(); } };
  palette.onclick = (e) => { if (e.target === palette) palette.close(); };
  draw(); palette.showModal(); q.focus();
}
addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.open ? palette.close() : openPalette(); } });

// =====================================================================
// VISTA GENERAL
// =====================================================================
const areas = {
  territorio: ['Territorio', '#1a9fae'],
  comunidad: ['Comunidad', '#c08410'],
  digital: ['Contenido digital', '#8a6cf0'],
  biodiversidad: ['Biodiversidad', '#e0567a'],
};
const analyticsTables = {
  perfiles: ['Usuarios', 'comunidad'], cataratas: ['Cataratas', 'territorio'], rutas: ['Rutas', 'territorio'],
  especies: ['Especies', 'biodiversidad'], puntos_interes: ['Puntos turísticos', 'territorio'], servicios_ofrecidos: ['Servicios', 'comunidad'],
  alertas: ['Alertas', 'territorio'], panoramas_360: ['Panoramas 360°', 'digital'], experiencias_ra: ['Experiencias RA', 'digital'],
  activos_multimedia: ['Multimedia', 'digital'], contenido_web: ['Contenido web', 'digital'], preguntas_frecuentes: ['Preguntas frecuentes', 'digital'],
};
const stateColors = { borrador: ['Borrador', '#c08410'], revision: ['Revisión', '#8a6cf0'], publicado: ['Publicado', '#1f9e5a'], archivado: ['Archivado', '#6f8590'], sin_estado: ['Sin estado', '#3d5a66'] };
const DAY = 86400000;
const dayOf = (date) => { const t = Date.parse(date); return Number.isFinite(t) ? Math.floor((t - 5 * 3600000) / DAY) : null; };
const dayLabel = (d) => new Date(d * DAY + 5 * 3600000).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' });

function readWaterPoint(value) {
  if (!value) return null;
  let p;
  if (typeof value === 'object' && value.type === 'Point') p = value.coordinates;
  else if (typeof value === 'string') {
    const s = value.trim();
    if (s.startsWith('{')) { try { return readWaterPoint(JSON.parse(s)); } catch { return null; } }
    const wkt = s.match(/^(?:SRID=4326;)?POINT\s*\(\s*([-+\d.eE]+)\s+([-+\d.eE]+)\s*\)$/i);
    if (wkt) p = [Number(wkt[1]), Number(wkt[2])];
    else {
      const hex = s.replace(/^\\x/i, '');
      if (!/^(?:[0-9a-f]{2}){21,25}$/i.test(hex)) return null;
      const bytes = Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16)), view = new DataView(bytes.buffer);
      if (bytes[0] > 1) return null;
      const le = bytes[0] === 1, type = view.getUint32(1, le), srid = type === 0x20000001;
      if ((type !== 1 && !srid) || bytes.length !== (srid ? 25 : 21) || (srid && view.getUint32(5, le) !== 4326)) return null;
      const o = srid ? 9 : 5;
      p = [view.getFloat64(o, le), view.getFloat64(o + 8, le)];
    }
  }
  return Array.isArray(p) && p.length >= 2 && p.slice(0, 2).every(Number.isFinite) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90 ? p.slice(0, 2) : null;
}

async function loadRecords(current) {
  const out = [], failed = [];
  const queue = Object.keys(analyticsTables).filter((k) => schema[k]);
  const progress = $('#load-progress');
  const totalTables = queue.length;
  async function worker() {
    while (queue.length && current()) {
      const key = queue.shift(), chunk = [];
      try {
        let off = 0, tot;
        do {
          const result = await api('/tables/' + key + '?offset=' + off);
          if (!current()) return;
          tot = result.total;
          for (const row of result.rows) chunk.push({
            table: key,
            name: recordName(row),
            kind: key === 'especies' ? ({ fauna: 'Fauna', flora: 'Flora', hongo: 'Hongos' }[row.tipo] || 'Otras especies') : analyticsTables[key][0],
            group: analyticsTables[key][1],
            day: dayOf(row.creado_en),
            created: row.creado_en,
            state: row.estado || 'sin_estado',
            ...(key === 'rutas' ? { difficulty: row.dificultad } : {}),
            ...(key === 'cataratas' ? { point: readWaterPoint(row.ubicacion) } : {}),
          });
          off += result.rows.length;
          if (!result.rows.length && off < tot) throw Error('Página incompleta');
        } while (off < tot);
        out.push(...chunk);
      } catch { failed.push(key); }
      if (progress) progress.style.setProperty('--v', 1 - queue.length / totalTables);
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  return { out, failed };
}

async function overview() {
  const generation = ++requestId;
  const current = () => generation === requestId && page === 'overview' && user;
  const root = $('#page');
  if (!records) {
    root.innerHTML = `<div class="loading-board"><div class="load-bar" id="load-progress"><i></i></div><p>Consultando los catálogos de Bongará…</p>
      <div class="skeleton-grid">${'<div class="sk"></div>'.repeat(10)}</div></div>`;
    const { out, failed } = await loadRecords(current);
    if (!current()) return;
    records = out; unavailable = failed;
  }
  const options = (obj) => Object.entries(obj).map(([k, [l]]) => `<option value="${k}">${l}</option>`).join('');
  root.innerHTML = `
    <form class="filters" id="filters" aria-label="Filtros del panel">
      <div class="seg" role="radiogroup" aria-label="Periodo">${[['all', 'Todo'], ['7', '7 días'], ['30', '30 días'], ['90', '90 días']].map(([v, l]) => `<label><input type="radio" name="days" value="${v}" ${filters.days === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
      <label class="select">${icon('layers')}<select name="group" aria-label="Área"><option value="all">Todas las áreas</option>${options(areas)}</select></label>
      <label class="select">${icon('shield')}<select name="status" aria-label="Estado"><option value="all">Todos los estados</option>${options(stateColors)}</select></label>
      <button type="reset" class="btn btn--text">Restablecer</button>
      <span class="filters__sync"><i></i>Sincronizado ${new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}</span>
    </form>
    ${unavailable.length ? `<p class="warn" role="status">${icon('bell')} Datos parciales. Sin respuesta de: ${unavailable.map((k) => analyticsTables[k][0]).join(', ')}.</p>` : ''}
    <div id="dash" aria-live="polite"></div>`;
  const form = $('#filters');
  form.elements.group.value = filters.group; form.elements.status.value = filters.status;
  form.onchange = () => { Object.assign(filters, Object.fromEntries(new FormData(form))); drawDashboard(); };
  form.onreset = (e) => { e.preventDefault(); Object.assign(filters, { days: 'all', group: 'all', status: 'all' }); overview(); };
  drawDashboard();
}

function drawDashboard() {
  const dash = $('#dash');
  if (!dash) return;
  const today = dayOf(new Date().toISOString());
  const span = filters.days === 'all' ? null : Number(filters.days);
  const start = span ? today - span + 1 : null;
  const base = records.filter((r) => (filters.group === 'all' || r.group === filters.group) && (filters.status === 'all' || r.state === filters.status));
  const data = base.filter((r) => start === null || (r.day !== null && r.day >= start && r.day <= today));
  const prev = span ? base.filter((r) => r.day !== null && r.day >= start - span && r.day < start) : null;

  // ventana temporal para tendencias
  const days = data.map((r) => r.day).filter((d) => d !== null);
  const first = start ?? (days.length ? Math.min(...days) : today - 29);
  const last = start === null ? (days.length ? Math.max(...days, first + 1) : today) : today;
  const B = Math.max(2, Math.min(14, last - first + 1));
  const buckets = Array.from({ length: B }, (_, i) => ({ start: first + Math.floor((i * (last - first + 1)) / B), end: first + Math.floor(((i + 1) * (last - first + 1)) / B) - 1 }));
  const series = (filter) => buckets.map((b) => data.filter((r) => r.day !== null && r.day >= b.start && r.day <= b.end && filter(r)).length);

  const count = (f) => data.filter(f).length;
  const kpis = [
    { label: 'Registros', n: data.length, p: prev?.length, s: series(() => true), icon: 'layers' },
    { label: 'Cataratas', n: count((r) => r.table === 'cataratas'), p: prev?.filter((r) => r.table === 'cataratas').length, s: series((r) => r.table === 'cataratas'), icon: 'water' },
    { label: 'Rutas', n: count((r) => r.table === 'rutas'), p: prev?.filter((r) => r.table === 'rutas').length, s: series((r) => r.table === 'rutas'), icon: 'route' },
    { label: 'Especies', n: count((r) => r.table === 'especies'), p: prev?.filter((r) => r.table === 'especies').length, s: series((r) => r.table === 'especies'), icon: 'leaf' },
    { label: 'Usuarios', n: count((r) => r.table === 'perfiles'), p: prev?.filter((r) => r.table === 'perfiles').length, s: series((r) => r.table === 'perfiles'), icon: 'users' },
  ];
  const published = count((r) => r.state === 'publicado'), editorial = count((r) => r.state !== 'sin_estado');
  const pubRate = editorial ? Math.round((published / editorial) * 100) : 0;

  const areaItems = Object.entries(areas).map(([k, [l, c]]) => ({ key: k, label: l, color: c, n: count((r) => r.group === k) }));
  const stateItems = Object.entries(stateColors).map(([k, [l, c]]) => ({ key: k, label: l, color: c, n: count((r) => r.state === k) }));
  const bioItems = [['Fauna', '#1a9fae'], ['Flora', '#c08410'], ['Hongos', '#8a6cf0'], ['Otras especies', '#e0567a']].map(([l, c]) => ({ label: l, color: c, n: count((r) => r.kind === l) }));
  const ranks = Object.entries(data.reduce((a, r) => ((a[r.kind] = (a[r.kind] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const recent = data.filter((r) => r.created).sort((a, b) => Date.parse(b.created) - Date.parse(a.created)).slice(0, 7);

  dash.innerHTML = `
    <div class="kpis">${kpis.map((k, i) => kpiCard(k, i)).join('')}
      <article class="kpi kpi--gauge" style="--i:5"><header>${icon('shield')}<span>Tasa de publicación</span></header>
        <div class="gauge" style="--v:${pubRate / 100}"><svg viewBox="0 0 120 70" aria-hidden="true"><path class="g-bg" d="M10 60a50 50 0 0 1 100 0"/><path class="g-fg" d="M10 60a50 50 0 0 1 100 0" pathLength="100"/></svg><strong>${pubRate}%</strong></div>
        <p class="kpi__foot">${fmt(published)} de ${fmt(editorial)} con flujo editorial</p></article>
    </div>
    <div class="grid">
      ${panel('Altas en el tiempo', 'Registros creados por área · hora de Perú', `<div class="chart" id="trend"></div>${legend(areaItems)}`, 'span-8')}
      ${panel('Distribución por área', 'Participación en la selección', donut(areaItems, 'registros', 'area'), 'span-4')}
      ${panel('Flujo editorial', 'Dónde está cada registro', pipeline(stateItems), 'span-6')}
      ${panel('Rutas por dificultad', 'Cantidad de rutas en cada nivel', unavailable.includes('rutas') ? empty('No se pudo cargar el catálogo de rutas.') : difficulty(data.filter((r) => r.table === 'rutas')), 'span-6')}
      ${panel('Volumen por catálogo', 'Los ocho catálogos con más registros', ranks.length ? `<div class="ranks">${ranks.map(([l, n], i) => `<div class="rank" style="--w:${n / ranks[0][1]};--i:${i}"><span>${esc(l)}</span><i><b></b></i><strong>${fmt(n)}</strong></div>`).join('')}</div>` : empty(), 'span-5')}
      ${panel('Biodiversidad', 'Composición de las especies', donut(bioItems, 'especies', 'bio'), 'span-3')}
      ${panel('Mapa de cataratas', 'Ubicación registrada en la base', '<div class="wmap" id="wmap"></div>', 'span-4')}
      ${panel('Actividad reciente', 'Últimos registros creados', recent.length ? `<ul class="feed">${recent.map((r) => `<li><span class="feed__dot" style="--c:${areas[r.group][1]}"></span><div><b>${esc(r.name)}</b><small>${esc(r.kind)} · ${new Date(r.created).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })}</small></div>${badge(r.state === 'sin_estado' ? '' : r.state)}<button class="icon-btn icon-btn--sm" data-nav="${r.table}" aria-label="Abrir ${esc(analyticsTables[r.table][0])}">${icon('arrow')}</button></li>`).join('')}</ul>` : empty('Aún no hay registros con fecha de creación.'), 'span-12')}
    </div>`;
  dash.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => navigate(b.dataset.nav)));
  drawTrend($('#trend'), buckets, Object.entries(areas).map(([k, [l, c]]) => ({ label: l, color: c, values: series((r) => r.group === k) })));
  bindDonuts(dash);
  drawMap($('#wmap'), data.filter((r) => r.table === 'cataratas'));
}

const panel = (t, d, body, cls = '') => `<article class="card ${cls}"><header class="card__head"><div><h2>${t}</h2><p>${d}</p></div></header>${body}</article>`;
const empty = (m = 'Sin registros para estos filtros.') => `<p class="empty">${m}</p>`;
const legend = (items) => `<ul class="legend">${items.map((i) => `<li><i style="--c:${i.color}"></i>${esc(i.label)}<b>${fmt(i.n)}</b></li>`).join('')}</ul>`;

function sparkPath(values, w = 120, h = 36) {
  const max = Math.max(1, ...values);
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - 3 - (v / max) * (h - 6)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  return { line, area: line + `L${w} ${h}L0 ${h}Z` };
}
function kpiCard(k, i) {
  const { line, area } = sparkPath(k.s);
  let delta = '';
  if (k.p !== undefined && k.p !== null) {
    const d = k.n - k.p;
    delta = `<span class="delta ${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '+' : ''}${fmt(d)} vs. periodo anterior</span>`;
  }
  return `<article class="kpi" style="--i:${i}"><header>${icon(k.icon)}<span>${k.label}</span></header>
    <strong class="kpi__n" data-count="${k.n}">${fmt(k.n)}</strong>
    <svg class="spark" viewBox="0 0 120 36" preserveAspectRatio="none" aria-hidden="true"><path class="spark__a" d="${area}"/><path class="spark__l" d="${line}"/></svg>
    <p class="kpi__foot">${delta || 'Altas en el periodo mostrado'}</p></article>`;
}

function donut(items, unit, id) {
  const sum = items.reduce((a, b) => a + b.n, 0);
  const R = 52, C = 2 * Math.PI * R, gap = sum && items.filter((i) => i.n).length > 1 ? 2 : 0;
  let acc = 0;
  const arcs = items.map((it, i) => {
    const len = sum ? (it.n / sum) * C : 0;
    const seg = `<circle class="arc" data-i="${i}" r="${R}" cx="70" cy="70" stroke="${it.color}" stroke-dasharray="${Math.max(0, len - gap)} ${C}" stroke-dashoffset="${-acc}" style="--i:${i}"><title>${esc(it.label)}: ${fmt(it.n)}</title></circle>`;
    acc += len; return seg;
  }).join('');
  return `<div class="donut" data-donut="${id}" data-sum="${sum}" data-unit="${unit}">
    <div class="donut__fig"><svg viewBox="0 0 140 140" aria-hidden="true"><circle r="${R}" cx="70" cy="70" class="arc-bg"/>${arcs}</svg>
    <div class="donut__center"><strong>${fmt(sum)}</strong><span>${unit}</span></div></div>
    <ul class="legend legend--col">${items.map((it, i) => `<li data-i="${i}" tabindex="0"><i style="--c:${it.color}"></i>${esc(it.label)}<b>${fmt(it.n)}</b><em>${sum ? Math.round((it.n / sum) * 100) : 0}%</em></li>`).join('')}</ul></div>`;
}
function bindDonuts(root) {
  root.querySelectorAll('[data-donut]').forEach((d) => {
    const strong = $('.donut__center strong', d), span = $('.donut__center span', d);
    const items = [...d.querySelectorAll('.legend li')];
    const set = (i) => {
      d.classList.toggle('is-focus', i !== null);
      d.querySelectorAll('.arc').forEach((a) => a.classList.toggle('on', a.dataset.i === String(i)));
      items.forEach((li) => li.classList.toggle('on', li.dataset.i === String(i)));
      if (i === null) { strong.textContent = fmt(d.dataset.sum); span.textContent = d.dataset.unit; }
      else { strong.textContent = items[i].querySelector('em').textContent; span.textContent = items[i].childNodes[1].textContent; }
    };
    [...d.querySelectorAll('.arc'), ...items].forEach((el) => {
      el.addEventListener('pointerenter', () => set(Number(el.dataset.i)));
      el.addEventListener('focus', () => set(Number(el.dataset.i)));
      el.addEventListener('pointerleave', () => set(null));
      el.addEventListener('blur', () => set(null));
    });
  });
}
function pipeline(items) {
  const sum = items.reduce((a, b) => a + b.n, 0);
  if (!sum) return empty();
  return `<div class="pipe"><div class="pipe__bar">${items.filter((i) => i.n).map((i) => `<span style="--w:${i.n / sum};--c:${i.color}" title="${esc(i.label)}: ${fmt(i.n)}"></span>`).join('')}</div>
    <div class="pipe__steps">${items.map((i) => `<div style="--c:${i.color}"><i></i><span>${esc(i.label)}</span><strong>${fmt(i.n)}</strong><small>${Math.round((i.n / sum) * 100)}%</small></div>`).join('')}</div></div>`;
}
function difficulty(list) {
  if (!list.length) return empty('Sin rutas para los filtros seleccionados.');
  const counts = list.reduce((a, r) => ((a[r.difficulty || 'Sin dato'] = (a[r.difficulty || 'Sin dato'] || 0) + 1), a), {});
  const order = ['facil', 'fácil', 'baja', 'moderada', 'media', 'dificil', 'difícil', 'alta', 'extrema'];
  const entries = Object.entries(counts).sort((a, b) => { const ia = order.indexOf(String(a[0]).toLowerCase()), ib = order.indexOf(String(b[0]).toLowerCase()); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
  const max = Math.max(...entries.map((e) => e[1]));
  return `<div class="bars">${entries.map(([k, n], i) => `<div class="bar" style="--h:${n / max};--i:${i}" title="${esc(label(String(k)))}: ${fmt(n)}"><strong>${fmt(n)}</strong><i></i><span>${esc(label(String(k)))}</span></div>`).join('')}</div>`;
}

function drawTrend(el, buckets, series) {
  if (!el) return;
  const W = 720, H = 240, P = { l: 34, r: 12, t: 12, b: 28 };
  const stacked = buckets.map((_, i) => { let acc = 0; return series.map((s) => (acc += s.values[i])); });
  const max = Math.max(1, ...stacked.map((s) => s[s.length - 1]));
  const nice = Math.ceil(max / 4) * 4 || 4;
  const x = (i) => P.l + (i / (buckets.length - 1)) * (W - P.l - P.r);
  const y = (v) => H - P.b - (v / nice) * (H - P.t - P.b);
  const areas = series.map((s, si) => {
    const top = buckets.map((_, i) => [x(i), y(stacked[i][si])]);
    const bot = buckets.map((_, i) => [x(i), y(si ? stacked[i][si - 1] : 0)]).reverse();
    const d = 'M' + top.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'L' + bot.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
    const l = 'M' + top.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
    return `<path class="t-area" d="${d}" fill="${s.color}" style="--i:${si}"/><path class="t-line" d="${l}" stroke="${s.color}" style="--i:${si}"/>`;
  }).join('');
  const ticks = [0, .25, .5, .75, 1].map((t) => `<g class="t-grid"><line x1="${P.l}" x2="${W - P.r}" y1="${y(nice * t)}" y2="${y(nice * t)}"/><text x="${P.l - 8}" y="${y(nice * t) + 4}" text-anchor="end">${fmt(Math.round(nice * t))}</text></g>`).join('');
  const step = Math.ceil(buckets.length / 6);
  const xl = buckets.map((b, i) => (i % step === 0 || i === buckets.length - 1 ? `<text class="t-x" x="${x(i)}" y="${H - 8}" text-anchor="middle">${dayLabel(b.start)}</text>` : '')).join('');
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Altas de registros por área en el tiempo">${ticks}${areas}${xl}<line class="t-cross" y1="${P.t}" y2="${H - P.b}" x1="0" x2="0"/><rect class="t-hit" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/></svg><div class="tip" hidden></div>`;
  const svg = $('svg', el), tip = $('.tip', el), cross = $('.t-cross', el);
  const move = (e) => {
    const r = svg.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const i = Math.max(0, Math.min(buckets.length - 1, Math.round(((px - P.l) / (W - P.l - P.r)) * (buckets.length - 1))));
    cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.classList.add('on');
    const b = buckets[i];
    tip.hidden = false;
    tip.innerHTML = `<b>${dayLabel(b.start)}${b.end > b.start ? ' – ' + dayLabel(b.end) : ''}</b>${series.map((s) => `<span><i style="--c:${s.color}"></i>${esc(s.label)}<strong>${fmt(s.values[i])}</strong></span>`).join('')}<span class="tip__total">Total<strong>${fmt(stacked[i][stacked[i].length - 1])}</strong></span>`;
    const left = (x(i) / W) * r.width;
    tip.style.left = Math.min(r.width - tip.offsetWidth - 4, Math.max(4, left + 14)) + 'px';
  };
  $('.t-hit', el).addEventListener('pointermove', move);
  $('.t-hit', el).addEventListener('pointerleave', () => { tip.hidden = true; cross.classList.remove('on'); });
}

let boundaryCache;
async function drawMap(el, falls) {
  if (!el) return;
  if (unavailable.includes('cataratas')) { el.innerHTML = empty('No se pudo cargar el catálogo de cataratas.'); return; }
  try { boundaryCache ||= (await (await fetch('./bongara.json')).json()).boundary; } catch { el.innerHTML = empty('No se pudo cargar el contorno de Bongará.'); return; }
  const b = boundaryCache;
  const lons = b.map((p) => p[0]), lats = b.map((p) => p[1]);
  const minX = Math.min(...lons), maxX = Math.max(...lons), minY = Math.min(...lats), maxY = Math.max(...lats);
  const cos = Math.cos(((minY + maxY) / 2) * Math.PI / 180);
  const W = 260, H = 300, s = Math.min((W - 20) / ((maxX - minX) * cos), (H - 20) / (maxY - minY));
  const pr = ([lon, lat]) => [10 + (lon - minX) * cos * s + ((W - 20) - (maxX - minX) * cos * s) / 2, 10 + (maxY - lat) * s];
  const outline = 'M' + b.map((p) => pr(p).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const placed = falls.filter((f) => f.point);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de Bongará con ${placed.length} cataratas ubicadas">
    <defs><pattern id="topo" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 10 0" class="wm-hatch"/></pattern></defs>
    <path d="${outline}" class="wm-land"/><path d="${outline}" class="wm-hatchfill" fill="url(#topo)"/><path d="${outline}" class="wm-edge"/>
    ${placed.map((f, i) => { const [cx, cy] = pr(f.point); return `<g class="wm-pt" style="--i:${i}" tabindex="0"><circle cx="${cx}" cy="${cy}" r="9" class="wm-pulse"/><circle cx="${cx}" cy="${cy}" r="4.5" class="wm-dot"/><title>${esc(f.name)}</title></g>`; }).join('')}
  </svg><p class="wmap__meta"><b>${fmt(placed.length)}</b> de ${fmt(falls.length)} cataratas con coordenadas${falls.length - placed.length ? ` · ${fmt(falls.length - placed.length)} sin ubicar` : ''}</p>`;
}

// =====================================================================
// CATÁLOGOS
// =====================================================================
function collection() {
  const t = schema[page];
  const siblings = Object.values(schema).filter((x) => x.group === t.group);
  $('#page').innerHTML = `
    ${siblings.length > 1 ? `<nav class="tabs" aria-label="Tablas de ${esc(t.group)}">${siblings.map((x) => `<button data-table="${x.name}" class="${x.name === page ? 'active' : ''}">${esc(x.label)}</button>`).join('')}</nav>` : ''}
    <div class="toolbar">
      <label class="search">${icon('search')}<input id="search" value="${esc(query)}" placeholder="Buscar por nombre o título" aria-label="Buscar"></label>
      ${t.fields.some((f) => f.name === 'estado') ? `<label class="select">${icon('shield')}<select id="status" aria-label="Estado">${['Todos', ...states].map((s) => `<option value="${s}" ${s === status ? 'selected' : ''}>${s === 'Todos' ? 'Todos los estados' : stateLabel[s]}</option>`).join('')}</select></label>` : ''}
      <div class="seg seg--icons" role="group" aria-label="Vista"><button id="list" aria-pressed="${view === 'table'}" title="Lista">${icon('list')}<span>Lista</span></button><button id="board" aria-pressed="${view === 'board'}" title="Tablero">${icon('board')}<span>Tablero</span></button></div>
      <button class="icon-btn" id="reload" aria-label="Actualizar">${icon('refresh')}</button>
      ${page === 'activos_multimedia' && user.write ? `<button id="upload" class="btn btn--primary">${icon('upload')}<span>Subir archivo</span></button>` : ''}
    </div>
    <p class="hint">${t.readonly ? 'Solo lectura. ' : ''}${t.version ? 'Las ediciones detectan conflictos de versión.' : 'Esta tabla no tiene versionado: evita editarla al mismo tiempo que otra persona.'}</p>
    <div id="records" aria-live="polite"></div>
    <div class="pager"><span id="count"></span><div><button class="btn btn--ghost btn--sm" id="previous">Anterior</button><button class="btn btn--ghost btn--sm" id="next">Siguiente</button></div></div>`;
  $('#page').querySelectorAll('[data-table]').forEach((b) => (b.onclick = () => navigate(b.dataset.table)));
  $('#search').oninput = (e) => { query = e.target.value; clearTimeout(timer); timer = setTimeout(() => { offset = 0; loadRows(); }, 300); };
  if ($('#status')) $('#status').onchange = (e) => { status = e.target.value; offset = 0; loadRows(); };
  $('#list').onclick = () => { view = 'table'; collection(); };
  $('#board').onclick = () => { view = 'board'; collection(); };
  $('#reload').onclick = loadRows;
  $('#previous').onclick = () => { offset = Math.max(0, offset - 25); loadRows(); };
  $('#next').onclick = () => { offset += 25; loadRows(); };
  if ($('#upload')) $('#upload').onclick = uploadForm;
  loadRows();
}
async function loadRows() {
  const generation = ++requestId, t = schema[page];
  $('#records').innerHTML = `<div class="table-skeleton">${'<div class="sk sk--row"></div>'.repeat(6)}</div>`;
  $('#previous').disabled = $('#next').disabled = true;
  try {
    const result = await api(`/tables/${t.name}?` + new URLSearchParams({ offset: String(offset), q: query, ...(status !== 'Todos' ? { estado: status } : {}) }));
    if (generation !== requestId || !user) return;
    rows = result.rows; total = result.total;
    if (photoField(t)) await loadMedia();
    if (generation !== requestId || !user) return;
    drawRows();
    $('#count').textContent = `${total ? offset + 1 : 0}–${offset + rows.length} de ${fmt(total)} registros`;
    $('#previous').disabled = offset === 0;
    $('#next').disabled = offset + rows.length >= total;
  } catch (e) {
    if (generation === requestId && $('#records')) $('#records').innerHTML = `<section class="card empty-state"><h2>No se pudo cargar</h2><p>${esc(e.message)}</p><button class="btn btn--primary" id="retry">${icon('refresh')}<span>Reintentar</span></button></section>`;
    if ($('#retry')) $('#retry').onclick = loadRows;
  }
}
function drawRows() {
  const t = schema[page], editable = user.write && !t.readonly;
  const withPhoto = Boolean(photoField(t));
  const actions = (i) => `<button class="icon-btn icon-btn--sm" data-detail="${i}" aria-label="Ver ficha" title="Ver ficha">${icon('eye')}</button>${editable && withPhoto ? `<button class="icon-btn icon-btn--sm" data-photo-edit="${i}" aria-label="Cambiar foto" title="Cambiar foto">${icon('image')}</button>` : ''}${editable ? `<button class="icon-btn icon-btn--sm" data-edit="${i}" aria-label="Editar" title="Editar">${icon('edit')}</button>` : ''}`;
  const avatar = (r) => { const m = rowPhoto(t, r); return m ? `<span class="cell-avatar cell-avatar--img" data-photo>${thumb(m)}</span>` : `<span class="cell-avatar">${esc(String(recordName(r)).slice(0, 1).toUpperCase())}</span>`; };
  const cardPhoto = (r) => { const m = rowPhoto(t, r); return m ? `<div class="board-card__img" data-photo>${thumb(m)}</div>` : (withPhoto ? `<div class="board-card__img board-card__img--empty">${icon('image')}<span>Sin foto</span></div>` : ''); };
  const desc = (r) => esc((r.descripcion || r.descripcion_general || r.resumen || '').slice(0, 120));
  const updated = (r) => r.actualizado_en || r.creado_en;
  if (!rows.length) $('#records').innerHTML = `<section class="card empty-state">${icon('folder', 'big')}<h2>No hay registros para esta consulta.</h2><p>${query || status !== 'Todos' ? 'Prueba quitando la búsqueda o el filtro de estado.' : 'Crea el primero con “Nuevo registro”.'}</p></section>`;
  else if (view === 'table') $('#records').innerHTML = `<div class="table-wrap"><table><thead><tr><th>Nombre</th><th>Estado</th><th>Versión</th><th>Actualizado</th><th><span class="sr">Acciones</span></th></tr></thead><tbody>${rows.map((r, i) => `<tr style="--i:${i}"><td><div class="cell-name">${avatar(r)}<span><b>${esc(recordName(r))}</b>${desc(r) ? `<small>${desc(r)}</small>` : ''}</span></div></td><td>${r.estado !== undefined ? badge(r.estado) : '<span class="muted">—</span>'}</td><td class="num">${esc(r.version || '—')}</td><td class="muted">${updated(r) ? new Date(updated(r)).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</td><td class="actions">${actions(i)}</td></tr>`).join('')}</tbody></table></div>`;
  else {
    const cols = t.fields.some((f) => f.name === 'estado') ? states : ['Registros'];
    $('#records').innerHTML = `<div class="board">${cols.map((s, ci) => { const list = rows.map((r, i) => ({ r, i })).filter(({ r }) => s === 'Registros' || r.estado === s); return `<section class="column" style="--c:${stateColors[s]?.[1] || 'var(--accent)'};--ci:${ci}"><h3><i></i>${stateLabel[s] || s}<b>${list.length}</b></h3>${list.map(({ r, i }) => `<article class="board-card">${cardPhoto(r)}<h4>${esc(recordName(r))}</h4>${desc(r) ? `<p>${desc(r)}</p>` : ''}<footer>${actions(i)}${editable && r.estado ? `<select data-move="${i}" aria-label="Cambiar estado">${states.map((x) => `<option value="${x}" ${x === r.estado ? 'selected' : ''}>${stateLabel[x]}</option>`).join('')}</select>` : ''}</footer></article>`).join('') || '<p class="column__empty">Sin registros</p>'}</section>`; }).join('')}</div>`;
  }
  const rec = $('#records');
  rec.querySelectorAll('[data-detail]').forEach((b) => (b.onclick = () => detail(rows[b.dataset.detail])));
  rec.querySelectorAll('[data-edit]').forEach((b) => (b.onclick = () => edit(rows[b.dataset.edit])));
  rec.querySelectorAll('[data-photo-edit]').forEach((b) => (b.onclick = () => photoEditor(rows[b.dataset.photoEdit])));
  rec.querySelectorAll('[data-move]').forEach((b) => (b.onchange = async () => {
    b.disabled = true;
    const row = rows[b.dataset.move];
    try { await save(row, { estado: b.value }); await loadRows(); records = null; toast('Estado guardado en Supabase.'); }
    catch (e) { b.value = row.estado; error(e.message); }
    finally { b.disabled = false; }
  }));
}
const recordKey = (t, r) => Object.fromEntries(t.pk.map((k) => [k, r[k]]));
async function save(row, values, table = page) {
  const t = schema[table];
  return api('/tables/' + table, row ? 'PATCH' : 'POST', { ...(row ? { key: recordKey(t, row), version: row.version } : {}), values });
}
function detail(row) {
  const t = schema[page];
  editor.innerHTML = `<div class="drawer"><header class="drawer__head"><div><span class="drawer__kicker">${esc(t.label)}</span><h2>${esc(recordName(row))}</h2>${row.estado !== undefined ? badge(row.estado) : ''}</div><button class="icon-btn close" aria-label="Cerrar">×</button></header>
    <div class="drawer__body">${(() => { const m = rowPhoto(t, row); const f = photoField(t); return m ? `<figure class="drawer__photo" data-photo>${thumb(m)}<figcaption><b>${esc(m.nombre_publico || 'Foto')}</b>${credit(m) ? `<span>${credit(m)}</span>` : '<span>Sin autor ni licencia</span>'}</figcaption>${f && user.write && !t.readonly ? `<button type="button" class="btn btn--ghost btn--sm" id="detail-photo">${icon('image')}<span>Cambiar foto</span></button>` : ''}</figure>` : f && user.write && !t.readonly ? `<button type="button" class="drawer__photo drawer__photo--empty" id="detail-photo">${icon('image', 'big')}<span>Sin foto · Asignar una</span></button>` : ''; })()}${page === 'activos_multimedia' && row.proveedor === 'r2' ? `<a class="btn btn--primary" href="/api/bongara/media/${esc(row.id)}" target="_blank" rel="noopener">${icon('download')}<span>Descargar archivo privado</span></a>` : ''}
    <dl class="kv">${Object.entries(row).map(([k, v]) => `<div><dt>${esc(label(k))}</dt><dd>${esc(typeof v === 'object' && v !== null ? JSON.stringify(v, null, 2) : (v ?? '—'))}</dd></div>`).join('')}</dl></div>
    ${user.write && !t.readonly ? `<footer class="drawer__foot"><button class="btn btn--primary" id="detail-edit">${icon('edit')}<span>Editar registro</span></button></footer>` : ''}</div>`;
  $('.close', editor).onclick = closePanel;
  if ($('#detail-edit')) $('#detail-edit').onclick = () => edit(row);
  if ($('#detail-photo')) $('#detail-photo').onclick = () => photoEditor(row);
  openPanel();
}
function fieldInput(f, row) {
  if (photoField(schema[page]) === f) return photoPickerHTML(f, row);
  const value = row?.[f.name], required = f.required && !f.default ? 'required' : '', blank = value === undefined || value === null;
  if (f.options) return `<select name="${f.name}" ${required}><option value="">${f.default ? 'Predeterminado' : 'Sin valor'}</option>${f.options.map((v) => `<option value="${esc(v)}" ${v === value ? 'selected' : ''}>${esc(stateLabel[v] || v)}</option>`).join('')}</select>`;
  if (f.type === 'boolean') return `<select name="${f.name}" ${required}><option value="">${f.default ? 'Predeterminado' : 'Sin valor'}</option><option value="true" ${value === true ? 'selected' : ''}>Sí</option><option value="false" ${value === false ? 'selected' : ''}>No</option></select>`;
  const complex = f.type === 'jsonb' || f.type.endsWith('[]') || f.geometry || ['descripcion', 'descripcion_general', 'contenido', 'cuerpo', 'instrucciones', 'indicaciones', 'recomendaciones', 'medidas_seguridad', 'respuesta'].includes(f.name);
  if (complex) return `<textarea name="${f.name}" rows="4" ${required} placeholder="${f.geometry ? 'SRID=4326;' + f.geometry.split(',')[0].toUpperCase() + '(...)' : f.type === 'jsonb' ? '{}' : ''}">${esc(blank ? '' : typeof value === 'object' ? JSON.stringify(value, null, 2) : value)}</textarea>`;
  const numeric = ['integer', 'bigint', 'numeric', 'real', 'double'].includes(f.type);
  return `<input name="${f.name}" type="${numeric ? 'number' : f.type === 'date' ? 'date' : f.type === 'timestamptz' ? 'datetime-local' : 'text'}" ${numeric ? 'step="any"' : ''} ${required} value="${esc(blank ? '' : f.type === 'timestamptz' ? new Date(new Date(value).getTime() - new Date(value).getTimezoneOffset() * 60000).toISOString().slice(0, 19) : value)}" ${f.ref ? 'list="fk-' + f.name + '"' : ''}>${f.ref ? `<datalist id="fk-${f.name}"></datalist>` : ''}`;
}
function edit(row) {
  const table = page, t = schema[table];
  if (!user.write || t.readonly) return;
  const fields = t.fields.filter((f) => !f.locked && !(row && t.pk.includes(f.name))).sort((a, b) => (photoField(t) === b) - (photoField(t) === a));
  editor.innerHTML = `<div class="drawer"><header class="drawer__head"><div><span class="drawer__kicker">${esc(t.label)} · ${row ? 'Editar' : 'Nuevo'}</span><h2>${row ? esc(recordName(row)) : 'Nuevo registro'}</h2><p class="muted">Los campos vacíos con valor predeterminado se completan en la base.${row ? ' Versión ' + esc(row.version || 'sin versionado') + '.' : ''}</p></div><button class="icon-btn close" type="button" aria-label="Cerrar">×</button></header>
    <form id="edit-form" class="drawer__body form">${fields.map((f) => { const tag = photoField(t) === f ? 'div' : 'label'; return `<${tag} class="field${tag === 'div' ? ' field--photo' : ''}"><span>${esc(tag === 'div' ? 'Foto de portada' : label(f.name))}${f.required && !f.default ? ' <em>*</em>' : ''}</span>${fieldInput(f, row)}${f.ref && tag === 'label' ? `<small>UUID o clave de ${esc(f.ref.table)}. Sugerencias: primeros 25 registros.</small>` : ''}${f.geometry ? '<small>WKT · SRID=4326 · longitud antes de latitud. Si ves la geometría en hexadecimal, déjala intacta o reemplázala completa por WKT.</small>' : ''}</${tag}>`; }).join('')}
    <p id="edit-error" class="form-error" hidden role="alert"></p></form>
    <footer class="drawer__foot"><button type="button" class="btn btn--ghost" id="cancel">Cancelar</button><button class="btn btn--primary" id="save" form="edit-form">${icon('shield')}<span>Guardar en la base</span></button></footer></div>`;
  $('.close', editor).onclick = closePanel;
  $('#cancel').onclick = closePanel;
  bindPhotoPicker(editor);
  const initial = new FormData($('#edit-form'));
  $('#edit-form').onsubmit = async (e) => {
    e.preventDefault();
    const button = $('#save');
    button.disabled = true;
    try {
      const fd = new FormData(e.currentTarget), values = {};
      for (const f of fields) {
        const raw = fd.get(f.name);
        if (row && raw === initial.get(f.name)) continue;
        if (raw === '') { if (row) values[f.name] = null; continue; }
        values[f.name] = f.type === 'boolean' ? raw === 'true'
          : ['integer', 'bigint', 'numeric', 'real', 'double'].includes(f.type) ? Number(raw)
          : f.type === 'jsonb' || f.type.endsWith('[]') ? JSON.parse(raw)
          : f.type === 'timestamptz' ? new Date(raw).toISOString() : raw;
      }
      if (!Object.keys(values).length) { toast('No hay cambios.'); return; }
      await save(row, values, table);
      await closePanel();
      records = null;
      if (page === table) await loadRows();
      toast('Guardado en Supabase.');
    } catch (err) { error(err.message, '#edit-error'); }
    finally { button.disabled = false; }
  };
  openPanel();
  for (const f of fields.filter((f) => f.ref && schema[f.ref.table] && photoField(t) !== f))
    api('/tables/' + f.ref.table).then((result) => {
      const list = $('#fk-' + f.name);
      if (list && editor.open) list.innerHTML = result.rows.map((r) => `<option value="${esc(r[f.ref.key])}">${esc(recordName(r))}</option>`).join('');
    }).catch(() => {});
}
function download() {
  if (page === 'overview') { toast('Abre un catálogo para exportar la página consultada.'); return; }
  const payload = { tabla: page, nota: 'Solo la página actualmente cargada; no es un respaldo completo.', registros: rows };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = 'trekbon-' + page + '.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function uploadForm() {
  editor.innerHTML = `<div class="drawer"><header class="drawer__head"><div><span class="drawer__kicker">Multimedia</span><h2>Subir archivo</h2><p class="muted">JPEG, PNG, WebP, MP4 o GLB de hasta 20 MiB. Se guarda privado y pendiente de revisión.</p></div><button class="icon-btn close" aria-label="Cerrar">×</button></header>
    <form id="upload-form" class="drawer__body"><label class="drop"><input name="file" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,.glb" required>${icon('upload', 'big')}<b>Arrastra un archivo o haz clic para elegirlo</b><span id="file-name">Ningún archivo seleccionado</span></label><p id="upload-error" class="form-error" hidden></p></form>
    <footer class="drawer__foot"><button class="btn btn--primary" form="upload-form">${icon('upload')}<span>Subir a R2</span></button></footer></div>`;
  $('.close', editor).onclick = closePanel;
  const input = $('#upload-form input');
  input.onchange = () => { $('#file-name').textContent = input.files[0] ? `${input.files[0].name} · ${(input.files[0].size / 1048576).toFixed(1)} MiB` : 'Ningún archivo seleccionado'; };
  $('#upload-form').onsubmit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget.elements.file.files[0], b = $('.drawer__foot .btn', editor);
    if (!f) { error('Elige un archivo.', '#upload-error'); return; }
    if (f.size > 20 * 1024 * 1024) { error('Máximo 20 MiB.', '#upload-error'); return; }
    b.disabled = true; b.lastElementChild.textContent = 'Subiendo…';
    try {
      const r = await fetch('/api/bongara/upload', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': f.name.toLowerCase().endsWith('.glb') ? 'model/gltf-binary' : f.type }, body: f });
      const result = await r.json();
      if (!r.ok) throw Error(result.error);
      await closePanel(); loadMedia(true); await loadRows(); records = null;
      toast('Archivo privado guardado. Completa la atribución y la revisión.');
    } catch (err) { error(err.message, '#upload-error'); }
    finally { b.disabled = false; b.lastElementChild.textContent = 'Subir a R2'; }
  };
  openPanel();
}


// ---------- fotos: miniaturas, vista previa y selector ----------
// Las fotos viven en activos_multimedia. Una tabla con un campo foto_portada_id (o imagen_*)
// muestra la foto vinculada en la lista, el tablero, la ficha y el editor.
const media = new Map();
let mediaLoading = null, storageOn = null;
function loadMedia(force = false) {
  if (!schema.activos_multimedia) return Promise.resolve();
  if (mediaLoading && !force) return mediaLoading;
  mediaLoading = (async () => {
    for (let off = 0; off < 1000;) {
      const r = await api('/tables/activos_multimedia?' + new URLSearchParams({ offset: String(off) }));
      r.rows.forEach((m) => media.set(m.id, m));
      off += r.rows.length;
      if (!r.rows.length || off >= r.total) break;
    }
  })().catch(() => {});
  return mediaLoading;
}
async function hasStorage() {
  if (storageOn !== null) return storageOn;
  try { storageOn = Boolean((await api('/health')).storage); } catch { storageOn = false; }
  return storageOn;
}
const isImage = (m) => Boolean(m && /^image\//.test(m.tipo_mime || ''));
function mediaSrc(m) {
  if (!m) return '';
  if (m.proveedor === 'r2') return '/api/bongara/media/' + encodeURIComponent(m.id);
  const k = m.clave_objeto || '';
  if (k.startsWith('/') || /^https?:\/\//.test(k)) return k;
  if (m.contenedor === 'commons.wikimedia.org') return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(k.replace(/^File:/, '')) + '?width=640';
  return '';
}
const photoField = (t) => t?.fields.find((f) => f.ref?.table === 'activos_multimedia' && /^(foto|imagen|portada)/.test(f.name));
function rowPhoto(t, row) {
  if (!t || !row) return null;
  if (t.name === 'activos_multimedia') return isImage(row) ? row : null;
  const f = photoField(t), m = f && media.get(row[f.name]);
  return isImage(m) ? m : null;
}
const thumb = (m, cls = '') => m ? `<img class="${cls}" src="${esc(mediaSrc(m))}" alt="${esc(m.alt_texto || '')}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('[data-photo]')?.classList.add('is-broken');this.remove()">` : '';
const credit = (m) => [m.atribucion, m.licencia].filter(Boolean).map(esc).join(' · ');

// selector de foto dentro del editor (o en su propio panel desde la ficha)
function photoPickerHTML(f, row) {
  const current = row?.[f.name] || '';
  return `<div class="photo-pick" data-field="${f.name}">
    <input type="hidden" name="${f.name}" value="${esc(current)}">
    <div class="photo-pick__current" data-photo></div>
    <div class="photo-pick__tools">
      <button type="button" class="btn btn--ghost btn--sm" data-pick="upload">${icon('upload')}<span>Subir foto</span></button>
      <button type="button" class="btn btn--ghost btn--sm" data-pick="link">${icon('site')}<span>Agregar por enlace</span></button>
      <button type="button" class="btn btn--text btn--sm" data-pick="clear">Quitar foto</button>
      <input type="file" accept="image/jpeg,image/png,image/webp" hidden>
    </div>
    <div class="photo-pick__link" hidden>
      <label class="field"><span>Enlace o ruta de la imagen <em>*</em></span><input data-l="url" placeholder="https://… o /img/cataratas/nombre.webp"></label>
      <label class="field"><span>Nombre</span><input data-l="nombre" placeholder="Catarata …"></label>
      <div class="photo-pick__two">
        <label class="field"><span>Autor</span><input data-l="autor" placeholder="Nombre de quien tomó la foto"></label>
        <label class="field"><span>Licencia</span><input data-l="licencia" placeholder="CC BY 4.0, propia…"></label>
      </div>
      <label class="field"><span>Texto alternativo</span><input data-l="alt" placeholder="Qué se ve en la foto"></label>
      <div class="photo-pick__tools"><button type="button" class="btn btn--primary btn--sm" data-pick="save-link">${icon('plus')}<span>Guardar y usar</span></button><button type="button" class="btn btn--text btn--sm" data-pick="cancel-link">Cancelar</button></div>
    </div>
    <p class="photo-pick__msg" role="status"></p>
    <p class="photo-pick__label">Fotos disponibles</p>
    <div class="photo-pick__grid"></div>
  </div>`;
}
function bindPhotoPicker(root) {
  const box = $('.photo-pick', root);
  if (!box) return;
  const input = $('input[type=hidden]', box), cur = $('.photo-pick__current', box), grid = $('.photo-pick__grid', box);
  const msg = (t, kind = '') => { const p = $('.photo-pick__msg', box); p.textContent = t; p.dataset.kind = kind; };
  const draw = () => {
    const m = media.get(input.value);
    cur.classList.remove('is-broken');
    cur.innerHTML = m ? `${thumb(m)}<div><b>${esc(m.nombre_publico || 'Foto')}</b><small>${credit(m) || 'Sin autor ni licencia'}</small>${m.estado ? badge(m.estado) : ''}</div>` : `<div class="photo-pick__empty">${icon('image', 'big')}<span>Sin foto asignada</span></div>`;
    const images = [...media.values()].filter(isImage);
    grid.innerHTML = images.length ? images.map((x) => `<button type="button" class="photo-pick__item ${x.id === input.value ? 'is-on' : ''}" data-id="${esc(x.id)}" title="${esc(x.nombre_publico || x.clave_objeto)}" aria-pressed="${x.id === input.value}" data-photo>${thumb(x)}<span>${esc(x.nombre_publico || 'Foto')}</span></button>`).join('') : '<p class="muted">Todavía no hay fotos en Contenido digital.</p>';
  };
  grid.onclick = (e) => { const b = e.target.closest('[data-id]'); if (!b) return; input.value = b.dataset.id; draw(); };
  const file = $('input[type=file]', box);
  box.querySelector('[data-pick=clear]').onclick = () => { input.value = ''; draw(); };
  box.querySelector('[data-pick=link]').onclick = () => { $('.photo-pick__link', box).hidden = false; $('[data-l=url]', box).focus(); };
  box.querySelector('[data-pick=cancel-link]').onclick = () => { $('.photo-pick__link', box).hidden = true; };
  box.querySelector('[data-pick=upload]').onclick = async () => {
    if (!(await hasStorage())) { msg('El almacenamiento de archivos (R2) no está activo en este servidor. Usa “Agregar por enlace” o reinicia el backend local.', 'error'); return; }
    file.click();
  };
  file.onchange = async () => {
    const f = file.files[0];
    if (!f) return;
    if (f.size > 20 * 1024 * 1024) { msg('La foto pesa más de 20 MiB.', 'error'); return; }
    msg('Subiendo foto…');
    try {
      const r = await fetch('/api/bongara/upload', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': f.type }, body: f });
      const result = await r.json();
      if (!r.ok) throw Error(result.error);
      media.set(result.id, { ...result, proveedor: 'r2', tipo_mime: f.type, nombre_publico: f.name.replace(/\.[^.]+$/, '') });
      input.value = result.id; draw(); records = null;
      msg('Foto subida como borrador privado. Completa su autor y licencia en Contenido digital.', 'ok');
      loadMedia(true).then(draw);
    } catch (e) { msg(e.message, 'error'); }
    finally { file.value = ''; }
  };
  box.querySelector('[data-pick=save-link]').onclick = async (e) => {
    const v = (k) => $(`[data-l=${k}]`, box).value.trim();
    const url = v('url');
    if (!url || !(url.startsWith('/') || /^https?:\/\//.test(url))) { msg('Escribe un enlace que empiece con https:// o una ruta del sitio que empiece con /.', 'error'); return; }
    const ext = (url.split('?')[0].match(/\.(\w+)$/) || [])[1]?.toLowerCase();
    const mime = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif' }[ext] || 'image/jpeg';
    const b = e.currentTarget; b.disabled = true;
    try {
      const { row: m } = await save(null, {
        proveedor: 'externo', contenedor: url.startsWith('/') ? 'trekbon-sitio' : new URL(url).hostname, clave_objeto: url,
        nombre_publico: v('nombre') || 'Foto', tipo_mime: mime, atribucion: v('autor') || null, licencia: v('licencia') || null,
        alt_texto: v('alt') || null, visibilidad: 'publico', procesamiento: 'listo', estado: 'revision',
      }, 'activos_multimedia');
      media.set(m.id, m); input.value = m.id; records = null;
      $('.photo-pick__link', box).hidden = true; draw();
      msg('Foto agregada. Guarda el registro para vincularla.', 'ok');
    } catch (err) { msg(err.message, 'error'); }
    finally { b.disabled = false; }
  };
  draw();
  loadMedia().then(draw);
}
// panel propio para cambiar solo la foto desde la ficha
function photoEditor(row, table = page) {
  const t = schema[table], f = photoField(t);
  if (!f || !user.write || t.readonly) return;
  editor.innerHTML = `<div class="drawer"><header class="drawer__head"><div><span class="drawer__kicker">${esc(t.label)} · Foto</span><h2>${esc(recordName(row))}</h2><p class="muted">Elige una foto existente, sube una nueva o agrégala por enlace.</p></div><button class="icon-btn close" type="button" aria-label="Cerrar">×</button></header>
    <form id="photo-form" class="drawer__body form">${photoPickerHTML(f, row)}<p id="photo-error" class="form-error" hidden role="alert"></p></form>
    <footer class="drawer__foot"><button type="button" class="btn btn--ghost" id="cancel">Cancelar</button><button class="btn btn--primary" id="save" form="photo-form">${icon('shield')}<span>Guardar foto</span></button></footer></div>`;
  $('.close', editor).onclick = closePanel;
  $('#cancel').onclick = closePanel;
  bindPhotoPicker(editor);
  $('#photo-form').onsubmit = async (e) => {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get(f.name) || null;
    if (value === (row[f.name] || null)) { toast('No hay cambios.'); return; }
    const b = $('#save'); b.disabled = true;
    try { await save(row, { [f.name]: value }, table); await closePanel(); records = null; if (page === table) await loadRows(); toast('Foto guardada en Supabase.'); }
    catch (err) { error(err.message, '#photo-error'); }
    finally { b.disabled = false; }
  };
  openPanel();
}

// ---------- sesión ligada a esta pestaña ----------
// Entrar desde el sitio (botón "Administrador"), desde un enlace o con "atrás" siempre
// pide las credenciales: se cierra cualquier sesión anterior. Solo recargar la página
// (F5) dentro de la misma pestaña conserva la sesión abierta.
const TAB_KEY = 'trekbon-admin-tab';
function markTabSession() { try { sessionStorage.setItem(TAB_KEY, '1'); } catch {} }
function clearTabSession() { try { sessionStorage.removeItem(TAB_KEY); } catch {} }
function canResume() {
  let marked = false;
  try { marked = sessionStorage.getItem(TAB_KEY) === '1'; } catch {}
  const nav = performance.getEntriesByType?.('navigation')[0]?.type;
  return marked && nav === 'reload';
}
async function requireCredentials() {
  clearTabSession();
  user = null;
  try { await api('/auth/logout', 'POST', {}, false); } catch {}
  login();
}
// volver con "atrás" desde la caché del navegador también pide las credenciales
addEventListener('pageshow', (e) => { if (e.persisted) requireCredentials(); });

(async () => {
  if (!canResume()) return requireCredentials();
  try { await initialize(); } catch (e) { clearTabSession(); login(e.status === 401 ? '' : e.message); }
})();

// ---------- brillo que sigue al cursor sobre los botones ----------
document.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.target.closest?.('.btn, .icon-btn, .side__nav button, .side__search, .tabs button, .seg label > span, .seg button, .palette li');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--gx', `${e.clientX - r.left}px`);
  el.style.setProperty('--gy', `${e.clientY - r.top}px`);
}, { passive: true });
