// Resalta el inglés que va dentro de una explicación en español, para que se
// distinga y se memorice: "Con he, she o it" sale con he, she e it en negrita y color.
import { significado } from '../data/diccionario.js';

// Se escriben igual en los dos idiomas (o parecen inglés) y en las explicaciones son español.
const ESPANOL = new Set('son simple primer lee sea seas omar animales base depender dos idea ideas m mes no partes regulares sale final uses van personal error once me come tener reds animal finales planes color decide describe describes marketing'.split(' '));
const PIEZAS = /^(noun|verb|adjective|adverb)s?$/;
const esIngles = (w) => {
  if (w === 'I') return true;
  const s = w.toLowerCase(); if (s.length < 2 || /[áéíóúñü]/.test(s)) return false;
  return PIEZAS.test(s) || (!ESPANOL.has(s) && !!significado(s));
};
// Lo que por sí solo parecería español: el artículo a, "no sooner", Final como palabra.
const FIJAS = /\b[Nn]o sooner\b|\bFinal(?= dice)|\bpersonal(?=:)|\bDecide(?=,)|\bI no like\b|\b[Aa](?= (?:few|nurse|university|deep|positive)\b)|(?<=\btheir o )a|\breds cars\b|(?<=: )a(?=[.,]|$)|(?<=\b(?:lleva|la|sin|ni|usa|Usa|the,|The,|before) )a(?=[ .,;:]?(?: o an| ni an|\.|,|:|;|$))|\b[Aa](?= (?:y|o|ni) an\b| \+| \.\.\.)/gu;
const TROZO = new RegExp(`${FIJAS.source}|(?<![\\p{L}\\d])-[a-z]+|\\b(?:[Ii][mlrn]|[Uu]n|[Dd]is|[Rr]e|[Oo]ver|[Mm]is)-(?![a-z])|[\\p{L}]+(?:['’][\\p{L}]+)?(?:-[\\p{L}]+)*`, 'gu');

function texto(t) {
  const l = [], fijas = new Set([...t.matchAll(FIJAS)].map((m) => m.index)); let i = 0; // [texto, es inglés]
  for (const m of t.matchAll(TROZO)) {
    if (m.index > i) l.push([t.slice(i, m.index), null]);
    const w = m[0], fija = /^-|-$/.test(w) || fijas.has(m.index);
    l.push([w, fija || esIngles(w)]); i = m.index + w.length;
  }
  if (i < t.length) l.push([t.slice(i), null]);
  // El artículo a entre dos palabras en inglés también es inglés: is a nurse.
  l.forEach((x, k) => { if (/^a$/.test(x[0]) && !x[1] && l[k - 1]?.[0] === ' ' && l[k - 2]?.[1] && l[k + 1]?.[0] === ' ' && l[k + 2]?.[1]) x[1] = true; });
  let s = '';
  for (let k = 0; k < l.length; k++) {
    if (!l[k][1]) { s += l[k][0]; continue; }
    let g = l[k][0]; while (/^( | \d+ | \.\.\. |\/)$/.test(l[k + 1]?.[0]) && l[k + 2]?.[1]) { g += l[k + 1][0] + l[k + 2][0]; k += 2; }
    s += `<b lang="en">${g}</b>`;
  }
  return s;
}
// html: puede traer etiquetas; lo que ya está marcado como inglés no se toca.
export function ingles(html) {
  let dentro = 0;
  return html.split(/(<[^>]+>)/).map((x) => {
    if (x[0] === '<') { if (/^<(b|span|s|button|mark)\b/.test(x)) { if (dentro || /lang="en"/.test(x)) dentro++; } else if (/^<\/(b|span|s|button|mark)>/.test(x) && dentro) dentro--; return x; }
    return dentro ? x : texto(x);
  }).join('');
}
