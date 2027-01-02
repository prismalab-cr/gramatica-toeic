// Plan de estudio: 44 lecciones de A1 a C1. Cada lección tiene plantillas que
// inventan una pregunta nueva cada vez. Una plantilla devuelve
//   q(frase, buena, malas, porque)
//  - ___ es el espacio y [corchetes] marcan la pista.
//  - Las opciones pueden llevar tipo: "clearly:r" (n, v, j, r).
//  - Las malas deben ser incorrectas SIEMPRE, con cualquier combinación.
//  - Toda oración debe sonar natural. Si se enseña una forma correcta pero poco común,
//    va con { nota }: avisa que lo es y cómo se dice normalmente.
import * as V from './vocabulario.js';
import { areas, conModo, deAhora, dura, otraArea, seguido } from './areas.js';
import { cero } from './cero.js';
import { palabrasDe } from './figuras.js';
import { verbo } from './verbos.js';

export const niveles = [
  { id: 'A0', nombre: 'Desde cero', puntos: 0 },
  { id: 'A1', nombre: 'Básico', puntos: 120 },
  { id: 'A2', nombre: 'Básico alto', puntos: 225 },
  { id: 'B1', nombre: 'Intermedio', puntos: 550 },
  { id: 'B2', nombre: 'Intermedio alto', puntos: 785 },
  { id: 'C1', nombre: 'Avanzado', puntos: 945 },
];

