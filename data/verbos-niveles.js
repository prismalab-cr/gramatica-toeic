// Oraciones para practicar cada verbo por niveles, de A0 a C1. El verbo es el mismo y la
// oración se complica: primero presente y pasado, al final condicionales e inversiones.
// Cada línea es: forma|para qué verbos|oración|por qué va esa forma.
//   forma: b base, s con -s, p pasado, pp participio, g -ing.
//   para qué verbos: t acción que termina (open the door), d actividad que dura (sleep), e estado
//   (know, have), b be. Con V, solo lo que se hace a propósito (no "lose"); con G, solo lo que puede
//   ir en -ing un rato; con H, solo lo que se hace seguido; con W, solo verbos de trabajo (B1 en
//   adelante), y con C, solo los de todos los días (A0 a A2).
//   Con T, pasa en un día, así que no va con lo que lleva meses (eradicate); con L, solo con eso.
//   Con F, solo con lo que se hace seguido (d o w en verbos.js); con M, no los que pasan en la mente (think).
//   {U} y {u}: una persona; {e}, {a} y {su}: he, him y his de esa persona; {V} y {v}: varias; {o}: con qué va el verbo.
import { quien, quienes, verbo } from './verbos.js';

const TEXTO = {
  A0: `s|tdHF|{U} often ___ {o}.|Una sola persona: con -s
s|tdHF|{U} ___ {o} every week.|Una sola persona: con -s
s|tdV|I hope {u} ___ {o} soon.|Una sola persona: con -s
s|tF|Sometimes {u} ___ {o}.|Una sola persona: con -s
s|eb|{U} ___ {o} now.|Una sola persona: con -s
s|e|{U} ___ {o}, and I do too.|Una sola persona: con -s
s|b|{U} ___ {o}, and I am too.|Una sola persona: is
s|b|My house is small, but {u} ___ {o} there.|Una sola persona: is
b|tdV|{U} can ___ {o}.|can + forma base
b|td|Did {u} ___ {o}?|did + forma base
b|td|{U} didn't ___ {o}.|didn't + forma base
b|tdVT|Please ___ {o}.|Al pedir algo: forma base
b|e|{V} ___ {o} now.|Varias personas: forma base
b|e|Do {v} ___ {o}?|do + forma base
b|e|{U} doesn't ___ {o}.|doesn't + forma base
b|b|I want to ___ {o}.|to + forma base
b|b|{U} can ___ {o}.|can + forma base
b|b|We will ___ {o}.|will + forma base
p|tdT|{U} ___ {o} yesterday.|Ya pasó: pasado
p|tdT|{V} ___ {o} last week.|Ya pasó: pasado
p|tdT|Last night, {u} ___ {o}.|Ya pasó: pasado
p|tdL|{U} ___ {o} last year.|Ya pasó: pasado
p|tdL|Two years ago, {u} ___ {o}.|Ya pasó: pasado
p|eb|Last year, {u} ___ {o}.|Ya pasó: pasado
p|eb|Two years ago, {u} ___ {o}.|Ya pasó: pasado
g|tdG|{U} is ___ {o} now.|is + -ing
g|tdGC|Look! {U} is ___ {o}.|is + -ing
g|tdGT|{V} are ___ {o} today.|are + -ing
g|tdGL|{V} are ___ {o} this year.|are + -ing`,

  A1: `b|tdVT|{U} is going to ___ {o} tomorrow.|going to + forma base
b|tdVT|{U} has to ___ {o} before lunch.|has to + forma base
b|tdT|Why did {u} ___ {o} last night?|did + forma base
b|tdV|{U} didn't ___ {o} because {e} had no time.|didn't + forma base
b|tVT|Can you ___ {o} for me?|can + forma base
b|e|Does {u} ___ {o}?|does + forma base
b|e|{U} doesn't ___ {o}, but I do.|doesn't + forma base
b|e|Why do {v} ___ {o}?|do + forma base
b|b|{U} is going to ___ {o} this week.|going to + forma base
b|b|It is good to ___ {o}.|to + forma base
b|b|{U} can't ___ {o} every day.|can't + forma base
b|td|Is {u} going to ___ {o}?|going to + forma base
s|td|Let me know when {u} ___ {o}.|when + presente, aunque hable del futuro
s|tdHF|{U} ___ {o} every week, but I don't.|Una sola persona: con -s
s|tdHF|{U} always ___ {o}.|Una sola persona: con -s
s|tdV|I will be happy if {u} ___ {o}.|if + presente, aunque hable del futuro
s|e|{U} ___ {o}, but {v} don't.|Una sola persona: con -s
s|eb|{U} says that {e} ___ {o} now.|Una sola persona: con -s
s|eb|I am happy because {u} ___ {o} now.|Una sola persona: con -s
p|tT|It was late when {u} ___ {o}.|It was: ya pasó
p|tdT|{U} ___ {o} last Monday.|last Monday: pasado
p|tdT|{U} ___ {o} two days ago.|ago: pasado
p|tdL|{U} ___ {o} three years ago.|ago: pasado
p|tdL|{U} finally ___ {o} last year.|last year: pasado
b|tdLV|{U} is going to ___ {o} next year.|going to + forma base
b|tdL|When did {u} ___ {o}?|did + forma base
p|eb|{U} ___ {o} when we first met.|when we met: pasado
p|eb|Ten years ago, {u} ___ {o}.|ago: pasado
p|eb|I remember that {u} ___ {o} last summer.|last summer: pasado
g|tdGT|{U} was ___ {o} at six o'clock.|was + -ing
g|tVGT|Sorry, I'm busy. I'm ___ {o}.|I'm + -ing
g|tdG|{V} are ___ {o} at the moment.|are + -ing
g|tdGT|Is {u} ___ {o} right now?|is + -ing
g|tdGL|Is {u} ___ {o} this year?|is + -ing`,

  A2: `pp|tT|{U} has already ___ {o}.|has + participio
pp|tV|{U} hasn't ___ {o} yet.|hasn't + participio
pp|t|{U} has just ___ {o}.|has + participio
pp|d|{U} has ___ {o} many times.|has + participio
pp|dV|{V} have never ___ {o} before.|have + participio
pp|eb|{U} has ___ {o} for a long time.|has + participio: empezó antes y sigue
pp|eb|{U} has always ___ {o}.|has + participio
s|dV|If {u} ___ {o}, I will go with {a}.|if + presente, y luego will
s|td|If {u} ___ {o}, I will let you know.|if + presente, y luego will
s|tdV|We will wait until {u} ___ {o}.|until + presente, aunque hable del futuro
s|e|If {u} ___ {o}, {e} will tell us.|if + presente, y luego will
s|b|If {u} ___ {o}, {e} will tell us.|if + presente: is
s|eb|I am sure that {u} ___ {o} now.|Una sola persona: con -s
b|td|{U} will probably ___ {o}.|will + forma base
b|tdT|{U} might ___ {o} this weekend.|might + forma base
b|tdL|{U} might ___ {o} next year.|might + forma base
p|tdL|{U} ___ {o} while I was in Boston.|while I was: pasado
b|tdVT|You don't have to ___ {o} if you don't want to.|have to + forma base
b|tdV|{U} promised to ___ {o}, but {e} forgot.|promise to + forma base
b|tVT|{U} should ___ {o} before it gets dark.|should + forma base
b|e|{U} may ___ {o}, but I'm not sure.|may + forma base
b|b|{U} may ___ {o}, but I'm not sure.|may + forma base
b|e|{U} doesn't ___ {o} anymore.|doesn't + forma base
b|b|You should ___ {o} if you want to work here.|should + forma base
p|tdT|It was raining when {u} ___ {o}.|It was raining: ya pasó
p|tdT|While we were having lunch, {u} ___ {o}.|Pasó mientras hacíamos otra cosa: pasado
p|eb|{U} ___ {o} before {e} moved to Boston.|before {e} moved: pasado
p|eb|When I was a child, {u} ___ {o}.|When I was: pasado
g|tdGT|While {u} was ___ {o}, the phone rang.|was + -ing
g|tV|Thank you for ___ {o}.|Después de for: -ing
g|tdV|How about ___ {o}?|Después de about: -ing
g|eb|I can't imagine ___ {o}.|imagine + -ing`,

  B1: `pp|t|When we arrived, {u} had already ___ {o}.|had + participio: pasó antes que lo otro
pp|tdT|{U} told me that {e} had ___ {o} the day before.|had + participio: pasó antes que lo otro
pp|tVWT|{U} has just ___ {o}, as promised.|has + participio
pp|eb|{U} told me that {e} had always ___ {o}.|had + participio
pp|eb|How long has {u} ___ {o}?|has + participio
s|t|I will let you know as soon as {u} ___ {o}.|as soon as + presente, aunque hable del futuro
s|td|I will let you know if {u} ___ {o}.|if + presente, y luego will
s|tdV|Unless {u} ___ {o}, we will have to change the plan.|unless + presente, y luego will
s|eb|As long as {u} ___ {o}, there will be no problem.|as long as + presente, y luego will
s|eb|I would like to know if {u} ___ {o}.|Una sola persona: con -s
b|tdVT|If I had more time, I would ___ {o}.|would + forma base
b|tVT|{U} asked me to ___ {o} as soon as possible.|ask me to + forma base
b|td|I didn't expect {u} to ___ {o}.|expect + persona + to + forma base
b|tdV|I wonder why {u} decided to ___ {o}.|decide to + forma base
b|tdH|{U} used to ___ {o} when {e} was younger.|used to + forma base: antes sí, ahora no
b|eb|{U} used to ___ {o} when {e} was younger.|used to + forma base: antes sí, ahora no
b|eb|{U} seems to ___ {o} these days.|seem to + forma base
p|tdT|The person who ___ {o} last week is a friend of mine.|last week: pasado
p|tdL|Everyone was surprised when {u} ___ {o}.|Everyone was: pasado
pp|tdL|I read that {u} had ___ {o} the year before.|had + participio: pasó antes que lo otro
p|tdVT|Last night, {u} ___ {o}, although nobody asked {a} to.|Last night: pasado
p|e|It was clear that {u} ___ {o} at that time.|It was: pasado
p|b|Although {u} ___ {o}, {e} found time to help us.|{e} found: todo en pasado
p|eb|{U} said that {e} ___ {o} at that time.|at that time: pasado
g|tdGT|The lights went out while {u} was ___ {o}.|was + -ing
g|tVT|Please don't leave without ___ {o}.|Después de without: -ing
g|tVW|{U} is responsible for ___ {o}.|Después de for: -ing
g|dGT|{U} has been ___ {o} lately.|has been + -ing: empezó antes y sigue
g|tdV|{U} suggested ___ {o}.|suggest + -ing
g|etd|{U} talked about ___ {o}.|Después de about: -ing`,

  B2: `pp|td|If {u} had ___ {o}, {e} would have told us.|if + had + participio: no pasó
pp|tdT|{U} must have ___ {o} while we were out.|must have + participio: es casi seguro que pasó
pp|tdM|{U} mentioned that {e} had ___ {o}.|had + participio: pasó antes
pp|tVT|By the time we arrive, {u} will have ___ {o}.|will have + participio: ya estará hecho
pp|tL|By next year, {u} will have ___ {o}.|will have + participio: ya estará hecho
pp|tdL|{U} must have ___ {o} before we met.|must have + participio: es casi seguro que pasó
pp|tdVM|{U} shouldn't have ___ {o} without asking first.|shouldn't have + participio: fue un error
pp|eb|If {u} had ___ {o}, {e} would have told us.|if + had + participio: no fue así
pp|eb|{U} must have ___ {o} at that time.|must have + participio: es casi seguro
g|tVT|{U} apologized for ___ {o} so late.|apologize for + -ing
g|tdH|{U} is used to ___ {o}, so don't worry.|be used to + -ing: ya tiene la costumbre
g|tVW|Before ___ {o}, {u} spoke to the whole team.|Después de before: -ing
g|tVT|Instead of ___ {o}, {u} decided to wait.|Después de of: -ing
g|t|{U} doesn't remember ___ {o}.|remember + -ing: algo que ya pasó
g|dV|{U} insisted on ___ {o}.|insist on + -ing
g|eb|Despite ___ {o}, {u} never talked about it.|Después de despite: -ing
b|tVT|{U} would rather ___ {o} now than wait until tomorrow.|would rather + forma base
b|tdV|{U} couldn't ___ {o}, even though {e} tried several times.|couldn't + forma base
b|td|{U} is likely to ___ {o} sooner or later.|be likely to + forma base: es probable
b|tdVT|Although it was very late, {u} chose to ___ {o}.|choose to + forma base
b|eb|{U} is believed to ___ {o}.|be believed to + forma base: la gente lo cree
b|eb|{U} claims to ___ {o}, but nobody believes {a}.|claim to + forma base
p|td|I would be surprised if {u} ___ {o}.|if + pasado, y luego would: es imaginario
p|tdV|Would you mind if {u} ___ {o}?|would you mind if + pasado: así se pide permiso
p|td|It was {u} who ___ {o}, not me.|It was: pasado
p|eb|It was {u} who ___ {o}, not me.|It was: pasado
p|e|If {u} ___ {o}, things would be different.|if + pasado, y luego would: es imaginario
s|tdV|Provided that {u} ___ {o}, there will be no problem.|provided that + presente, y luego will
s|t|Even if {u} ___ {o}, nothing will change.|even if + presente, y luego will
s|e|Even if {u} ___ {o}, nothing will change.|even if + presente, y luego will
s|eb|Even though {u} ___ {o} now, that may change.|Una sola persona: con -s`,

  C1: `pp|tT|No sooner had {u} ___ {o} than the phone rang.|No sooner had + participio: apenas pasó, sonó. Es formal
pp|tT|Hardly had {u} ___ {o} when the manager called.|Hardly had + participio: apenas pasó, llamó. Es formal
pp|td|Had {u} ___ {o}, {e} would have told us.|Had al inicio es "if {e} had": + participio. Es formal
pp|tdMT|{U} is said to have ___ {o} that same day.|said to have + participio: dicen que pasó
pp|tdML|{U} is said to have ___ {o} years ago.|said to have + participio: dicen que pasó
pp|tVW|Having ___ {o}, {u} took a short break.|Having + participio: primero hizo eso
pp|tVCT|Having ___ {o}, {u} finally sat down to rest.|Having + participio: primero hizo eso
pp|dVCT|Having ___ {o} for hours, {u} decided to go home.|Having + participio: primero hizo eso
pp|eb|Had {u} ___ {o}, the result would have been different.|Had al inicio es "if {e} had": + participio. Es formal
pp|eb|{U} is said to have ___ {o} at that time.|said to have + participio: dicen que fue así
g|tVT|Only after ___ {o} did {u} call us.|Después de after: -ing
g|tdVW|{U} objected to ___ {o} on such short notice.|object to + -ing: aquí to no lleva forma base
g|tdVCT|{U} objected to ___ {o} at that hour.|object to + -ing: aquí to no lleva forma base
g|eb|In spite of ___ {o}, {u} rarely mentioned it.|Después de of: -ing
g|eb|{U} denied ___ {o}, but nobody believed {a}.|deny + -ing
b|td|There is little chance that {u} will ___ {o}.|will + forma base
pp|tdL|Never before had {u} ___ {o}.|Never before had + participio: el orden cambia por la negación. Es formal
b|td|Were {u} to ___ {o}, everyone would be surprised.|Were ... to es "if": + forma base. Es formal
b|td|Should {u} ___ {o}, please let us know.|Should al inicio es "if": + forma base. Es formal
b|tdCT|Not once did {u} ___ {o} during the trip.|did + forma base. El orden cambia por la negación
b|tdVC|It is essential that {u} ___ {o}.|essential that + forma base, sin -s. Es formal
b|tVW|The director requested that {u} ___ {o} without delay.|request that + forma base, sin -s
b|tdVW|Under no circumstances should {u} ___ {o} without permission.|should + forma base. El orden cambia por la negación
b|e|Were {u} to ___ {o}, things would be different.|Were ... to es "if": + forma base. Es formal
b|eb|Should {u} ___ {o}, please let us know.|Should al inicio es "if": + forma base. Es formal
b|eb|Not once did {u} seem to ___ {o}.|seem to + forma base
p|tVT|It was not until Friday that {u} finally ___ {o}.|It was: pasado
p|tLV|It was not until last year that {u} finally ___ {o}.|It was: pasado
p|tdCT|What surprised us was that {u} ___ {o}.|surprised, was: pasado
p|tdVW|What surprised us was that {u} ___ {o}.|surprised, was: pasado
p|eb|What surprised us was that {u} ___ {o} all along.|all along: así fue siempre, en pasado
s|td|By the time {u} ___ {o}, it will be too late.|by the time + presente, aunque hable del futuro
s|tdVC|The moment {u} ___ {o}, we will let you know.|the moment + presente, aunque hable del futuro
s|tdVW|The moment {u} ___ {o}, the whole team will be informed.|the moment + presente, aunque hable del futuro
s|eb|The fact that {u} ___ {o} now changes everything.|Una sola persona: con -s
s|eb|Whether or not {u} ___ {o} now, the rules are the same.|Una sola persona: con -s`,
};
export const GRADOS = Object.keys(TEXTO);

