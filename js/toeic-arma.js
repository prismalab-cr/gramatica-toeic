// Arma y califica el examen de ubicación estilo TOEIC. Funciones puras, sin tocar la página.
// Con la misma semilla sale el mismo examen: así se puede seguir después y revisar al final.
import { parte3, parte4 } from '../data/toeic/charlas.js';
import { CORTES } from '../data/toeic/cortes.js';
import { parte1, parte2 } from '../data/toeic/escucha.js';
import { APELLIDOS, OTROS, parte5, parte6 } from '../data/toeic/lectura.js';
import { parte7 } from '../data/toeic/textos.js';

export const HAB = { foto: 'Describir la foto', responde: 'Responder a lo que se oye', idea: 'Idea principal', dato: 'Detalles', infiere: 'Deducir', intencion: 'Qué quiso decir', sigue: 'Qué pasará después', grafico: 'Cruzar con la tabla', gram: 'Gramática', vocab: 'Vocabulario', completa: 'Completar textos', palabra: 'Sinónimos en contexto', inserta: 'Dónde va una oración', cruza: 'Juntar dos textos' };
export const PARTES = { 1: 'Fotos', 2: 'Pregunta y respuesta', 3: 'Conversaciones', 4: 'Charlas', 5: 'Oraciones incompletas', 6: 'Completar textos', 7: 'Lectura' };

function azar(s) { return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const revuelve = (a, r) => { const l = [...a]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
// Horas, precios y cantidades van de menor a mayor, como en el examen real. Las posiciones [1] a [4], también.
const cifra = (t) => { const m = t.match(/^(?:At |\[|\$)?(\d+)(?:[:.](\d\d))?\]?$/); return m ? (/:/.test(t) && +m[1] < 7 ? +m[1] + 12 : +m[1]) + (+m[2] || 0) / 100 : null; };
export function ordena(ops, r) { const n = ops.map(cifra), i = ops.map((_, k) => k); return n.every((x) => x !== null) ? i.sort((a, b) => n[a] - n[b]) : revuelve(i, r); }

const CONVERSA = 'historias';
const DE_HAB = { palabra: 'vocabulario', inserta: 'transiciones', cruza: 'lectura-3' };
function pregunta(n, parte, hab, texto, ops, prueba, p, notas, lec, r) {
  const o = ordena(ops, r); return { n, parte, hab, texto, ops: o.map((k) => ops[k]), orden: o, buena: o.indexOf(0), prueba: [prueba || []].flat(), p, notas: o.map((k) => (k ? notas[k - 1] : '')), lec };
}

export function arma(semilla, corto = false) {
  const r = azar(semilla), toma = (l, n) => (corto ? revuelve(l.map((_, i) => i), r).slice(0, n).sort((a, b) => a - b) : l.map((_, i) => i));
  const escucha = [], lee = [];
  for (const i of toma(parte1, 3)) { const [voz, foto, ve, ops, lec, p, no] = parte1[i], n = i + 1; escucha.push({ parte: 1, n, voz, foto, ve, cortes: CORTES[n], ps: [pregunta(n, 1, 'foto', '', ops, '', p, no, lec, r)] }); }
  for (const i of toma(parte2, 7)) { const [v, v2, t, ops, lec, p, no, es] = parte2[i], n = i + 7; escucha.push({ parte: 2, n, voz: v, voz2: v2, dice: t, es, cortes: CORTES[n], ps: [pregunta(n, 2, 'responde', t, ops, '', p, no, lec || CONVERSA, r)] }); }
  const charlas = (l, parte, n0, cuales) => { for (const i of cuales) { const [tipo, voces, lineas, ps, tabla] = l[i], n = n0 + i * 3; escucha.push({ parte, n, tipo, voces, lineas, tabla, cortes: CORTES[n], ps: ps.map(([h, t, ops, pr, p, no], k) => pregunta(n + k, parte, h, t, ops, pr, p, no, CONVERSA, r)) }); } };
  // En el corto siempre entra una conversación con tabla: son las tres últimas.
  charlas(parte3, 3, 32, corto ? [...revuelve([...Array(10).keys()], r).slice(0, 2).sort((a, b) => a - b), 10 + Math.floor(r() * 3)] : toma(parte3));
  charlas(parte4, 4, 71, toma(parte4, 2));

  // Los apellidos de Reading cambian en cada intento.
  const nuevos = revuelve([...APELLIDOS, ...OTROS], r), cambio = Object.fromEntries(APELLIDOS.map((a, i) => [a, nuevos[i]])), re = new RegExp(`\\b(${APELLIDOS.join('|')})\\b`, 'g');
  const otro = (x) => (typeof x === 'string' ? x.replace(re, (a) => cambio[a]) : Array.isArray(x) ? x.map(otro) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, otro(v)])) : x);
  const cinco = toma(parte5, 8).map((i) => { const [t, ops, lec, p, no, es] = otro(parte5[i]); return { ...pregunta(101 + i, 5, /^(vocabulario|collocations|confusas)$/.test(lec) ? 'vocab' : 'gram', t, ops, '', p, no, lec, r), es }; });
  for (let i = 0; i < cinco.length; i += 5) lee.push({ parte: 5, textos: [], ps: cinco.slice(i, i + 5) });
  for (const i of toma(parte6, 1)) { const g = otro(parte6[i]), n = 131 + i * 4; lee.push({ parte: 6, textos: [g], n, ps: g.preguntas.map(([ops, lec, p, no], k) => pregunta(n + k, 6, 'completa', '', ops, '', p, no, lec, r)) }); }
  let n = 147; const inicio = parte7.map((g) => { const x = n; n += g.preguntas.length; return x; }), de = (a, b, c) => a + Math.floor(r() * c) * b;
  const siete = corto ? [...revuelve([0, 1, 2, 3], r).slice(0, 2).sort(), de(7, 1, 3), de(10, 1, 5)] : parte7.map((_, i) => i);
  for (const i of siete) { const g = otro(parte7[i]); lee.push({ parte: 7, textos: g.textos, n: inicio[i], ps: g.preguntas.map(([h, t, ops, pr, p, no], k) => pregunta(inicio[i] + k, 7, h, t, ops, pr, p, no, DE_HAB[h] || (i > 9 ? 'lectura-3' : /mail|letter|memo/.test(g.textos[0].tipo) ? 'lectura-2' : 'lectura-1'), r)) }); }
  return { semilla, corto, escucha, lee, minutos: corto ? 19 : 75 };
}
export const preguntas = (ex) => [...ex.escucha, ...ex.lee].flatMap((x) => x.ps.map((q) => ({ ...q, de: x })));

