// Voces en inglés. Las palabras sueltas vienen grabadas; las oraciones, que son
// nuevas cada vez, las crea en este dispositivo el modelo de voz-worker.js.
import { VOCES } from '../data/voces.js';
import { enOraciones, paraVoz } from './hora.js';
import { habla } from './musica.js';
import { canal, contexto, encendido, volumen } from './sonido.js';

const QUIEN = 'gramatica-voz', MODO = 'gramatica-voz-modo';
const lee = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const pon = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
const RAIZ = new URL('../voz/', import.meta.url).href;

let voz = VOCES[lee(QUIEN)] ? +lee(QUIEN) : 0; // su lugar en VOCES
// De 2 en adelante solo hablan con el paquete descargado. Sin él, lee la voz grabada del mismo sexo.
export const vozLista = (v) => v < 2 || modo === 'lista' || yaBajada();
const sexo = (v) => VOCES[v].hombre, lector = () => (vozLista(voz) ? voz : sexo(voz));
export const quien = () => lector();
export const sola = () => encendido() && volumen('voz') > 0; // ¿puede leer sin que se lo pidan?
export function elegirVoz(v) { voz = v; pon(QUIEN, v); traerFrases(); }

/* ---------- Modelo para oraciones ---------- */
// 'falta' (hay que preguntar), 'bajando', 'lista', 'dispositivo' (voz del sistema,
// solo si la natural no se pudo descargar y solo hasta cerrar la página)
let modo = 'falta', obrero, turno = 0, cargando;
const esperan = new Map(), oyentes = new Set();
export const estado = () => modo;
export const alAvanzar = (f) => { oyentes.add(f); return () => oyentes.delete(f); };
const avisa = (x) => { for (const f of oyentes) f(x); };
export const yaBajada = () => lee(MODO) === '3'; // versión del modelo que está en este dispositivo
export function usarDispositivo() { modo = 'dispositivo'; }

export function descargar() {
  if (modo === 'lista') return cargando;
  modo = 'bajando';
  cargando ||= new Promise((bien, mal) => {
    obrero = new Worker(new URL('./voz-worker.js?v=3', import.meta.url), { type: 'module' });
    obrero.onmessage = ({ data }) => {
      if (data.avance !== undefined) avisa(data.avance);
      else if (data.lista) { modo = 'lista'; pon(MODO, '3'); avisa(1); bien(); }
      else if (data.id) { esperan.get(data.id)?.(data); esperan.delete(data.id); }
      else mal(new Error(data.error));
    };
    obrero.onerror = (e) => mal(new Error(e.message || 'sin voz'));
    obrero.postMessage({ cargar: true });
  }).catch((e) => { obrero?.terminate(); cargando = null; modo = 'falta'; avisa(0); throw e; });
  return cargando;
}

/* ---------- Frases grabadas ---------- */
// Las conversaciones y lecturas vienen grabadas y revisadas: suenan al instante y sin bajar el
// modelo. Un archivo por tema y voz: largo del índice (4 bytes), índice { frase: [dónde, cuánto] } y mp3.
const banco = new Map(), pedidos = new Map();
let abierto = '';
export function traerFrases(id = abierto, voces = [lector()]) {
  abierto = id; if (!id) return;
  for (const v of voces.filter((x) => x < 2)) { // las demás las dice el modelo
    const k = `${'mh'[v]}-${id}`; if (pedidos.has(k)) continue;
    pedidos.set(k, fetch(`${RAIZ}frases/${k}.bin`).then((r) => { if (!r.ok) throw new Error(k); return r.arrayBuffer(); }).then((b) => {
      const n = new DataView(b).getUint32(0, true), l = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
      for (const [t, [en, largo]] of Object.entries(l)) banco.set(`${v}|${t}`, b.slice(4 + n + en, 4 + n + en + largo));
      pedidos.set(k, null);
    }).catch(() => pedidos.delete(k))); // sin conexión: queda la voz del modelo
  }
}
const llegan = () => Promise.all([...pedidos.values()].filter(Boolean));
const enBanco = (l) => l.every((h) => !h.texto || banco.has(`${h.de}|${h.texto}`));
// ¿Se puede leer ya, sin el modelo?
export const grabado = (texto) => [...pedidos.values()].some(Boolean) || (pedidos.size > 0 && enBanco(turnos(texto)));

