// El zorro: el personaje principal, en 3D y con esqueleto. Un solo lienzo que se muda de pantalla en pantalla.
// Mientras carga, o si no hay WebGL, queda su foto. El modelo sale de herramientas/zorro.mjs.
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const ALTO = 2.36, PIE = 0.1, FOV = 24; // lo que abarca la cámara, en medidas del modelo
const UNA = new Set(['saluda', 'celebra', 'triste']);
export const zorro = (clase = '') => `<div class="zorro ${clase}" aria-hidden="true"><i></i><img src="figuras/zorro/reposo.webp" alt="" decoding="async"></div>`;

let T, r, cam, escena, mezcla, modelo, clips, listo, ahora, acto = '', cola = [], sitio, raf = 0, antes = 0, visto = true, gira = 0, mira = 0, lento = 0, flojo = 0, paseo = null, pendiente = '';
const ojo = new IntersectionObserver((l) => { visto = l.at(-1).isIntersecting; pide(); });
const mide = new ResizeObserver(() => talla());

async function prepara() {
  const [t, g, { sinTarjeta }] = await Promise.all([import('./vendor/three.module.min.js'), import('./vendor/three-gltf.min.js'), import('./tablero3d.js')]);
  T = t; if (sinTarjeta()) flojo = 1;
  const { scene, animations } = await new g.GLTFLoader().setMeshoptDecoder(g.MeshoptDecoder).loadAsync('figuras/zorro/zorro.glb');
  r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.domElement.setAttribute('aria-hidden', 'true');
  escena = new T.Scene(); escena.add(new T.HemisphereLight('#ffffff', '#9cc4ff', 2)); const sol = new T.DirectionalLight('#ffffff', 2.6); sol.position.set(-3, 5, 8); escena.add(sol);
  modelo = scene; modelo.traverse((o) => { o.frustumCulled = false; }); escena.add(modelo);
  cam = new T.PerspectiveCamera(FOV, 0.8, 0.1, 30); const y = ALTO / 2 - PIE, d = ALTO / 2 / Math.tan((FOV * Math.PI) / 360); cam.position.set(0, y, d); cam.lookAt(0, y, 0);
  mezcla = new T.AnimationMixer(modelo); clips = Object.fromEntries(animations.map((a) => [a.name, mezcla.clipAction(a)]));
  for (const n of UNA) { clips[n].setLoop(T.LoopOnce); clips[n].clampWhenFinished = true; }
  mezcla.addEventListener('finished', () => pon(cola.shift() || 'reposo'));
  // En reposo, cada tanto mira alrededor, para que no se repita siempre lo mismo.
  mezcla.addEventListener('loop', ({ action }) => { if (action === clips.reposo) pon('mira'); else if (action === clips.mira) pon('reposo'); });
  pon('reposo', 0); mezcla.update(0); await r.compileAsync(escena, cam);
  document.addEventListener('visibilitychange', pide);
}

function pon(nombre, pasa = 0.22) {
  const a = clips[nombre], b = ahora; acto = nombre;
  if (a === b) { a.reset().play(); return; }
  a.reset().setEffectiveWeight(1).play(); if (b) { if (pasa) a.crossFadeFrom(b, pasa); else b.stop(); } ahora = a;
}

function talla() {
  if (!listo || !sitio) return; const w = sitio.clientWidth, h = sitio.clientHeight; if (!w || !h) return;
  r.setPixelRatio(Math.min(devicePixelRatio, flojo ? 1 : 2)); r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); pinta();
}
const pinta = () => r.render(escena, cam);

