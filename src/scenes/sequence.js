// Reproductor de video por fotogramas: dibuja en un canvas una secuencia de WebP
// y la mueve con el scroll o el cursor, hacia adelante y hacia atrás, sin saltos.
// Carga progresiva: primero un fotograma de cada 16, luego rellena los huecos.
export function createSequence(canvas, { path, count, ext = 'webp', onReady }) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const frames = new Array(count);
  let target = 0, shown = 0, raf = 0, running = false, dead = false, readyFired = false;
  let w = 0, h = 0;

  const src = (i) => `${path}/${String(i + 1).padStart(3, '0')}.${ext}`;
  const order = [];
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
  if (!order.includes(count - 1)) order.splice(1, 0, count - 1);

  let next = 0;
  const load = () => {
    if (dead || next >= order.length) return;
    const i = order[next++];
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (dead) return;
      (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).finally(() => {
        frames[i] = img;
        if (!readyFired) { readyFired = true; resize(); onReady?.(); }
        kick();
        load();
      });
    };
    img.onerror = load;
    img.src = src(i);
  };
  // 4 descargas en paralelo
  for (let k = 0; k < 4; k++) load();

  function nearest(i) {
    if (frames[i]) return i;
    for (let d = 1; d < count; d++) {
      if (frames[i - d]) return i - d;
      if (frames[i + d]) return i + d;
    }
    return -1;
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width * dpr));
    h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    draw(true);
  }

  function cover(img, alpha) {
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  let lastKey = '';
  function draw(force) {
    const pos = shown * (count - 1);
    const a = Math.floor(pos), t = pos - a;
    const ia = nearest(a);
    if (ia < 0) return;
    // fundido solo cuando la imagen se está asentando: con movimiento rápido se muestra
    // el cuadro exacto, sin mezclar dos fotos (eso se veía borroso)
    const settling = Math.abs(target - shown) < .004;
    const ib = settling && t > .02 && frames[a + 1] && ia === a ? a + 1 : -1;
    const key = `${ia}|${ib}|${ib >= 0 ? t.toFixed(2) : ''}`;
    if (!force && key === lastKey) return;
    lastKey = key;
    cover(frames[ia], 1);
    if (ib >= 0) cover(frames[ib], t); // fundido entre fotogramas vecinos
    ctx.globalAlpha = 1;
  }

  function tick() {
    raf = 0;
    const d = target - shown;
    shown = Math.abs(d) < .0005 ? target : shown + d * .14;
    draw(false);
    if (running && shown !== target) raf = requestAnimationFrame(tick);
  }
  function kick() { if (running && !raf) raf = requestAnimationFrame(tick); else if (!running) draw(true); }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  return {
    setProgress(p) { target = Math.min(1, Math.max(0, p)); kick(); },
    jump(p) { target = shown = Math.min(1, Math.max(0, p)); draw(true); },
    start() { running = true; kick(); },
    stop() { running = false; cancelAnimationFrame(raf); raf = 0; },
    get progress() { return shown; },
    destroy() { dead = true; this.stop(); ro.disconnect(); },
  };
}