// Una oración a la vez; lo que alguien está esperando pasa antes que lo adelantado.
const hechas = new Map(), cola = [];
let ocupado = false;
function onda(texto, urgente, quien = lector()) {
  const k = `${quien}|${texto}`;
  if (hechas.has(k)) { const p = hechas.get(k); hechas.delete(k); hechas.set(k, p); if (urgente) adelanta(k); return p; }
  const p = banco.has(k) ? contexto().decodeAudioData(banco.get(k).slice(0)) : new Promise((bien, mal) => { const x = { k, texto, voz: quien, bien, mal }; if (urgente) cola.unshift(x); else cola.push(x); });
  p.catch(() => hechas.delete(k));
  hechas.set(k, p); if (hechas.size > 40) hechas.delete(hechas.keys().next().value);
  sigue();
  return p;
}
const adelanta = (k) => { const i = cola.findIndex((x) => x.k === k); if (i > 0) cola.unshift(...cola.splice(i, 1)); };
async function sigue() {
  if (ocupado || !cola.length) return;
  ocupado = true;
  const { texto, voz: v, bien, mal } = cola.shift(), id = ++turno;
  const r = await new Promise((f) => { esperan.set(id, f); obrero.postMessage({ id, texto, voz: v }); });
  ocupado = false;
  if (r.error) mal(new Error(r.error)); else { const b = contexto().createBuffer(1, r.onda.length, 44100); b.copyToChannel(r.onda, 0); bien(b); }
  sigue();
}
const partes = (t) => enOraciones(paraVoz(t)).filter((x) => /[a-z]|___/i.test(x));