// Cuadros por segundo: todos al moverse, la mitad en reposo. Si el equipo no da, menos, y al final solo se mueve al reaccionar.
const CADA = [[0, 30], [30, 62], [62, Infinity]];
function pide() {
  if (raf || !listo || !sitio?.isConnected || !visto || document.hidden) return;
  if (quieto.matches) { pinta(); return; }
  antes = performance.now(); raf = requestAnimationFrame(paso);
}
function paso(t) {
  raf = 0; if (!sitio?.isConnected || !visto || document.hidden) return;
  const activo = paseo || UNA.has(acto), cada = CADA[flojo][activo ? 0 : 1], ms = t - antes;
  if (cada === Infinity && !pendiente && ahora.getEffectiveWeight() === 1) { pinta(); return; }
  raf = requestAnimationFrame(paso);
  if (ms < Math.min(cada, 1000) - 4) return;
  antes = t;
  // Lo que tarda de más cada cuadro, en promedio.
  if (ms < 400) { lento += ((ms > Math.min(cada, 62) + 24 ? 1 : 0) - lento) / 20; if (lento > 0.6 && flojo < 2) { flojo++; lento = 0; talla(); } }
  const tapado = (pendiente || paseo) && document.querySelector('dialog[open],#carga:not(.listo)');
  if (pendiente && !tapado) { pon(pendiente); pendiente = ''; }
  const dt = Math.min(ms, 100) / 1000; if (paseo && !tapado) camina(dt);
  gira += (mira - gira) * Math.min(1, dt * 9); modelo.rotation.y = gira; mezcla.update(dt); pinta();
}

// Camina por el sendero hasta su parada y mira hacia donde va. ruta: puntos [x, y] en píxeles.
function camina(dt) {
  const p = paseo; p.va = Math.min(p.va + dt * p.vel, p.largo);
  let k = 1; while (k < p.sumas.length - 1 && p.sumas[k] < p.va) k++;
  const [a, b] = [p.ruta[k - 1], p.ruta[k]], f = (p.va - p.sumas[k - 1]) / (p.sumas[k] - p.sumas[k - 1] || 1);
  sitio.style.translate = `${a[0] + (b[0] - a[0]) * f}px ${a[1] + (b[1] - a[1]) * f}px`; mira = Math.atan2(b[0] - a[0], b[1] - a[1]);
  if (p.va >= p.largo) { paseo = null; mira = 0; pon('saluda', 0.3); }
}

let carga;
// Lo pone en un lugar. saluda: al aparecer. ruta y corre: llega caminando o corriendo.
export function enZorro(lugar, { saluda = false, ruta = null, corre = false } = {}) {
  if (!lugar) return; sitio = lugar; paseo = null; pendiente = ''; cola = []; mira = 0; visto = true;
  const pasea = ruta?.length > 1 && !quieto.matches, [fx, fy] = ruta?.at(-1) || [];
  if (ruta) lugar.style.translate = pasea ? `${ruta[0][0]}px ${ruta[0][1]}px` : `${fx}px ${fy}px`;
  lugar.onclick = () => haz(['saluda', 'celebra'][(lugar.n = (lugar.n || 0) + 1) % 2]);
  carga ||= new Promise((ya) => { (window.requestIdleCallback || setTimeout)(ya, { timeout: 900 }); }).then(prepara).then(() => { listo = true; });
  carga.then(() => {
    if (sitio !== lugar || !lugar.isConnected) return;
    ojo.disconnect(); mide.disconnect(); lugar.append(r.domElement); lugar.classList.add('vive'); gira = 0; modelo.rotation.y = 0;
    if (acto !== 'reposo') pon('reposo', 0); mezcla.update(0); talla();
    if (pasea) {
      const sumas = [0]; for (let i = 1; i < ruta.length; i++) sumas.push(sumas[i - 1] + Math.hypot(ruta[i][0] - ruta[i - 1][0], ruta[i][1] - ruta[i - 1][1]));
      paseo = { ruta, sumas, largo: sumas.at(-1), va: 0, vel: corre ? 210 : 105 }; pon(corre ? 'corre' : 'camina', 0.15);
    } else if (saluda) pendiente = 'saluda';
    ojo.observe(lugar); mide.observe(lugar); pide();
  }).catch(() => { /* sin 3D queda la foto */ if (pasea) lugar.style.translate = `${fx}px ${fy}px`; });
}
// Una reacción: saluda, celebra o triste, las veces que se pida.
export function haz(que, veces = 1) {
  if (!listo || quieto.matches || paseo || !sitio?.isConnected) return;
  pendiente = ''; cola = Array(veces - 1).fill(que); pon(que, 0.12); pide();
}