const de = (t) => new Set(t.split(' '));
const ESTADO = de('have want know like need live');
const DURA = de('sleep work play walk talk sit stand swim travel listen wait think feel run hold watch wear study speak collaborate observe seek manage lead avoid');
const SIN_QUERER = de('lose forget break fall hear find get receive gain exceed catch undergo foresee win feel overcome achieve anticipate complain');
// Pasan en un instante: no van con "was ...ing when".
const INSTANTE = de('lose forget break fall hear find get receive gain exceed catch foresee win meet say accept obtain achieve wake drop anticipate overcome start finish begin open close put avoid approve appoint authorize announce cancel confirm hire launch include acknowledge purchase postpone waive');
const SEGUIDO = de('go eat drink sleep play cook clean help buy read write walk talk take speak wash watch study use listen call visit travel feel drive ride run swim sing water practice bake feed recycle wear');
// Para estos, lo que va detrás cambia: no todo combina con "last year" o "has always".
const CON = {
  be: ['very happy', 'very busy', 'kind to everyone', 'part of the team'], have: ['a car', 'a red bicycle', 'a small dog'], want: ['a new phone', 'a small dog', 'a new job'],
  know: ['the way to the station', 'the owner of the store', 'the rules of the game'], like: ['this music', 'chocolate', 'the new teacher'], need: ['some help', 'more time', 'a new coat'],
  live: ['in a small house', 'near the park', 'in the city'], merge: ['the two files', 'the two departments', 'the two teams'], repeat: ['the question', 'the instructions', 'the new words'],
};
const MENTE = de('forget think manage retain feel foresee anticipate contemplate ponder ignore imagine dream wonder worry realize perceive discern infer deduce conceive consider reconsider reflect');
// Lo que lleva semanas o años no pasa "last night".
const LENTO = de('achieve develop improve launch implement restructure consolidate acquire renovate relocate streamline enhance expand build merge undertake overcome gain lead manage promote');
const casero = (v) => /A/.test(v.nivel) || (v.mas && v.marcas.includes('y')), largo = (v) => marca(v, 'l', LENTO);
// Quién lo hace, si no lo hace cualquiera. Las letras de LISTA y las de verbos-mas.js.
const rol = (v) => (v.mas ? v.marcas.match(/[okgwuz]/)?.[0] : v.quien) || '';
const ROL = { k: [['The company', 'The store', 'The supplier'], ['The two companies', 'The stores', 'The suppliers']], g: [['The government', 'The new government', 'The city'], ['The two governments', 'The two countries', 'The local governments']], z: [['The police officer', 'The officer'], ['The police officers', 'The officers']] };
const COMO = { o: 'p', w: 'm', u: 't' };
// Con qué va el verbo: lo que se hace seguido, si la oración habla de costumbre.
const costumbre = (v) => (v.modo === '?' || SIN_QUERER.has(v.b) ? v.os : v.usos ? v.os.filter((_, i) => /[dw]/.test(v.usos[i])) : v.mas && /[hi]/.test(v.marcas) && !largo(v) ? v.os : []);
const UNO = [['Ana', 'she'], ['Tom', 'he'], ['Emma', 'she'], ['Omar', 'he'], ['My sister', 'she'], ['My brother', 'he'], ['Ms. Kim', 'she'], ['Mr. Costa', 'he'], ['My uncle', 'he'], ['My aunt', 'she']];
const VARIOS = ['My friends', 'Ana and Tom', 'My parents', 'My cousins', 'My neighbors'];
// Lo que cuesta, dura o depende es una cosa, así que esas oraciones no hablan de una persona.
const COSAS = ['The new plan', 'The report', 'This project', 'The program'].map((x) => [x, 'it']), VARIAS = ['The two plans', 'Both projects', 'These programs'];
const PERSONAL = /I do|met|tell us|told|says|said that|claims|denied|younger|child|talked|mentioned|moved|imagine|help|happy|who /;
const DE = { she: ['her', 'her'], he: ['him', 'his'], it: ['it', 'its'] };
// Las marcas de un verbo: las de verbos-mas.js, o las de las listas de arriba si es esencial.
const marca = (v, m, lista) => (v.mas ? v.marcas.includes(m) : lista.has(v.b)), esCosa = (v) => !!v.mas && v.marcas.includes('c');
const clase = (v) => (v.b === 'be' ? 'b' : (v.mas ? v.quieto : ESTADO.has(v.b)) ? 'e' : marca(v, 'd', DURA) ? 'd' : 't');
const min = (t) => t.replace(/^(My|Our|The|This|Both|These) /, (m) => m.toLowerCase()), p = (a) => a[Math.floor(Math.random() * a.length)];