const p = (a) => a[Math.floor(Math.random() * a.length)];
const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const l = (s) => s.split('|');
const cap = (s) => (s.startsWith('___') ? s : s.replace(/\p{L}/u, (c) => c.toUpperCase()));
const an = (w) => (/^(uni|one|eu|use)/i.test(w) ? 'a' : /^([aeiou]|hour|honest|MBA)/i.test(w) ? 'an' : 'a');
const q = (frase, buena, malas, porque, extra) => ({ frase: cap(/[.?!]["\]]*$/.test(frase) ? frase : frase + '.'), buena, malas, porque, ...extra });
const son = (o) => /s$/.test(o);

const M = () => `Mr. ${p(V.apellidos)}`, F = () => `Ms. ${p(V.apellidos)}`;
const nombre = () => (Math.random() < 0.5 ? M() : F());
// Una palabra con figura no es de ningún oficio: ahí van nombres, no "the referee sold the subsidiary".
let sinOficio = false, ultimo = '';
const S = () => { ultimo = ''; if (sinOficio || Math.random() < 0.5) return nombre(); ultimo = p(deAhora().roles); return `the ${ultimo}`; };
const dos = () => { const a = nombre(); let b; do b = nombre(); while (b.slice(4) === a.slice(4)); return `${a} and ${b}`; };
const P = () => (sinOficio || Math.random() < 0.5 ? dos() : `the ${p(deAhora().plurales.filter((x) => !ultimo || !x.startsWith(ultimo)))}`);
// Una de cada tres oraciones usa el vocabulario con figuras del nivel de la lección.
let nivelAhora = 'A1';
const SUELTAS = /^(school|tree|growth|scrutiny|leverage|compliance|expertise|savings|turnover|expiration|liability|bankruptcy|umbrella|glove|wallet|anchor|lawsuit|breakthrough|setback|milestone)$/;
const DEL_NIVEL = Object.fromEntries(niveles.map((n) => [n.id, palabrasDe(n.id).filter((x) => x.v && !SUELTAS.test(x.w) && !verbo[x.v].quieto && verbo[x.v].p !== x.v).map((x) => { const { b, s: s3, p: pas, pp, g } = verbo[x.v]; return { b, s: s3, p: pas, pp, g, o: `the ${x.w}` }; })]));
// vale: seguido (se repite), dura (puede ir en -ing), conModo (admite carefully) o una regla propia.
const vo = (vale = () => true) => { for (;;) { sinOficio = Math.random() < 0.33; const a = (sinOficio ? DEL_NIVEL[nivelAhora] : deAhora().verbos).filter(vale); if (a.length) return p(a); if (!deAhora().verbos.some(vale)) otraArea(); } };
const der = (vale = () => true) => { for (;;) { const a = deAhora().derivados.filter(vale); if (a.length) return p(a); otraArea(); } };
const programado = (d) => !/^(cancel|reduce|produce|confirm|protect|celebrate)$/.test(d.v), aProposito = (o) => !/^(receive|gain|win|find|overcome|achieve|lose)$/.test(o.b), conThe = (o) => /^the /.test(o.o);
const en = (t) => `<b lang="en">${t}</b>`, rara = (porque, comun) => ({ nota: `${porque} Lo más común: ${en(cap(comun) + '.')}` });
const hace = () => p(['yesterday', `last ${p(V.dias)}`, 'two days ago', 'three days ago', 'yesterday morning', 'yesterday afternoon']);
const fecha = () => `${p(V.meses)} ${int(1, 28)}`;
const hora = () => `${int(7, 11)}:${p(['00', '15', '30', '45'])} a.m.`;
const ayer = () => p(['yesterday', 'last week', 'last month', 'last year', `last ${p(V.dias)}`, `on ${fecha()}`.replace('on', 'last'), `${p(l('two|three|four|five|six'))} days ago`, `${p(l('two|three|four'))} weeks ago`]).replace(/^last (\w+) \d+$/, 'last $1');
const futuro = () => p(['tomorrow', 'next week', 'next month', `next ${p(V.dias)}`, 'tomorrow morning', 'later this week']);
const habito = () => p(['every week', 'every morning', `every ${p(V.dias)}`, 'every afternoon', 'every day']);
const lugar = () => `${p(deAhora().empresas)}`;
const depto = () => `the ${p(deAhora().deptos)} department`;
const otra = (lista, x) => { let y; do y = p(lista); while (y === x); return y; };
const adj = (muy) => { const [a, cosas] = p(Object.entries(deAhora().adj).filter(([k]) => !muy || V.adjetivos[k].muy)); return { ...V.adjetivos[a], cosas }; };
const partes = (s) => s.split(' ');
const EVENTOS = l('meeting|training session|interview|tour|workshop|conference call|yoga class|cooking class|concert|science lesson|race|dance show');
const CON_ALGUIEN = EVENTOS.filter((x) => !/concert|race|show/.test(x));
const SERES = /patient|player|swimmer|guest|visitor|team|class|staff|student|animal|horse|chicken|bird|whale/; // con estos también cabe who

export const temas = [];
// patrones: [texto con _ en el hueco, palabra, tipo opcional]
const t = (nivel, id, nombre, clave, patrones, plantillas, extra = {}) =>
  temas.push({ nivel, id, nombre, clave, patrones: patrones.map((x) => x.split('=')), plantillas, ...extra });

/* ---------- Tipos de palabra: se usan en varias lecciones ---------- */
const willV = () => { const d = der(); return q(`${S()} [${p(l('will|must|can|should'))}] ___ ${d.o} ${futuro()}`, d.v + ':v', [d.n + ':n', d.g + ':v', d.pp + ':v'], 'will, must, can + verbo en forma base.'); };
const theOf = () => {
  const d = der(programado), malas = [d.v + ':v', d.pp + ':v', d.s + ':v'], porque = 'the + ___ + of pide la cosa: un noun.';
  return p([
    () => q(`[the] ___ [of] ${d.o} is scheduled for ${fecha()}`, d.n + ':n', malas, porque),
    () => q(`${S()} is responsible for [the] ___ [of] ${d.o}`, d.n + ':n', malas, porque),
    () => q(`${S()} asked about [the] ___ [of] ${d.o} ${ayer()}`, d.n + ':n', malas, porque),
    () => q(`${S()} will supervise [the] ___ [of] ${d.o} ${futuro()}`, d.n + ':n', malas, porque),
  ])();
};
const finalN = () => { const d = der(programado); return q(`${S()} is waiting for [the ${p(l('final|official|complete'))}] ___ of ${d.o}`, d.n + ':n', [d.v + ':v', d.pp + ':v', d.s + ':v'], 'the + adjective + ___: todavía falta la cosa, un noun.'); };
const suN = () => { const [n, ...m] = partes(p(l('attention:n attend:v attentive:j attentively:r|patience:n patients:n patiently:r impatient:j|participation:n participate:v participated:v participates:v|decision:n decide:v decisive:j decisively:r|suggestion:n suggest:v suggested:v suggests:v|explanation:n explain:v explained:v explains:v'))); return q(`${S()} thanked ${P()} for [their] ___ during the ${p(l('meeting|project|training|workshop|tour|interview|experiment|festival|presentation|conference'))} ${ayer()}`, n, m, 'their + noun: es la cosa que se agradece.'); };
const adjN = () => {
  const a = adj(), c = p(a.cosas), ar = `[${an(a.a)}]`, porque = `${an(a.a)} + ___ + ${c}: dice qué tipo de ${c} es, un adjective.`;
  return p([
    () => q(`${S()} described ${ar} ___ [${c}] to ${nombre()}`, a.a + ':j', a.otras, porque),
    () => q(`${S()} mentioned ${ar} ___ [${c}] ${ayer()}`, a.a + ':j', a.otras, porque),
    () => q(`${S()} asked ${nombre()} about ${ar} ___ [${c}]`, a.a + ':j', a.otras, porque),
    () => q(`${S()} will talk about ${ar} ___ [${c}] ${futuro()}`, a.a + ':j', a.otras, porque),
  ])();
};
const veryJ = () => { const a = adj(true), c = p(a.cosas); return q(`${p([`${S()} said that the ${c}`, `according to ${S()}, the ${c}`, `${S()} thinks the ${c}`])} was [very] ___`, a.a + ':j', a.otras, `very + adjective: dice cómo era.`); };
const wasR = () => { const o = vo(conModo), [b, ...m] = partes(p(V.adverbios)), be = son(o.o) ? 'were' : 'was'; return q(`${o.o} [${be}] ___ [${o.pp}] by ${S()} ${p(['', ayer()])}`.trim(), b, m, `${be} + ___ + ${o.pp}: entre las dos partes del verbo va un adverb.`); };
const hasR = () => { const o = vo(conModo), [b, ...m] = partes(p(V.adverbios)); return q(`${S()} [has] ___ [${o.pp}] ${o.o}`, b, m, `has + ___ + ${o.pp}: el verbo ya está completo; solo cabe un adverb.`); };
const isR = () => { const o = vo(conModo), [b, ...m] = partes(p(V.adverbios.slice(0, 4))); return q(`${S()} [is] ___ [${o.g}] ${o.o} right now`, b, m, `is + ___ + ${o.g}: dice cómo lo hace, un adverb.`); };
const actR = () => { const [v, f, c] = p(V.acciones), [b, ...m] = partes(p(l(f))); return q(`${S()} [${v}] ___${p(l(c))} ${ayer()}`, b, m, `${v} es una acción: ¿cómo? Va un adverb.`); };
const beJ = () => { const a = p(V.cosasAdj), c = p(a.cosas); return q(`${S()} said that the ${c} [${p(l('are|seem|look'))}] ___`, a.a + ':j', a.otras, 'Después de are, seem o look sin otro verbo se describe la cosa: va un adjective.'); };
const muyJ = () => { const a = adj(true), c = p(a.cosas), [b, ...m] = partes(p(V.intensos)); return q(`${S()} thought the ${c} was ___ [${a.a}]`, b, m, `___ + ${a.a}: para dar fuerza a un adjective se usa un adverb.`); };
const lyJ = () => { const [b, ...m] = partes(p(l('friendly:j friend:n friendship:n friends:n|costly:j cost:n costs:v costing:v|timely:j time:n timing:n timer:n'))); const f = { friendly: `the staff at ${lugar()} [is] ___ to all the visitors, according to ${S()}`, costly: `${S()} made [a] ___ [mistake] ${ayer()}`, timely: `${S()} thanked ${nombre()} for the [very] ___ [reply]` }[b.slice(0, -2)]; return q(f, b, m, `${b.slice(0, -2)} termina en -ly, pero es adjective.`); };

/* ================= A0 ================= */
for (const c of cero) temas.push({ nivel: 'A0', ...c });

/* ================= A1 ================= */
t('A1', 'tipos', 'Tipos de palabra', 'will _', ['will _=announce=v', 'the _ of=construction=n', 'very _=helpful=j', 'was _ reviewed=carefully=r'], [willV, theOf, veryJ, wasR], { tipado: 'v' });
t('A1', 'presente', 'Presente simple', 'works', ['she _ every day=works', 'they _ every day=work', 'he _ work=doesn’t'], [
  () => { const o = vo(seguido); return q(`[${S()}] ___ ${o.o} [${habito()}]`, o.s, [o.b, o.g, 'have ' + o.pp], 'Una sola persona (he, she) + verbo con -s.'); },
  () => { const o = vo(seguido); return q(`[${P()}] ___ ${o.o} [${habito()}]`, o.b, [o.s, o.g, 'has ' + o.pp], 'Varias personas (they) + verbo sin -s.'); },
  () => { const o = vo(seguido); return q(`[${S()}] ___ [${o.b}] ${o.o} on ${p(V.dias)}s`, "doesn't", ["don't", "isn't", "aren't"], 'he / she + doesn’t + verbo en forma base.'); },
  () => q(`[${P()}] ___ in ${p(V.ciudades)} this week`, 'are', ['is', 'am', 'be'], 'Varias personas + are.'),
]);
t('A1', 'articulos', 'A, an, the', 'a / an', ['_ invoice=an', '_ report=a', 'I bought a car. _ car is red=the', '_ advice=some'], [
  () => { const n = p(l('invoice|umbrella|appointment|answer|apple|interview|orange|itinerary|envelope|assistant|egg|ID card|oven|engine|audition')); return q(`${S()} needs ___ [${n}] ${p(['today', 'this week', `before ${p(V.dias)}`])}`, 'an', ['a', 'many', 'these'], `${n} empieza con sonido de vocal: an.`); },
  () => { const n = p(l('uniform|guitar|contract|laptop|ticket|receipt|helmet|microscope|badge|suitcase|recipe|reservation|doctor|jacket|visa')); return q(`${S()} needs ___ [${n}] ${p(['today', 'this week', `before ${p(V.dias)}`, 'for the trip'])}`, 'a', ['an', 'many', 'these'], n === 'uniform' ? 'uniform suena "yu": lleva a.' : `${n} empieza con sonido de consonante: a.`); },
  () => { const n = p(l('laptop|guitar|desk|car|phone|lamp|camera|jacket|bicycle|tent')); return q(`${S()} bought a ${n} ${ayer()}. ___ [${n}] is ${p(l('very good|too expensive|already broken|in the garage|very small'))}`, 'The', ['A', 'An', 'These'], `Ya se mencionó ${n}: ahora es the.`); },
  () => { const n = p(l('advice|information|equipment|furniture|medicine|help|rice|coffee|money|paper')); return q(`${S()} needs ___ [${n}] ${p(['today', 'this week', `before ${p(V.dias)}`, ...(/advice|info|equip|furn|help|money|paper/.test(n) ? ['for the project', 'for the new office'] : [])])}`, 'some', ['a', 'an', 'many'], `${n} no se cuenta en inglés: some.`); },
]);
t('A1', 'frecuencia', 'Always, never, usually', 'always', ['she _ checks=always', 'he is _ late=never'], [
  () => { const o = vo(seguido), a = p(l('always|usually|often|sometimes|never')); return q(`[${S()}] ___ ${o.o} on ${p(V.dias)}s`, `${a} ${o.s}`, [`${o.s} ${a}`, `${a} ${o.b}`, `${o.b} ${a}`], `${a} va ANTES del verbo, y el verbo lleva -s.`); },
  () => { const o = vo(seguido); return q(`${S()} ${o.s} ${o.o} [every ${p(V.dias)} without exception]. ${p(['The team', nombre(), `${p(deAhora().empresas)}`])} knows that this ___ changes`, 'never', ['always', 'usually', 'often'], 'without exception: no cambia nunca, never.'); },
  () => { const a = p(l('always|usually|often|never')); return q(`${S()} [is] ___ ${p(l('late for class|busy in the morning|at the gym before 8:00 a.m.|at lunch at noon|available after 3:00 p.m.|tired after work|in the laboratory at night'))} on ${p(V.dias)}s`, a, [p(l('every|each')), 'ever', 'sometime'], 'is + adverbio de frecuencia. every, each, ever y sometime no caben aquí.'); },
]);
t('A1', 'modales', 'Can, must, will', 'can _', ['can _=help', 'must _=sign', 'should _=check'], [
  () => { const o = vo(), m = p(l('can|must|should|may|might|will')); return q(`${S()} [${m}] ___ ${o.o} ${futuro()}`, o.b, [o.s, o.g, 'to ' + o.b], `${m} + verbo en forma base: sin -s, sin -ing, sin to.`); },
  () => { const o = vo(); return q(`${P()} [${p(l('cannot|should not|must not|will not'))}] ___ ${o.o} without ${p(l('permission|help'))}`, o.b, [o.s, o.g, 'to ' + o.b], 'Con not, el verbo sigue en forma base.'); },
  () => { const o = vo(); return q(`[${p(l('Can|Could|Should|Will'))} ${S()}] ___ ${o.o} ${futuro()}?`, o.b, [o.s, o.g, 'to ' + o.b], 'En la pregunta, el verbo sigue en forma base.'); },
]);
t('A1', 'preguntas', 'Who, when, where', 'who?', ['_? Monday=when', '_? Ms. Kim=who', '_? In Lima=where', '_? Because=why'], [
  () => { const o = vo(); return q(`___ did ${S()} ${o.b} ${o.o}? "[${cap(ayer())}]."`, 'When', ['Who', 'Where', 'Why'], 'La respuesta es un tiempo: When.'); },
  () => { const o = vo(); return q(`___ ${o.p} ${o.o}? "[${nombre()}]."`, 'Who', ['When', 'Where', 'Whose'], 'La respuesta es una persona: Who.'); },
  () => { const o = vo(); return q(`___ did ${S()} ${o.b} ${o.o}? "[Because] ${p(l('it was important|the team needed help|there was no time before|a friend asked for it'))}."`, 'Why', ['Who', 'Where', 'When'], 'La respuesta empieza con Because: Why.'); },
  () => q(`___ does ${S()} work? "[In ${p(V.ciudades)}, near the ${p(V.edificios)}]."`, 'Where', ['Who', 'When', 'Why'], 'La respuesta es un lugar: Where.'),
  () => { const n = p(l('copies|chairs|tickets|eggs|boxes|rooms|laptops|uniforms|towels|trees|books|bottles|apples|balls')); return q(`How ___ [${n}] does ${S()} need? "${p(l('Twelve|Twenty|Fifteen|Thirty|Six'))}."`, 'many', ['much', 'long', 'often'], `${n} se cuenta: How many.`); },
  () => p([
    () => { const n = p(l('money|rice|furniture|luggage|paper|water')); return q(`How ___ [${n}] does ${S()} need? "${p(l('A little|A lot|Not much'))}."`, 'much', ['many', 'long', 'often'], `${n} no se cuenta: How much.`); },
    () => { const o = vo(seguido); return q(`How ___ does ${S()} ${o.b} ${o.o}? "[Every ${p(l('week|day|morning|Monday|Friday'))}]."`, 'often', ['many', 'much', 'long'], 'La respuesta dice cada cuánto: How often.'); },
    () => q(`How ___ is the ${p(l('movie|flight|concert|meeting|class'))}? "[${p(l('Two|Three|Four'))} hours]."`, 'long', ['many', 'much', 'often'], 'La respuesta es una duración: How long.'),
    () => q(`___ ${p(l('laptop|guitar|desk|car|phone|camera|jacket|bicycle'))} is this? "It's [${p(V.nombresPila)}'s]."`, 'Whose', ['Who', 'Where', 'When'], "La respuesta dice de quién es, con 's: Whose."),
  ])(),
]);

/* ================= A2 ================= */
t('A2', 'tiempos', 'Pasado, presente y futuro', 'yesterday', ['_ yesterday=sent', '_ tomorrow=will send', '_ right now=is sending'], [
  () => { const o = vo(); return q(`${S()} ___ ${o.o} [${ayer()}]`, o.p, [o.b, 'will ' + o.b, 'is ' + o.g], 'Tiempo pasado: verbo en pasado.'); },
  () => { const o = vo(); return q(`${S()} ___ ${o.o} [${futuro()}]`, 'will ' + o.b, [o.p, 'has ' + o.pp, 'was ' + o.g], 'Tiempo futuro: will + base.'); },
  () => { const o = vo(dura); return q(`[right now], ${S()} ___ ${o.o}`, 'is ' + o.g, [o.p, o.b, 'was ' + o.g], 'right now: is + -ing.'); },
  () => { const o = vo(); return q(`${S()} [did not] ___ ${o.o} ${ayer()}`, o.b, [o.s, o.g, 'to ' + o.b], 'did not ya marca el pasado: el verbo va en base.'); },
]);
t('A2', 'prep-tiempo', 'At, on, in, by', 'at 9:00', ['_ 9:00 a.m.=at', '_ Monday=on', '_ March=in', '_ 2019 (has worked)=since'], [
  () => q(`${`the ${p(CON_ALGUIEN)}`} with ${S()} starts ___ [${hora()}]`, 'at', ['on', 'in', 'to'], 'Hora: at.'),
  () => q(`${`the ${p(CON_ALGUIEN)}`} with ${S()} is ___ [${p([p(V.dias), fecha()])}]`, 'on', ['at', 'in', 'to'], 'Día o fecha: on.'),
  () => q(`${S()} started working at ${lugar()} ___ [${p([p(V.meses), String(int(2005, 2024))])}]`, 'in', ['at', 'on', 'to'], 'Mes o año: in.'),
  () => q(`${S()} [has worked] at ${lugar()} ___ [${int(2005, 2022)}]`, 'since', ['for', 'at', 'until'], 'has worked + el punto donde empezó: since.'),
  () => q(`${S()} [has worked] at ${lugar()} ___ [${p(l('two|three|five|six|ten|twelve'))} years]`, 'for', ['since', 'at', 'until'], 'has worked + cuánto tiempo: for.'),
  () => { const o = vo(); return q(`${S()} [must finish] the ${p(l('report|project|form|training|list|work|survey'))} ___ ${p(V.dias)} [at the latest]`, 'by', ['until', 'since', 'for'], 'at the latest es una fecha límite: by.'); },
]);
const ALTOS = l('bank|hotel|library|museum|hospital|city hall|school|clinic|theater|laboratory|gym');
t('A2', 'prep-lugar', 'In, on, at, between', 'between', ['_ the fifth floor=on', '_ Madrid=in', '_ A and B=between', 'next _ the bank=to'], [
  () => q(`${S()} works ___ [the ${p(l('second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth'))} floor] of the ${p(ALTOS)}`, 'on', ['at', 'to', 'into'], 'Piso: on.'),
  () => q(`${S()} has lived ___ [${p(V.ciudades)}] since ${int(2005, 2022)}`, 'in', ['at', 'on', 'to'], 'Ciudad: in.'),
  () => { const a = p(V.edificios); return q(`the ${p(deAhora().deptos)} office of ${lugar()} is ___ [the ${a} and the ${otra(V.edificios, a)}]`, 'between', ['into', 'through', 'onto'], 'Dos lugares con and: between.'); },
  () => q(`the new ${lugar()} office is [next] ___ the ${p(V.edificios)} on ${p(V.calles)}`, 'to', ['at', 'of', 'from'], 'next + to: al lado de.'),
  () => q(`${S()} [drove] ___ the ${p(V.edificios)} ${ayer()} to pick up ${nombre()}`, 'to', ['at', 'in', 'on'], 'drove indica movimiento hacia un lugar: to.'),
  () => q(`${S()} [walked] ___ [the ${p(l('tunnel|main gate|park|garden|parking lot'))}] to reach the ${p(ALTOS)}`, 'through', ['between', 'at', 'on'], 'Entrar por un lado y salir por el otro: through.'),
]);
const grados = l('cheap cheaper cheapest|small smaller smallest|large larger largest|new newer newest|good better best|bad worse worst|expensive more_expensive most_expensive|popular more_popular most_popular|modern more_modern most_modern|comfortable more_comfortable most_comfortable').map((x) => x.split(' ').map((y) => y.replace('_', ' ')));
t('A2', 'comparar', 'Better, cheaper, the best', 'better', ['_ than=cheaper', 'the _ of all=best', 'as _ as=good'], [
  () => { const [a, b, c] = p(grados), n = p(l('hotel|restaurant|store|café|gym|clinic|school|museum|theater|bakery')), x = p(V.calles); return q(`${S()} says the ${n} on ${x} is ___ [than] the one on ${otra(V.calles, x)}`, b, [a, c, 'as ' + a], 'than pide la forma comparativa: -er o more.'); },
  () => { const [a, b, c] = p(grados), n = p(l('hotel|restaurant|store|café|gym|clinic|school|museum|theater|bakery')); return q(`${S()} says the ${n} on ${p(V.calles)} is [the] ___ [of all]`, c, [a, b, 'as ' + a], 'the ... of all pide el superlativo: -est o most.'); },
  () => { const [a, b, c] = p(grados), n = p(l('hotel|restaurant|store|café|gym|clinic|school|museum|theater|bakery')), x = p(V.calles); return q(`${S()} thinks the ${n} on ${x} is [as] ___ [as] the one on ${otra(V.calles, x)}`, a, [b, c, 'the ' + c], 'as ... as lleva el adjective normal.'); },
]);
t('A2', 'cantidad', 'Many, much, every, both', 'many', ['_ emails=many', '_ time=much', '_ employee=every', '_ A or B=either'], [
  () => q(`${S()} received ___ [${p(l('emails|calls|orders|complaints|questions|gifts|invitations|letters|photos|visitors'))}] ${ayer()}`, p(['many', 'several', 'a few']), ['much', 'every', 'a little'], 'Cosas que se cuentan, en plural: many, several, a few.'),
  () => q(`${S()} does not have ___ [${p(l('time|money|information|space|help|equipment'))}] for the project ${p(['this week', 'this month', 'this year', 'right now', `at ${lugar()}`])}`, 'much', ['many', 'few', 'several'], 'Lo que no se cuenta: much.'),
  () => q(`___ [${p(l('employee|visitor|guest|driver|volunteer|assistant|manager|trainee'))}] at ${lugar()} must ${p(l('wear a badge|sign the form|attend the training|park behind the building|arrive before 9:00 a.m.'))}`, p(['Every', 'Each']), ['All', 'Many', 'Several'], 'La palabra está en singular: Every o Each.'),
  () => { const a = dos().split(' and '); return q(`___ ${a[0]} [or] ${a[1]} will ${vo().b} it ${futuro()}`.replace(/will \w+ it/, `will ${p(l('attend the concert|call the doctor|open the store|lead the tour|cook dinner|feed the horses|test the app'))}`), 'Either', ['Neither', 'Both', 'Not'], 'or va en pareja con Either.'); },
  () => { const a = dos().split(' and '); return q(`___ ${a[0]} [nor] ${a[1]} ${p(l('attended the concert|called the doctor|opened the store|joined the team|cooked dinner|tested the app'))} ${ayer()}`, 'Neither', ['Either', 'Both', 'Not'], 'nor va en pareja con Neither.'); },
  () => { const a = dos().split(' and '); return q(`___ ${a[0]} [and] ${a[1]} ${p(l('attended the concert|called the doctor|visited the museum|joined the team|cooked dinner|tested the app'))} ${ayer()}`, 'Both', ['Either', 'Neither', 'Every'], 'and va en pareja con Both.'); },
]);
t('A2', 'pronombres', 'Her, him, their', 'her', ['Ms. Kim and _ report=her', 'call _=him', 'by _=himself'], [
  () => { const o = vo(); return q(`[${F()}] forgot ___ [${p(l('laptop|passport|jacket|keys|notes|umbrella|phone|camera|wallet|uniform'))}] at the ${p(V.edificios)} ${ayer()}`, 'her', ['she', 'hers', 'herself'], '___ + cosa: de ella, her.'); },
  () => q(`[${M()}] forgot ___ [${p(l('laptop|passport|jacket|keys|notes|umbrella|phone|camera|wallet|uniform'))}] at the ${p(V.edificios)} ${ayer()}`, 'his', ['he', 'him', 'himself'], '___ + cosa: de él, his.'),
  () => { const m = M(); return q(`[${m}] is not here, so please [call] ___ ${p([`at ${hora()}`, futuro(), `on ${p(V.dias)}`])}`, 'him', ['he', 'his', 'himself'], 'Después del verbo call: him.'); },
  () => { const o = vo(); return q(`[the ${p(deAhora().plurales)}] want to ${o.b} ${o.o} before ___ [leave] ${p(['today', `on ${p(V.dias)}`, 'the office'])}`, 'they', ['them', 'theirs', 'themselves'], '___ + verbo: quien hace la acción, they.'); },
  () => { const o = vo(); return q(`[${F()}] ${o.p} ${o.o} [by] ___ ${ayer()}`, 'herself', ['her', 'she', 'hers'], 'by + herself: sin ayuda.'); },
]);
t('A2', 'noun-of', 'Noun después de the / of', 'the _ of', ['the _ of=installation=n', 'their _=attention=n', 'the final _=decision=n'], [theOf, finalN, suN, theOf], { tipado: 'n' });
t('A2', 'adj-noun', 'Adjective antes del noun', 'a _ copy', ['a _ solution=creative=j', 'an _ meeting=annual=j', 'very _=reliable=j'], [adjN, adjN, veryJ], { tipado: 'j' });

/* ================= B1 ================= */
t('B1', 'perfecto', 'Presente perfecto', 'has done', ['has already _=sent', 'since 2019 _=has worked', '_ yesterday=sent'], [
  () => { const o = vo(); return q(`${S()} [has already] ___ ${o.o}`, o.pp, [o.b, o.g, o.s], 'has + participio.'); },
  () => { const d = p(l('work|live|teach|study')), e = { work: 'worked', live: 'lived', teach: 'taught', study: 'studied' }[d]; return q(`${S()} ___ in ${p(V.ciudades)} [since ${int(2005, 2022)}]`, 'has ' + e, [{ teach: 'teaches', study: 'studies' }[d] || d + 's', 'is ' + d.replace(/e$/, '') + 'ing', 'will ' + d], 'Empezó antes y sigue: has + participio con since.'.replace('participio', 'participio')); },
  () => { const o = vo(); return q(`${S()} ___ ${o.o} [${ayer()}]`, o.p, ['has ' + o.pp, 'is ' + o.g, 'have ' + o.pp], 'Con un momento terminado va el pasado simple, no has.'); },
  () => { const o = vo(dura); return q(`${S()} [was] ___ ${o.o} [when] ${p(['the phone rang', 'the lights went out', 'the client arrived', 'the alarm started', `${nombre()} called`])}`, o.g, [o.b, o.pp, 'to ' + o.b], 'was + -ing: la acción estaba en curso.'); },
]);
t('B1', 'infinitivo', 'To do o doing', 'to / -ing', ['decide _=to go', 'enjoy _=working', 'interested in _=buying'], [
  () => { const o = vo(), v = p(l('decided|agreed|planned|promised|refused|offered|hopes|expects|needs|wants')); return q(`${S()} [${v}] ___ ${o.o}${/ed$/.test(v) ? ' ' + ayer() : ''}`.replace(/(planned.*) (yesterday|last .*|\w+ \w+ ago)$/, '$1'), 'to ' + o.b, [o.g, o.b, o.pp], `${v} + to + verbo.`); },
  () => { const o = vo(), v = p(l('finished|avoided|postponed|considered|suggested|recommended')); return q(`${S()} [${v}] ___ ${o.o}`, o.g, ['to ' + o.b, 'to ' + o.g, o.s], `${v} + verbo en -ing.`); },
  () => { const v = p(['is interested in', 'is responsible for', 'is good at', 'talked about', 'thought about']), o = vo(/good|resp/.test(v) ? seguido : undefined); return q(`${S()} [${v}] ___ ${o.o}`, o.g, [o.b, 'to ' + o.b, o.s], `Preposición (${v.split(' ').pop()}) + verbo en -ing.`); },
  () => { const o = vo(); return q(`${S()} called ${nombre()} [${p(l('before|after'))}] ___ ${o.o}`, o.g, [o.b, 'to ' + o.b, o.s], 'before / after + verbo en -ing.'); },
]);
t('B1', 'pasiva', 'Voz pasiva', 'was done', ['was _ by=signed', 'will be _=sent', 'must be _=checked'], [
  () => { const o = vo(), be = son(o.o) ? 'were' : 'was'; return q(`${o.o} [${be}] ___ [by] ${S()} ${ayer()}`, o.pp, [o.b, o.g, o.s], `${be} + participio: la cosa recibe la acción.`); },
  () => { const o = vo(), be = son(o.o) ? 'were' : 'was'; return q(`[${o.o}] ___ [by] ${S()} ${ayer()}`, `${be} ${o.pp}`, [o.g, `${be} ${o.g}`, (son(o.o) ? 'have ' : 'has ') + o.pp], `by dice quién lo hizo: ${be} + participio.`); },
  () => { const o = vo(); return q(`${o.o} [${p(l('will be|must be|should be|can be'))}] ___ [by] ${S()} ${futuro()}`, o.pp, [o.b, o.g, o.s], 'be + participio.'); },
]);
t('B1', 'causa', 'Because, because of, therefore', 'because', ['_ it rained=because', '_ the rain=because of', '. _, we left=therefore'], [
  () => { const c = p(V.causas); return q(`${p(V.efectos)} ${hace()} ___ [${c[0]}]`, p(['because of', 'due to']), ['because', 'although', 'therefore'], 'Después viene solo una cosa, sin verbo: because of, due to.'); },
  () => { const c = p(V.causas); return q(`${p(V.efectos)} ${hace()} ___ [${c[1]}]`, 'because', ['because of', 'due to', 'therefore'], 'Después viene una oración con verbo: because.'); },
  () => { const c = p(V.causas); return q(`${hace()}, [${c[1]}]. ___, ${p(V.efectos)}`, p(['Therefore', 'As a result']), ['Because', 'Due to', 'However'], 'Después del punto y con coma va el resultado: Therefore, As a result.'); },
]);
t('B1', 'contraste', 'Although, despite, however', 'although', ['_ it rained=although', '_ the rain=despite', '. _, we went=however'], [
  () => { const c = p(V.causas); return q(`${p(V.logros)} ${hace()} ___ [${c[0]}]`, p(['despite', 'in spite of']), ['although', 'however', 'because of'], 'Después viene solo una cosa, y el resultado sorprende: despite, in spite of.'); },
  () => { const c = p(V.causas); return q(`${p(V.logros)} ${hace()} ___ [${c[1]}]`, p(['although', 'even though']), ['despite', 'however', 'because'], 'Después viene una oración con verbo, y el resultado sorprende: although.'); },
  () => { const c = p(V.causas); return q(`${hace()}, [${c[1]}]. ___, ${p(V.logros)}`, p(['However', 'Nevertheless']), ['Although', 'Despite', 'Therefore'], 'Punto, contraste y coma: However, Nevertheless.'); },
]);
t('B1', 'relativos', 'Who, which, whose, where', 'who', ['the man _ called=who', 'the report _ arrived=which', 'the client _ car=whose', 'the hotel _ we stayed=where'], [
  () => { const o = vo(); return q(`the [${p(deAhora().roles)}] ___ [${o.p}] ${o.o} works for ${lugar()}`, p(['who', 'that']), ['which', 'whose', 'where'], 'Persona + verbo: who o that.'); },
  () => { let o; do o = vo(); while (SERES.test(o.o) || !conThe(o)); return q(`[${o.o}] ___ ${S()} ${o.p} ${ayer()} ${son(o.o) ? 'are' : 'is'} mentioned in the report`, p(['which', 'that']), ['who', 'whose', 'where'], 'Cosa: which o that.'); },
  () => q(`the [${p(l('client|guest|customer|passenger|visitor|patient|student'))}] ___ [${p(l('order|package|reservation|luggage|passport|ticket|phone|jacket'))}] was lost called ${S()} ${ayer()}`, 'whose', ['who', 'which', 'that'], 'La cosa es de esa persona: whose.'),
  () => q(`the [${p(l('hotel|restaurant|museum|conference center|theater|clinic|stadium|farm'))}] ___ [${S()} met ${nombre()}] is in ${p(V.ciudades)}`, 'where', ['which', 'who', 'whose'], 'Lugar + oración completa: where.'),
]);
const frasales = [
  ['carry', 'out', 'the survey|the inspection|the plan|the experiment|the repairs', 'realizar', 'at up by'], ['fill', 'out', 'the form|the application|the questionnaire|the medical form', 'llenar', 'at by of'],
  ['set', 'up', 'the new equipment|the tent|the stage|the microscope|the projector', 'instalar o montar', 'at of by'], ['hand', 'in', 'the report|the homework|the essay|the application', 'entregar', 'at by of'],
  ['turn', 'off', 'the lights|the oven|the camera|the engine|the machine', 'apagar', 'at by of'], ['call', 'off', 'the meeting|the game|the concert|the trip|the wedding', 'cancelar', 'by of at'],
  ['look', 'for', 'a cheap hotel|the lost luggage|a good dentist|a new singer|the missing file', 'buscar', 'of by off'], ['go', 'over', 'the contract|the lesson|the recipe|the test results|the instructions', 'revisar', 'at of off'],
  ['take', 'over', 'the project|the restaurant|the farm|the team|the company', 'asumir el control', 'at by of'], ['put', 'off', 'the meeting until Friday|the surgery until May|the race until Sunday|the trip until next year', 'posponer', 'at of by'],
  ['pick', 'up', 'the package|the tourists at the airport|the tickets|the medicine|the pizza', 'recoger', 'at by of'], ['deal', 'with', 'the complaint|the problem|the angry guest|the sick animals|the traffic', 'encargarse de', 'of off by'],
  ['try', 'on', 'the jacket|the shoes|the uniform|the costume', 'probarse', 'at of by'], ['look', 'after', 'the patients|the animals|the garden|the children', 'cuidar', 'of by off'],
];
t('B1', 'frasales', 'Phrasal verbs', 'carry out', ['fill _ the form=out', 'look forward _=to', 'call _ the trip=off', 'set _ the room=up'], [
  () => { const [v, a, o, e, m] = p(frasales); return q(`${S()} ${p(l('has to|needs to|will|is going to'))} [${v}] ___ [${p(l(o))}]`, a, m.split(' '), `${v} ${a}: ${e}.`); },
  () => { const [v, a, o, e, m] = p(frasales); return q(`${S()} asked ${nombre()} to [${v}] ___ [${p(l(o))}]`, a, m.split(' '), `${v} ${a}: ${e}.`); },
  () => { const g = p(l('meeting|working with|visiting|hearing from|seeing|traveling with|playing with|singing with')); return q(`${S()} is [looking forward] ___ [${g}] ${nombre()} ${futuro()}`, 'to', ['for', 'at', 'of'], 'look forward to + -ing: esperar con ganas.'); },
]);
t('B1', 'adv-verb', 'Adverb en medio del verbo', 'was _ done', ['was _ reviewed=carefully=r', 'has _ completed=successfully=r', 'is _ working=efficiently=r'], [wasR, hasR, isR], { tipado: 'r' });
t('B1', 'adv-adj', '¿Con -ly o sin -ly?', '-ly', ['spoke _=openly=r', 'are _=clear=j', '_ high=surprisingly=r', 'is _=friendly=j'], [actR, beJ, muyJ, lyJ], { tipado: 'r' });
const fijas = [
  ['depends', 'on', 'the budget|the weather|the traffic|the harvest|the results', 'of in for'], ['is responsible', 'for', 'the budget|the website|the schedule|the training|the new project', 'of in at'], ['is interested', 'in', 'the job|modern art|the yoga class|space research|the project', 'on for at'],
  ['applied', 'for', 'the job|the loan|the visa|the scholarship', 'in of at'], ['is aware', 'of', 'the problem|the storm|the deadline|the risks', 'for in at'], ['is familiar', 'with', 'the software|the city|the recipe|the new rules|the equipment', 'of in for'],
  ['is satisfied', 'with', 'the service|the results|the food|the design|the new team', 'of for at'], ['participated', 'in', 'the workshop|the race|the experiment|the play|the conference', 'on at of'], ['complained', 'about', 'the noise|the food|the delay|the cold room|the price', 'for in on'],
  ['is capable', 'of', 'leading the team|solving the problem|running a marathon|repairing the engine', 'for to in'], ['is eligible', 'for', 'a discount|a refund|a free ticket|a parking space', 'of in at'], ['complies', 'with', 'the safety rules|the new law|the health rules', 'to of for'],
  ['is afraid', 'of', 'the dark|snakes|the surgery|high places', 'for in at'], ['is good', 'at', 'cooking|tennis|chemistry|drawing|math', 'of on to'],
];
t('B1', 'fijas', 'Depend on, apply for', 'depend on', ['depend _=on', 'interested _=in', 'apply _=for', 'aware _=of'], [
  () => { const [a, b, o, m] = p(fijas); return q(`${S()} [${a}] ___ ${p(l(o))}${/ed$/.test(a) && !/^is/.test(a) ? ' ' + ayer() : /responsible|eligible|satisfied/.test(a) ? ` at ${lugar()}` : ''}`, b, m.split(' '), `${a} ${b}: siempre van juntas.`); },
]);
t('B1', 'condicional', 'If: tipos 1 y 2', 'if', ['if she _, we will go=calls', 'if we _, we would go=had', 'if I had time, I _=would go'], [
  () => { const o = vo(); return q(`[if] ${S()} ___ ${o.o} ${futuro()}, ${P()} [will] ${p(l('be happy|be surprised|tell the team|ask for the details|write a short report'))}`, o.s, ['will ' + o.b, o.g, 'would ' + o.b], 'if + presente, will + base. Nunca will después de if.'); },
  () => q(`[if] ${S()} ___ more ${p(l('time|money|help|experience|information'))}, ${P()} [would] ${p(l('finish the project|open a new store|travel to Japan|plant more trees|paint the house|help more people'))}`, 'had', ['has', 'will have', 'would have'], 'if + pasado, would + base.'),
  () => { const o = vo(); return q(`[if] ${S()} [had] more ${p(l('time|help|information'))}, ${P()} ___ ${o.o}`, 'would ' + o.b, [o.b, 'will ' + o.b, 'would ' + o.g], 'if + had, would + base.'); },
]);

/* ---------- Lectura: textos de la Parte 7 ---------- */
const empresaMail = (n, e) => `${n.replace(/M[rs]\. /, '')}@${e.replace(/ /g, '')}.example`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Avisos: área, a quién le habla, qué se cierra y qué usar mientras tanto.
const SITIOS = [
  ['oficina', 'employees', 'parking lot|cafeteria|main elevator|front entrance|second-floor kitchen', 'the back entrance|the visitor area|the east wing|the first floor'],
  ['hotel', 'guests', 'swimming pool|spa|restaurant|rooftop terrace|front entrance', 'the garden café|the small pool|the side entrance|the second floor'],
  ['educacion', 'students', 'library|gym|computer room|science laboratory|north entrance', 'the study hall|the music room|the east building|the second floor'],
  ['salud', 'patients', 'main entrance|pharmacy|parking lot|waiting room|X-ray room', 'the emergency entrance|the side door|the east wing|the second floor'],
  ['deporte', 'members', 'swimming pool|tennis court|sauna|weight room|locker room', 'the outdoor court|the small gym|the yoga room|the second floor'],
  ['arte', 'visitors', 'main gallery|gift shop|photo hall|north entrance|café', 'the sculpture garden|the east gallery|the side door|the first floor'],
  ['viajes', 'passengers', 'check-in area|passenger lounge|information desk|baggage office|café', 'the second floor|gate 12|the east terminal|the main hall'],
];
const aviso = () => {
  const [id, quienes, sitios, otros] = p(SITIOS), e = p(areas.find((a) => a.id === id).empresas), d = p(V.dias), h = int(1, 4), n = nombre(), lug = p(l(sitios)), por = p(l('repairs|cleaning|painting|a safety inspection|a private event')), alt = p(l(otros)), ext = int(100, 999);
  const cuerpo = (m) => `${e}: notice to all ${quienes}\n\n${m === 0 ? `[The ${lug} will be closed on ${d}]` : `The ${lug} will be closed on ${d}`} from ${h}:00 p.m. to ${h + 3}:00 p.m. ${m === 1 ? `[This is because of ${por}.]` : `This is because of ${por}.`} ${m === 2 ? `[During that time, please use ${alt}.]` : `During that time, please use ${alt}.`} ${m === 3 ? `[If you have questions, call ${n} at extension ${ext}.]` : `If you have questions, call ${n} at extension ${ext}.`}`;
  const pregs = [
    [`What will be closed on ${d}?`, `The ${lug}`, l(sitios).filter((x) => x !== lug).map((x) => `The ${x}`)],
    ['Why will it be closed?', cap(por), l('Repairs|Cleaning|Painting|A safety inspection|A holiday').filter((x) => x !== cap(por))],
    [`What should ${quienes} use during that time?`, cap(alt), l(otros).map(cap).filter((x) => x !== cap(alt))],
    [`What should ${quienes} with questions do?`, `Call ${n}`, ['Send an email', 'Visit the front desk', `Wait until ${d}`]],
  ];
  const i = int(0, 3), [pr, b, m] = pregs[i];
  return q(pr, b, m, 'La respuesta está en la parte marcada del texto.', { texto: cuerpo(i) });
};
const propositos = [
  ['To request a refund', (o, n) => `[I would like to get my money back for ${o}] that I bought from your store. It arrived damaged, and I no longer need it.`],
  ['To confirm an appointment', (o, n) => `[This is to confirm your ${p(l('meeting|checkup|piano lesson|interview'))} with ${n}] on ${p(V.dias)} at ${hora()}. Please arrive ten minutes early.`],
  ['To apologize for a delay', (o, n) => `[We are sorry that ${o} did not arrive on time.] There was a problem at our warehouse. It should reach you ${futuro()}.`],
  ['To offer a job', (o, n) => `[We are pleased to offer you the position of ${p(deAhora().roles)}.] ${n} was impressed with your interview. Please reply before ${p(V.dias)}.`],
  ['To invite someone to an event', (o, n) => `[We would be happy if you could join us at our ${p(l('company dinner|art exhibition|charity race|school concert|garden party'))}] on ${fecha()}. ${n} will give a short speech.`],
  ['To ask for information', (o, n) => `[Could you please tell me the price of ${o} and how long delivery takes?] ${n} recommended your company to me.`],
];
const correo = () => {
  const de = nombre(), a = nombre(), e = p(V.neutras), [b, f] = p(propositos), o = `the ${p(l('desk|printer|lamp|camera|laptop|bicycle|coffee machine|guitar|tent|microscope'))}`;
  return q('Why was this email written?', b, propositos.map((x) => x[0]).filter((x) => x !== b), 'La primera oración suele decir el propósito del correo.', { texto: `From: ${de} (${empresaMail(de, e)})\nTo: ${a}\n\nDear ${a},\n\n${f(o, nombre())}\n\nSincerely,\n${de}\n${e}` });
};
const inferir = () => {
  const de = nombre(), a = nombre(), e = p(V.neutras), c = p([
    ['a hotel', '[Your room is ready, and breakfast is served until 10:00 a.m.]'], ['an airline', '[Your flight now leaves from gate 12, and you may check in two bags.]'], ['a bank', '[Your new account is open, and your card will arrive within a week.]'],
    ['a gym', '[Your membership includes the pool and all exercise classes.]'], ['a restaurant', '[Your table for six is reserved, and the chef can prepare vegetarian dishes.]'], ['a bookstore', '[The novel you ordered has arrived, and the author will sign copies on Saturday.]'],
    ['a clinic', '[The doctor can see you at 10:00 a.m., and your blood test results are ready.]'], ['a school', '[Your daughter passed all her exams, and classes begin again in September.]'], ['a museum', '[The new exhibition opens on Friday, and the tours of the paintings are free.]'],
    ['a theater', '[Your seats are in the second row, and the play begins at 7:30 p.m.]'], ['a repair shop', '[We changed the oil and two tires, and your car is ready.]'], ['a farm', '[Your basket has fresh eggs and vegetables, and children can feed the horses.]'],
  ]);
  return q(`Where does ${de} most likely work?`, `At ${c[0]}`, l('At a hotel|At an airline|At a bank|At a gym|At a restaurant|At a bookstore|At a clinic|At a school|At a museum|At a theater|At a repair shop|At a farm').filter((x) => x !== `At ${c[0]}`), 'El texto no lo dice directo: las palabras marcadas lo revelan.', { texto: `From: ${de}\nTo: ${a}\nDate: ${fecha()}\n\nDear ${a},\n\nThank you for choosing ${e}. ${c[1]} If you have any questions, please contact me.\n\n${de}` });
};
const JORNADAS = [['Training Day', 'Time Management|Customer Care|Online Marketing|Public Speaking'], ['Health Fair', 'Healthy Cooking|First Aid|Better Sleep|Yoga for Beginners'], ['Science Day', 'Life on Mars|Ocean Animals|Robots at Home|Weather and Climate'], ['Art Weekend', 'Watercolor Painting|Street Photography|Modern Dance|Film History'], ['Travel Fair', 'Cheap Flights|Mountain Walks|Local Food|Travel Photos'], ['Farm Day', 'Growing Tomatoes|Caring for Horses|Making Cheese|Saving Water']];
const doble = () => {
  const n = nombre(), c = nombre(), h = [int(8, 9), int(10, 11), int(1, 2), int(3, 4)], sala = p(deAhora().deptos), k = int(0, 3), hs = h.map((x) => `${x}:${p(['00', '15', '30'])} ${x > 7 ? 'a.m.' : 'p.m.'}`), [dia, temasDia] = p(JORNADAS), ses = l(temasDia).sort(() => Math.random() - 0.5), e = p(V.neutras);
  const prog = ses.map((s, i) => `${hs[i]}  ${i === k ? `[${s}]` : s}`).join('\n');
  return p([
    () => q(`What time does the session that ${c} wants start?`, hs[k], hs.filter((x) => x !== hs[k]), 'Cruza los dos textos: el correo da el tema y el programa da la hora.', { texto: `${e} ${dia}, ${fecha()}\n\n${prog}\n\n————\n\nDear ${n},\n\nI can attend only one session because I have a meeting with the ${sala} team. I would like to join [${ses[k]}].\n\n${c}` }),
    () => q(`Which session will ${c} most likely attend?`, ses[k], ses.filter((x) => x !== ses[k]), 'Cruza los dos textos: el correo da la hora y el programa da la sesión.', { texto: `${e} ${dia}, ${fecha()}\n\n${prog}\n\n————\n\nDear ${n},\n\nI will be with the ${sala} team for most of the day. [I am free only at ${hs[k]}], so please add my name to that session.\n\n${c}` }),
  ])();
};
t('B1', 'lectura-1', 'Lectura: avisos', 'notice', ['what? where? when?=busca la parte exacta'], [aviso], { lectura: true });

/* ================= B2 ================= */
t('B2', 'condicional-3', 'If: tipo 3', 'had known', ['if she had _=called', 'we would have _=gone'], [
  () => { const o = vo(); return q(`[if] ${S()} ___ ${o.o} earlier, ${P()} [would have] ${p(l('saved time|finished on time|been surprised|avoided the problem|told the team'))}`, 'had ' + o.pp, ['has ' + o.pp, 'would ' + o.b, o.b], 'if + had + participio, would have + participio.'); },
  () => { const o = vo(); return q(`[if] ${S()} [had asked] for help, ${P()} ___ ${o.o}`, 'would have ' + o.pp, ['will ' + o.b, 'would ' + o.pp, 'have ' + o.pp], 'if + had + participio, would have + participio.'); },
]);
const permisos = [['a badge', 'enter the laboratory'], ['a ticket', 'visit the exhibition'], ['a reservation', 'use the conference room'], ['an invitation', 'attend the gala dinner'], ['a permit', 'park behind the building'], ['a password', 'use the company network'], ['a receipt', 'return the product'], ['a license', 'drive the delivery truck'], ['a passport', 'board the international flight'], ['a prescription', 'buy the medicine'], ['a student card', 'borrow the books'], ['a life jacket', 'ride in the boat'], ['a helmet', 'enter the construction site']];
t('B2', 'conectores-if', 'Unless, provided that, in case', 'unless', ['_ you have a ticket=unless', '_ it rains=in case', '_ you pay=as long as'], [
  () => { const [c, a] = p(permisos); return q(`${P()} [cannot] ${a} on ${p(V.dias)}s ___ they have ${c}`, 'unless', ['provided that', 'as long as', 'because'], 'cannot ... unless: no se puede, a menos que.'); },
  () => { const [c, a] = p(permisos); return q(`${P()} [can] ${a} on ${p(V.dias)}s ___ they have ${c}`, p(['as long as', 'provided that']), ['unless', 'although', 'in case of'], 'can ... as long as: se puede, siempre que.'); },
  () => { const [a, b] = p([['an umbrella', 'it rains'], ['a map', 'the phone stops working'], ['an extra battery', 'the first one runs out'], ['a second copy', 'the client loses the first one'], ['a sweater', 'the room is cold'], ['some cash', 'the store does not take cards'], ['sunscreen', 'the day is sunny'], ['extra water', 'the walk takes all day'], ['a first-aid kit', 'someone gets hurt']]); return q(`${S()} will [bring] ${a} ${futuro()} ___ [${b}]`, 'in case', ['unless', 'in case of', 'despite'], 'Por si acaso + oración: in case.'); },
]);
t('B2', 'concordancia', 'Each is, several are', 'each is', ['each of them _=is', 'the list of names _=is', 'several of them _=are'], [
  () => q(`[${p(['each', 'one'])}] of the ${p(deAhora().plurales)} at ${lugar()} ___ a ${p(l('company phone|parking space|locker|new laptop|new uniform'))}`, 'has', ['have', 'are having', 'having'], 'Each of / One of + singular: has.'),
  () => { const c = p(l('list of names|box of tools|set of keys|copy of the documents|collection of photos|bag of oranges|basket of flowers')); return q(`[the ${c.split(' ')[0]}] ${c.split(' ').slice(1).join(' ')} ___ on the desk in the ${p(deAhora().deptos)} office at ${lugar()}`, 'is', ['are', 'were', 'be'], `El sujeto es ${c.split(' ')[0]}, en singular: is.`); },
  () => q(`[${p(['several', 'many', 'both', 'a few'])}] of the ${p(deAhora().plurales)} at ${lugar()} ___ ${p(l('late today|on vacation this week|in the lobby|from other countries'))}`, 'are', ['is', 'was', 'be'], 'Several, many, both, a few + plural: are.'),
  () => { const o = vo(); return q(`[${p(['everyone', 'everybody'])}] in ${depto()} at ${lugar()} ___ the ${p(l('new schedule|music|food|software|new uniforms'))}`, 'likes', ['like', 'are liking', 'have liked'], 'Everyone se trata como una sola persona: likes.'); },
]);
const enlaces = [
  ['However', 'Contraste', () => [`the ${p(l('hotel|office|restaurant'))} on ${p(V.calles)} is [expensive]`, `it is [always full]`], ['Therefore', 'For example', 'Otherwise']],
  ['However', 'Contraste', () => [`${S()} [sent] the invoice ${ayer()}`, 'the client [never received] it'], ['Therefore', 'In addition', 'For example']],
  ['In addition', 'Suma otra idea', () => [`the job at ${lugar()} offers [a good salary]`, `employees [also get] ${p(l('free lunch|five weeks of vacation|health insurance'))}`], ['However', 'Instead', 'Otherwise']],
  ['Otherwise', 'Lo que pasa si no', () => [`please [pay] the invoice before ${fecha()}`, `there [will be an extra charge]`], ['However', 'For example', 'In addition']],
  ['For example', 'Da un caso', () => [`${lugar()} offers [many benefits]`, `employees can ${p(l('[work from home] on Fridays|[use the gym] for free|[take language classes]'))}`], ['Nevertheless', 'Otherwise', 'Instead']],
  ['Instead', 'Una cosa en lugar de otra', () => [`${S()} [did not take] the train to ${p(V.ciudades)}`, `the whole team [went by car]`], ['For example', 'Otherwise', 'Because']],
  ['Therefore', 'Resultado', () => [`the ${p(l('elevator|printer|heater|main door'))} at ${lugar()} [is broken]`, `a technician [will come] ${futuro()}`], ['Instead', 'For example', 'Otherwise']],
];
enlaces.push(
  ['However', 'Contraste', () => [`${nombre()} [was very tired] ${ayer()}`, `the ${p(l('presentation|concert|class|game|surgery'))} [went perfectly]`], ['Therefore', 'For example', 'Otherwise']],
  ['In addition', 'Suma otra idea', () => [`the ${p(l('hotel|gym|conference center'))} on ${p(V.calles)} has [free parking]`, `it [also has] ${p(l('a small library|a large pool|free breakfast'))}`], ['However', 'Instead', 'Otherwise']],
  ['Otherwise', 'Lo que pasa si no', () => [`${S()} [must leave] before ${hora()}`, `the flight to ${p(V.ciudades)} [will leave without] the team`], ['For example', 'In addition', 'Similarly']],
  ['For example', 'Da un caso', () => [`${S()} has worked in [many countries]`, `the first job was [in ${p(l('Japan|Brazil|Canada|Italy|Kenya'))}]`], ['Otherwise', 'Instead', 'Therefore']],
  ['Therefore', 'Resultado', () => [`${S()} [missed the train] to ${p(V.ciudades)} ${ayer()}`, `the meeting [had to start late]`], ['For example', 'Otherwise', 'Nevertheless']],
  ['Instead', 'Una cosa en lugar de otra', () => [`${S()} [did not hire] a new ${p(deAhora().roles)}`, `two interns [were trained] for the work`], ['For example', 'Otherwise', 'Similarly']],
  ['However', 'Contraste', () => [`the team of ${S()} [played very well] ${ayer()}`, `it [lost the game]`], ['Therefore', 'For example', 'Otherwise']],
  ['In addition', 'Suma otra idea', () => [`the ${p(l('clinic|hospital'))} on ${p(V.calles)} has [modern equipment]`, `it [also has] experienced doctors`], ['However', 'Instead', 'Otherwise']],
  ['For example', 'Da un caso', () => [`${S()} grows [many vegetables] near ${p(V.ciudades)}`, `there are ${p(l('[tomatoes and carrots]|[onions and potatoes]'))}`], ['Otherwise', 'Instead', 'Therefore']],
  ['Therefore', 'Resultado', () => [`the star that ${S()} observed is [very far away]`, `it [looks small] from here`], ['Instead', 'For example', 'Otherwise']],
  ['Instead', 'Una cosa en lugar de otra', () => [`the chef at ${lugar()} [did not use] meat ${ayer()}`, `the soup [was made with] mushrooms`], ['For example', 'Otherwise', 'Similarly']],
  ['Otherwise', 'Lo que pasa si no', () => [`${nombre()} must [water] the ${p(l('flowers|trees|plants'))} every ${p(V.dias)}`, `they [will die]`], ['For example', 'In addition', 'Similarly']],
);
t('B2', 'transiciones', 'Conectar ideas (Parte 6)', 'however', ['A. _, B (contraste)=however', 'A. _, B (suma)=in addition', 'A. _, B (si no)=otherwise'], [
  () => { const [b, e, f, m] = p(enlaces), [x, y] = f(); return q(`${x}. ___, ${y}`, b, m, `${e}: ${b}.`); },
]);
const prefijos = [
  ['dissatisfied', 'unsatisfy insatisfied missatisfied', (s) => `${s} [was not happy] with the service and felt very ___`], ['impossible', 'unpossible dispossible inpossible', (s) => `${s} said that finishing in one day [cannot be done]; it is ___`],
  ['unavailable', 'inavailable disavailable imavailable', (s) => `${s} [cannot meet you] on ${p(V.dias)} and will be ___ all day`], ['incorrect', 'uncorrect discorrect ircorrect', (s) => `${s} found [a mistake] in the ${p(l('address|total|date|price'))}; it was ___`],
  ['irresponsible', 'unresponsible disresponsible inresponsible', (s) => `${s} said that leaving the door [open all night] was ___`], ['illegal', 'unlegal dislegal inlegal', (s) => `${s} explained that parking there is [against the law]; it is ___`],
  ['misunderstood', 'disunderstood ununderstood inunderstood', (s) => `${s} [went to the wrong office] after having ___ the instructions`], ['inefficient', 'unefficient disefficient imefficient', (s) => `${s} said that the old system [wastes time]; it is ___`],
  ['inaccurate', 'unaccurate disaccurate imaccurate', (s) => `${s} did not use the figures because they [had errors] and were ___`], ['unfamiliar', 'infamiliar disfamiliar imfamiliar', (s) => `${s} [had never used] the software and was ___ with it`],
  ['unhealthy', 'inhealthy dishealthy imhealthy', (s) => `${s} said that eating only fast food is [bad for the body] and ___`], ['unsafe', 'insafe dissafe imsafe', (s) => `${s} said that the old bridge [could fall] and is ___`],
  ['disagreed', 'unagreed inagreed misagreed', (s) => `${s} [had a different opinion] about the movie and ___ with the critics`],
];
t('B2', 'formacion', 'Prefijos y sufijos', 'un- / dis-', ['not possible=impossible', 'not available=unavailable', 'not satisfied=dissatisfied'], [
  () => { const [b, m, f] = p(prefijos); return q(f(S()), b, m.split(' '), `La forma correcta es ${b}.`); },
  () => { const [b, m, f] = p(prefijos); return q(f(`${nombre()} from ${p(V.neutras)}`), b, m.split(' '), `La forma correcta es ${b}.`); },
  () => { const [b, otro, f] = p([['trainee', 'trainer training trained', 'is [learning] the job this month as a'], ['trainer', 'trainee training trained', '[teaches] new employees every week as a'], ['interviewee', 'interviewer interview interviewing', '[answered] all the questions well as an'], ['interviewer', 'interviewee interview interviewing', '[asked] the candidates difficult questions as an']]); return q(`${S()} ${f} ___ at ${lugar()}`, b, otro.split(' '), '-er hace la acción; -ee la recibe.'); },
]);
const parejas = [
  ['make', 'a decision|progress|an effort|a list', 'do place meet'], ['take', 'a break|notes|a day off', 'do reach meet'], ['meet', 'the deadline|the requirements|the sales target', 'do make arrive'], ['reach', 'an agreement|a compromise|a conclusion', 'arrive do take'],
  ['place', 'an order', 'do meet reach'], ['attend', 'the meeting|the conference|the workshop', 'assist go participate'], ['pay', 'attention to the details|the bill', 'put do make'], ['launch', 'the new product|the campaign', 'jump throw arrive'],
  ['conduct', 'a survey|an interview|an inspection', 'say reach arrive'], ['save', 'time|money|energy', 'do meet reach'], ['solve', 'the problem', 'make reach do'], ['do', 'business with the supplier|research|the paperwork|the homework|the dishes', 'make reach meet'],
  ['take', 'a photo|a taxi|the medicine|the bus', 'do reach meet'], ['make', 'a cake|a reservation|a phone call', 'do reach meet'], ['play', 'the guitar|tennis|the piano', 'do make go'], ['win', 'the contest|the race|the game', 'gain do meet'], ['catch', 'the last bus|the early train', 'arrive do win'],
];
t('B2', 'collocations', 'Collocations', 'make a decision', ['_ a decision=make', '_ the deadline=meet', '_ an agreement=reach', '_ the meeting=attend'], [
  () => { const [b, o, m] = p(parejas), x = p(l(o)); return q(`${S()} ${p(l('has to|needs to|wants to|is going to'))} ___ [${x}] ${futuro()}`, b, m.split(' '), `${b} ${x}: siempre van juntas.`); },
  () => { const [b, o, m] = p(parejas.filter((x) => x[0] !== 'win')), x = p(l(o)); return q(`${S()} asked ${P()} to ___ [${x}] ${p(['', 'this week', `on ${p(V.dias)}`])}`.trim(), b, m.split(' '), `${b} ${x}: siempre van juntas.`); },
]);
const confusas = [
  ['affect', 'effect effects effective', (s) => `${s} said that the new law [will] ___ all small businesses`, 'will + verbo: affect. effect es la cosa.'], ['effect', 'affect affects affected', (s) => `${s} said that the new law had [a positive] ___ on sales`, 'a positive + noun: effect. affect es la acción.'],
  ['advice', 'advise advises advised', (s) => `${s} gave the interns [some useful] ___`, 'useful + noun: advice. advise es la acción.'], ['advise', 'advice advices advising', (s) => `${s} [will] ___ the clients about the contract`, 'will + verbo: advise. advice es la cosa.'],
  ['economical', 'economic economy economics', (s) => `${s} bought a small car because it is [cheap to use] and ___`, 'economical: que gasta poco.'], ['personnel', 'personal person personally', (s) => `${s} is in charge of hiring [new] ___ for the factory`, 'personnel: los empleados. personal: propio.'],
  ['principal', 'principle principles principally', (s) => `${s} explained the ___ [reason] for the change`, 'principal: el más importante. principle: una norma.'], ['raise', 'rise rose risen', (s) => `${s} plans to ___ [prices] by 5 percent`, 'raise algo: subirlo. rise: subir solo.'],
  ['rise', 'raise raised raises', (s) => `${s} expects [prices to] ___ by 5 percent`, 'Suben solos: rise. raise necesita alguien que lo suba.'], ['lend', 'borrow borrows loaned', (s) => `${s} asked the bank to ___ [the company] some money`, 'lend: prestar. borrow: pedir prestado.'],
  ['borrow', 'lend lends borrowing', (s) => `${s} wants to ___ a laptop [from] the office`, 'borrow ... from: pedir prestado.'], ['lose', 'loose loss lost', (s) => `${s} does [not want to] ___ any customers`, 'to + verbo: lose. loose: flojo.'],
  ['accept', 'except expect exception', (s) => `${s} was happy to ___ [the job offer]`, 'accept: aceptar. except: excepto.'],
  ['site', 'sight cite side', (s) => `${s} visited the [construction] ___ before the work began`, 'site: el lugar. sight: la vista.'], ['desert', 'dessert deserts desserts', (s) => `${s} crossed the [hot and dry] ___ by car`, 'desert: desierto. dessert: postre.'],
  ['dessert', 'desert deserts deserted', (s) => `${s} ordered [chocolate cake] for ___`, 'dessert: postre. desert: desierto.'], ['weather', 'whether weathers weathered', (s) => `${s} canceled the game because of the [cold] ___`, 'weather: el clima. whether: si.'],
  ['patients', 'patience patient patiently', (s) => `${s} takes care of [twenty] ___ at the hospital`, 'patients: pacientes. patience: paciencia.'], ['quiet', 'quite quit quietly', (s) => `${s} likes the library because it is [calm] and ___`, 'quiet: en silencio. quite: bastante.'],
  ['breath', 'breathe breathes breathed', (s) => `${s} took [a deep] ___ before the race`, 'a deep + noun: breath. breathe es la acción.'], ['later', 'latter latest lately', (s) => `${s} will call the client ___ [in the day]`, 'later: más tarde. latter: el segundo de dos.'],
];
t('B2', 'confusas', 'Affect o effect', 'affect', ['will _ sales=affect', 'an _ on sales=effect', 'some _=advice', 'new _=personnel'], [
  () => { const [b, m, f, e] = p(confusas); return q(f(S()), b, m.split(' '), e); },
  () => { const [b, m, f, e] = p(confusas); return q(f(`${nombre()} from ${p(V.neutras)}`), b, m.split(' '), e); },
]);
t('B2', 'indirecto', 'She said that...', 'said that', ['said she _=would call', 'asked him _=to call', '_ us that=told'], [
  () => { const o = vo(), g = Math.random() < 0.5; return q(`[${g ? F() : M()} said] that ${g ? 'she' : 'he'} ___ ${o.o} [the following ${p(l('day|week|month'))}]`, 'would ' + o.b, ['will ' + o.b, o.b, 'has ' + o.pp], 'said + the following...: will pasa a would.'); },
  () => { const o = vo(), g = Math.random() < 0.5; return q(`[${g ? F() : M()} said] that ${g ? 'she' : 'he'} ___ ${o.o} [the day before]`, 'had ' + o.pp, ['has ' + o.pp, 'will ' + o.b, 'have ' + o.pp], 'said + the day before: had + participio.'); },
  () => q(`${S()} ___ [${p(['us', 'the client', nombre(), 'the team'])}] that ${p(V.efectos)}`, 'told', ['said', 'spoke', 'talked'], 'Con la persona justo después: told.'),
  () => { const o = vo(); return q(`${S()} [asked ${nombre()}] ___ ${o.o}`, 'to ' + o.b, [o.b, o.g, 'that ' + o.b], 'asked + persona + to + verbo.'); },
]);
t('B2', 'correos', 'Lenguaje de correos', 'Dear...', ['please find _=attached', 'I look forward to _=hearing', 'do not _ to contact me=hesitate'], [
  () => q(`"Dear ${nombre()}, please find ___ [the ${p(l('invoice|contract|itinerary|menu|medical report|schedule|photos'))}] for ${p([fecha(), lugar()])}."`, 'attached', ['attaching', 'attach', 'attachment'], 'Fórmula fija: please find attached.'),
  () => q(`"Dear ${nombre()}, I [look forward to] ___ from you ${p(['soon', 'this week', `before ${fecha()}`, `by ${p(V.dias)}`])}."`, 'hearing', ['hear', 'heard', 'hears'], 'look forward to + -ing.'),
  () => q(`"If you have questions about the ${p(l('invoice|tour|event|treatment|schedule|concert'))}, please [do not] ___ [to contact] ${nombre()}."`, 'hesitate', ['hesitation', 'hesitating', 'hesitant'], 'do not + verbo base: do not hesitate to contact.'),
  () => q(`"Dear ${nombre()}, we [apologize] ___ the ${p(l('delay|mistake|inconvenience|confusion'))} with your ${p(l('order|reservation|tickets|appointment|account'))} at ${lugar()}."`, 'for', ['of', 'by', 'to'], 'apologize for algo.'),
  () => q(`"Dear ${nombre()}, I am writing ___ [${p(l('ask|inquire|complain'))} about] the ${p(l('position|order|price|service|schedule'))} at ${lugar()}."`, 'to', ['for', 'at', 'of'], 'I am writing to + verbo: para.'),
]);
// Temas cuyas palabras podrían servir también en la frase del otro.
const choca = { Finanzas: ['Pedidos', 'Recursos humanos'], Pedidos: ['Finanzas'], 'Recursos humanos': ['Oficina', 'Finanzas'], Oficina: ['Recursos humanos'], Viajes: ['Marketing', 'Reuniones'], Reuniones: ['Marketing', 'Viajes'], Salud: ['Deporte', 'Producción'], Deporte: ['Salud', 'Producción', 'Ambiente'], Ciencia: ['Arte'], Producción: ['Salud', 'Transporte'], Transporte: ['Producción'], Arte: ['Reuniones', 'Educación'], Educación: ['Arte'], Marketing: ['Ciencia'] };
const vocab = () => {
  const x = p(V.vocabulario), art = x.f.match(/\b(an?) ___/)?.[1];
  const otras = V.vocabulario.filter((y) => y.tema !== x.tema && !(choca[x.tema] || []).includes(y.tema) && y.w !== x.w && (!art || an(y.w) === art) && y.w !== 'minutes').map((y) => y.w).sort(() => Math.random() - 0.5);
  const f = x.f.replace('S', S());
  return q(p(['', `according to ${S()}, `]) + f, x.w, otras.slice(0, 3), `${x.tema}: ${x.w}.`);
};
t('B2', 'vocabulario', 'Vocabulario de 14 áreas', 'invoice', ['to pay=invoice', 'to bake a cake=recipe', 'buy medicine=prescription', 'free repair=warranty'], [vocab]);
t('B2', 'lectura-2', 'Lectura: correos', 'email', ['why? who?=lee la primera línea'], [correo, inferir], { lectura: true });

/* ================= C1 ================= */
t('C1', 'futuro-perfecto', 'Had done, will have done', 'by the time', ['by the time she arrived, we _=had left', 'by next May, she _=will have finished'], [
  () => { const o = vo(); return q(`[by the time] ${S()} [arrived], ${P()} ___ ${o.o}`, 'had ' + o.pp, ['have ' + o.pp, 'will ' + o.b, o.b], 'Pasó antes de otra acción pasada: had + participio.'); },
  () => { const o = vo(); return q(`[by next ${p(V.meses)}], ${S()} ___ ${o.o}`, 'will have ' + o.pp, ['has ' + o.pp, 'had ' + o.pp, 'have ' + o.pp], 'Estará terminado antes de esa fecha: will have + participio.'); },
  () => q(`[by next ${p(V.meses)}], ${S()} ___ at ${lugar()} [for ${p(l('five|ten|fifteen|twenty'))} years]`, 'will have worked', ['has worked', 'had worked', 'works'], 'Tiempo acumulado hasta una fecha futura: will have worked.'),
]);
t('C1', 'participios', 'Written by, working with', 'written by', ['the report _ by her=written', 'the man _ the letter=writing'], [
  () => { const o = vo(conThe); return q(`[${o.o}] ___ [by] ${S()} ${son(o.o) ? 'are' : 'is'} mentioned in the report`, o.pp, [o.g, 'to ' + o.b, `${son(o.o) ? 'are' : 'is'} ${o.pp}`], 'La cosa recibe la acción: participio, sin repetir is.'); },
  () => { const o = vo(dura); return q(`the [person] ___ [${o.o}] right now is ${nombre()} from ${depto()}`, o.g, [o.pp, o.b, 'is ' + o.g, 'to ' + o.b], 'La persona hace la acción: -ing, sin repetir is.'); },
  () => { const o = vo(dura); return q(`[after] ___ ${o.o}, ${S()} went home early ${hace()}`, o.g, [o.b, o.pp, 'to ' + o.b, o.s], 'after + -ing cuando el sujeto es el mismo.'); },
]);
t('C1', 'inversion', 'Never have I...', 'never have I', ['never _ seen=have I', 'rarely _ call=does she', 'no sooner ... _=than'], [
  () => { const o = vo(seguido), s = S(), a = p(l('rarely|seldom|never')); return q(`[${a}] ___ ${o.o} without help`, `does ${s} ${o.b}`, [`${s} ${o.s}`, `${s} does ${o.b}`, `do ${s} ${o.b}`], 'Empieza con rarely, seldom o never: se invierte como en una pregunta.', rara('Es correcta, pero muy formal: así se escribe en libros y discursos.', `${s} ${a === 'seldom' ? 'rarely' : a} ${o.s} ${o.o} without help`)); },
  () => { const o = vo(), s = S(), z = p(['the phone rang', 'the client called', 'the lights went out', `${nombre()} arrived`]); return q(`[hardly] had ${s} ${o.pp} ${o.o} ___ ${z}`, 'when', ['than', 'that', 'after'], 'Hardly va en pareja con when.', rara('Es correcta, pero muy formal: casi solo se ve en libros.', `as soon as ${s} ${o.p} ${o.o}, ${z}`)); },
  () => { const o = vo(), s = S(), z = p(['the phone rang', 'the client called', 'the lights went out', `${nombre()} arrived`]); return q(`[no sooner] had ${s} ${o.pp} ${o.o} ___ ${z}`, 'than', ['when', 'that', 'after'], 'No sooner va en pareja con than.', rara('Es correcta, pero muy formal: casi solo se ve en libros.', `as soon as ${s} ${o.p} ${o.o}, ${z}`)); },
  () => { const o = vo(); let z; do z = vo(); while (z.b === o.b || z.o === o.o); const s = S(); return q(`[not only] ___ ${s} [${o.b}] ${o.o}, but the team also ${z.p} ${z.o}`, 'did', ['has', 'was', 'had'], 'Not only al inicio + did + sujeto + verbo base.', rara('Es correcta, pero formal y con mucho énfasis.', `${s} ${o.p} ${o.o}, and the team also ${z.p} ${z.o}`)); },
]);
t('C1', 'subjuntivo', 'Recommend that he go', 'recommend that', ['recommend that he _=go', 'essential that it be _=signed'], [
  () => { const o = vo(aProposito), s = S(), n = nombre(), w = p(l('recommended|requested|insisted|demanded')); return q(`${s} [${w} that] ${n} ___ ${o.o}`, o.b, [o.s, o.g, 'to ' + o.b], 'recommend / request / insist that + verbo base, sin -s.', rara('Es correcta y formal. El verbo sin -s suena raro, pero así se escribe.', `${s} ${/^re/.test(w) ? 'asked' : 'told'} ${n} to ${o.b} ${o.o}`)); },
  () => { const o = vo(aProposito), s = S(), f = futuro(); return q(`it is [${p(l('essential|important|necessary|vital'))} that] ${s} ___ ${o.o} ${f}`, o.b, [o.p === o.b ? o.pp : o.p, o.g, 'to ' + o.b], 'It is essential that + verbo base.', rara('Es correcta y formal. El verbo sin -s suena raro, pero así se escribe.', `${s} has to ${o.b} ${o.o} ${f}`)); },
  () => { const o = vo(aProposito); return q(`${S()} [${p(l('requested|recommended|demanded'))} that] ${o.o} ___ ${o.pp} immediately`, 'be', [son(o.o) ? 'are' : 'is', 'being', 'to be'], 'that + cosa + be + participio.', rara('Es correcta y formal. El be sin cambiar suena raro, pero así se escribe.', `${o.o} should be ${o.pp} immediately`)); },
]);
t('C1', 'should-you', 'Should you need help', 'should you', ['_ you need help=should', '_ we known=had', '_ she to call=were'], [
  () => { const x = p(l('help|more information|a refund|a doctor|a different size|a taxi')), z = `please contact ${nombre()} at ${lugar()}`; return q(`___ [you need] ${x}, ${z}`, 'Should', ['Had', 'Were', 'Did'], 'If you need = Should you need.', rara('Es correcta, pero formal: se usa en cartas y correos de empresas.', `if you need ${x}, ${z}`)); },
  () => { const o = vo(); const s = S(), z = P(), w = p(l('saved time|finished on time|avoided the problem')); return q(`___ ${s} [${o.pp}] ${o.o} earlier, ${z} [would have] ${w}`, 'Had', ['Should', 'Were', 'Has'], 'If she had done = Had she done.', rara('Es correcta, pero formal: se ve más escrita que hablada.', `if ${s} had ${o.pp} ${o.o} earlier, ${z} would have ${w}`)); },
  () => { const o = vo(); const s = S(), z = P(), w = p(l('be surprised|need more time|change the plan')); return q(`___ ${s} [to ${o.b}] ${o.o}, ${z} [would] ${w}`, 'Were', ['Had', 'Should', 'Did'], 'If she were to do = Were she to do.', rara('Es correcta, pero muy formal y poco común.', `if ${s} ${o.p} ${o.o}, ${z} would ${w}`)); },
]);
const avanzados = [
  ['regardless of', 'despite of|instead|although', (s) => `the ${p(l('fee|price|rate'))} is the same ___ [the ${p(l('size|weight|number|color'))}] of the order, according to ${s}`, 'sin importar'], ['on behalf of', 'on behalf|because|in case', (s) => `${s} accepted the award ___ [the whole team], who could not attend`, 'en nombre de'],
  ['in accordance with', 'in accordance|according|as opposed', (s) => `${s} handled the chemicals ___ [the safety rules]`, 'de acuerdo con'], ['in light of', 'even though|because|in spite', (s) => `${s} changed the plan ___ [the new information]`, 'en vista de'],
  ['whereas', 'despite|due to|regardless of', (s) => `${s} prefers to travel by train, ___ [the rest of the team prefers] to fly`, 'mientras que'], ['given that', 'due to|despite|regardless of', (s) => `${s} did very well, ___ [it was the first time]`, 'dado que'],
  ['in charge of', 'in charge|responsible|because', (s) => `${s} is ___ [the new project] in ${p(V.ciudades)}`, 'a cargo de'], ['prior to', 'before to|previous|ahead', (s) => `${s} must sign the form ___ [the interview] on ${p(V.dias)}`, 'antes de'],
  ['as well as', 'as well|in addition|also', (s) => `${s} speaks Spanish ___ [English and Korean]`, 'además de'], ['with the exception of', 'except that|unless|although', (s) => `${s} invited everyone ___ [the interns]`, 'con excepción de'],
];
t('C1', 'conectores-c1', 'Whereas, given that, in light of', 'whereas', ['_ the size=regardless of', '_ the team=on behalf of', '_ the rules=in accordance with', '_ it was late=given that'], [
  () => { const [b, m, f, e] = p(avanzados); return q(`${f(S())}`, b, l(m), `${b}: ${e}.`); },
  () => { const [b, m, f, e] = p(avanzados); return q(`${f(`${nombre()} from ${p(V.neutras)}`)}`, b, l(m), `${b}: ${e}.`); },
]);
t('C1', 'lectura-3', 'Lectura: dos textos', 'two texts', ['text 1 + text 2=cruza los datos'], [doble], { lectura: true });

/* ---------- Motor ---------- */
export const tema = Object.fromEntries(temas.map((x) => [x.id, x]));
export const deNivel = (n) => temas.filter((x) => x.nivel === n);

// Huella corta de una frase, para recordar las que ya salieron.
export function huella(s) {
  let h = 5381, g = 52711;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = (h * 33) ^ c; g = (g * 31) ^ c; }
  return (h >>> 0).toString(36) + (g & 1023).toString(36);
}

// Crea una pregunta que no está en `usadas` y la anota.
//  v: qué plantilla usar (la variante del tema). vale: descarta preguntas que no sirven.
//  peso: cuánto se ha practicado ya; entre varias se queda la menos practicada.
export function crear(id, usadas, { v, vale = () => true, peso = () => 0 } = {}) {
  const x = tema[id]; nivelAhora = x.nivel; let r, mejor = Infinity, miradas = 0;
  for (let i = 0; i < 400 && miradas < 12 && mejor > 0; i++) {
    otraArea(); sinOficio = false; ultimo = ''; // cada pregunta cambia de área
    const k = v ?? Math.floor(Math.random() * x.plantillas.length), c = { ...x.plantillas[k](), v: k };
    c.clave = huella((c.texto || '') + c.frase);
    if (i < 380 && (usadas.has(c.clave) || !vale(c))) continue;
    miradas++; const w = peso(c); if (w < mejor) { mejor = w; r = c; }
  }
  usadas.add(r.clave);
  const [buena, tipo] = r.buena.split(/:(?=[nvjr]$)/);
  const vistas = new Set([buena]), malas = [];
  for (const m of r.malas.slice().sort(() => Math.random() - 0.5)) { const [w, k] = m.split(/:(?=[nvjr]$)/); if (!vistas.has(w) && malas.length < 3) { vistas.add(w); malas.push([w, k]); } }
  return { tema: id, v: r.v, frase: r.frase, texto: r.texto, es: r.es, porque: r.porque, nota: r.nota, clave: r.clave, buena, tipo, opciones: [[buena, tipo], ...malas] };
}
