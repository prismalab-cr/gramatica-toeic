// Oraciones con cada palabra marcada (n, v, j, r), de A1 a C1, para el reto
// de identificar y el atlas. Las palabras sin marca (the, of, by, that) no cuentan.
import { deAhora, otraArea } from './areas.js';
import { adjetivos } from './vocabulario.js';

const l = (s) => s.split('|');
const p = (a) => a[Math.floor(Math.random() * a.length)];
const otro = (a, x) => { let y; do y = p(a); while (y === x); return y; };
const sola = (x) => /^(the )?[a-z]+$/.test(x), de = (f) => { const m = new Map(); return () => { const a = deAhora(); if (!m.has(a)) m.set(a, f(a)); return m.get(a); }; };
const gente = de((a) => a.roles.filter(sola)), plurales = de((a) => a.plurales.filter(sola));
const cosas = de((a) => a.verbos.filter((x) => sola(x.o)).map((x) => ({ ...x, n: x.o.slice(4) })));
const deN = de((a) => a.derivados.filter((x) => sola(x.o) && x.v !== 'protect'));
const muy = de((a) => Object.entries(a.adj).filter(([k]) => adjetivos[k].muy).flatMap(([k, c]) => c.filter(sola).map((x) => [x, k])));
const jg = l('new|senior|regional|friendly|former|local|young|experienced');
const rm = l('quickly|carefully|personally|finally|recently|successfully|efficiently');
const rj = l('surprisingly|extremely|really|remarkably|very');
const uso = [['uses', 'printer|laptop|phone|desk'], ['opens', 'door|store|office|window'], ['cleans', 'kitchen|office|table|car'], ['carries', 'box|bag|chair|book']];
const cosaJ = () => p(muy());