const FILAS = Object.fromEntries(Object.entries(TEXTO).map(([n, t]) => [n, t.split('\n').map((l) => { const [f, para, frase, porque] = l.split('|'); return { f, para, frase, porque }; })]));
const sirve = (v) => (x) => !(x.para.includes('F') && !costumbre(v).length) && !(x.para.includes('M') && MENTE.has(v.b)) && !(/[chamkgwz]/.test(rol(v)) && /\{(e|a|su)\}|who |friend of mine|asked me|for me|I'm busy|I would __|^Please __|How about|Thank you|You don't have|^Please don't|doesn't remember/.test(x.frase)) && x.para.includes(clase(v)) && !(x.para.includes('V') && (marca(v, 'i', SIN_QUERER) || (v.mas && v.marcas.includes('n')))) && !(x.para.includes('G') && marca(v, 'x', INSTANTE)) && !(x.para.includes('H') && !marca(v, 'h', SEGUIDO)) && !x.para.includes(casero(v) ? 'W' : 'C') && !x.para.includes(largo(v) ? 'T' : 'L')
  && !(esCosa(v) && PERSONAL.test(x.frase)) && !x.frase.toLowerCase().split(/[^a-z]+/).some((w) => v.b !== 'be' && v.b !== 'have' && [v.b, v.s, v.p, v.pp, v.g].includes(w)); // que el verbo no salga dos veces
