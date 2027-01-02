// El zorro de la portada, en 3D y con esqueleto. Está en reposo y saluda solo cuando lo tocan.
// Mientras carga, o si no hay WebGL, queda su foto. El modelo sale de herramientas/zorro.mjs.
import { saludo } from './sonido.js';

const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const ALTO = 2.1, PIE = 0.07, FOV = 24; // lo que abarca la cámara, en medidas del modelo
export const zorro = () => '<button class="zorro" aria-label="Saludar al zorro"><i></i><img src="figuras/zorro/reposo.webp?v=105a0091" alt="" decoding="async"></button>';

let r, cam, escena, mezcla, clips, listo, ahora, sitio, raf = 0, antes = 0, visto = true, lento = 0, flojo = 0, hasta = 0, carga;
const ojo = new IntersectionObserver((l) => { visto = l.at(-1).isIntersecting; pide(); });
const mide = new ResizeObserver(() => talla());

async function prepara() {
  const [T, g, { sinTarjeta }] = await Promise.all([import('./vendor/three.module.min.js'), import('./vendor/three-gltf.min.js'), import('./tablero3d.js')]);
  if (sinTarjeta()) flojo = 1;
  const { scene, animations } = await new g.GLTFLoader().setMeshoptDecoder(g.MeshoptDecoder).loadAsync('figuras/zorro/zorro.glb?v=73a3abc5');
  r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.domElement.setAttribute('aria-hidden', 'true');
  escena = new T.Scene(); escena.add(scene, new T.HemisphereLight('#ffffff', '#9cc4ff', 2)); const sol = new T.DirectionalLight('#ffffff', 2.6); sol.position.set(-3, 5, 8); escena.add(sol);
  scene.traverse((o) => { o.frustumCulled = false; });
  cam = new T.PerspectiveCamera(FOV, 0.8, 0.1, 30); const y = ALTO / 2 - PIE, d = ALTO / 2 / Math.tan((FOV * Math.PI) / 360); cam.position.set(0, y, d); cam.lookAt(0, y, 0);
  mezcla = new T.AnimationMixer(scene); clips = Object.fromEntries(animations.map((a) => [a.name, mezcla.clipAction(a)]));
  clips.saluda.setLoop(T.LoopOnce); clips.saluda.clampWhenFinished = true; mezcla.addEventListener('finished', () => pon('reposo'));
  // Cada tanto mira alrededor, para que el reposo no se repita siempre igual.
  mezcla.addEventListener('loop', ({ action }) => { if (action === clips.reposo) pon('mira'); else if (action === clips.mira) pon('reposo'); });
  pon('reposo', 0); mezcla.update(0); await r.compileAsync(escena, cam);
  document.addEventListener('visibilitychange', pide); listo = true;
}
function pon(nombre, pasa = 0.22) {
  const a = clips[nombre], b = ahora; if (a === b) return;
  a.reset().setEffectiveWeight(1).play(); if (b) { if (pasa) a.crossFadeFrom(b, pasa); else b.stop(); } ahora = a;
}
function talla() {
  if (!listo || !sitio) return; const w = sitio.clientWidth, h = sitio.clientHeight; if (!w || !h) return;
  r.setPixelRatio(Math.min(devicePixelRatio, flojo ? 1 : 2)); r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); r.render(escena, cam);
}

// Milisegundos entre cuadros, al saludar y en reposo. Si el equipo no da, baja; al final solo se mueve al saludar.
const CADA = [[0, 30], [30, 62], [62, Infinity]], vivo = () => listo && sitio?.isConnected && visto && !document.hidden;
function pide() { if (raf || !vivo() || quieto.matches) return; antes = performance.now(); raf = requestAnimationFrame(paso); }
function paso(t) {
  raf = 0; if (!vivo()) return;
  const cada = CADA[flojo][ahora === clips.saluda ? 0 : 1], ms = t - antes;
  if (cada === Infinity && ahora.getEffectiveWeight() === 1) { r.render(escena, cam); return; }
  raf = requestAnimationFrame(paso); if (ms < Math.min(cada, 62) - 4) return;
  antes = t;
  if (ms < 400) { lento += ((ms > Math.min(cada, 62) + 24 ? 1 : 0) - lento) / 20; if (lento > 0.6 && flojo < 2) { flojo++; lento = 0; talla(); } }
  mezcla.update(Math.min(ms, 100) / 1000); r.render(escena, cam);
}

function saluda() {
  const t = performance.now(); if (t < hasta) return; hasta = t + 2300; // un saludo a la vez
  saludo(); if (listo && !quieto.matches) { pon('saluda', 0.12); pide(); }
}
export function enZorro(lugar) {
  sitio = lugar; visto = true; lugar.onclick = saluda;
  carga ||= new Promise((ya) => { (window.requestIdleCallback || setTimeout)(ya, { timeout: 900 }); }).then(prepara);
  carga.then(() => {
    if (sitio !== lugar || !lugar.isConnected) return;
    ojo.disconnect(); mide.disconnect(); lugar.append(r.domElement); lugar.classList.add('vive'); talla(); ojo.observe(lugar); mide.observe(lugar); pide();
  }).catch(() => { /* sin 3D queda la foto */ });
}
