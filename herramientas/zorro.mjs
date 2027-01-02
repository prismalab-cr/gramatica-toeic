// Prepara el zorro de Meshy para la web: menos peso y animaciones corregidas.
//   npm i three @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp
//   node zorro.mjs original.glb zorro.glb
// El original (Meshy, todas las animaciones en un archivo, esqueleto Mixamo) no va en el repositorio.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, resample, simplify, textureCompress, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import * as T from 'three';

const [,, entra, sale] = process.argv, FPS = 30;
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(entra), root = doc.getRoot();

// El esqueleto, copiado a three para hacer las cuentas.
const nodos = root.listNodes(), obj = new Map(nodos.map((n) => { const o = new T.Object3D(); o.name = n.getName(); o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale()); return [n, o]; }));
nodos.forEach((n) => n.listChildren().forEach((h) => obj.get(n).add(obj.get(h))));
const mundo = new T.Object3D(); nodos.filter((n) => !n.getParentNode()).forEach((n) => mundo.add(obj.get(n)));
const huesos = root.listSkins()[0].listJoints(), de = (s) => obj.get(nodos.find((n) => n.getName() === `mixamorig:${s}`)), cadera = de('Hips');

// Lee cada clip como funciones del tiempo.
const clips = {};
for (const a of root.listAnimations()) {
  const t = []; let dura = 0;
  for (const c of a.listChannels()) {
    const p = c.getTargetPath(), s = c.getSampler(), x = s.getInput().getArray(), y = s.getOutput().getArray(), o = obj.get(c.getTargetNode());
    dura = Math.max(dura, x.at(-1)); if (p === 'scale' || (p === 'translation' && o !== cadera)) continue;
    const I = p === 'rotation' ? T.QuaternionLinearInterpolant : T.LinearInterpolant; t.push([o, p === 'rotation' ? 'quaternion' : 'position', new I(Float32Array.from(x), Float32Array.from(y), p === 'rotation' ? 4 : 3)]);
  }
  clips[a.getName()] = { dura, pon: (s) => t.forEach(([o, k, f]) => o[k].fromArray(f.evaluate(s))) };
  a.listChannels().forEach((c) => c.dispose()); a.listSamplers().forEach((c) => c.dispose()); a.dispose();
}

const suave = (a, b, x) => T.MathUtils.smoothstep(x, a, b), v = (x, y, z) => new T.Vector3(x, y, z).normalize();
// Gira un hueso para que apunte a una dirección del mundo, con peso w. Los huesos van a lo largo de su eje Y.
function apunta(o, dir, w) {
  mundo.updateMatrixWorld(true);
  const q = o.getWorldQuaternion(new T.Quaternion()), p = o.parent.getWorldQuaternion(new T.Quaternion());
  const meta = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0).applyQuaternion(q), dir).multiply(q);
  o.quaternion.slerp(p.invert().multiply(meta), w);
}
const gira = (o, x, y = 0, z = 0) => { // en los ejes del mundo
  mundo.updateMatrixWorld(true); const p = o.parent.getWorldQuaternion(new T.Quaternion());
  const g = new T.Quaternion().setFromEuler(new T.Euler(x, y, z)); o.quaternion.premultiply(p.clone().invert().multiply(g).multiply(p));
};
const foto = () => huesos.map((n) => obj.get(n).quaternion.clone());
// El brazo sube por fuera de la cabeza. Así la mano nunca toca la cara. lado: -1 derecho, 1 izquierdo.
function brazo(lado, sube, mano, w, palma = 0) {
  const n = lado < 0 ? 'Right' : 'Left', r = (g) => (g * Math.PI) / 180, d = (g) => v(lado * Math.cos(r(g)), Math.sin(r(g)), 0.22);
  apunta(de(`${n}Arm`), d(sube), w); apunta(de(`${n}ForeArm`), d(mano), w); apunta(de(`${n}Hand`), d(mano + 6), w);
  if (!palma) return; // abre los dedos y muestra la palma al frente
  const h = de(`${n}Hand`); h.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), palma * w));
  for (const x of ['Middle1', 'Middle2', 'Middle3', 'Thumb2', 'Thumb3']) apunta(de(`${n}Hand${x}`), d(mano + (x[0] === 'T' ? 30 : 8)), w * 0.9);
}

