import test from 'node:test';
import assert from 'node:assert/strict';
import { crear, deNivel, niveles, temas } from '../data/temas.js';
import { marcada } from '../data/piezas.js';
import { porque } from '../data/porque.js';
import { compara, estropea } from '../js/ortografia.js';
import { conHora, paraVoz, renglones } from '../js/hora.js';
import { significado } from '../data/diccionario.js';
import * as V from '../data/vocabulario.js';
import { areas, otraArea } from '../data/areas.js';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { figuras } from '../data/figuras.js';
import { slang } from '../data/slang.js';
import { largo } from '../data/porque-largo.js';
import { mas, TIEMPOS, tiemposDe, todos, verbos } from '../data/verbos.js';
import { enNivel, filasDe, formasEn, GRADOS, sencilla } from '../data/verbos-niveles.js';
import { ingles } from '../js/ingles.js';
import * as P from '../js/progreso.js';
import { armaRepaso } from '../js/memoria.js';
import { arma, escenas, oracion } from '../data/oraciones.js';
import { armaGuion, guiones } from '../data/historias.js';

test('hay lecciones en cada nivel y los nombres no se repiten', () => {
  for (const n of niveles) assert.ok(deNivel(n.id).length >= 6, n.id);
  assert.equal(new Set(temas.map((x) => x.id)).size, temas.length);
});

test('toda pregunta generada está bien formada', () => {
  for (const x of temas) for (let i = 0; i < 800; i++) {
    const q = crear(x.id, new Set()), donde = `${x.id}: ${q.frase}`;
    assert.equal(q.opciones.length, 4, donde);
    assert.equal(new Set(q.opciones.map((o) => o[0])).size, 4, donde);
    assert.equal(q.frase.split('___').length, x.lectura ? 1 : 2, donde);
    assert.match(q.texto || q.frase, /\[.+?\]/, donde);
    assert.doesNotMatch(q.frase + (q.texto || '') + q.opciones.join(), /undefined|NaN|\[\]| {3}/, donde);
    if (x.tipado) assert.ok(q.opciones.every((o) => /^[nvjr]$/.test(o[1])), donde);
  }
});

test('toda hora dice a.m. o p.m. y se puede ver en 24 horas', () => {
  for (const x of temas) for (let i = 0; i < 800; i++) {
    const q = crear(x.id, new Set());
    for (const t of [q.frase, q.texto || '', ...q.opciones.map((o) => o[0])]) {
      const h = conHora(t, false), d = conHora(t, true);
      assert.equal((h.match(/\d:\d\d/g) || []).length, (h.match(/\d:\d\d [ap]\.m\./g) || []).length, h);
      assert.doesNotMatch(h, /m\.\]?\./); assert.doesNotMatch(d, /[ap]\.m\./, d);
    }
  }
  assert.equal(conHora('It starts at 9:15 a.m.', true), 'It starts at 09:15.'); assert.equal(conHora('at [3:00 p.m.] on Monday', true), 'at [15:00] on Monday');
  assert.equal(conHora('12:30 p.m.', true, true), '12:30'); assert.equal(paraVoz('Opens at 15:00 on Monday'), 'Opens at 3:00 p.m. on Monday');
});

test('en 1000 preguntas seguidas por lección no se repite ninguna frase', () => {
  for (const x of temas) {
    const usadas = new Set(), frases = new Set();
    const n = x.nivel === 'A0' ? 60 : 1000; // desde cero hay pocas palabras a propósito
    for (let i = 0; i < n; i++) { const q = crear(x.id, usadas); frases.add((q.texto || '') + q.frase); }
    assert.equal(frases.size, n, x.id);
  }
});

test('las oraciones marcadas crecen de A1 a C1 y traen los tipos que se piden', () => {
  let antes = 0;
  for (const n of niveles) {
    let largo = 0; const vistos = new Set(), frases = new Set();
    for (let i = 0; i < 1000; i++) {
      const f = marcada(n.id), t = f.filter((w) => w[1]); largo += t.length; t.forEach((w) => vistos.add(w[1])); frases.add(f.map((w) => w[0]).join(' '));
      assert.ok(f.every((w) => w[0] && !/undefined/.test(w[0])), f.join(' ')); assert.ok(new Set(t.map((w) => w[1])).size >= 2);
      assert.ok(!f.some((w, k) => k && w[0] === f[k - 1][0]), f.join(' '));
    }
    assert.equal([...vistos].sort().join(''), 'jnrv'); assert.ok(largo > antes, n.id); antes = largo; assert.ok(frases.size > (n.id === 'A0' ? 500 : 800), `${n.id} ${frases.size}`);
  }
});