// De aciertos (sobre 100) a puntos. ETS no publica una tabla fija porque cambia con cada examen: esto es el
// centro aproximado de las tablas de práctica que circulan, y por eso se muestra siempre con un margen.
const TABLA = {
  L: [[0, 5], [10, 15], [15, 30], [20, 55], [25, 85], [30, 115], [40, 165], [50, 220], [60, 275], [70, 330], [80, 385], [90, 440], [95, 470], [100, 495]],
  R: [[0, 5], [10, 20], [20, 60], [30, 95], [40, 150], [50, 205], [60, 265], [70, 325], [80, 375], [90, 430], [95, 460], [100, 495]],
};
export function puntos(cual, bien, de) {
  const x = (bien / de) * 100, t = TABLA[cual], i = Math.max(1, t.findIndex(([a]) => a >= x)), [a, p] = t[i - 1], [b, q] = t[i];
  return Math.round((p + ((x - a) / (b - a)) * (q - p)) / 5) * 5;
}
// Mínimos por sección que publica ETS en su tabla del MCER.
export const MINIMOS = { L: [['A1', 60], ['A2', 110], ['B1', 275], ['B2', 400], ['C1', 490]], R: [['A1', 60], ['A2', 115], ['B1', 275], ['B2', 385], ['C1', 455]] };
export const nivelDe = (cual, p) => MINIMOS[cual].reduce((n, [id, min]) => (p >= min ? id : n), 'A0');
const ORDEN = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
// El nivel general pide llegar al mínimo en las dos secciones, como en la tabla de ETS.
export const general = (L, R) => ORDEN[Math.min(ORDEN.indexOf(nivelDe('L', L)), ORDEN.indexOf(nivelDe('R', R)))];
// Dónde conviene estudiar: el nivel que tiene, o el siguiente si ya va por la segunda mitad.
export function estudia(L, R) { const t = L + R, n = [120, 225, 400, 660, 860].filter((x) => t >= x).length; return ORDEN[n]; }

// resp: { número: posición elegida }.
export function califica(ex, resp) {
  const l = preguntas(ex).map((q) => ({ ...q, dijo: resp[q.n] ?? null, ok: resp[q.n] === q.buena })), por = (f) => { const o = {}; for (const q of l) { const a = (o[f(q)] ||= [0, 0]); a[1]++; if (q.ok) a[0]++; } return o; };
  const L = l.filter((q) => q.parte < 5), R = l.filter((q) => q.parte > 4), bien = (x) => x.filter((q) => q.ok).length, pL = puntos('L', bien(L), L.length), pR = puntos('R', bien(R), R.length);
  // Qué repasar: primero lo que más se falló; a igual número, donde el porcentaje es peor.
  const lec = Object.entries(por((q) => q.lec)).map(([id, [ok, n]]) => ({ id, mal: n - ok, n })).filter((x) => x.mal).sort((a, b) => b.mal - a.mal || a.n - b.n);
  return { l, L: pL, R: pR, bienL: [bien(L), L.length], bienR: [bien(R), R.length], nivelL: nivelDe('L', pL), nivelR: nivelDe('R', pR), nivel: general(pL, pR), estudia: estudia(pL, pR), partes: por((q) => q.parte), habs: por((q) => q.hab), lec };
}
