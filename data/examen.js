// Arma las preguntas del examen de un nivel. Sin pistas, pero cada una con una sola respuesta:
// solo se escribe donde la oración (o la palabra entre paréntesis) no deja otra salida.
import { figuras } from './figuras.js';
import { guiones } from './historias.js';
import { deNivel } from './temas.js';
import { TIEMPOS, verbo, verbos } from './verbos.js';
import { verboDe } from '../js/explica.js';

const mezclar = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
export const LARGOS = [10, 20, 30];

// Variantes que se pueden escribir. V: se da el verbo; R: una palabra de la misma familia;
// S: quién es (she); P: en singular; '': nada.
const V = 'V', R = 'R', S = 'S';
export const ESCRIBE = {
  'a0-ser': ['', '', ''], 'a0-quien-es': ['', '', '', '', ''], 'a0-plural': ['P', 'P', 'P'], 'a0-mi': ['', '', '', '', ''], 'a0-este': ['', '', '', ''], 'a0-tener': [V, V],
  'a0-hago': [V, V, V], 'a0-negar': ['', '', '', ''], 'a0-preguntar': ['', '', '', ''], 'a0-hay': ['', ''], 'a0-ahora': [V, V, V], 'a0-que-pregunta': ['', '', '', '', ''], 'a0-unir': ['', '', '', ''],
  tipos: [R, R, R, R], modales: [V, V, V],
  tiempos: [V, , V, V], 'prep-tiempo': [, , , '', ''], comparar: [R, R], cantidad: [, , , '', ''], pronombres: [S, , S, , S], 'noun-of': [R, R, R, R], 'adj-noun': [R, R, R],
  perfecto: [V, , V, V], infinitivo: [V, V, V, V], pasiva: [V, V, V], relativos: [, , ''], frasales: [, , ''], 'adv-verb': [R, R, R], 'adv-adj': [R, R, R, R],
  'condicional-3': [V], indirecto: [, , , V], correos: [, V],
  'futuro-perfecto': [, V, V], participios: [V, V], inversion: [, , ''], subjuntivo: [V, V, V],
};
// La palabra que va entre paréntesis.
export function base(q) {
  const c = ESCRIBE[q.tema]?.[q.v], malas = q.opciones.slice(1), corta = (l) => l.sort((a, b) => a.length - b.length)[0];
  if (c === undefined) return null;
  if (q.buena === 'annual') return 'year';
  if (c === V) return verboDe(q.buena)?.b || null;
  if (c === S) return malas.map((o) => o[0]).find((w) => /^(he|she|they|we|I|you)$/.test(w)) || null;
  if (c === 'P') return malas.map((o) => o[0]).find((w) => !w.includes(' ')) || null;
  if (c === R && !q.tipo) return corta(malas.map((o) => o[0]).filter((w) => !w.includes(' ')));
  if (c === R) { for (const t of { r: 'jn', j: 'nvr', n: 'vj', v: 'nv' }[q.tipo]) { const l = malas.filter((o) => o[1] === t).map((o) => o[0]); if (l.length) return corta(l); } return corta(malas.map((o) => o[0])); }
  return '';
}
// "do not" vale lo mismo que "don't".
export const suelta = (t) => t.replace(/[’‘`´]/g, "'").replace(/\bcannot\b/gi, 'can not').replace(/\bcan't\b/gi, 'can not').replace(/\bwon't\b/gi, 'will not').replace(/n't\b/gi, ' not').replace(/\s+/g, ' ').trim().toLowerCase();
const OTRA = { learn: 'learnt', dream: 'dreamt', burn: 'burnt', spell: 'spelt', smell: 'smelt', lean: 'leant', leap: 'leapt' }; // también se escriben así

// De cada diez: 5 de elegir, 1 de reconocer la oración correcta, 2 de escribir, 1 de palabra
// y 1 de conversación o lectura. Las lecciones se turnan para que salgan todas.
// nueva(lección, variante, vale) da una pregunta que no ha salido; historia(tema) da una de lectura.
export function armaExamen(nivel, n, { nueva, historia, unica = (f) => f() }) {
  const k = n / 10, lec = deNivel(nivel), usos = Object.fromEntries(lec.map((x) => [x.id, 0])), vistas = new Set(), out = [];
  // La lección menos usada que tenga una variante sin salir.
  const toma = (sirve) => {
    for (const repite of [false, true]) for (const x of mezclar(lec).sort((a, b) => usos[a.id] - usos[b.id])) {
      const v = mezclar(x.plantillas.map((_, i) => i).filter((i) => sirve(x, i) && (repite || !vistas.has(`${x.id}|${i}`))))[0];
      if (v !== undefined) { usos[x.id]++; vistas.add(`${x.id}|${v}`); return [x.id, v]; }
    }
  };
  const verbosN = mezclar(verbos.filter((v) => v.nivel === nivel && v.b !== 'be'));
  for (let i = 0; i < 2 * k; i++) {
    if (i % 2) { // un verbo en pasado, con algo en la oración que lo obliga
      const v = verbosN.pop(), [frase, buena, porque] = unica(() => { let t; do t = TIEMPOS.p(v); while (!/yesterday|\blast |\bago\b/i.test(t[0])); return t; }, (t) => t[0]);
      out.push({ tipo: 'escribe', frase, buena, base: v.b, porque, clave: `V|${v.b}|p`, otra: OTRA[v.b] }); continue;
    }
    const q = nueva(...toma((x, y) => ESCRIBE[x.id]?.[y] !== undefined), (c) => /^[a-z' -]+$/i.test(c.buena.split(':')[0]));
    out.push({ tipo: 'escribe', q, frase: q.frase, buena: q.buena, base: base(q), es: q.es, porque: q.porque, clave: `L|${q.tema}|${q.v}` });
  }
  for (let i = 0; i < k; i++) {
    const q = nueva(...toma((x) => !x.lectura), (c) => (c.frase + c.buena).length < 95);
    out.push({ tipo: 'oracion', q, buena: q.buena, ops: mezclar(q.opciones.slice(0, 3)).map((o) => o[0]), porque: q.porque, clave: `L|${q.tema}|${q.v}` });
  }
  for (let i = 0; i < 5 * k; i++) { const q = nueva(...toma(() => true)); out.push({ tipo: 'elige', q, texto: q.texto, frase: q.frase, buena: q.buena, ops: mezclar(q.opciones).map((o) => o[0]), porque: q.porque, clave: `L|${q.tema}|${q.v}` }); }
  const temas = mezclar(figuras.filter((f) => f.nivel === nivel)), conGuion = temas.filter((f) => guiones[f.id]);
  for (let i = 0; i < k; i++) {
    const f = temas[i % temas.length], x = mezclar(f.palabras)[0], g = conGuion[(i + 1) % conGuion.length];
    out.push({ tipo: 'palabra', figura: x, buena: x.w, ops: mezclar([x, ...mezclar(f.palabras.filter((y) => y !== x)).slice(0, 3)]).map((y) => y.w), porque: `<b lang="en">${x.w}</b> es ${x.es}.`, clave: `W|${f.id}|${x.w}` });
    out.push({ tipo: 'historia', ...historia(g) });
  }
  return mezclar(out);
}
