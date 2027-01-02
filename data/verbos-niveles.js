// Oraciones para practicar cada verbo por niveles, de A0 a C1. El verbo es el mismo y la
// oración se complica: primero presente y pasado, al final condicionales e inversiones.
// Cada línea es: forma|para qué verbos|oración|por qué va esa forma.
//   forma: b base, s con -s, p pasado, pp participio, g -ing.
//   para qué verbos: t acción que termina (open the door), d actividad que dura (sleep), e estado
//   (know, have), b be. Con V, solo lo que se hace a propósito (no "lose"); con G, solo lo que puede
//   ir en -ing un rato; con H, solo lo que se hace seguido; con W, solo verbos de trabajo (B1 en
//   adelante), y con C, solo los de todos los días (A0 a A2).
//   {U} y {u}: una persona; {e}, {a} y {su}: he, him y his de esa persona; {V} y {v}: varias; {o}: con qué va el verbo.
import { verbo } from './verbos.js';

const TEXTO = {
  A0: `s|tdH|{U} often ___ {o}.|Una sola persona: con -s
s|tdH|{U} ___ {o} every week.|Una sola persona: con -s
s|tdV|I hope {u} ___ {o} today.|Una sola persona: con -s
s|t|Sometimes {u} ___ {o}, and then {e} calls me.|Una sola persona: con -s
s|eb|{U} ___ {o} now.|Una sola persona: con -s
s|e|{U} ___ {o}, and I do too.|Una sola persona: con -s
s|b|{U} ___ {o}, and I am too.|Una sola persona: is
s|b|My house is small, but {u} ___ {o} there.|Una sola persona: is
b|tdV|{U} can ___ {o}.|can + forma base
b|td|Did {u} ___ {o}?|did + forma base
b|td|{U} didn't ___ {o}.|didn't + forma base
b|tdV|Please ___ {o}.|Al pedir algo: forma base
b|e|{V} ___ {o} now.|Varias personas: forma base
b|e|Do {v} ___ {o}?|do + forma base
b|e|{U} doesn't ___ {o}.|doesn't + forma base
b|b|I want to ___ {o}.|to + forma base
b|b|{U} can ___ {o}.|can + forma base
b|b|We will ___ {o}.|will + forma base
p|td|{U} ___ {o} yesterday.|Ya pasó: pasado
p|td|{V} ___ {o} last week.|Ya pasó: pasado
p|td|Last night, {u} ___ {o}.|Ya pasó: pasado
p|eb|Last year, {u} ___ {o}.|Ya pasó: pasado
p|eb|Two years ago, {u} ___ {o}.|Ya pasó: pasado
g|tdG|{U} is ___ {o} now.|is + -ing
g|tdG|Look! {U} is ___ {o}.|is + -ing
g|tdG|{V} are ___ {o} today.|are + -ing`,

  A1: `b|tdV|{U} is going to ___ {o} tomorrow.|going to + forma base
b|tdV|{U} has to ___ {o} before lunch.|has to + forma base
b|td|Why did {u} ___ {o} last night?|did + forma base
b|tdV|{U} didn't ___ {o} because {e} had no time.|didn't + forma base
b|tV|Can you ___ {o} for me?|can + forma base
b|e|Does {u} ___ {o}?|does + forma base
b|e|{U} doesn't ___ {o}, but I do.|doesn't + forma base
b|e|Why do {v} ___ {o}?|do + forma base
b|b|{U} is going to ___ {o} this week.|going to + forma base
b|b|It is good to ___ {o}.|to + forma base
b|b|{U} can't ___ {o} every day.|can't + forma base
s|td|When {u} ___ {o}, I will call you.|when + presente, aunque hable del futuro
s|tdH|{U} ___ {o} every day, but I don't.|Una sola persona: con -s
s|tdH|{U} always ___ {o} with {su} friends.|Una sola persona: con -s
s|tdV|I will be happy if {u} ___ {o}.|if + presente, aunque hable del futuro
s|e|{U} ___ {o}, but {v} don't.|Una sola persona: con -s
s|eb|{U} says that {e} ___ {o} now.|Una sola persona: con -s
s|eb|I am happy because {u} ___ {o} now.|Una sola persona: con -s
p|t|It was late when {u} ___ {o}.|It was: ya pasó
p|td|{U} ___ {o} last Monday, and then {e} called us.|last Monday: pasado
p|td|{U} ___ {o} two days ago.|ago: pasado
p|eb|{U} ___ {o} when we first met.|when we met: pasado
p|eb|Ten years ago, {u} ___ {o}.|ago: pasado
p|eb|I remember that {u} ___ {o} last summer.|last summer: pasado
g|tdG|{U} was ___ {o} at six o'clock.|was + -ing
g|tVG|Sorry, I'm busy. I'm ___ {o}.|I'm + -ing
g|tdG|{V} are ___ {o} at the moment.|are + -ing
g|tdG|Is {u} ___ {o} right now?|is + -ing`,

  A2: `pp|t|{U} has already ___ {o}, so we can leave.|has + participio
pp|tV|{U} hasn't ___ {o} yet.|hasn't + participio
pp|t|{U} has just ___ {o}.|has + participio
pp|d|{U} has ___ {o} before, so {e} knows what to do.|has + participio
pp|dV|{V} have never ___ {o}, but they want to try.|have + participio
pp|eb|{U} has ___ {o} for a long time.|has + participio: empezó antes y sigue
pp|eb|{U} has always ___ {o}.|has + participio
s|dV|If {u} ___ {o}, I will go with {a}.|if + presente, y luego will
s|t|If {u} ___ {o}, {e} will call us.|if + presente, y luego will
s|tdV|We will wait until {u} ___ {o}.|until + presente, aunque hable del futuro
s|e|If {u} ___ {o}, {e} will tell us.|if + presente, y luego will
s|b|If {u} ___ {o}, {e} will tell us.|if + presente: is
s|eb|I am sure that {u} ___ {o} now.|Una sola persona: con -s
b|td|{U} might ___ {o} this weekend.|might + forma base
b|tdV|You don't have to ___ {o} if you don't want to.|have to + forma base
b|tdV|{U} promised to ___ {o}, but {e} forgot.|promise to + forma base
b|tV|{U} should ___ {o} before it gets dark.|should + forma base
b|e|{U} may ___ {o}, but I'm not sure.|may + forma base
b|b|{U} may ___ {o}, but I'm not sure.|may + forma base
b|e|{U} doesn't ___ {o} anymore.|doesn't + forma base
b|b|You should ___ {o} if you want to work here.|should + forma base
p|td|It was raining when {u} ___ {o}.|It was raining: ya pasó
p|td|While we were having lunch, {u} ___ {o}.|Pasó mientras hacíamos otra cosa: pasado
p|eb|{U} ___ {o} before {e} moved to Boston.|before {e} moved: pasado
p|eb|When I was a child, {u} ___ {o}.|When I was: pasado
g|tdG|While {u} was ___ {o}, the phone rang.|was + -ing
g|tV|Thank you for ___ {o}.|Después de for: -ing
g|tdV|How about ___ {o}?|Después de about: -ing
g|eb|I can't imagine ___ {o}.|imagine + -ing`,

  B1: `pp|t|When we arrived, {u} had already ___ {o}.|had + participio: pasó antes que lo otro
pp|td|{U} told me that {e} had ___ {o} the day before.|had + participio: pasó antes que lo otro
pp|tVW|{U} has just ___ {o}, so {e} needs a short break.|has + participio
pp|eb|{U} told me that {e} had always ___ {o}.|had + participio
pp|eb|How long has {u} ___ {o}?|has + participio
s|t|I will call you as soon as {u} ___ {o}.|as soon as + presente, aunque hable del futuro
s|tdV|Unless {u} ___ {o}, we will have to change the plan.|unless + presente, y luego will
s|eb|Unless {u} ___ {o}, we will have to change the plan.|unless + presente, y luego will
s|eb|We will help {u} if {e} ___ {o}.|if + presente, y luego will
b|tdV|If I had more time, I would ___ {o}.|would + forma base
b|tV|{U} asked me to ___ {o} as soon as possible.|ask me to + forma base
b|td|I didn't expect {u} to ___ {o}.|expect + persona + to + forma base
b|tdV|I wonder why {u} decided to ___ {o}.|decide to + forma base
b|tdH|{U} used to ___ {o} when {e} was younger.|used to + forma base: antes sí, ahora no
b|eb|{U} used to ___ {o} when {e} was younger.|used to + forma base: antes sí, ahora no
b|eb|{U} seems to ___ {o} these days.|seem to + forma base
p|td|The person who ___ {o} last week is a friend of mine.|last week: pasado
p|tdV|Last night, {u} ___ {o}, although nobody asked {a} to.|Last night: pasado
p|e|It was clear that {u} ___ {o} at that time.|It was: pasado
p|b|Although {u} ___ {o}, {e} found time to help us.|{e} found: todo en pasado
p|eb|{U} said that {e} ___ {o} at that time.|at that time: pasado
g|tdG|The lights went out while {u} was ___ {o}.|was + -ing
g|tV|Please don't leave without ___ {o}.|Después de without: -ing
g|tVW|{U} is responsible for ___ {o}.|Después de for: -ing
g|dG|{U} has been ___ {o} for almost an hour.|has been + -ing: empezó antes y sigue
g|tdV|{U} suggested ___ {o}.|suggest + -ing
g|e|{U} talked about ___ {o}.|Después de about: -ing`,

  B2: `pp|td|If {u} had ___ {o}, we would have heard about it.|if + had + participio: no pasó
pp|td|{U} must have ___ {o} while we were out.|must have + participio: es casi seguro que pasó
pp|td|{U} admitted that {e} had ___ {o} without telling anyone.|had + participio: pasó antes
pp|tV|By the time the meeting starts, {u} will have ___ {o}.|will have + participio: ya estará hecho
pp|tdV|{U} shouldn't have ___ {o} without asking first.|shouldn't have + participio: fue un error
pp|eb|If {u} had ___ {o}, {e} would have told us.|if + had + participio: no fue así
pp|eb|{U} must have ___ {o} at that time.|must have + participio: es casi seguro
g|tV|{U} apologized for ___ {o} so late.|apologize for + -ing
g|tdH|{U} is used to ___ {o}, so don't worry.|be used to + -ing: ya tiene la costumbre
g|tVW|Before ___ {o}, {u} spoke to the whole team.|Después de before: -ing
g|tV|Instead of ___ {o}, {u} decided to wait until Monday.|Después de of: -ing
g|t|{U} remembers ___ {o}, but {e} doesn't know when.|remember + -ing: se acuerda de que pasó
g|dV|{U} insisted on ___ {o}.|insist on + -ing
g|eb|Despite ___ {o}, {u} never talked about it.|Después de despite: -ing
b|tV|{U} would rather ___ {o} now than wait until tomorrow.|would rather + forma base
b|tdV|{U} couldn't ___ {o}, even though {e} tried several times.|couldn't + forma base
b|td|{U} is likely to ___ {o} sooner or later.|be likely to + forma base: es probable
b|tdV|Although it was very late, {u} chose to ___ {o}.|choose to + forma base
b|eb|{U} is believed to ___ {o}.|be believed to + forma base: la gente lo cree
b|eb|{U} claims to ___ {o}, but nobody believes {a}.|claim to + forma base
p|td|If {u} ___ {o}, we would all be surprised.|if + pasado, y luego would: es imaginario
p|td|It was {u} who ___ {o}, not me.|It was: pasado
p|eb|It was {u} who ___ {o}, not me.|It was: pasado
p|e|If {u} ___ {o}, things would be different.|if + pasado, y luego would: es imaginario
s|tdV|Provided that {u} ___ {o}, there will be no problem.|provided that + presente, y luego will
s|t|Even if {u} ___ {o}, {e} will not tell us.|even if + presente, y luego will
s|e|Provided that {u} ___ {o}, there will be no problem.|provided that + presente, y luego will
s|eb|Even though {u} ___ {o} now, things may change next year.|Una sola persona: con -s`,

  C1: `pp|t|No sooner had {u} ___ {o} than the phone rang.|No sooner had + participio: apenas pasó, sonó. Es formal
pp|t|Hardly had {u} ___ {o} when the manager called.|Hardly had + participio: apenas pasó, llamó. Es formal
pp|td|Had {u} ___ {o}, we would have heard about it.|Had al inicio es "if {e} had": + participio. Es formal
pp|td|{U} is said to have ___ {o} without telling anyone.|said to have + participio: dicen que pasó
pp|tVW|Having ___ {o}, {u} felt ready for the next challenge.|Having + participio: primero hizo eso
pp|tVC|Having ___ {o}, {u} finally sat down to rest.|Having + participio: primero hizo eso
pp|dV|Having ___ {o} for hours, {u} decided to go home.|Having + participio: primero hizo eso
pp|eb|Had {u} ___ {o}, the result would have been different.|Had al inicio es "if {e} had": + participio. Es formal
pp|eb|{U} is said to have ___ {o} at that time.|said to have + participio: dicen que fue así
g|td|Only after ___ {o} did {u} realize what time it was.|Después de after: -ing
g|tdVW|{U} objected to ___ {o} on such short notice.|object to + -ing: aquí to no lleva forma base
g|tdVC|{U} objected to ___ {o} at that hour.|object to + -ing: aquí to no lleva forma base
g|eb|In spite of ___ {o}, {u} rarely mentioned it.|Después de of: -ing
g|eb|{U} denied ___ {o}, but nobody believed {a}.|deny + -ing
b|td|Were {u} to ___ {o}, everyone would be surprised.|Were ... to es "if": + forma base. Es formal
b|td|Should {u} ___ {o}, please let us know.|Should al inicio es "if": + forma base. Es formal
b|tdC|Not once did {u} ___ {o} during the trip.|did + forma base. El orden cambia por la negación
b|tdVC|It is essential that {u} ___ {o} today.|essential that + forma base, sin -s. Es formal
b|tVW|The director requested that {u} ___ {o} without delay.|request that + forma base, sin -s
b|tdVW|Under no circumstances should {u} ___ {o} without permission.|should + forma base. El orden cambia por la negación
b|e|Were {u} to ___ {o}, things would be different.|Were ... to es "if": + forma base. Es formal
b|eb|Should {u} ___ {o}, please let us know.|Should al inicio es "if": + forma base. Es formal
b|eb|Not once did {u} seem to ___ {o}.|seem to + forma base
p|tV|It was not until Friday that {u} finally ___ {o}.|It was: pasado
p|tC|What surprised us was that {u} ___ {o} in the middle of the night.|surprised, was: pasado
p|tdVW|What surprised us was that {u} ___ {o} without any help.|surprised, was: pasado
p|eb|What surprised us was that {u} ___ {o} all along.|all along: así fue siempre, en pasado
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
const UNO = [['Ana', 'she'], ['Tom', 'he'], ['Emma', 'she'], ['Omar', 'he'], ['My sister', 'she'], ['My brother', 'he'], ['Ms. Kim', 'she'], ['Mr. Costa', 'he'], ['My uncle', 'he'], ['My aunt', 'she']];
const VARIOS = ['My friends', 'Ana and Tom', 'My parents', 'My cousins', 'My neighbors'];
// Lo que cuesta, dura o depende es una cosa, así que esas oraciones no hablan de una persona.
const COSAS = ['The new plan', 'The report', 'This project', 'The program'].map((x) => [x, 'it']), VARIAS = ['The two plans', 'Both projects', 'These programs'];
const PERSONAL = /I do|met|tell us|told|says|said that|claims|denied|younger|child|talked|mentioned|moved|imagine|help|happy|who /;
const DE = { she: ['her', 'her'], he: ['him', 'his'], it: ['it', 'its'] };
// Las marcas de un verbo: las de verbos-mas.js, o las de las listas de arriba si es esencial.
const marca = (v, m, lista) => (v.mas ? v.marcas.includes(m) : lista.has(v.b)), esCosa = (v) => !!v.mas && v.marcas.includes('c');
const clase = (v) => (v.b === 'be' ? 'b' : (v.mas ? v.quieto : ESTADO.has(v.b)) ? 'e' : marca(v, 'd', DURA) ? 'd' : 't');
const min = (t) => t.replace(/^(My|The|This|Both|These) /, (m) => m.toLowerCase()), p = (a) => a[Math.floor(Math.random() * a.length)];

const FILAS = Object.fromEntries(Object.entries(TEXTO).map(([n, t]) => [n, t.split('\n').map((l) => { const [f, para, frase, porque] = l.split('|'); return { f, para, frase, porque }; })]));
const sirve = (v) => (x) => x.para.includes(clase(v)) && !(x.para.includes('V') && marca(v, 'i', SIN_QUERER)) && !(x.para.includes('G') && marca(v, 'x', INSTANTE)) && !(x.para.includes('H') && !marca(v, 'h', SEGUIDO)) && !x.para.includes(/A/.test(v.nivel) ? 'W' : 'C')
  && !(esCosa(v) && PERSONAL.test(x.frase)) && !x.frase.toLowerCase().split(/[^a-z]+/).some((w) => v.b !== 'be' && v.b !== 'have' && [v.b, v.s, v.p, v.pp, v.g].includes(w)); // que el verbo no salga dos veces
export const filasDe = (b, n) => FILAS[n].filter(sirve(verbo[b]));
// Las formas que se practican de un verbo en un nivel.
export const formasEn = (b, n) => [...new Set(filasDe(b, n).map((x) => x.f))];
// [oración con ___, respuesta, por qué], como las de TIEMPOS en verbos.js.
export function enNivel(v, n, f) {
  const x = p(filasDe(v.b, n).filter((y) => y.f === f)), [U, e] = p(esCosa(v) ? COSAS : UNO), V = p(esCosa(v) ? VARIAS : VARIOS), [a, su] = DE[e], o = p(CON[v.b] || v.os);
  const pon = (t) => t.replace(/\{(\w)\}|\{su\}/g, (m, c) => ({ U, u: min(U), V, v: min(V), o, e, a })[c] || su);
  return [pon(x.frase), v[f], pon(x.porque)];
}
// Para repasar un verbo no esencial: la oración más sencilla que pide esa forma.
export const sencilla = (v, f) => enNivel(v, GRADOS.find((n) => formasEn(v.b, n).includes(f)), f);