// Todas las palabras que puede tocar una persona, menos nombres propios.
const nombres = new Set([...V.apellidos, ...V.ciudades, ...V.empresas, ...V.nombresPila].flatMap((x) => x.split(' ')));
function tocables() {
  const s = new Set(), pon = (t) => { for (const w of t.replace(/\S+@\S+|[[\]_]|\b[ap]\.m\./g, ' ').match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’]*(?:-[A-Za-zÀ-ÿ'’]+)*/g) || []) s.add(w); };
  for (const x of temas) for (let i = 0; i < 1500; i++) { const q = crear(x.id, new Set()); pon(q.frase); pon(q.texto || ''); q.opciones.forEach((o) => pon(o[0])); }
  for (const n of niveles) for (let i = 0; i < 1500; i++) pon(marcada(n.id).map((w) => w[0]).join(' '));
  for (const f of [...figuras, ...slang]) for (const x of f.palabras) { pon(x.w); pon(x.frase); pon(x.formal || ''); }
  for (const v of todos) { for (const k of ['b', 's', 'p', 'pp', 'g']) pon(v[k]); if (!v.mas) for (const t of tiemposDe(v)) for (let i = 0; i < 12; i++) pon(TIEMPOS[t](v)[0]); for (const n of GRADOS) for (const t of formasEn(v.b, n)) for (let i = 0; i < 12; i++) pon(enNivel(v, n, t)[0]); }
  for (const m of Object.values(escenas)) for (const [, l] of m) for (const t of l) for (let i = 0; i < 3; i++) pon(arma(t));
  const limpio = (t) => t.replace(/\[(?:[^\]:]+:)?([^\]]+)\]/g, '$1');
  for (const g of Object.values(guiones)) for (const x of [...g.C, ...g.T]) for (let i = 0; i < 30; i++) { const a = armaGuion(x, ['Ana', 'Tom']); pon(a.titulo || ''); a.lineas.forEach((y) => pon(limpio(y[1]))); a.pide.forEach((q) => [q.pide, q.buena, ...q.malas].forEach(pon)); }
  return [...s].filter((w) => !nombres.has(w));
}
test('toda palabra tiene significado en español y audio con las dos voces', () => {
  const l = tocables(); assert.ok(l.length > 1000);
  assert.deepEqual(l.filter((w) => !significado(w)), []);
  const i = JSON.parse(readFileSync(new URL('../voz/palabras/indice.json', import.meta.url)));
  const espera = new Set(readFileSync(new URL('../voz/palabras/pendientes.txt', import.meta.url), 'utf8').split(/\s+/)); // palabras nuevas que aún no se graban
  assert.deepEqual(l.filter((w) => !espera.has(w.toLowerCase()) && !/no existe/.test(significado(w).es)).filter((w) => w.split('-').some((y) => { const a = i[y.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')] || i[w.toLowerCase()]; return !a?.[0] || !a?.[1]; })), []);
  for (const v of 'mh') for (const c of new Set(Object.keys(i).map((w) => w[0]))) assert.ok(existsSync(new URL(`../voz/palabras/${v}-${c}.bin`, import.meta.url)), v + c);
});

test('las confusiones se cuentan y se borran al acertar', () => {
  const p = P.nuevo(); P.confundir(p, 'r', 'j'); P.confundir(p, 'r', 'j'); P.confundir(p, 'n', 'v');
  assert.deepEqual(P.confusiones(p), [['rj', 2], ['nv', 1]]);
  P.acertar(p, 'r'); P.acertar(p, 'r'); assert.deepEqual(P.confusiones(p), [['nv', 1]]);
  P.etapa(p, 'A1', 0, 5); P.etapa(p, 'A1', 0, 2); P.etapa(p, 'A1', 1, 4.5); P.etapa(p, 'A1', 2, 4); P.etapa(p, 'A1', 3, 3.5); assert.deepEqual(P.etapasHechas(p, 'A1'), [3, 2, 1, 0, 0]);
});

test('lo aprendido vuelve a 1, 3, 7, 16, 35 y 75 días', () => {
  const p = P.nuevo(), k = 'W|A1-0|apple'; let hoy = '2026-12-30'; P.aprender(p, k, hoy, 5);
  for (const n of [1, 3, 7, 16, 35, 75, 75]) {
    assert.equal(p.memoria[k][1], P.masDias(hoy, n)); assert.deepEqual(P.debidas(p, P.masDias(hoy, n - 1)), []);
    P.repasar(p, k, 1, 'elige', P.masDias(hoy, n - 1)); assert.equal(p.memoria[k][1], P.masDias(hoy, n)); // antes de la fecha no adelanta
    hoy = P.masDias(hoy, n); assert.equal(P.debidas(p, hoy)[0].k, k); P.repasar(p, k, 1, 'elige', hoy); P.repasar(p, k, 1, 'elige', hoy);
  }
  assert.equal(P.recordadas(p), 1);
  P.repasar(p, k, 0.5, 'oye', hoy); assert.deepEqual(p.memoria[k].slice(0, 3), [5, P.masDias(hoy, 1), 'oye']);
  P.repasar(p, k, 0, 'oye', hoy); assert.deepEqual([p.memoria[k][0], p.memoria[k][4]], [3, 1]);
});

test('un fallo corregido hoy sale de la lista y vuelve mañana', () => {
  const p = P.nuevo(), t = new Date(2026, 11, 30, 12).getTime();
  P.fallar(p, 'V|go|p', t); P.corregir(p, 'V|go|p', t); assert.deepEqual(P.fallosDe(p), []); assert.deepEqual(p.memoria['V|go|todo'].slice(0, 2), [0, '2026-12-31']);
  P.fallar(p, 'H|CA1-0|0', t); P.corregir(p, 'H|CA1-0|0', t); assert.equal(Object.keys(p.memoria).length, 1);
});

test('la memoria se guarda, se une y se reparte para quien ya tenía progreso', () => {
  const p = P.nuevo(), l = Array.from({ length: 60 }, (_, i) => `W|A1-0|w${i}`.replace(/\d+$/, (n) => 'x'.repeat(+n % 7) + String.fromCharCode(97 + (n % 26)) + n)); P.aprender(p, l[0], '2026-12-30', 9);
  assert.equal(P.sembrar(p, l, '2026-12-30'), 59); const por = {}; for (const m of Object.values(p.memoria)) por[m[1]] = (por[m[1]] || 0) + 1;
  assert.equal(Object.keys(por).length, 14); assert.ok(Math.max(...Object.values(por)) < 8);
  p.trucos[l[0]] = [P.truco('la "maleta" ñandú 🎒<b>'), 3]; const q = P.importar(P.exportar(p), []); assert.deepEqual(q.memoria, p.memoria); assert.deepEqual(q.trucos[l[0]], ['la maleta ñandú b', 3]);
  const r = P.importar(P.exportar(p), []); P.repasar(r, l[1], 1, 'oye', '2027-02-01'); assert.equal(P.unir(p, r).memoria[l[1]][0], 1); assert.equal(P.unir(r, p).memoria[l[1]][0], 1);
});

test('el repaso de hoy no pone dos temas ni dos formatos iguales seguidos', () => {
  const f = (k) => (k[0] === 'V' ? { facil: ['elige'], fuerte: ['escribe', 'pasado', 'oye'] } : k[0] === 'L' ? { facil: ['elige'], fuerte: ['corrige', 'escribe'] } : { facil: ['significado', 'elige'], fuerte: ['escribe', 'figura'] });
  const l = ['go', 'eat', 'see', 'do'].map((v) => `V|${v}|todo`).concat(['tipos', 'presente', 'pasado'].flatMap((x) => [`L|${x}|0`, `L|${x}|1`]), ['A1-0', 'A2-1', 'B1-0'].flatMap((x) => [`W|${x}|a`, `W|${x}|b`])).map((k, i) => ({ k, e: i % 6, f: 'escribe' }));
  for (let v = 0; v < 200; v++) {
    const r = armaRepaso(l, 10, f); assert.equal(r.length, 10); assert.equal(new Set(r.map((x) => x.k)).size, 10);
    r.forEach((x, i) => { assert.notEqual(x.f, 'escribe'); if (l.find((y) => y.k === x.k).e > 1) assert.ok(f(x.k).fuerte.includes(x.f)); if (i) { assert.notEqual(x.g, r[i - 1].g); assert.notEqual(x.f, r[i - 1].f); } });
  }
  assert.deepEqual(armaRepaso([], 10, f), []); assert.equal(armaRepaso([{ k: 'L|lectura-1|0', e: 4, f: 'elige' }], 10, () => ({ facil: ['elige'], fuerte: [] }))[0].f, 'elige');
});

test('los seis niveles de una lección se abren y el examen la da por dominada', () => {
  const p = P.nuevo(); assert.deepEqual(P.pasosHechos(p, 'tipos'), Array(6).fill(0));
  P.paso(p, 'tipos', 0, 1); P.paso(p, 'tipos', 1, P.quinto(6, 6)); P.cerrarSesion(p, 'tipos', 4, 6); P.paso(p, 'tipos', 2, P.quinto(5, 7)); P.paso(p, 'tipos', 3, 5);
  assert.deepEqual(P.pasosHechos(p, 'tipos'), [3, 3, 0, 0, 3, 0]);
  P.cerrarSesion(p, 'tipos', 5, 6); assert.equal(P.pasosHechos(p, 'tipos')[2], 1); P.cerrarSesion(p, 'tipos', 6, 6); assert.equal(P.pasosHechos(p, 'tipos')[2], 3); // se queda la mejor
  P.paso(p, 'tipos', 4, 7.5); assert.equal(P.dominada(p, 'tipos'), false);
  P.paso(p, 'tipos', 4, 8); assert.equal(P.dominada(p, 'tipos'), true);
  assert.deepEqual(P.importar(P.exportar(p), ['tipos']), p);
});

test('cada lección explica su idea y un porqué por patrón, con poco texto', () => {
  for (const x of temas) { const [idea, cuidado, m] = porque[x.id]; assert.equal(m.length, x.patrones.length, x.id); for (const t of [idea, cuidado, ...m]) assert.ok(t.length > 5 && t.length < 100, `${x.id}: ${t}`); }
});

test('escribir: medio punto por letras, cero por otra palabra, y marca lo fallado', () => {
  const real = (w) => ['translate', 'in'].includes(w), letras = (c) => c.correcta.filter((l) => l[1]).map((l) => l[0]).join('');
  const v = (a, b) => compara(a, b, real).valor;
  assert.equal(v('Hello ', 'hello'), 1); assert.equal(v('has worked.', 'has worked'), 1); assert.equal(v("doesn't", 'doesn’t'), 1);
  assert.equal(v('Helo', 'Hello'), 0.5); assert.equal(letras(compara('Helo', 'Hello')), 'l');
  assert.equal(v('recieve', 'receive'), 0.5); assert.equal(letras(compara('anouncment', 'announcement')), 'ne');
  assert.equal(v('dont', "don't"), 0.75); assert.equal(v('its', "it's"), 0.75); assert.equal(v("it's", 'its'), 0); assert.equal(letras(compara('Im', "I'm")), "'");
  assert.equal(v('translate', 'translates'), 0); assert.equal(v('in', 'on'), 0); assert.equal(v('banana', 'hello'), 0);
  for (const w of ['announcement', 'receipt', 'customer', 'efficiently']) { const m = estropea(w, () => false); assert.ok(m && m !== w); assert.equal(compara(w, w).valor, 1); }
});

test('verbos, figuras y slang: cada uno con su figura, su oración y sin repetir', () => {
  assert.equal(new Set(todos.map((v) => v.b)).size, todos.length); assert.ok(mas.length > 900);
  for (const v of verbos) for (const t of tiemposDe(v)) { const [frase, buena] = TIEMPOS[t](v); assert.equal(frase.split('___').length, 2, v.b); assert.ok(buena && v.es, v.b); }
  for (const n of niveles) { assert.equal(figuras.filter((f) => f.nivel === n.id).length, 6); assert.equal(slang.filter((f) => f.nivel === n.id).length, 1); assert.ok(verbos.some((v) => v.nivel === n.id)); }
  for (const f of [...figuras, ...slang]) {
    assert.equal(new Set(f.palabras.map((x) => x.es)).size, 8, f.id);
    for (const x of f.palabras) { assert.equal(x.frase.split('___').length, 2, x.w); if (f.slang) assert.ok(x.formal && /^[tic]$/.test(x.uso), x.w); else assert.ok(existsSync(new URL(`../figuras/${x.w}.webp`, import.meta.url)), x.w); }
  }
  const p = P.nuevo(); P.verboA(p, 'go', 0, 3.5); assert.equal(P.verboVan(p, 'go'), 0); P.verboA(p, 'go', 0, 5); P.verboA(p, 'go', 0, 2); assert.equal(P.verboVan(p, 'go'), 1); // lo practicado antes de los niveles cuenta como el primero
  for (let i = 1; i < 6; i++) { assert.equal(P.verboListo(p, 'go'), false); P.verboA(p, 'go', i, 4); } P.vocabA(p, 'A0-0', 0, 5); P.vocabA(p, 'SB1-0', 3, 4.5);
  assert.equal(P.verboListo(p, 'go'), true); assert.deepEqual(P.vocabHecho(p, 'A0-0'), [3, 0, 0, 0, 0]); assert.deepEqual(P.importar(P.exportar(p), []), p); assert.deepEqual(P.unir(p, P.nuevo()), p);
});

test('cada verbo tiene oraciones propias en los 6 niveles, y cada vez más largas', () => {
  assert.deepEqual(GRADOS, niveles.map((n) => n.id)); let antes = 0;
  for (const v of todos) for (const f of ['s', 'p', 'pp', v.quieto ? 'b' : 'g']) if (v.mas) assert.ok(sencilla(v, f)[0], v.b);
  for (const n of GRADOS) {
    let largo = 0, c = 0;
    for (const v of todos) {
      const f = formasEn(v.b, n), [a, b] = v.mas ? [2, 4] : [3, 5]; assert.ok(f.length >= a && filasDe(v.b, n).length >= b, `${v.b} ${n}`);
      for (const t of f) for (let i = 0; i < 4; i++) { const [frase, buena, porque] = enNivel(v, n, t); assert.equal(frase.split('___').length, 2); assert.equal(buena, v[t]); assert.ok(porque && !/[{}]|undefined/.test(frase + porque), frase); largo += frase.split(' ').length; c++; }
    }
    if (/A0|B1|C1/.test(n)) { assert.ok(largo / c > antes, n); antes = largo / c; }
  }
});

test('cada lección tiene su explicación completa', () => {
  assert.deepEqual(Object.keys(largo).sort(), temas.map((x) => x.id).sort());
  for (const [id, t] of Object.entries(largo)) { assert.ok(t.length > 180, id); assert.ok(!t.includes('*'), id); }
});

test('el reporte cuenta la racha y compara semanas', () => {
  const p = P.nuevo(); for (const [d, ok] of [['2026-12-19', false], ['2026-12-25', true], ['2026-12-26', true]]) P.contar(p, ok, d);
  assert.equal(P.racha(p, '2026-12-27'), 2); assert.equal(P.racha(p, '2026-12-28'), 0);
  assert.deepEqual(P.tramo(p, 7, 0, '2026-12-27'), [2, 2]); assert.deepEqual(P.tramo(p, 7, 7, '2026-12-27'), [0, 1]);
});

test('el código va y vuelve, rechaza basura y lee la versión anterior', () => {
  const p = P.nuevo(), ids = temas.map((x) => x.id);
  P.responder(p, 'tipos', false); P.cerrarSesion(p, 'tipos', 4, 5); P.paso(p, 'tipos', 0, 1); p.sugerido = 'B1'; P.etapa(p, 'B1', 1, 4); P.confundir(p, 'r', 'j');
  assert.deepEqual(P.importar(P.exportar(p), ids), p);
  assert.equal(P.importar('hola', ids), null);
  const v1 = { v: 1, vistas: { '4-5': 1 }, sesiones: { 4: [['2026-12-26', 4, 5]] }, caja: { '4-5': { e: 0, para: '2026-12-27' } }, tipos: { r: [4, 5] }, pasos: { 4: [1, 4] } };
  const m = P.importar(btoa(JSON.stringify(v1)), ids);
  assert.deepEqual(m.temas, { 'adv-verb': [4, 5] }); assert.deepEqual(m.pasos, { 'adv-verb': [1, 4, 0, 0, 0] }); assert.equal(m.caja['adv-verb'].para, '2026-12-27');
});

test('cada plantilla es una variante que se puede pedir, y sale la menos practicada', () => {
  for (const x of temas) x.plantillas.forEach((_, v) => assert.equal(crear(x.id, new Set(), { v }).v, v));
  const veces = {}, usadas = new Set(); // "were" y "was" deben salir parejo
  for (let i = 0; i < 40; i++) { const q = crear('modales', usadas, { v: 0, peso: (c) => veces[c.frase.match(/\[(.+?)\]/)[1]] || 0 }), k = q.frase.match(/\[(.+?)\]/)[1]; veces[k] = (veces[k] || 0) + 1; }
  assert.equal(Object.keys(veces).length, 6); assert.ok(Math.max(...Object.values(veces)) - Math.min(...Object.values(veces)) <= 2, JSON.stringify(veces));
});

test('cada área tiene de qué hablar y se reparten por igual', () => {
  assert.ok(areas.length >= 10);
  const una = (x) => /^(the )?[a-z]+$/.test(x);
  for (const a of areas) {
    assert.ok(a.roles.filter(una).length > 1 && a.plurales.filter(una).length > 1 && a.verbos.length > 15 && a.derivados.length > 5, a.id);
    for (const x of a.verbos) assert.notEqual(x.b, x.p, x.b); // "cut" en pasado sería igual y daría dos respuestas
  }
  const veces = {}; for (let i = 0; i < areas.length * 10; i++) { const a = otraArea().id; veces[a] = (veces[a] || 0) + 1; }
  for (const a of areas) assert.ok(veces[a.id] >= 9 && veces[a.id] <= 11, a.id);
});

test('unir dos dispositivos no pierde avances ni duplica sesiones', () => {
  const a = P.nuevo(), b = P.nuevo();
  P.paso(a, 'tipos', 1, 5); P.paso(b, 'tipos', 0, 1); P.paso(b, 'presente', 3, 4); P.cerrarSesion(a, 'tipos', 4, 5, '2026-12-26'); P.cerrarSesion(b, 'tipos', 4, 5, '2026-12-26'); P.cerrarSesion(b, 'tipos', 5, 5, '2026-12-27');
  P.responder(a, 'tipos', true); P.responder(b, 'tipos', true); P.responder(b, 'tipos', false);
  const u = P.unir(a, b);
  assert.deepEqual(u.pasos, { tipos: [1, 5, 0, 0, 0], presente: [0, 0, 0, 4, 0] }); assert.equal(u.sesiones.tipos.length, 2); assert.deepEqual(u.temas.tipos, [1, 2]);
  assert.deepEqual(P.unir(u, u), u); assert.deepEqual(P.importar(P.exportar(u), ['tipos', 'presente']), u);
});

test('el inglés dentro de una explicación sale resaltado y el español no', () => {
  const v = (t) => ingles(t).replace(/<b lang="en">/g, '[').replace(/<\/b>/g, ']');
  assert.equal(v('Con he, she o it, el verbo lleva -s.'), 'Con [he], [she] o [it], el verbo lleva [-s].');
  assert.equal(v('La -s va una sola vez: doesn’t work, no doesn’t works.'), 'La [-s] va una sola vez: [doesn’t work], no [doesn’t works].');
  assert.equal(v('Un trabajo lleva a: is a nurse. En español no se dice "una".'), 'Un trabajo lleva [a]: [is a nurse]. En español no se dice "una".');
  assert.equal(v('El primer verbo decide cómo va el segundo.'), 'El primer verbo decide cómo va el segundo.');
  assert.equal(ingles('Va <b lang="en">she works</b> aquí'), 'Va <b lang="en">she works</b> aquí');
});

test('cada palabra con figura y cada expresión tiene oraciones de sobra y no repite seguido', () => {
  for (const [l, es] of [[figuras, false], [slang, true]]) for (const f of l) for (const x of f.palabras) {
    const usa = {}, vistas = Array.from({ length: 5 }, () => oracion(x, es, usa));
    assert.ok(vistas.every((t) => t.split('___').length === 2 && !/[{}]|undefined/.test(t)), x.w + vistas); assert.equal(new Set(vistas).size, 5, x.w);
  }
  for (const m of Object.values(escenas)) for (const [w, l] of m) for (const t of l) assert.ok(!/[{}]|undefined/.test(arma(t)), w);
});

test('ninguna palabra con figura se repite, ni dentro ni entre temas', () => {
  const l = figuras.flatMap((f) => f.palabras.map((x) => x.w)); assert.equal(new Set(l).size, l.length); assert.equal(new Set(figuras.map((f) => f.nombre)).size, figuras.length);
});

test('todos los temas de palabras tienen tres conversaciones y tres lecturas, con 3 preguntas de 4 respuestas como el TOEIC', () => {
  for (const f of figuras) {
    const g = guiones[f.id]; assert.equal(g.C.length, 3, f.id); assert.equal(g.T.length, 3, f.id);
    for (const x of [...g.C, ...g.T]) for (let i = 0; i < 40; i++) {
      const a = armaGuion(x, ['Ana', 'Tom']), cual = `${f.id} ${a.id}`, texto = a.lineas.map((l) => l[1]).join(' ');
      assert.equal(a.pide.length, 3, cual); for (const q of a.pide) { assert.equal(new Set([q.buena, ...q.malas]).size, 4, `${cual}: ${q.pide}`); assert.ok(![q.pide, q.buena, ...q.malas].some((t) => /[{}~]|undefined|\b[AB]'s\b/.test(t)), `${cual}: ${q.pide}`); }
      assert.ok(!/[{}~]|undefined/.test(texto), cual); for (const q of a.pide) for (const t of [q.buena, ...q.malas]) assert.ok(!/\bA (is|was|has|will|lost|forgot|called|found|might|would|had)\b/.test(t) || a.titulo, `${cual}: ${t}`); assert.ok(new Set([...texto.matchAll(/\[(?:([^\]:]+):)?([^\]]+)\]/g)].map((m) => m[1] || m[2])).size >= 2, cual);
      for (const m of texto.matchAll(/\[(?:([^\]:]+):)?([^\]]+)\]/g)) assert.ok(f.palabras.some((p) => p.w === (m[1] || m[2])), `${cual}: ${m[0]}`);
    }
  }
});

test('los datos que dependen uno del otro salen juntos', () => {
  const x = { id: 'C0', lineas: ['A: {r:uno/dos/tres} {g~r:one/two/three}'], pide: [] }, par = { uno: 'one', dos: 'two', tres: 'three' };
  for (let i = 0; i < 60; i++) { const [a, b] = armaGuion(x, ['Ana', 'Tom']).lineas[0][1].split(' '); assert.equal(par[a], b); }
});

test('se pasa con 80: marco de bronce, plata desde 90 y oro solo con 100', () => {
  const e = (ok, n) => P.medalla(P.quinto(ok, n));
  assert.deepEqual([[7.75, 10], [8, 10], [8.75, 10], [9, 10], [9.75, 10], [10, 10], [4, 5]].map(([a, b]) => e(a, b)), [0, 1, 1, 2, 2, 3, 1]);
  assert.deepEqual(P.trasCorregir({ ok: 7, n: 10 }, 6, 6), [10, 10]); assert.deepEqual(P.trasCorregir({ ok: 6, n: 10 }, 3, 6), [8, 10]); assert.deepEqual(P.trasCorregir(undefined, 3, 6), [3, 6]);
});

test('los fallos se acumulan, salen al corregirlos y se unen entre dispositivos', () => {
  const p = P.nuevo(); P.fallar(p, 'L|tipos|0', 1); P.fallar(p, 'L|tipos|0', 2); P.fallar(p, "W|SA1-0|can't stand", 3); P.fallar(p, 'V|go|p', 4);
  assert.deepEqual(P.fallosDe(p), [['L|tipos|0', 2], ["W|SA1-0|can't stand", 1], ['V|go|p', 1]]); assert.deepEqual(P.importar(P.exportar(p), []).fallos, p.fallos);
  const otro = structuredClone(p); P.corregir(p, 'V|go|p', 9); assert.equal(P.fallosDe(p).length, 2); assert.equal(P.fallosDe(P.unir(p, otro)).length, 2); assert.equal(P.fallosDe(P.unir(otro, p)).length, 2);
  for (let i = 0; i < 500; i++) P.fallar(p, `V|a${i}|p`, 10 + i); assert.equal(Object.keys(p.fallos).length, 400);
});

test('el examen de cada nivel trae las preguntas pedidas, de todo el nivel y con una sola respuesta', async () => {
  const { ESCRIBE, armaExamen, base } = await import('../data/examen.js'), { califica } = await import('../js/examen.js'), T = await import('../data/temas.js');
  for (const id in ESCRIBE) { assert.ok(T.tema[id], id); ESCRIBE[id].forEach((c, v) => { for (let i = 0; i < 40; i++) { const q = T.crear(id, new Set(), { v }); assert.ok(typeof base(q) === 'string' && (!c || base(q)), `${id} ${v}: ${q.buena}`); } }); }
  for (const n of T.niveles) for (const largo of [10, 20, 30]) {
    const usadas = new Set(), l = armaExamen(n.id, largo, { nueva: (id, v, vale) => T.crear(id, usadas, { v, vale }), historia: () => ({ buena: 'a', ops: ['a', 'b'], clave: 'H|CA0-0|0' }) });
    assert.equal(l.length, largo); assert.equal(l.filter((d) => d.tipo === 'escribe').length, largo / 5);
    for (const d of l) { assert.equal(califica(d, d.buena), 1); assert.equal(califica(d, ''), 0); assert.match(d.clave, /^[LVWH]\|/); if (d.ops) { assert.equal(new Set(d.ops).size, d.ops.length); assert.equal(d.ops.filter((o) => o === d.buena).length, 1); } if (d.q) assert.equal(T.tema[d.q.tema].nivel, n.id); }
    if (largo === 30) assert.equal(new Set(l.filter((d) => d.q).map((d) => d.q.tema)).size, T.deNivel(n.id).length);
  }
  assert.equal(califica({ tipo: 'escribe', buena: "don't" }, 'do not'), 1); assert.equal(califica({ tipo: 'escribe', buena: "don't" }, 'dont'), 0.75);
  const p = P.nuevo(); P.cerrarSesion(p, 'examen-a1', 10, 10); for (let i = 0; i < 25; i++) P.cerrarSesion(p, 'examen-a1', 5.75, 10); assert.equal(p.sesiones['examen-a1'].length, 20); assert.ok(P.aprobada(p, 'examen-a1')); assert.deepEqual(P.importar(P.exportar(p), []).sesiones['examen-a1'], p.sesiones['examen-a1']);
});

test('cada lección tiene su escena final con figuras que existen', async () => {
  globalThis.matchMedia ||= () => ({ matches: true }); const { DE_LECCION, deTema, vale } = await import('../js/escenas.js'), T = await import('../data/temas.js'), { figuras } = await import('../data/figuras.js');
  for (const x of T.temas) { assert.ok(x.id in DE_LECCION, x.id); for (const t of DE_LECCION[x.id]?.split(' ') || []) assert.ok(vale(t), `${x.id}: ${t}`); }
  for (const f of figuras) { const l = deTema(f.palabras.map((y) => y.w)); assert.ok(l.length >= 4 && l.length <= 5 && l.every(vale), f.id); }
});

test('las estadísticas ocultas separan fallar de tardar y sobreviven al guardado', () => {
  const p = P.nuevo(); assert.ok(P.vacio(p));
  for (let i = 0; i < 12; i++) P.medir(p, 'L|tipos|0', 'elige', 1, 4000);
  assert.deepEqual(P.flojas(p), []); assert.deepEqual(p.ritmo.elige, [12, 4000]);
  for (let i = 0; i < 6; i++) { P.medir(p, `V|go|${i % 2 ? 'p' : 'pp'}`, 'escribe', i % 2, 9000); P.medir(p, 'W|A0-0|cat', 'elige', 1, 9000); }
  assert.equal(p.areas['V|go'][1], 3); assert.ok(p.areas['W|A0-0'][2] >= 3); // 3 fallos; y varias lentas
  assert.equal(P.flojas(p)[0][0], 'V|go'); assert.ok(P.flojas(p).some(([k]) => k === 'W|A0-0'));
  for (let i = 0; i < 30; i++) P.medir(p, 'V|go|p', 'escribe', 1, 3000);
  assert.ok(!P.flojas(p).some(([k]) => k === 'V|go')); // al mejorar deja de recomendarse
  P.medir(p, 'T|A0|n', 'elige', 1, 0); assert.equal(p.areas['T|A0'][0], 1); // sin tiempo válido, cuenta igual
  const u = P.importar(P.exportar(p), ['tipos']); assert.deepEqual(u.areas, p.areas); assert.deepEqual(u.ritmo, p.ritmo); assert.deepEqual(P.unir(u, u), u);
  assert.deepEqual(P.importar(btoa(JSON.stringify({ v: 2, areas: { 'V|<b>': [1, 0, 0, 1], 'V|go': [1, 5, 0, 1] } })), []).areas, {});
});

test('la página precarga justo los módulos que usa de entrada, y cada figura tiene su copia chica', () => {
  const vistos = new Set(), raiz = new URL('../', import.meta.url), anda = (u) => { if (vistos.has(u.href)) return; vistos.add(u.href); for (const [, m] of readFileSync(u, 'utf8').matchAll(/^import .*?from '(\..*?)'/gm)) anda(new URL(m, u)); };
  anda(new URL('js/app.js', raiz)); const pide = [...readFileSync(new URL('index.html', raiz), 'utf8').matchAll(/modulepreload" href="(.*?)(?:\?v=\w+)?"/g)].map(([, h]) => new URL(h, raiz).href);
  assert.deepEqual(pide.sort(), [...vistos].sort());
  for (const f of figuras) for (const x of f.palabras) assert.ok(existsSync(new URL(`figuras/chicas/${x.w}.webp`, raiz)), x.w);
});

test('la respuesta de una pregunta va en su propio renglón', () => {
  assert.equal(renglones('Who sold it? "Mr. Garcia."'), 'Who sold it?<br>"Mr. Garcia."');
  assert.equal(renglones('<button>it</button>?</span> "<mark>Mr. Garcia</mark>."'), '<button>it</button>?</span><br>"<mark>Mr. Garcia</mark>."');
  assert.equal(renglones('Can I have water, please? It is hot.'), 'Can I have water, please? It is hot.');
});

test('en Who, when, where salen todas las palabras de pregunta', () => {
  const v = new Set(); for (let i = 0; i < 1500; i++) v.add(crear('preguntas', new Set()).buena);
  assert.deepEqual([...v].sort(), ['When', 'Where', 'Who', 'Whose', 'Why', 'long', 'many', 'much', 'often']);
});

test('la práctica de tocar el error se guarda, pasa entre dispositivos y da puntos', async () => {
  const { logros } = await import('../js/puntos.js'), p = P.nuevo(); P.cerrarSesion(p, 'errores-a1', 10, 10);
  const q = P.importar(P.exportar(p), temas.map((x) => x.id));
  assert.equal(q.sesiones['errores-a1'].length, 1); assert.equal(logros(q)['T|A1|5'], 400);
});

test('las grabaciones de conversaciones y lecturas están enteras y en las dos voces', () => {
  const D = new URL('../voz/frases/', import.meta.url), todos = readdirSync(D);
  assert.ok(todos.length >= 72);
  for (const f of todos) {
    const b = readFileSync(new URL(f, D)), n = b.readUInt32LE(0), indice = JSON.parse(b.subarray(4, 4 + n));
    for (const [frase, [de, largo]] of Object.entries(indice)) assert.ok(largo > 500 && 4 + n + de + largo <= b.length, `${f}: ${frase}`);
    const otra = f.startsWith('m-') ? `h${f.slice(1)}` : `m${f.slice(1)}`;
    assert.ok(todos.includes(otra), `falta ${otra}`);
  }
});

test('las oraciones generadas suenan naturales y las poco comunes lo avisan', () => {
  const ESTADO = new Set(verbos.filter((v) => v.quieto || v.modo === 'e').map((v) => v.b));
  for (const v of verbos) for (const f of tiemposDe(v)) for (let i = 0; i < 60; i++) {
    const [frase, buena] = TIEMPOS[f](v), t = frase.replace('___', buena);
    assert.ok(!/\bstill (is|was)\b|\b(always|never|already) (is|was)\b/.test(t), t); // still va después de is
    assert.ok(!/(n't|Did|Do|Does|Have|Has)\b.* some /.test(t), t);
    if (ESTADO.has(v.b)) assert.ok(!/\bevery (day|week|month|year)|twice a year|on Fridays/.test(t), t);
    if (/[!?]/.test(v.modo)) assert.ok(!/ing\b.*(right now|at the moment)/.test(t), t);
    assert.ok(!/undefined|  |\b[#@]/.test(t), t);
  }
  const vistas = new Set();
  for (const id of ['inversion', 'subjuntivo', 'should-you']) for (let i = 0; i < 40; i++) { const q = crear(id, vistas); assert.ok(/Lo más común: <b lang="en">[A-Z].+[.?]<\/b>$/.test(q.nota), q.frase); }
  for (let i = 0; i < 300; i++) { const q = crear('tiempos', vistas, { v: 2 }); assert.ok(!/is (canceling|choosing|returning|publishing|confirming)/.test(q.buena), q.buena); }
  for (let i = 0; i < 400; i++) { const t = marcada('B2').map((w) => w[0]).join(' '); assert.ok(!/^The \w+s (?:was|that .* \w+ed was) /.test(t) || /^The \w+ss /.test(t), t); }
});
