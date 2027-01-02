// Oraciones con cada palabra marcada (n, v, j, r), de A1 a C1, para el reto
// de identificar y el atlas. Las palabras sin marca (the, of, by, that) no cuentan.
import { deAhora, otraArea, conModo, seguido } from './areas.js';
import { adjetivos } from './vocabulario.js';

const l = (s) => s.split('|');
const p = (a) => a[Math.floor(Math.random() * a.length)];
const otro = (a, x) => { let y; do y = p(a); while (y === x); return y; };
const sola = (x) => /^(the )?[a-z]+$/.test(x), de = (f) => { const m = new Map(); return () => { const a = deAhora(); if (!m.has(a)) m.set(a, f(a)); return m.get(a); }; };
const gente = de((a) => a.roles.filter(sola)), plurales = de((a) => a.plurales.filter(sola));
const cosas = de((a) => a.verbos.filter((x) => sola(x.o)).map((x) => ({ ...x, n: x.o.replace(/^the /, '') })));
// Lo que no se cuenta no lleva other ni first: "the other luggage" no se dice.
const MASA = /^(luggage|breakfast|dinner|lunch|dessert|coffee|corn|bread|fish|mail|land|soil|equipment|medicine|jewelry|fabric|paper|plastic|homework|fruit|money)$/;
const diarias = de((a) => { const c = a.verbos.filter((x) => sola(x.o) && seguido(x)).map((x) => ({ ...x, n: x.o.replace(/^the /, '') })); return c.length ? c : cosas(); });
const PERSONA = /^(chef|waiter|supplier|student|player|actor|artist|singer|driver|nurse|dentist|architect|team|concierge|guide|plumber|builder|electrician|trainer|coach|designer|airline|teacher)$/;
const deN = de((a) => a.derivados.filter((x) => sola(x.o) && /^the /.test(x.o) && /^(inspect|renovate|evaluate|examine|install|replace|prepare|present|perform|organize|deliver|construct)$/.test(x.v)));
const muy = de((a) => Object.entries(a.adj).filter(([k]) => adjetivos[k].muy).flatMap(([k, c]) => c.filter(sola).map((x) => [x, k])));
const jg = l('new|senior|friendly|former|local|young|experienced');
const rm = l('quickly|carefully|personally|finally|recently|successfully|efficiently');
const como = (o) => p(conModo(o) ? rm : l('quickly|finally|recently|personally')), fue = (n) => (/s$/.test(n) ? 'were' : 'was');
const distinta = (o) => { const a = cosas().filter((x) => x.n !== o.n); return p(a.length ? a : cosas()); };
const rj = l('surprisingly|extremely|really|remarkably|very');
const uso = [['uses', 'printer|laptop|phone|desk'], ['opens', 'door|store|office|window'], ['cleans', 'kitchen|office|table|car'], ['carries', 'box|bag|chair|book']];
const cosaJ = () => { for (;;) { const a = muy().filter(([n]) => !PERSONA.test(n)); if (a.length) return p(a); otraArea(); } };
const proceso = () => { for (;;) { const a = deN(); if (a.length) return p(a); otraArea(); } };
// Cómo hace cada cosa quien la hace: nadie "sleeps fast".
const HACE = Object.entries({ runs: 'fast|well|today|here', walks: 'slowly|fast|quietly|here|today', sleeps: 'well|quietly|here|today', eats: 'fast|slowly|well|quietly|here|today', plays: 'well|quietly|here|today', jumps: 'well|here|today', waits: 'quietly|here|today', moves: 'slowly|fast|quietly|well' });

