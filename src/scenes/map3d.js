// Bongará en 3D: contorno oficial (Osinergmin, ID 0103) extruido, curvas de nivel ilustrativas
// en shader, borde luminoso y marcadores de las cataratas con selección por clic.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function createMap(canvas, { boundary, points, onSelect, onWheelHint, reduced = false }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 200);
  camera.position.set(0, 13, 13);

  // proyección local con corrección de longitud por latitud
  const lons = boundary.map((p) => p[0]), lats = boundary.map((p) => p[1]);
  const cx = (Math.min(...lons) + Math.max(...lons)) / 2, cy = (Math.min(...lats) + Math.max(...lats)) / 2;
  const K = 10, cos = Math.cos(cy * Math.PI / 180);
  const project = (lon, lat) => new THREE.Vector2((lon - cx) * cos * K, (lat - cy) * K);

  const shape = new THREE.Shape(boundary.map(([lon, lat]) => project(lon, lat)));
  const DEPTH = .55;
  const geo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: .08, bevelSize: .06, bevelSegments: 3, curveSegments: 1 });
  geo.rotateX(-Math.PI / 2);

  const uniforms = { uTime: { value: 0 }, uFocus: { value: new THREE.Vector3(99, 0, 99) } };
  const land = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `
      varying vec3 vP; varying vec3 vN; uniform float uTime; uniform vec3 uFocus;
      float h(vec2 p){ return sin(p.x*1.3+sin(p.y*.8))*.5 + sin(p.y*1.7+p.x*.4)*.35 + sin((p.x-p.y)*3.1)*.15; }
      void main(){
        vec3 deep = vec3(.02,.13,.11), canopy = vec3(.10,.55,.33), cyan = vec3(.18,.89,.94);
        if (vN.y < .5) { // laterales: cristal oscuro con brillo cian hacia arriba
          float t = clamp(vP.y / ${DEPTH.toFixed(2)}, 0., 1.);
          gl_FragColor = vec4(mix(vec3(.01,.05,.06), cyan * .55, pow(t, 3.)), 1.); return;
        }
        float e = h(vP.xz * .55) + h(vP.xz * 1.4 + 7.) * .4;
        float lines = abs(fract(e * 5. - uTime * .05) - .5) / fwidth(e * 5.);
        float contour = 1. - min(lines, 1.);
        vec3 col = mix(deep, canopy, smoothstep(-.8, 1., e));
        col += cyan * contour * .45;
        float d = distance(vP.xz, uFocus.xz);
        col += cyan * smoothstep(1.4, 0., d) * .35;
        col += cyan * (1. - smoothstep(0., .05, abs(fract(d * 1.2 - uTime * .6) - .5))) * smoothstep(3., 0., d) * .4;
        gl_FragColor = vec4(col, 1.);
      }`,
  }));
  scene.add(land);

  // borde luminoso
  const edge = boundary.map(([lon, lat]) => { const v = project(lon, lat); return new THREE.Vector3(v.x, DEPTH + .09, -v.y); });
  edge.push(edge[0].clone());
  const edgeLine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge, true), 900, .025, 6, true), new THREE.MeshBasicMaterial({ color: '#2de2f0' }));
  scene.add(edgeLine);
  const shadow = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: '#2de2f0', transparent: true, opacity: .07 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.4; shadow.scale.setScalar(1.06);
  scene.add(shadow);

  // rejilla de suelo
  const grid = new THREE.GridHelper(40, 40, '#0f3d44', '#0b2a30');
  grid.position.y = -.42;
  grid.material.transparent = true; grid.material.opacity = .5;
  scene.add(grid);

  // marcadores
  const wide = () => canvas.clientWidth > 900;
  const home = () => (wide() ? new THREE.Vector3(-2.6, 0, .5) : new THREE.Vector3(0, 0, 0));
  const markers = points.map((p, i) => {
    const lift = i * .55;
    const v = project(p.lon, p.lat);
    const g = new THREE.Group();
    g.position.set(v.x, DEPTH + .1, -v.y);
    const pin = new THREE.Mesh(new THREE.ConeGeometry(.14, .5, 24), new THREE.MeshBasicMaterial({ color: '#e9f2f1' }));
    pin.rotation.x = Math.PI; pin.position.y = .55;
    const head = new THREE.Mesh(new THREE.SphereGeometry(.17, 24, 16), new THREE.MeshBasicMaterial({ color: '#2de2f0' }));
    head.position.y = .85;
    const ring = new THREE.Mesh(new THREE.RingGeometry(.2, .26, 48), new THREE.MeshBasicMaterial({ color: '#2de2f0', transparent: true, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = .02;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1 + lift, 8, 1, true), new THREE.MeshBasicMaterial({ color: '#2de2f0', transparent: true, opacity: .25 }));
    beam.position.y = 1 + (1 + lift) / 2;
    const hit = new THREE.Mesh(new THREE.SphereGeometry(.45, 8, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = .7; hit.userData.id = p.id;
    g.add(pin, head, ring, beam, hit);
    g.userData = { id: p.id, ring, head, beam, hit, lift };
    scene.add(g);
    return g;
  });

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = .06;
  controls.minDistance = 2.5; controls.maxDistance = 30;
  controls.maxPolarAngle = Math.PI * .46;
  controls.autoRotate = !reduced; controls.autoRotateSpeed = .5;
  controls.target.copy(home());
  camera.position.add(home());
  // La rueda sola desplaza la página; Ctrl/⌘ + rueda (o pellizco en el touchpad) acerca.
  // En pantallas táctiles un dedo desplaza la página y dos dedos giran o acercan.
  controls.enableZoom = false;
  controls.touches.ONE = -1;
  canvas.style.touchAction = 'pan-y';
  function zoom(factor) {
    controls.autoRotate = false;
    const off = camera.position.clone().sub(controls.target);
    const len = Math.min(controls.maxDistance, Math.max(controls.minDistance, off.length() * factor));
    camera.position.copy(controls.target).add(off.setLength(len));
  }
  canvas.addEventListener('wheel', (e) => {
    if (!(e.ctrlKey || e.metaKey)) { onWheelHint?.(); return; }
    e.preventDefault();
    zoom(Math.exp(e.deltaY * .002));
  }, { passive: false });

  // cámara animada hacia un punto
  let fly = null;
  function focus(id) {
    const m = markers.find((x) => x.userData.id === id);
    if (!m) return;
    markers.forEach((x) => x.userData.head.material.color.set(x === m ? '#ff6a2b' : '#2de2f0'));
    uniforms.uFocus.value.copy(m.position);
    controls.autoRotate = false;
    const to = m.position.clone();
    if (wide()) { const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).setY(0).normalize(); to.add(right.multiplyScalar(1.7)); }
    const dir = camera.position.clone().sub(controls.target).normalize();
    const camTo = to.clone().add(dir.multiplyScalar(4.5)).setY(to.y + 3.6);
    fly = { t: 0, fromT: controls.target.clone(), toT: to, fromC: camera.position.clone(), toC: camTo };
    if (reduced) fly.t = 1;
  }
  function reset() {
    markers.forEach((x) => x.userData.head.material.color.set('#2de2f0'));
    uniforms.uFocus.value.set(99, 0, 99);
    fly = { t: reduced ? 1 : 0, fromT: controls.target.clone(), toT: home(), fromC: camera.position.clone(), toC: new THREE.Vector3(0, 13, 13).add(home()) };
    controls.autoRotate = !reduced;
  }

  // selección con el puntero
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hits = markers.map((m) => m.userData.hit);
  let downAt = null;
  const pick = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects(hits)[0]?.object.userData.id;
  };
  canvas.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; controls.autoRotate = false; });
  canvas.addEventListener('pointerup', (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
    const id = pick(e);
    if (id) { focus(id); onSelect?.(id); }
  });
  canvas.addEventListener('pointermove', (e) => { canvas.style.cursor = pick(e) ? 'pointer' : 'grab'; });

  // etiquetas HTML que siguen a los marcadores
  const labels = new Map();
  const attachLabel = (id, el) => labels.set(id, el);
  const tmp = new THREE.Vector3();

  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.multiplyScalar(1); camera.updateProjectionMatrix(); };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  // reloj simple (THREE.Clock está obsoleto en r186)
  const clock = { last: performance.now(), elapsedTime: 0, getDelta() { const n = performance.now(), d = (n - this.last) / 1000; this.last = n; this.elapsedTime += d; return d; } };
  let raf = 0, running = false;
  function frame() {
    raf = 0;
    const dt = Math.min(clock.getDelta(), .05);
    const t = clock.elapsedTime;
    uniforms.uTime.value = reduced ? 0 : t;
    if (fly) {
      fly.t = Math.min(1, fly.t + dt * .9);
      const k = 1 - Math.pow(1 - fly.t, 3);
      controls.target.lerpVectors(fly.fromT, fly.toT, k);
      camera.position.lerpVectors(fly.fromC, fly.toC, k);
      if (fly.t >= 1) fly = null;
    }
    controls.update();
    markers.forEach((m, i) => {
      const s = 1 + ((t * .8 + i * .25) % 1) * 2.4;
      m.userData.ring.scale.setScalar(reduced ? 1.5 : s);
      m.userData.ring.material.opacity = reduced ? .6 : 1 - ((t * .8 + i * .25) % 1);
      m.userData.head.position.y = .85 + (reduced ? 0 : Math.sin(t * 2 + i) * .06);
      const el = labels.get(m.userData.id);
      if (el) {
        tmp.copy(m.position); tmp.y += 2.05 + m.userData.lift; tmp.project(camera);
        el.style.transform = `translate(${(tmp.x * .5 + .5) * canvas.clientWidth}px, ${(-tmp.y * .5 + .5) * canvas.clientHeight}px) translate(-50%, -100%)`;
        el.style.opacity = tmp.z < 1 ? 1 : 0;
      }
    });
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }
  return {
    focus, reset, attachLabel, zoom,
    start() { if (running) return; running = true; clock.getDelta(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); raf = 0; },
  };
}
