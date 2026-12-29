import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { parte1 } from '../data/toeic/escucha.js';
import { TRUCO } from '../data/toeic/trucos.js';
import { porque } from '../data/porque.js';
import { tema } from '../data/temas.js';
import * as P from '../js/progreso.js';
import { arma, califica, estudia, general, HAB, nivelDe, ordena, preguntas, puntos } from '../js/toeic-arma.js';

const raiz = new URL('../', import.meta.url), cuenta = (l) => l.reduce((a, q) => ({ ...a, [q.parte]: (a[q.parte] || 0) + 1 }), {});
test('el examen completo tiene las mismas partes y cantidades que el TOEIC', () => {
  const l = preguntas(arma(1)); assert.deepEqual(cuenta(l), { 1: 6, 2: 25, 3: 39, 4: 30, 5: 30, 6: 16, 7: 54 });
  assert.deepEqual(l.map((q) => q.n), Array.from({ length: 200 }, (_, i) => i + 1));
});
test('el corto trae 25 y 25, con tabla en Listening', () => {
  for (let s = 0; s < 200; s++) { const ex = arma(s, true), l = preguntas(ex), c = cuenta(l); assert.equal(new Set(l.map((q) => q.n)).size, 50); assert.deepEqual(c, { 1: 3, 2: 7, 3: 9, 4: 6, 5: 8, 6: 4, 7: 13 }); assert.ok(l.some((q) => q.hab === 'grafico')); }
});
test('cada pregunta tiene una sola correcta, explicación, prueba en el texto y audio', () => {
  for (const s of [1, 2, 3, 99]) for (const q of preguntas(arma(s))) {
    assert.equal(q.ops.length, q.parte === 2 ? 3 : 4, `${q.n}`); assert.equal(new Set(q.ops).size, q.ops.length, `${q.n}`); assert.ok(q.buena >= 0 && q.p.length > 15, `${q.n}`);
    q.notas.forEach((t, j) => assert.equal(!!t, j !== q.buena, `${q.n} ${j}`)); assert.ok(HAB[q.hab] && TRUCO[q.hab], q.hab); assert.ok(q.lec === 'historias' || (tema[q.lec] && porque[q.lec]), `${q.n} ${q.lec}`);
    const x = q.de, donde = q.parte > 6 ? x.textos.flatMap((d) => [d.texto || '', ...(d.chat || []).map((c) => c[2]), ...(d.tabla || []).flat(), ...(d.cabe || []).flat()]) : (x.lineas || []).map((l) => l[1]);
    if ([3, 4, 7].includes(q.parte)) assert.ok(q.prueba.length); for (const e of q.prueba) assert.ok(donde.some((t) => t.includes(e)), `${q.n}: ${e}`);
    if (q.parte < 5) { assert.ok(existsSync(new URL(`toeic/audio/${x.n}.mp3`, raiz)), `audio ${x.n}`); assert.equal(x.cortes.length, q.parte === 1 ? 9 : q.parte === 2 ? 8 : x.lineas.length + 4, `cortes ${x.n}`); }
  }
  for (const p of parte1) assert.ok(existsSync(new URL(`toeic/fotos/${p[1]}.webp`, raiz)));
});
test('la misma semilla da el mismo examen; otra cambia nombres y lugares, y la respuesta no se queda en una letra', () => {
  assert.deepEqual(arma(7), arma(7)); const a = preguntas(arma(7)), b = preguntas(arma(8)); assert.ok(a.filter((q, i) => q.buena !== b[i].buena).length > 90); assert.notDeepEqual(a.map((q) => q.texto), b.map((q) => q.texto));
  const c = [0, 0, 0, 0]; for (let s = 0; s < 20; s++) for (const q of preguntas(arma(s))) if (q.ops.length === 4) c[q.buena]++; for (const n of c) assert.ok(n / c.reduce((x, y) => x + y) > 0.2);
});
test('horas y cantidades van en orden', () => {
  const o = (l) => ordena(l, Math.random).map((i) => l[i]);
  assert.deepEqual(o(['At 4:00', 'At 2:00', 'At 5:00', 'At 3:00']), ['At 2:00', 'At 3:00', 'At 4:00', 'At 5:00']); assert.deepEqual(o(['At 11:40', 'At 11:55', 'At 1:05', 'At 12:20']), ['At 11:40', 'At 11:55', 'At 12:20', 'At 1:05']);
  assert.deepEqual(o(['[4]', '[1]', '[3]', '[2]']), ['[1]', '[2]', '[3]', '[4]']); assert.deepEqual(o(['$38.00', '$25.00', '$40.00', '$30.00']), ['$25.00', '$30.00', '$38.00', '$40.00']);
});
test('el puntaje sube con los aciertos y respeta los mínimos de ETS', () => {
  for (const c of ['L', 'R']) { let v = 0; for (let i = 0; i <= 100; i++) { const p = puntos(c, i, 100); assert.ok(p >= v && p % 5 === 0 && p >= 5 && p <= 495); v = p; } assert.equal(v, 495); assert.equal(puntos(c, 0, 25), 5); }
  assert.equal(nivelDe('L', 400), 'B2'); assert.equal(nivelDe('R', 380), 'B1'); assert.equal(general(400, 380), 'B1'); assert.equal(general(495, 495), 'C1'); assert.equal(estudia(5, 5), 'A0'); assert.equal(estudia(495, 495), 'C1');
  const ex = arma(5), todo = Object.fromEntries(preguntas(ex).map((q) => [q.n, q.buena])), r = califica(ex, todo); assert.equal(r.L + r.R, 990); assert.equal(r.lec.length, 0); const z = califica(ex, {}); assert.equal(z.L + z.R, 10); assert.equal(z.nivel, 'A0');
});
test('los resultados se guardan, viajan y se juntan sin repetirse', () => {
  const p = P.nuevo(); p.toeic.push(['2026-12-29', 300, 250, 200, 'B1']); const q = P.importar(P.exportar(p), []); assert.deepEqual(q.toeic, p.toeic); assert.deepEqual(P.unir(q, p).toeic, p.toeic);
  assert.deepEqual(P.importar(btoa(JSON.stringify({ v: 2, toeic: [['x', 1, 1, 1, 'B1'], ['2026-12-29', 999, 1, 1, 'B1'], ['2026-12-29', 5, 5, 200, '<b>']] })), []).toeic, []);
});