const PLANTILLAS = {
  A0: [
    () => { const [v, c] = p(HACE); return `the ${p(l('boy|girl|man|woman|teacher|student|doctor|child|friend|dog|cat|bird'))}:n ${v}:v ${p(l(c))}:r`; },
    () => { const n = p(l('boy|girl|man|woman|teacher|student|child|friend|dog|cat|bird')); return `the ${p(l(/dog|cat|bird/.test(n) ? 'small|big|old|young|happy|white|black' : /boy|girl|child/.test(n) ? 'small|happy|tall|tired|sick' : 'old|young|happy|tall|tired|new'))}:j ${n}:n ${p(l('runs|walks|sleeps|eats|plays|jumps|waits|moves'))}:v`; },
    () => { const n = p(l('house|car|door|table|chair|phone|window|bus|key|book|bed|shoe')); return `the ${n}:n is:v ${p(l(/window|key/.test(n) ? 'small|big|new|old' : /door|bus|book/.test(n) ? 'small|big|new|old|white|black|red' : 'small|big|new|old|white|black|red|clean|cheap'))}:j`; },
  ],
  A1: [
    () => `the ${p(l('new|young|old|friendly|busy|tall'))}:j ${p(gente())}:n ${p(l('works:quickly|drives:carefully|speaks:calmly|writes:quickly|reads:quickly|works:carefully|drives:slowly|speaks:slowly|writes:carefully|reads:slowly|walks:quickly|walks:slowly|cooks:well|sings:well|swims:well|dances:well|works:calmly|drives:well|speaks:well|writes:well')).replace(':', ':v ')}:r`,
    () => { const o = p(diarias()); return `the ${p(gente())}:n ${p(l('often|always|usually|never'))}:r ${o.s}:v the ${p(l(MASA.test(o.n) ? 'new|cheap|good' : 'new|other|first'))}:j ${o.n}:n`; },
    () => { const [v, o] = p(uso); return `the ${p(gente())}:n ${p(l('often|always|usually|never'))}:r ${v}:v the ${p(l('new|old|small|big'))}:j ${p(l(o))}:n`; },
    () => `the ${p(l('guitar|laptop|phone|camera|door|window|table|bicycle|box|plant|oven|computer|lamp|microscope|mirror'))}:n in the ${p(l('office|kitchen|garage|store|hotel|library|laboratory|museum|theater|classroom|clinic|gym'))}:n is:v very:r ${p(l('big|small|new|old|clean|modern|beautiful'))}:j`,
  ],
  A2: [
    () => { const o = p(cosas()); return `the ${p(jg)}:j ${p(gente())}:n ${como(o)}:r ${o.p}:v the ${o.n}:n`; },
    () => { const o = p(diarias()); return `the ${p(plurales())}:n ${p(l('usually|often|always|rarely'))}:r ${o.b}:v the ${o.n}:n ${conModo(o) ? p(l('quickly|carefully|efficiently')) : 'quickly'}:r`; },
    () => { const [n, j] = cosaJ(); return `the ${p(l('new|other|second'))}:j ${n}:n ${fue(n)}:v ${p(rj)}:r ${j}:j`; },
    () => { const d = proceso(); return `the ${d.n}:n of the ${p(l('new|other'))}:j ${d.o.slice(4)}:n ended:v ${p(l('quickly|successfully|yesterday|early'))}:r`; },
  ],
  B1: [
    () => { const o = p(cosas()); return `the ${p(jg)}:j ${p(gente())}:n ${como(o)}:r ${o.p}:v the ${o.n}:n because the ${p(l('client|customer|visitor|patient|guest|student|passenger|neighbor'))}:n was:v ${p(rj)}:r ${p(l('busy|impatient|polite|important'))}:j`; },
    () => { const o = p(cosas()), u = distinta(o), g = p(gente()); return `the ${g}:n ${como(o)}:r ${o.p}:v the ${o.n}:n and the ${p(jg)}:j ${otro(gente(), g)}:n ${u.p}:v the ${u.n}:n`; },
    () => { const [n, j] = cosaJ(); return `the ${n}:n ${fue(n)}:v ${p(rj)}:r ${j}:j but the ${p(gente())}:n ${p(l('politely|quickly|finally|calmly'))}:r ${p(l('criticized|ignored|rejected'))}:v it`; },
  ],
  B2: [
    () => { const o = p(cosas()); return `the ${o.n}:n that the ${p(jg)}:j ${p(gente())}:n ${como(o)}:r ${o.p}:v ${fue(o.n)}:v ${p(rj)}:r ${p(l('expensive|important|useful|different'))}:j so the ${p(l('client|customer|visitor|manager|director|teacher'))}:n ${p(l('finally|quickly|immediately'))}:r ${p(l('mentioned|criticized|praised'))}:v it`; },
    () => { const o = p(cosas()), g = p(gente()); return `the ${o.n}:n ${fue(o.n)}:v ${como(o)}:r ${o.pp}:v by the ${p(jg)}:j ${g}:n before the ${p(l('annual|important|final|weekly'))}:j ${p(l('meeting|concert|game|exam|trip|exhibition'))}:n ${p(l('started|ended'))}:v`; },
    () => { const d = proceso(); return `the ${p(l('rapid|careful|professional|complete'))}:j ${d.n}:n of the ${d.o.slice(4)}:n ${p(l('clearly|finally|really'))}:r ${p(l('impressed|surprised|helped'))}:v the ${p(jg)}:j ${p(gente())}:n`; },
  ],
  C1: [
    () => { const o = p(cosas()), g = p(gente()), [n, j] = cosaJ(); return `although the ${n}:n seemed:v ${p(rj)}:r ${j}:j, the ${p(jg)}:j ${g}:n ${p(l('confidently|reluctantly|finally|personally'))}:r ${o.p}:v the ${o.n}:n and ${p(l('later|then|privately'))}:r ${p(l('informed|contacted|reassured'))}:v the ${p(l('managers|visitors|customers|students|directors'))}:n`; },
    () => { const o = p(cosas()), u = distinta(o); return `having:v ${como(o)}:r ${o.pp}:v the ${o.n}:n, the ${p(jg)}:j ${p(gente())}:n ${p(l('confidently|finally|reluctantly'))}:r ${u.p}:v the ${u.n}:n`; },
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
