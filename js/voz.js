// Voces en inglés. Las palabras sueltas vienen grabadas; las oraciones, que son
// nuevas cada vez, las crea en este dispositivo el modelo de voz-worker.js.
import { paraVoz } from './hora.js';
import { contexto } from './sonido.js';

const QUIEN = 'gramatica-voz', MODO = 'gramatica-voz-modo';
const lee = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const pon = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
const RAIZ = new URL('../voz/', import.meta.url).href;

let voz = lee(QUIEN) === '1' ? 1 : 0; // 0 mujer, 1 hombre
export const quien = () => voz;
export function cambiar() { voz = 1 - voz; pon(QUIEN, voz); return voz; }

/* ---------- Modelo para oraciones ---------- */
// 'falta' (hay que preguntar), 'bajando', 'lista', 'dispositivo' (voz del sistema,
// solo si la natural no se pudo descargar y solo hasta cerrar la página)
let modo = 'falta', obrero, turno = 0, cargando;
const esperan = new Map(), oyentes = new Set();
export const estado = () => modo;
export const alAvanzar = (f) => { oyentes.add(f); return () => oyentes.delete(f); };
const avisa = (x) => { for (const f of oyentes) f(x); };
export const yaBajada = () => lee(MODO) === 'si';
export function usarDispositivo() { modo = 'dispositivo'; }

export function descargar() {
  if (modo === 'lista') return cargando;
  modo = 'bajando';
  cargando ||= new Promise((bien, mal) => {
    obrero = new Worker(new URL('./voz-worker.js', import.meta.url), { type: 'module' });
    obrero.onmessage = ({ data }) => {
      if (data.avance !== undefined) avisa(data.avance);
      else if (data.lista) { modo = 'lista'; pon(MODO, 'si'); avisa(1); bien(); }
      else if (data.id) { esperan.get(data.id)?.(data); esperan.delete(data.id); }
      else mal(new Error(data.error));
    };
    obrero.onerror = (e) => mal(new Error(e.message || 'sin voz'));
    obrero.postMessage({ cargar: true });
  }).catch((e) => { obrero?.terminate(); cargando = null; modo = 'falta'; avisa(0); throw e; });
  return cargando;
}

// Una oración a la vez; lo que alguien está esperando pasa antes que lo adelantado.
const hechas = new Map(), cola = [];
let ocupado = false;
const llave = (t) => `${voz}|${t}`;
function onda(texto, urgente) {
  const k = llave(texto);
  if (hechas.has(k)) { const p = hechas.get(k); hechas.delete(k); hechas.set(k, p); if (urgente) adelanta(k); return p; }
  const p = new Promise((bien, mal) => { const x = { k, texto, voz, bien, mal }; if (urgente) cola.unshift(x); else cola.push(x); });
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
// Oraciones de un texto, sin cortar en "Ms." ni "a.m.".
const partes = (t) => paraVoz(t).split(/\n+|(?<=[.!?]["”]?)(?<!\b(?:Mr|Ms|a\.m|p\.m)\.)\s+/).map((x) => x.trim()).filter((x) => /[a-z]/i.test(x));

// Deja lista la siguiente oración mientras la persona lee.
export function adelantar(texto) {
  if (modo !== 'lista') return;
  while (cola.length > 2) { const x = cola.pop(); hechas.delete(x.k); }
  onda(partes(texto)[0], false).catch(() => {});
}

/* ---------- Reproducir ---------- */
let suena = 0, fuente;
export function callar() {
  suena++; try { fuente?.stop(); } catch { /* ya terminó */ }
  fuente = null; globalThis.speechSynthesis?.cancel();
}
function tocar(b) {
  const c = contexto(); fuente = c.createBufferSource(); fuente.buffer = b; fuente.connect(c.destination); fuente.start();
  return new Promise((f) => { fuente.onended = f; });
}

export async function hablar(texto) {
  callar(); const yo = suena, vivo = () => yo === suena;
  contexto();
  if (modo === 'dispositivo') return sistema(paraVoz(texto), vivo);
  if (modo !== 'lista') await descargar();
  if (!vivo()) return;
  const l = partes(texto);
  for (const [i, x] of l.entries()) {
    const b = await onda(x, true); if (!vivo()) return;
    if (l[i + 1]) onda(l[i + 1], false).catch(() => {});
    await tocar(b); if (!vivo()) return;
    if (l[i + 1]) await new Promise((f) => setTimeout(f, 260));
  }
}

// Palabras grabadas: un paquete por letra y por voz.
let indice; const paquetes = new Map();
const normal = (w) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
const paquete = (k) => {
  if (!paquetes.has(k)) { const p = fetch(`${RAIZ}palabras/${k}.bin`).then((r) => { if (!r.ok) throw new Error(k); return r.arrayBuffer(); }); paquetes.set(k, p); p.catch(() => paquetes.delete(k)); }
  return paquetes.get(k);
};
const sueltas = (t) => t.match(/[A-Za-zÀ-ÿ'’]+/g) || [];
async function grabada(w) {
  indice ||= fetch(`${RAIZ}palabras/indice.json`).then((r) => r.json());
  const v = voz, x = (await indice)[normal(w)]?.[v]; if (!x) return null;
  return contexto().decodeAudioData((await paquete(`${'mh'[v]}-${normal(w)[0]}`)).slice(x[0], x[0] + x[1]));
}
// Trae antes las grabaciones de las respuestas, para que suenen al instante.
export function traer(textos) { for (const w of new Set(textos.flatMap(sueltas))) if (/^[a-z]/.test(normal(w))) paquete(`${'mh'[voz]}-${normal(w)[0]}`).catch(() => {}); }

// Dice una palabra o expresión corta. Devuelve false si todavía no hay voz para eso.
export async function decirPalabra(texto) {
  callar(); const yo = suena, vivo = () => yo === suena; contexto();
  if (!/\d/.test(texto)) {
    const l = sueltas(texto);
    try { const e = l.length > 1 && await grabada(texto.replace(/[.!?]$/, '')); if (e) { if (vivo()) await tocar(e); return true; } } catch { /* sin conexión */ }
    if (!vivo()) return true;
    if (l.length > 1 && modo === 'lista') { await hablar(texto); return true; }
    try {
      const bs = await Promise.all(l.map(grabada));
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
  const nota = (x) => (SEXO[voz].test(x.name) ? 4 : 0) + (BUENAS.test(x.name) ? 2 : 0) + (/US/.test(x.lang) ? 1 : 0);
  const u = new SpeechSynthesisUtterance(texto), [m] = v.getVoices().filter((x) => /^en[-_]/.test(x.lang)).sort((a, b) => nota(b) - nota(a));
  u.lang = 'en-US'; u.rate = 0.95; if (m) u.voice = m;
  return new Promise((f) => { u.onend = u.onerror = f; v.speak(u); });
}
