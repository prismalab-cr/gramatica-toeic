// La escena del final: figuras del tema que se acaba de practicar, cada una con su movimiento.
// El avión vuela, el carro cruza, el perro camina, la campana se mece. Todas las figuras miran a la
// izquierda, así que lo que avanza va hacia la izquierda, y pasa por detrás de las personas. Y la lluvia de confeti de los logros.
import { figuras } from '../data/figuras.js';

const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const mezclar = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const VUELA = new Set(['airplane', 'helicopter']), CRUZA = new Set(['car', 'bus', 'truck', 'ambulance', 'dog', 'train', 'taxi', 'bicycle']), FONDO = new Set(['house', 'school', 'hospital', 'tree', 'hotel', 'bridge', 'factory', 'headquarters', 'warehouse', 'laboratory', 'crane', 'venue', 'accommodation', 'store', 'bank', 'restaurant', 'park', 'street', 'fountain', 'statue', 'pharmacy', 'landlord', 'premises', 'renovation', 'scaffolding']);
const MECE = new Set(['bell', 'umbrella', 'key', 'anchor', 'hanger', 'discount']), GOLPEA = new Set(['hammer', 'wrench']);
const clase = (w) => (VUELA.has(w) ? 'vuela' : CRUZA.has(w) ? 'cruza' : MECE.has(w) ? 'mece' : GOLPEA.has(w) ? 'golpea' : 'flota');

// Qué sale al terminar cada lección. @m1 es una persona y "I'm" con comillas, una palabra escrita.
// null: se queda con las piezas, porque la lección es de noun, verb, adjective y adverb.
export const DE_LECCION = {
  'a0-ser': '@m1 @h2 house', 'a0-quien-es': '@m0 @h1 @m2 dog', 'a0-orden': '@h0 coffee apple', 'a0-plural': 'egg apple apple egg', 'a0-oficio': '@m2 hospital medicine', 'a0-color': 'car apple shoe', 'a0-mi': '@m3 dog phone',
  'a0-este': 'phone clock key', 'a0-tener': '@h3 cat umbrella', 'a0-hago': 'school @m0 bus', 'a0-contraer': '"I "am "I\'m', 'a0-negar': '@h1 fish milk', 'a0-preguntar': '@m1 phone @h1', 'a0-hay': 'house door window chair', 'a0-ahora': '@m2 bread egg',
  'a0-donde': 'cat bed key', 'a0-que-pregunta': 'map clock @h2', 'a0-unir': 'coffee milk bread',
  tipos: null, presente: 'calendar envelope printer', articulos: 'umbrella apple hotel', frecuencia: 'clock bus calendar', modales: 'helmet badge glove', preguntas: 'map @h0 clock',
  tiempos: 'clock airplane calendar', 'prep-tiempo': 'calendar clock bell', 'prep-lugar': 'bridge hotel car', comparar: 'house hotel truck', cantidad: 'coin coin coin wallet', pronombres: '@m3 gift @h3', 'noun-of': null, 'adj-noun': null,
  perfecto: 'luggage airplane certificate', infinitivo: 'camera itinerary luggage', pasiva: 'factory crane brick', causa: 'umbrella warning bus', contraste: 'umbrella helicopter anchor', relativos: '@m1 hotel @h2', frasales: 'flashlight battery computer',
  'adv-verb': null, 'adv-adj': null, fijas: 'lock key', condicional: 'ticket airplane coin', 'lectura-1': 'announcement newspaper warning',
  'condicional-3': 'clock obstacle airplane', 'conectores-if': 'lock key umbrella', concordancia: 'inventory clipboard component', transiciones: 'bridge truck target', formacion: 'toolbox component hammer', collocations: 'agreement calendar invoice', confusas: 'growth decline coin',
  indirecto: '@m0 phone @h0', correos: 'envelope computer signature', vocabulario: 'hotel medicine invoice airplane', 'lectura-2': 'envelope computer newspaper',
  'futuro-perfecto': 'milestone clock crane', participios: 'draft signature newspaper', inversion: 'award breakthrough performance', subjuntivo: '@m2 suggestion expertise', 'should-you': 'phone toolbox warranty', 'conectores-c1': 'bridge growth decline', 'lectura-3': 'newspaper envelope exhibition',
};
const TODAS = new Set(figuras.flatMap((f) => f.palabras.map((x) => x.w)));
export const vale = (t) => /^@[mh][0-3]$/.test(t) || /^"/.test(t) || TODAS.has(t);

