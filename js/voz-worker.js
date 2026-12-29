// Voz neuronal en el navegador (Supertonic 3 con onnxruntime-web). Todo corre
// en este dispositivo: el texto no se envía a ningún lado.
import * as ort from './vendor/ort/ort.wasm.min.mjs';

const RAIZ = new URL('../voz/', import.meta.url).href;
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL('./vendor/ort/', import.meta.url).href;

const HZ = 44100, TROZO = 3072, DIM = 144; // 512 × 6 muestras por paso, 24 × 6 canales
const PARTES = { duracion: 1, texto: 2, vector: 3, onda: 2 };
const TOTAL = 95_721_000;
const M = {};
let letras, voces, bajado = 0;

async function archivo(nombre) {
  const url = RAIZ + nombre;
  let caja, r;
  try { caja = await caches.open('gramatica-voz-1'); r = await caja.match(url); } catch { /* sin caché */ }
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

let pasosYa = 8; // baja a 5 en equipos lentos, para no hacer esperar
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

// El modelo suele dejar mudo el comienzo de una oración corta ("Here they are." salía en
// silencio). Por eso las cortas se dicen después de esta otra, que se recorta y no se oye.
const PREVIA = 'I have something to tell you.', CORTA = 60, PASO = 441; // centésimas de segundo
function energia(d) {
  return Float32Array.from({ length: Math.floor(d.length / PASO) }, (_, i) => { let s = 0; for (let k = i * PASO; k < (i + 1) * PASO; k++) s += d[k] * d[k]; return Math.sqrt(s / PASO); });
}
// Lo que viene después de la frase previa (d), o nada si no hay una pausa clara donde ella termina.
function sinPrevia(d) {
  const e = energia(d), tope = Math.max(...e) * 0.035, a = e.findIndex((x) => x > tope), z = e.findLastIndex((x) => x > tope); let corte = 0, nota = 0, pausa = 0;
  for (let i = a, j; i < z; i = j + 1) {
    j = i; while (j < z && e[j] <= tope) j++;
    const va = (i - a) / 100, v = (j - i) * Math.max(0.15, 1 - Math.abs(va - 1.35));
    if (j - i < 15 || va < (j - i > 100 ? 0.85 : 1.05) || va > 2.1) continue;
    if (v > nota) { nota = v; corte = j; pausa = j - i; }
    if (j - i >= 35) break; // una pausa así de larga ya es el final de la frase previa
  }
  if (!corte) return {};
  const r = d.slice(Math.max(0, (corte - 5) * PASO)); for (let i = 0; i < 220; i++) r[i] *= i / 220;
  return { d: r, falta: pausa > 130 }; // una pausa tan larga es una palabra que quedó muda
}
async function decir({ texto, voz }) {
  texto = texto.replace(/^(From|To|Date|Subject|Cc):/, '$1,'); // tras dos puntos se comía la primera palabra
  if (texto.length >= CORTA) return sintetiza(texto, voz, 7);
  const letras = texto.replace(/[^\p{L}\d]/gu, '').length || 1; let mejor, nota = 0;
  for (const semilla of [7, 2, 3]) { // si salió con partes mudas, se intenta de otra forma
    const { d, falta } = sinPrevia(await sintetiza(`${PREVIA} ${texto}`, voz, semilla)); if (!d) continue;
    const suena = energia(d).filter((x) => x > 0.012).length, sobra = suena > 35 + 9 * letras; // centésimas con voz
    const v = sobra ? 0.1 : falta ? Math.min(3, suena / letras) : suena / letras; if (v > nota) { nota = v; mejor = d; } // si sobra, quedó algo de la previa
    if (nota >= 4) break;
  }
  return mejor || sintetiza(texto, voz, 7);
}

onmessage = async ({ data }) => {
  try {
    if (data.cargar) { await cargar(); postMessage({ lista: true }); return; }
    const onda = await decir(data);
    postMessage({ id: data.id, onda }, [onda.buffer]);
  } catch (e) { postMessage({ id: data.id, error: String(e) }); }
};
