// Convierte un personaje de Meshy en una figura de la Tienda: una foto y un saludo animado.
//   npm i three esbuild sharp playwright
//   node herramientas/avatar-meshy.mjs personaje.glb zorro
// El GLB lleva esqueleto Mixamo y la animación Idle 3 (o Idle). El saludo se hace aquí, con el brazo
// por fuera de la cabeza, porque los de Meshy meten la mano en la cara de los personajes cabezones.
// Salen figuras/avatares/<id>.webp y <id>-vivo.webp. Después, agrega el id a VIVOS en data/tienda.js.
import { build } from 'esbuild';
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const [,, glb, id] = process.argv, LADO = 184, SALIDA = fileURLToPath(new URL('../figuras/avatares/', import.meta.url));
if (!glb || !/^[a-z]+$/.test(id || '')) { console.error('Uso: avatar-meshy.mjs personaje.glb id'); process.exit(1); }

// Esto corre en el navegador.
const PAGINA = `
import * as T from 'three'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
window.abre = async (datos, lado) => {
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(atob(datos), (c) => c.charCodeAt(0)).buffer, '');
  const de = (n) => { let r; scene.traverse((o) => { if (o.isBone && o.name.replace(/^mixamorig:?/, '') === n) r = o; }); if (!r) throw Error('Falta el hueso ' + n); return r; };
  const clip = ['Idle_3', 'Idle'].map((n) => animations.find((a) => a.name === n)).find(Boolean); if (!clip) throw Error('Falta la animación Idle 3');
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(lado, lado); r.setPixelRatio(2); document.body.append(r.domElement);
  const escena = new T.Scene(); escena.add(scene, new T.HemisphereLight('#ffffff', '#9cc4ff', 2)); const sol = new T.DirectionalLight('#ffffff', 2.6); sol.position.set(-3, 5, 8); escena.add(sol);
  const mezcla = new T.AnimationMixer(scene); mezcla.clipAction(clip).play(); mezcla.setTime(0); scene.updateMatrixWorld(true);
  // Encuadre de busto: de las orejas al pecho, según el alto del personaje.
  const caja = new T.Box3().setFromObject(scene, true), alto = caja.max.y - caja.min.y, abarca = alto * 0.79, y = caja.max.y - abarca * 0.44, cam = new T.PerspectiveCamera(24, 1, 0.1, 50);
  cam.position.set(0, y, abarca / 2 / Math.tan(Math.PI / 15)); cam.lookAt(0, y, 0); scene.traverse((o) => { o.frustumCulled = false; });
  const suave = (a, b, x) => T.MathUtils.smoothstep(x, a, b), rad = (g) => (g * Math.PI) / 180;
  const d = (g) => new T.Vector3(-Math.cos(rad(g)), Math.sin(rad(g)), 0.22).normalize();
  const apunta = (o, dir, w) => { scene.updateMatrixWorld(true); const q = o.getWorldQuaternion(new T.Quaternion()), p = o.parent.getWorldQuaternion(new T.Quaternion()); o.quaternion.slerp(p.invert().multiply(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0).applyQuaternion(q), dir).multiply(q)), w); };
  window.cuadro = (t) => {
    mezcla.setTime(t % clip.duration);
    const w = suave(0.2, 0.55, t) * (1 - suave(2.35, 2.8, t)), o = Math.sin((t - 0.55) * Math.PI * 3.4) * suave(0.45, 0.7, t) * (1 - suave(2.2, 2.5, t)), mano = 50 + 18 * o;
    if (w > 0) {
      de('Head').rotateZ(0.1 * w + 0.02 * o);
      apunta(de('RightArm'), d(20), w); apunta(de('RightForeArm'), d(mano), w); const h = de('RightHand'); apunta(h, d(mano + 6), w); h.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), 1.5 * w));
      for (const [x, g] of [['Middle1', 8], ['Middle2', 8], ['Middle3', 8], ['Thumb2', 30], ['Thumb3', 30]]) { let b; try { b = de('RightHand' + x); } catch { continue; } apunta(b, d(mano + g), w * 0.9); }
    }
    r.render(escena, cam); return r.domElement.toDataURL('image/png').slice(22);
  };
  return clip.duration;
};`;
const { outputFiles: [js] } = await build({ stdin: { contents: PAGINA, resolveDir: process.cwd() }, bundle: true, format: 'iife', write: false });
const nav = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
try {
  const p = await nav.newPage(); await p.setContent('<body></body>'); await p.addScriptTag({ content: js.text });
  const dura = await p.evaluate(([a, b]) => window.abre(a, b), [readFileSync(glb).toString('base64'), LADO]);
  // El saludo a 12 cuadros por segundo; el reposo, que casi no se mueve, a cuatro. Termina donde empezó.
  const tiempos = []; for (let t = 0; t < dura - 0.01; t += t < 2.9 ? 0.08 : 0.24) tiempos.push(t);
  const fotos = []; for (const t of tiempos) fotos.push(await sharp(Buffer.from(await p.evaluate((x) => window.cuadro(x), t), 'base64')).resize(LADO, LADO).png().toBuffer());
  await sharp(Buffer.from(await p.evaluate(() => window.cuadro(0)), 'base64')).resize(240, 240).webp({ quality: 86 }).toFile(`${SALIDA}${id}.webp`);
  const i = await sharp(fotos, { join: { animated: true } }).webp({ quality: 58, alphaQuality: 70, effort: 6, minSize: true, mixed: true, loop: 0, delay: tiempos.map((t) => (t < 2.9 ? 80 : 240)) }).toFile(`${SALIDA}${id}-vivo.webp`);
  console.log(`${id}: ${fotos.length} cuadros, ${Math.round(i.size / 1024)} KB`);
} finally { await nav.close(); }