// Las del tema: hasta un edificio, un vehículo y tres cosas más, distintas cada vez.
export function deTema(palabras) {
  const l = mezclar(palabras), uno = (s) => l.filter((w) => s(w)).slice(0, 1), quietas = l.filter((w) => !FONDO.has(w) && !VUELA.has(w) && !CRUZA.has(w));
  const base = [...uno((w) => FONDO.has(w)), ...uno((w) => VUELA.has(w) || CRUZA.has(w)), ...quietas];
  return [...base, ...l.filter((w) => !base.includes(w))].slice(0, base.length < 4 ? 4 : 5);
}
export function pintaEscena(lugar, lista) {
  const l = lista.filter(vale), pasan = l.filter((t) => VUELA.has(t) || CRUZA.has(t)), fijas = l.filter((t) => !pasan.includes(t)), img = (t, src, c) => `<img class="${c}" src="figuras/${src}.webp" alt="">`;
  // Si todo se mueve, el primero se queda de pie.
  if (!fijas.length) fijas.push(pasan.shift());
  const de = (t, i) => { const s = `style="--i:${i}"`; return `<span class="ficha-e" ${s}>${t[0] === '@' ? img(t, `personas/${t.slice(1)}`, 'flota') : t[0] === '"' ? `<b class="flota" lang="en">${t.slice(1)}</b>` : img(t, t, FONDO.has(t) ? 'fondo' : clase(t))}</span>`; };
  lugar.className = `lienzo escena-e cielo${Math.floor(Math.random() * 3)}`; // el cielo cambia cada vez
  lugar.setAttribute('aria-hidden', 'true');
  lugar.innerHTML = `<i class="sol-e"></i><i class="nube-e"></i><i class="nube-e dos"></i><i class="suelo-e"></i>${pasan.map((t, i) => `<span class="pasa-e ${clase(t)}" style="--i:${i}">${t === 'dog' ? '<i class="anda-e"></i>' : img(t, t, '')}</span>`).join('')}<div class="fila-e">${fijas.sort((a, b) => FONDO.has(b) - FONDO.has(a)).map(de).join('')}</div>`;
}

// Confeti por toda la pantalla: poco al terminar una etapa, mucho con el oro o un nivel completo.
export function lluvia(n) {
  if (quieto.matches) return; const c = document.createElement('div'); c.className = 'chispas'; document.body.append(c);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), x = Math.random() * innerWidth, d = 1500 + Math.random() * 1600, g = (Math.random() - 0.5) * 900; c.append(s);
    s.style.cssText = `left:${x}px;top:-16px;width:${7 + Math.random() * 6}px;height:${9 + Math.random() * 7}px;background:var(--${['n', 'j', 'r', 'sol', 'x'][i % 5]});border-radius:${i % 3 ? '3px' : '50%'}`;
    s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(Math.random() - 0.5) * 160}px,${innerHeight * 0.75}px) rotate(${g}deg)`, opacity: 1, offset: 0.8 }, { transform: `translate(${(Math.random() - 0.5) * 200}px,${innerHeight}px) rotate(${g * 1.3}deg)`, opacity: 0 }], { duration: d, delay: Math.random() * 500, fill: 'both', easing: 'cubic-bezier(.3,.2,.6,1)' });
  }
  setTimeout(() => c.remove(), 3800);
}
