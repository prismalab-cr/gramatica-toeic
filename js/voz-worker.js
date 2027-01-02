// Voz neuronal en el navegador (Supertonic 3 con onnxruntime-web). Todo corre
// en este dispositivo: el texto no se envía a ningún lado.
import * as ort from './vendor/ort/ort.wasm.min.mjs';

const RAIZ = new URL('../voz/modelo3/', import.meta.url).href;
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('./vendor/ort/', import.meta.url).href;

const HZ = 44100, TROZO = 3072, DIM = 144; // 512 × 6 muestras por paso, 24 × 6 canales
const PARTES = { duracion: 1, texto: 1, vector: 4, onda: 2 };
const TOTAL = 103_064_000;
const M = {};
let letras, voces, bajado = 0;

async function archivo(nombre) {
  const url = RAIZ + nombre;
  let caja, r;
  try { caja = await caches.open('gramatica-voz-3'); r = await caja.match(url); } catch { /* sin caché */ }
  if (!r) {
    r = await fetch(url);
    if (!r.ok) throw new Error(`${nombre}: ${r.status}`);
    if (caja) try { await caja.put(url, r.clone()); } catch { /* sin espacio */ }
  }
  const partes = [], lector = r.body.getReader();
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    partes.push(value); bajado += value.length;
    postMessage({ avance: Math.min(bajado / TOTAL, 1) });
  }
  return junta(partes);
}
function junta(partes) {
  const o = new Uint8Array(partes.reduce((n, x) => n + x.length, 0)); let i = 0;
  for (const x of partes) { o.set(x, i); i += x.length; }
  return o;
}

async function cargar() {
  try { await caches.delete('gramatica-voz-1'); } catch { /* sin caché */ } // el modelo anterior, que ya no se usa
  letras = new Int16Array((await archivo('letras.bin')).buffer);
  voces = new Float32Array((await archivo('voces.bin')).buffer);
  for (const [k, n] of Object.entries(PARTES)) {
    const p = []; for (let i = 0; i < n; i++) p.push(await archivo(`${k}-${i}.bin`));
    M[k] = await ort.InferenceSession.create(junta(p), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  }
}

const f32 = (d, dims) => new ort.Tensor('float32', d, dims);
// Ruido con semilla fija: la misma frase suena siempre igual.
function azar(s) { return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

let pasosYa = 6; // baja a 5 en equipos lentos, para no hacer esperar
async function sintetiza(texto, voz, semilla, pasos = pasosYa, ritmo = 0.95) {
  const reloj = performance.now();
  let t = texto.normalize('NFKD').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[—–]/g, '-').replace(/[[\]|/#]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!/[.!?;:,'")]$/.test(t)) t += '.';
  t = `<en>${t}</en>`;
  const ids = BigInt64Array.from([...t].map((c) => letras[c.codePointAt(0)] ?? -1).filter((x) => x >= 0), BigInt), L = ids.length;
  const text_ids = new ort.Tensor('int64', ids, [1, L]), text_mask = f32(new Float32Array(L).fill(1), [1, 1, L]);
  const b = voz * (12800 + 128), style_ttl = f32(voces.slice(b, b + 12800), [1, 50, 256]), style_dp = f32(voces.slice(b + 12800, b + 12928), [1, 8, 16]);
  const dur = (await M.duracion.run({ text_ids, style_dp, text_mask })).duration.data[0] / ritmo;
  const { text_emb } = await M.texto.run({ text_ids, style_ttl, text_mask });
  const largo = Math.ceil((dur * HZ) / TROZO), r = azar(semilla), n = DIM * largo, x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = Math.sqrt(-2 * Math.log(Math.max(1e-4, r()))) * Math.cos(2 * Math.PI * r());
  let noisy_latent = f32(x, [1, DIM, largo]);
  const latent_mask = f32(new Float32Array(largo).fill(1), [1, 1, largo]), total_step = f32(new Float32Array([pasos]), [1]);
  for (let k = 0; k < pasos; k++) {
    noisy_latent = (await M.vector.run({ noisy_latent, text_emb, style_ttl, latent_mask, text_mask, current_step: f32(new Float32Array([k]), [1]), total_step })).denoised_latent;
  }
  const w = (await M.onda.run({ latent: noisy_latent })).wav_tts.data;
  if (performance.now() - reloj > dur * 1200) pasosYa = 5;
  return new Float32Array(w.subarray(0, Math.min(w.length, Math.round(dur * HZ))));
}

// Tras dos puntos se comía la primera palabra.
const decir = ({ texto, voz }) => sintetiza(texto.replace(/^(From|To|Date|Subject|Cc):/, '$1,'), voz, 7);

onmessage = async ({ data }) => {
  try {
    if (data.cargar) { await cargar(); postMessage({ lista: true }); return; }
    const onda = await decir(data);
    postMessage({ id: data.id, onda }, [onda.buffer]);
  } catch (e) { postMessage({ id: data.id, error: String(e) }); }
};
