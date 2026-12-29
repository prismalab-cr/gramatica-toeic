// Imprime en JSON todo lo que se graba para el examen TOEIC: [archivo, [[voz, texto], ...]]
import { parte1, parte2 } from '../data/toeic/escucha.js';
import { parte3, parte4 } from '../data/toeic/charlas.js';
import { reglas } from '../data/toeic/reglas.js';
const N = 'N', L = (v, n) => ['A.', 'B.', 'C.', 'D.'].slice(0, n).map((x) => [v, x]), out = [];
for (const p of [1, 2, 3, 4]) out.push([`r${p}`, reglas[p].map((t) => [N, t])]);
parte1.forEach(([v, , , o], i) => out.push([`${i + 1}`, [[N, `Number ${i + 1}. Look at the photograph.`], ...L(v, 4), ...o.map((t) => [v, t])]]));
parte2.forEach(([q, r, t, o], i) => out.push([`${i + 7}`, [[N, `Number ${i + 7}.`], [q, t], ...L(r, 3), ...o.map((x) => [r, x])]]));
const pon = (l, n0) => l.forEach(([tipo, voces, lineas, ps, tabla], i) => { const n = n0 + i * 3; out.push([`${n}`, [[N, `Questions ${n} through ${n + 2} refer to the following ${tipo}${tabla ? ' and graphic' : ''}.`.replace('conversation with three speakers and', 'conversation and')], ...lineas.map(([q, t]) => [voces[q], t]), ...ps.map((p, k) => [N, `Number ${n + k}. ${p[1]}`])]]); });
pon(parte3, 32); pon(parte4, 71);
console.log(JSON.stringify(out));