const quieto = clips.Idle_3, mira = clips.Idle; mira.pon(0); const mira0 = foto();
const haz = {
  reposo: [quieto.dura, (t) => quieto.pon(t)],
  // Idle se daba la vuelta hasta quedar de espaldas: se queda con una parte del giro.
  mira: [mira.dura, (t) => { mira.pon(t); huesos.forEach((n, i) => { const o = obj.get(n); o.quaternion.copy(mira0[i].clone().slerp(o.quaternion, 0.28)); }); }],
  saluda: [2.6, (t) => {
    quieto.pon(t); const w = suave(0, 0.35, t) * (1 - suave(2.15, 2.6, t)), o = Math.sin((t - 0.35) * Math.PI * 3.4) * suave(0.25, 0.5, t) * (1 - suave(2, 2.3, t));
    gira(de('Head'), 0, 0, 0.1 * w + 0.02 * o); brazo(-1, 20, 50 + 18 * o, w, 1.5);
  }],
  celebra: [clips.Cheer_with_Both_Hands_1.dura, (t) => {
    const c = clips.Cheer_with_Both_Hands_1; quieto.pon(t); const base = foto(); c.pon(t); huesos.forEach((n, i) => { const o = obj.get(n); o.quaternion.copy(base[i].slerp(o.quaternion, 0.5)); }); const w = suave(0.1, 0.4, t) * (1 - suave(c.dura - 0.35, c.dura, t)), o = Math.sin((t - 0.4) * Math.PI * 4);
    for (const l of [-1, 1]) brazo(l, 24 + 10 * o, 50 + 12 * o, w, -1.5 * l);
    cadera.position.y += 0.12 * Math.max(0, o) * w;
  }],
  triste: [2.8, (t) => {
    quieto.pon(t); const w = suave(0, 0.5, t) * (1 - suave(2.2, 2.8, t)), no = Math.sin((t - 0.5) * Math.PI * 1.6) * suave(0.5, 0.8, t) * (1 - suave(1.9, 2.2, t));
    gira(de('Spine1'), 0.16 * w); gira(de('Neck'), 0.12 * w); gira(de('Head'), 0.26 * w, 0.2 * no, 0.07 * w);
  }],
  camina: [clips.Walking.dura, (t) => clips.Walking.pon(t)],
  corre: [clips.Running.dura, (t) => clips.Running.pon(t)],
};

const buf = root.listBuffers()[0];
for (const [nombre, [dura, pon]] of Object.entries(haz)) {
  const n = Math.round(dura * FPS), tiempos = [], giros = huesos.map(() => []), sitio = [];
  for (let i = 0; i <= n; i++) {
    const t = (dura * i) / n; pon(t); tiempos.push(t); sitio.push(...cadera.position.toArray());
    huesos.forEach((h, k) => { const q = obj.get(h).quaternion.clone().normalize(), l = giros[k]; if (l.length && q.dot(new T.Quaternion().fromArray(l, l.length - 4)) < 0) q.set(-q.x, -q.y, -q.z, -q.w); l.push(...q.toArray()); });
  }
  const a = doc.createAnimation(nombre), e = doc.createAccessor().setType('SCALAR').setArray(Float32Array.from(tiempos)).setBuffer(buf);
  const canal = (h, que, tipo, l) => { const s = doc.createAnimationSampler().setInput(e).setOutput(doc.createAccessor().setType(tipo).setArray(Float32Array.from(l)).setBuffer(buf)); a.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(h).setTargetPath(que).setSampler(s)); };
  huesos.forEach((h, k) => canal(h, 'rotation', 'VEC4', giros[k])); canal(nodos.find((x) => obj.get(x) === cadera), 'translation', 'VEC3', sitio);
}

// El acabado mate no necesita los mapas de relieve ni de brillo.
for (const m of root.listMaterials()) m.setNormalTexture(null).setMetallicRoughnessTexture(null).setMetallicFactor(0).setRoughnessFactor(0.62).setDoubleSided(false);
await doc.transform(prune(), dedup(), weld(), simplify({ simplifier: MeshoptSimplifier, ratio: 0.42, error: 0.004 }), resample({ tolerance: 0.0006 }),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 86 }), prune(), meshopt({ encoder: MeshoptEncoder, level: 'high' }));
await io.write(sale, doc);
const p = root.listMeshes()[0].listPrimitives()[0]; console.log(p.getIndices().getCount() / 3, 'caras', p.getAttribute('POSITION').getCount(), 'vértices', root.listTextures().map((t) => t.getImage().length));