const PLANTILLAS = {
  A0: [
    () => `the ${p(l('boy|girl|man|woman|teacher|student|doctor|child|friend|dog|cat|bird'))}:n ${p(l('runs|walks|sleeps|eats|plays|jumps|waits|moves'))}:v ${p(l('fast|well|here|slowly|quietly|today'))}:r`,
    () => `the ${p(l('small|big|old|young|happy|white|black|tall'))}:j ${p(l('boy|girl|man|woman|teacher|student|child|friend|dog|cat|bird'))}:n ${p(l('runs|walks|sleeps|eats|plays|jumps|waits|moves'))}:v`,
    () => `the ${p(l('house|car|door|table|chair|phone|window|bus|key|book|bed|shoe'))}:n is:v ${p(l('small|big|new|old|white|black|red|clean|cheap'))}:j`,
  ],
  A1: [
    () => `the ${p(l('new|young|old|friendly|busy|tall'))}:j ${p(gente())}:n ${p(l('works|drives|speaks|writes|reads|walks|cooks|sings|swims|dances'))}:v ${p(l('quickly|slowly|carefully|well|calmly'))}:r`,
    () => { const o = p(cosas()); return `the ${p(gente())}:n ${p(l('often|always|usually|never'))}:r ${o.s}:v the ${p(l('new|other|first'))}:j ${o.n}:n`; },
    () => { const [v, o] = p(uso); return `the ${p(gente())}:n ${p(l('often|always|usually|never'))}:r ${v}:v the ${p(l('new|old|small|big'))}:j ${p(l(o))}:n`; },
    () => `the ${p(l('guitar|laptop|phone|camera|door|window|table|bicycle|box|plant|oven|computer|lamp|microscope|mirror'))}:n in the ${p(l('office|kitchen|garage|store|hotel|library|laboratory|museum|theater|classroom|clinic|gym'))}:n is:v very:r ${p(l('big|small|new|old|clean|cheap|expensive'))}:j`,
  ],
  A2: [
    () => { const o = p(cosas()); return `the ${p(jg)}:j ${p(gente())}:n ${p(rm)}:r ${o.p}:v the ${o.n}:n`; },
    () => { const o = p(cosas()); return `the ${p(plurales())}:n ${p(l('usually|often|always|rarely'))}:r ${o.b}:v the ${o.n}:n ${p(l('quickly|carefully|efficiently'))}:r`; },
    () => { const [n, j] = cosaJ(); return `the ${p(l('new|first|final|second'))}:j ${n}:n was:v ${p(rj)}:r ${j}:j`; },
    () => { const d = p(deN()); return `the ${d.n}:n of the ${p(l('new|large|main|modern'))}:j ${d.o.slice(4)}:n ended:v ${p(l('quickly|successfully|yesterday|early'))}:r`; },
  ],
  B1: [
    () => { const o = p(cosas()); return `the ${p(jg)}:j ${p(gente())}:n ${p(rm)}:r ${o.p}:v the ${o.n}:n because the ${p(l('client|customer|visitor|patient|guest|student|passenger|neighbor'))}:n was:v ${p(rj)}:r ${p(l('busy|impatient|polite|important'))}:j`; },
    () => { const o = p(cosas()), u = p(cosas()), g = p(gente()); return `the ${g}:n ${p(rm)}:r ${o.p}:v the ${o.n}:n and the ${p(jg)}:j ${otro(gente(), g)}:n ${u.p}:v the ${u.n}:n`; },
    () => { const [n, j] = cosaJ(); return `the ${n}:n was:v ${p(rj)}:r ${j}:j but the ${p(gente())}:n ${p(l('politely|quickly|finally|calmly'))}:r ${p(l('refused|rejected|changed|criticized'))}:v it`; },
  ],
  B2: [
    () => { const o = p(cosas()); return `the ${o.n}:n that the ${p(jg)}:j ${p(gente())}:n ${p(rm)}:r ${o.p}:v was:v ${p(rj)}:r ${p(l('expensive|important|useful|different'))}:j so the ${p(l('client|customer|visitor|judge|doctor|teacher'))}:n ${p(l('finally|quickly|immediately'))}:r ${p(l('approved|accepted|rejected'))}:v it`; },
    () => { const o = p(cosas()), g = p(gente()); return `the ${o.n}:n was:v ${p(rm)}:r ${o.pp}:v by the ${p(jg)}:j ${g}:n before the ${p(l('annual|important|final|weekly'))}:j ${p(l('meeting|concert|game|exam|trip|exhibition'))}:n ${p(l('started|ended'))}:v`; },
    () => { const d = p(deN()), [n, j] = cosaJ(); return `the ${p(l('rapid|careful|professional|complete'))}:j ${d.n}:n of the ${d.o.slice(4)}:n ${p(l('clearly|finally|successfully'))}:r ${p(l('improved|influenced|supported'))}:v the ${j}:j ${n}:n`; },
  ],
  C1: [
    () => { const o = p(cosas()), g = p(gente()), [n, j] = cosaJ(); return `although the ${n}:n seemed:v ${p(rj)}:r ${j}:j, the ${p(jg)}:j ${g}:n ${p(l('confidently|reluctantly|immediately|quietly'))}:r ${o.p}:v the ${o.n}:n and ${p(l('later|then|privately'))}:r ${p(l('informed|contacted|reassured'))}:v the ${p(l('investors|visitors|fans|students|reporters'))}:n`; },
    () => { const o = p(cosas()), u = p(cosas()); return `having:v ${p(rm)}:r ${o.pp}:v the ${o.n}:n, the ${p(jg)}:j ${p(gente())}:n ${p(l('confidently|immediately|reluctantly'))}:r ${u.p}:v the ${u.n}:n`; },
    () => { const g = p(gente()); return `the ${p(l('growing|recent|unexpected|significant'))}:j ${p(l('demand|competition|interest|pressure'))}:n ${p(l('gradually|eventually|clearly'))}:r persuaded:v the ${p(jg)}:j ${g}:n, who ${p(l('previously|initially|openly'))}:r opposed:v the ${p(l('ambitious|expensive|complex|innovative'))}:j ${p(l('plan|proposal|project|design|budget'))}:n`; },
  ],
};

// Devuelve [[palabra, tipo, signo], ...]
export function marcada(nivel = 'A2') {
  otraArea(); // cada oración cambia de área
  return p(PLANTILLAS[nivel])().split(' ').map((x, i) => {
    const m = x.match(/^([^:,]+)(?::([nvjr]))?(,?)$/);
    return [i ? m[1] : m[1][0].toUpperCase() + m[1].slice(1), m[2], m[3]];
  });
}