export const filasDe = (b, n) => FILAS[n].filter(sirve(verbo[b]));
// Las formas que se practican de un verbo en un nivel.
export const formasEn = (b, n) => [...new Set(filasDe(b, n).map((x) => x.f))];
// [oración con ___, respuesta, por qué], como las de TIEMPOS en verbos.js.
export function enNivel(v, n, f) {
  const x = p(filasDe(v.b, n).filter((y) => y.f === f)), o = p(x.para.includes('F') ? costumbre(v) : CON[v.b] || v.os);
  // El banco perdona un pago y el médico receta: si el verbo pide a alguien en especial, lo hace ese.
  const q = rol(v), papel = { b: v.b, quien: COMO[q] || q }, suyo = /\{(e|a|su)\}/.test(x.frase);
  const [U, e] = esCosa(v) ? p(COSAS) : ROL[q] ? [p(ROL[q][0]), 'it'] : q ? (suyo ? p([['Ms. Kim', 'she'], ['Mr. Costa', 'he']]) : [quien(papel, o), 'he']) : p(UNO);
  const V = esCosa(v) ? p(VARIAS) : ROL[q] ? p(ROL[q][1]) : q ? quienes(papel, o) : p(VARIOS), [a, su] = DE[e];
  const pon = (t) => t.replace(/\{(\w)\}|\{su\}/g, (m, c) => ({ U, u: min(U), V, v: min(V), o, e, a })[c] || su);
  return [pon(x.frase), v[f], pon(x.porque)];
}
// Para repasar un verbo no esencial: la oración más sencilla que pide esa forma.
export const sencilla = (v, f) => enNivel(v, GRADOS.find((n) => formasEn(v.b, n).includes(f)), f);