// Un diálogo separa los turnos con " // " y dice quién habla: "[h1]Are you ready? // [m0]Yes!".
// Devuelve cada trozo con su voz (0 mujer, 1 hombre).
const turnos = (t) => t.split(' // ').flatMap((x) => {
  const m = x.match(/^\[([mh])\d\]/), de = m ? +(m[1] === 'h') : lector();
  return partes(m ? x.slice(4) : x).flatMap((y) => (de > 1 ? [sinHueco(y)] : enTrozos(y))).map((y) => ({ ...y, de }));
});
// "The ___ is open.": con una o dos palabras antes del espacio, el modelo se las come. Esas
// salen de las palabras grabadas, luego va el toque y después el resto de la oración.
function enTrozos(x) {
  const m = x.match(/^["“]?([A-Za-z]+(?: [A-Za-z]+)?) ___(?= \w+ \w)/);
  return m ? [{ grabadas: m[1].split(' '), previo: `${m[1]}...` }, sinHueco(x.slice(m[0].length - 3))] : [sinHueco(x)];
}

// Deja lista la siguiente oración mientras la persona lee.
export function adelantar(texto) {
  if (modo !== 'lista' && !grabado(texto)) return;
  const l = turnos(texto); if (modo !== 'lista' && !enBanco(l)) return;
  while (cola.length > 2) { const x = cola.pop(); hechas.delete(x.k); }
  const t = l.find((h) => h.texto); if (t) onda(t.texto, false, t.de).catch(() => {});
}

// El espacio de una oración (___) no se dice: la oración se lee de corrido, con una
// pausa y un toque suave donde va la palabra. Así se prepara cada parte.
export function sinHueco(x) {
  if (!x.includes('___')) return { texto: x };
  if (!/[a-z\d]/i.test(x)) return { solo: true };
  const a = /^["“'(]*___/.test(x), z = !a && /___["”'.,!?)]*$/.test(x);
  return { antes: a, despues: z, medio: !a && !z, donde: x.indexOf('___') / (x.length - 3), texto: a ? x.replace(/^["“'(]*___[,.!?]*\s*/, '') : z ? x.replace(/[\s,]*___["”'.,!?)]*$/, '...') : x.replace(/\s*___\s*/, ' ... ') };
}
const PAUSA = 0.62;
function toque(d, desde, hz) { // marimba suave: baja sola y no tapa la voz
  for (let i = 0; i < hz * 0.34 && desde + i < d.length; i++) { const t = i / hz; d[desde + i] += 0.13 * Math.min(1, t / 0.006) * Math.exp(-t * 13) * (Math.sin(6.2832 * 587 * t) + 0.3 * Math.sin(6.2832 * 2348 * t) * Math.exp(-t * 30)); }
}
// Dónde calla la voz: el silencio más largo cerca de donde va el espacio (0 a 1),
// para no confundirlo con la pausa de una coma.
export function silencio(d, hz, donde = 0.5) {
  const m = Math.floor(hz / 100), n = Math.floor(d.length / m), e = Array.from({ length: n }, (_, i) => { let s = 0; for (let k = i * m; k < (i + 1) * m; k++) s += d[k] * d[k]; return Math.sqrt(s / m); });
  const tope = Math.max(...e) * 0.035, voz1 = e.findIndex((x) => x > tope), voz2 = e.findLastIndex((x) => x > tope); let mejor = [0, 0], nota = 0;
  for (let i = voz1, j; i < voz2; i = j + 1) { j = i; while (j < voz2 && e[j] <= tope) j++; const v = (j - i) * Math.max(0.05, 1 - 2.5 * Math.abs(((i + j) / 2 - voz1) / (voz2 - voz1) - donde)); if (v > nota) { nota = v; mejor = [i, j]; } }
  return { a: mejor[0] * m, z: mejor[1] * m, ini: voz1 * m, fin: (voz2 + 1) * m };
}
const conToque = new WeakMap();
function marca(b, h) {
  if (conToque.has(b)) return conToque.get(b);
  const d = b.getChannelData(0), hz = b.sampleRate, s = silencio(d, hz, h.donde), largo = Math.round(PAUSA * hz), hay = h.medio && s.z - s.a > hz * 0.12;
  // Trozos de voz antes y después de la pausa; si no hay pausa clara, el toque va encima.
  const [uno, dos] = h.antes ? [d.subarray(0, 0), d.subarray(Math.max(0, s.ini - hz * 0.03))] : h.despues ? [d.subarray(0, Math.min(d.length, s.fin + Math.round(hz * 0.05))), d.subarray(0, 0)] : hay ? [d.subarray(0, s.a + Math.round(hz * 0.04)), d.subarray(s.z - Math.round(hz * 0.04))] : [d, d.subarray(0, 0)];
  const r = contexto().createBuffer(1, uno.length + largo + dos.length, hz), c = r.getChannelData(0);
  c.set(uno); c.set(dos, uno.length + largo); toque(c, uno.length + Math.round(hz * (h.antes ? 0.05 : 0.14)), hz); conToque.set(b, r); return r;
}
let suelto;
const soloToque = () => { if (!suelto) { suelto = contexto().createBuffer(1, 44100 * PAUSA, 44100); toque(suelto.getChannelData(0), 6000, 44100); } return suelto; };

/* ---------- Reproducir ---------- */
let suena = 0, fuente, ultimo = -1e4;
export function callar() {
  suena++; try { fuente?.stop(); } catch { /* ya terminó */ }
  fuente = null; globalThis.speechSynthesis?.cancel();
}
function tocar(b) {
  const c = contexto(); fuente = c.createBufferSource(); fuente.buffer = b; fuente.connect(canal('voz'));
  // Tras un silencio, los parlantes y audífonos tardan en despertar: se les da un margen para no perder el inicio.
  fuente.start(c.currentTime + (performance.now() - ultimo > 1500 ? 0.18 : 0)); habla(true);
  return new Promise((f) => { fuente.onended = f; }).then(() => { ultimo = performance.now(); habla(false); });
}

export async function hablar(texto) {
  callar(); const yo = suena, vivo = () => yo === suena;
  contexto(); await llegan(); if (!vivo()) return;
  const l = turnos(texto), ya = enBanco(l);
  if (!ya && modo === 'dispositivo') return sistema(paraVoz(texto.replace(/ \/\/ |\[[mh]\d\]/g, ' ').replace(/\s*___/g, '... ')), vivo);
  if (!ya && modo === 'falta' && !yaBajada()) throw new Error('sin voz'); // la descarga se pide antes
  if (!ya && modo !== 'lista') await descargar();
  if (!vivo()) return;
  for (const [i, h] of l.entries()) {
    if (h.grabadas) {
      const g = await Promise.all(h.grabadas.map((w) => grabada(w, h.de))).catch(() => []); if (!vivo()) return;
      const suenan = g.length && g.every(Boolean) ? g : [await onda(h.previo, true, h.de)]; if (!vivo()) return;
      if (l[i + 1]?.texto) onda(l[i + 1].texto, false, l[i + 1].de).catch(() => {});
      for (const b of suenan) { await tocar(b); if (!vivo()) return; }
      continue;
    }
    const b = h.solo ? soloToque() : await onda(h.texto, true, h.de); if (!vivo()) return;
    if (l[i + 1]?.texto) onda(l[i + 1].texto, false, l[i + 1].de).catch(() => {});
    await tocar(h.solo || !(h.antes || h.despues || h.medio) ? b : marca(b, h)); if (!vivo()) return;
    if (l[i + 1]) await new Promise((f) => setTimeout(f, h.solo || l[i + 1].solo ? 90 : 260));
  }
}

// La presentación de una voz, que se oye sin descargar nada. alEmpezar recibe cuántos segundos dura.
export async function muestra(v, alEmpezar) {
  callar(); const yo = suena, c = contexto();
  const b = await c.decodeAudioData(await (await fetch(`${RAIZ}muestras/${v}.mp3`)).arrayBuffer());
  if (yo !== suena) return; alEmpezar(b.duration); await tocar(b);
}

// Palabras grabadas: un paquete por letra y por voz.
let indice; const paquetes = new Map();
const normal = (w) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
const paquete = (k) => {
  if (!paquetes.has(k)) { const p = fetch(`${RAIZ}palabras/${k}.bin`).then((r) => { if (!r.ok) throw new Error(k); return r.arrayBuffer(); }); paquetes.set(k, p); p.catch(() => paquetes.delete(k)); }
  return paquetes.get(k);
};
const sueltas = (t) => t.match(/[A-Za-zÀ-ÿ'’]+/g) || [];
async function grabada(w, v = lector()) {
  if (v > 1) { if (modo === 'lista') return null; v = sexo(v); }
  indice ||= fetch(`${RAIZ}palabras/indice.json`).then((r) => r.json());
  const x = (await indice)[normal(w)]?.[v]; if (!x) return null;
  return contexto().decodeAudioData((await paquete(`${'mh'[v]}-${normal(w)[0]}`)).slice(x[0], x[0] + x[1]));
}
// Trae antes las grabaciones de las respuestas, para que suenen al instante.
export function traer(textos) { for (const w of new Set(textos.flatMap(sueltas))) if (/^[a-z]/.test(normal(w))) paquete(`${'mh'[sexo(voz)]}-${normal(w)[0]}`).catch(() => {}); }

// Dice una palabra o expresión corta. Devuelve false si todavía no hay voz para eso.
export async function decirPalabra(texto) {
  callar(); const yo = suena, vivo = () => yo === suena; contexto();
  if (!/\d/.test(texto)) {
    const l = sueltas(texto);
    try { const e = l.length > 1 && await grabada(texto.replace(/[.!?]$/, '')); if (e) { if (vivo()) await tocar(e); return true; } } catch { /* sin conexión */ }
    if (!vivo()) return true;
    if (l.length > 1 && modo === 'lista') { await hablar(texto); return true; }
    try {
      const bs = await Promise.all(l.map((w) => grabada(w)));
      if (bs.length && bs.every(Boolean)) { for (const b of bs) { if (!vivo()) return true; await tocar(b); } return true; }
    } catch { /* sin conexión: sigue con lo que haya */ }
  }
  if (!vivo()) return true;
  if (modo !== 'lista' && modo !== 'dispositivo') return false;
  await hablar(texto); return true;
}

/* ---------- Voz del sistema, solo si falla la descarga de la natural ---------- */
const BUENAS = /natural|online|neural|premium|enhanced|siri|google/i;
const SEXO = [/female|samantha|aria|jenny|ava|allison|susan|zoe|michelle|emma|zira|google us english/i, /\bmale|guy|alex|daniel|tom\b|evan|nathan|andrew|brian|christopher|eric|roger|david|mark/i];
function sistema(texto, vivo) {
  const v = globalThis.speechSynthesis; if (!v || !vivo()) return;
  const nota = (x) => (SEXO[sexo(voz)].test(x.name) ? 4 : 0) + (BUENAS.test(x.name) ? 2 : 0) + (/US/.test(x.lang) ? 1 : 0);
  const u = new SpeechSynthesisUtterance(texto), [m] = v.getVoices().filter((x) => /^en[-_]/.test(x.lang)).sort((a, b) => nota(b) - nota(a));
  u.lang = 'en-US'; u.rate = 0.95; u.volume = volumen('voz') / 100; if (m) u.voice = m;
  habla(true); return new Promise((f) => { u.onend = u.onerror = f; v.speak(u); }).then(() => habla(false));
}
