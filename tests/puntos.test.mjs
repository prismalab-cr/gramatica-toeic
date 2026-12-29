import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as P from '../js/progreso.js';
import * as Pt from '../js/puntos.js';
import { MAX, revisa, sugiere } from '../js/filtro.js';
import { AVATARES, COSAS, PRECIO } from '../data/tienda.js';
import { deNivel } from '../data/temas.js';

const a0 = deNivel('A0')[0].id, c1 = deNivel('C1')[0].id;

test('los puntos suben con el nivel y la nota, y 100 vale el doble', () => {
  const de = (id, nota) => { const p = P.nuevo(); P.paso(p, id, 1, nota); return Pt.ganados(p); };
  assert.deepEqual([3.5, 4, 4.5, 5].map((n) => de(a0, n)), [0, 80, 90, 200]); assert.deepEqual([4, 4.5, 5].map((n) => de(c1, n)), [480, 540, 1200]);
});

test('cada acierto seguido suma 1%, con tope, y no se cobra dos veces', () => {
  const p = P.nuevo(); let antes = Pt.logros(p); P.paso(p, a0, 0, 1);
  let g = Pt.cobrar(p, antes, 30); assert.equal(g.gana, 130); assert.equal(g.doble, false); antes = g.ahora; // 1 punto con 30 seguidos: 1.30
  assert.equal(Pt.cobrar(p, antes, 90).gana, 0);
  P.paso(p, a0, 1, 4); g = Pt.cobrar(p, antes, 10); assert.equal(g.gana, 88); antes = g.ahora;
  P.paso(p, a0, 1, 5); g = Pt.cobrar(p, antes, 500); assert.equal(g.gana, 400 - 88); assert.ok(g.doble); // mejorar da la diferencia
  assert.equal(Pt.ganados(p), 530);
  for (const v of [1, 1, 0.5, 1]) P.seguir(p, v); assert.equal(p.seguidas[0], 3); P.seguir(p, 0); assert.equal(p.seguidas[0], 0);
});

test('se compra una vez, solo si alcanza, y gastar no baja lo ganado', () => {
  const p = P.nuevo(); assert.equal(Pt.comprar(p, 'a-rana'), false); for (const x of deNivel('A0')) p.pasos[x.id] = [1, 5, 5, 5, 10, 5];
  const g = Pt.ganados(p); assert.ok(Pt.comprar(p, 'a-rana')); assert.ok(Pt.comprar(p, 'a-rana')); assert.equal(Pt.saldo(p), g - 1000); assert.equal(Pt.ganados(p), g); assert.equal(Pt.comprar(p, 'a-nada'), false);
  p.perfil = { nombre: 'Ana_7', avatar: 'rana', marco: '', fondo: '', nivel: true, racha: false, visible: true, al: 5 }; p.seguidas = [4, 9]; p.extra[`L|${a0}|1`] = 12;
  const u = P.importar(P.exportar(p), deNivel('A0').map((x) => x.id)); for (const c of ['perfil', 'tienda', 'seguidas', 'extra']) assert.deepEqual(u[c], p[c], c); assert.deepEqual(P.unir(u, u), u);
  const otro = P.nuevo(); otro.tienda = { 'm-azul': 3 }; otro.perfil = { ...p.perfil, nombre: 'Otra', al: 9 }; const j = P.unir(u, otro); assert.deepEqual(Object.keys(j.tienda).sort(), ['a-rana', 'm-azul']); assert.equal(j.perfil.nombre, 'Otra');
  assert.equal(P.importar(btoa(JSON.stringify({ v: 2, perfil: { nombre: '<b>x', al: 1 }, extra: { '<b>': 1 }, tienda: { x: 1 } })), []).perfil.nombre, '');
});

test('la tienda tiene la imagen de cada figura y algo gratis de cada cosa', () => {
  for (const a of Object.keys(AVATARES)) assert.ok(existsSync(new URL(`../figuras/${/^[mh]\d$/.test(a) ? 'personas' : 'avatares'}/${a}.webp`, import.meta.url)), a);
  for (const [c, , , l] of COSAS) assert.ok(Object.keys(l).some((id) => PRECIO[`${c}-${id}`] === 0) && Object.keys(l).every((id) => /^[a-z0-9]{1,16}$/.test(id)));
});

test('el filtro de nombres frena groserías disfrazadas y en varios idiomas, y deja pasar lo normal', () => {
  const mal = 'puta PUTA p_uta put4 pvta puuuta h1j0puta LaPutaMadre Kul0 verga b3rga m1erd4 k4bron m4r1con hueputa_cr gonorrea malparido playo fvck fuuuck F_uck sh1t b1tch n1gg3r assh0le pu55y h1tler kkk caralho putain connard cazzo scheisse hurensohn kurwa blyat cyka sharmuta madarchod sibal caonima putangina orospu perkele malaka jebem kutwijf Admin 1488'.split(' ');
  assert.deepEqual(mal.filter((n) => !revisa(n)), []);
  const bien = 'Luis291 Maria_Jose Computadora Articulo50 Circulo Penelope Assassin Dragon_Ball Spider_Man Michael Nigeria PuraVida506 Kike Picasso Gimnasio Pichardo Analista Cassandra Hancock Therapist Cumbia'.split(' ');
  assert.deepEqual(bien.filter((n) => revisa(n)), []);
  for (const n of ['ab', 'a'.repeat(MAX + 1), 'José', 'a b', '_ana', 'a_b_c', '12345', 'ana88887777', 'аna', '<b>']) assert.ok(revisa(n), n);
  for (let i = 0; i < 200; i++) assert.equal(revisa(sugiere()), '');
});
