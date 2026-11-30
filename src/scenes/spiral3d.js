// Espiral 3D de tarjetas alrededor de una cascada.
// Las tarjetas están sobre una hélice que rodea la caída de agua; al hacer scroll la
// espiral gira y baja, trae cada catarata al frente y el agua termina en una poza.
export function createSpiral3D(scene, { count, onActive }) {
  const cards = [...scene.querySelectorAll('.s3-card')];
  const STEP = (Math.PI * 2) / Math.max(4, count) * 1.15; // ángulo entre tarjetas
  let R = 0, DY = 0, pos = 0, target = 0, raf = 0, active = -1;

  function measure() {
    const w = scene.clientWidth, h = scene.clientHeight;
    R = Math.min(w * .34, 430);
    DY = Math.min(h * .3, 260);
    scene.style.setProperty("--axis", `${-R}px`);
  }

  function layout() {
    const k = pos * (count - 1);
    cards.forEach((card, i) => {
      const a = (i - k) * STEP;                 // ángulo de la tarjeta respecto al frente
      const x = Math.sin(a) * R;
      const z = Math.cos(a) * R - R;            // 0 al frente, -2R atrás
      const y = (i - k) * DY;                   // baja en espiral
      const near = Math.max(0, 1 - Math.abs(i - k));
      const depth = (z + 2 * R) / (2 * R);      // 1 al frente, 0 atrás
      card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(a * 180 / Math.PI * .35).toFixed(2)}deg) scale(${(.82 + near * .18).toFixed(3)})`;
      card.style.opacity = Math.abs(i - k) > 2.2 ? 0 : (.35 + depth * .65).toFixed(3);
      card.style.filter = `brightness(${(.45 + depth * .55).toFixed(3)})`;
      card.classList.toggle('is-active', Math.abs(i - k) < .5);
    });
    scene.style.setProperty('--k', k.toFixed(3));
    const now = Math.round(k);
    if (now !== active) { active = now; onActive?.(now); }
  }

  function frame() {
    const d = target - pos;
    pos = Math.abs(d) < .0005 ? target : pos + d * .12;
    layout();
    raf = pos !== target ? requestAnimationFrame(frame) : 0;
  }

  const ro = new ResizeObserver(() => { measure(); layout(); });
  ro.observe(scene);
  measure(); layout();

  return {
    setProgress(p) { target = Math.min(1, Math.max(0, p)); if (!raf) raf = requestAnimationFrame(frame); },
    get active() { return active; },
  };
}
