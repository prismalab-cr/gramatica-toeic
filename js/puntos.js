// Puntos: salen del progreso, así que valen igual en cualquier dispositivo y no se cobran dos veces.
// Cada nivel de una lección da puntos según su dificultad y la nota: 80 da 0.8, 90 da 0.9 y 100 da el doble.
// Además, cada acierto seguido suma 1% (30 seguidos: 1 punto pasa a 1.30). Eso queda en p.extra.
// Todo se cuenta en centésimas, para no perder decimales.
import { tema } from '../data/temas.js';
import { verbo } from '../data/verbos.js';
import { PRECIO } from '../data/tienda.js';
import * as P from './progreso.js';

export const VALE = { A0: 1, A1: 2, A2: 3, B1: 4, B2: 5, C1: 6 };
export const TOPE = 100; // aciertos seguidos que cuentan para el extra
const NOTA = [0, 80, 90, 200], EXAMEN = 5; // el examen final de un nivel vale por cinco

// { clave: centésimas } de todo lo conseguido, sin el extra por aciertos seguidos.
export function logros(p) {
  const r = {}, pon = (k, nivel, m, por = 1) => { const v = (VALE[nivel] || 0) * NOTA[m] * por; if (v) r[k] = v; };
  for (const id of Object.keys(p.pasos).concat(Object.keys(p.sesiones))) {
    const x = tema[id]; if (!x || r[`L|${id}|0`] || r[`L|${id}|2`]) continue;
    [...P.pasosHechos(p, id), P.retoHecho(p, id)].forEach((m, k) => { if (k) pon(`L|${id}|${k}`, x.nivel, m); else if (m) r[`L|${id}|0`] = VALE[x.nivel] * 100; }); // Entiende no lleva nota
  }
  for (const n of Object.keys(VALE)) {
    if (p.piezas[n]) P.etapasHechas(p, n).forEach((m, k) => pon(`T|${n}|${k}`, n, m));
    pon(`T|${n}|5`, n, Math.max(0, ...(p.sesiones[`errores-${n.toLowerCase()}`] || []).map(([, ok, t]) => P.medalla(P.quinto(ok, t))))); // Toca el error
    pon(`E|${n}`, n, Math.max(0, ...(p.sesiones[`examen-${n.toLowerCase()}`] || []).map(([, ok, t]) => P.medalla(P.quinto(ok, t)))), EXAMEN);
  }
  for (const id of Object.keys(p.vocab)) P.vocabHecho(p, id).forEach((m, k) => pon(`W|${id}|${k}`, id.match(/[ABC]\d/)[0], m));
  for (const [v, n] of Object.entries(p.verbos)) if (verbo[v]) pon(`V|${v}`, verbo[v].nivel, P.medalla(n));
  return r;
}
export const ganados = (p, l = logros(p)) => Object.entries(l).reduce((a, [k, v]) => a + v + (p.extra[k] || 0), 0);
export const gastados = (p) => Object.keys(p.tienda).reduce((a, k) => a + (PRECIO[k] || 0) * 100, 0);
export const saldo = (p) => Math.max(0, ganados(p) - gastados(p));

// Lo que se acaba de conseguir desde `antes` (un logros() anterior), con el extra de `seguidas`.
export function cobrar(p, antes, seguidas) {
  const ahora = logros(p), pct = Math.min(seguidas, TOPE), sube = Object.keys(ahora).filter((k) => ahora[k] > (antes[k] || 0)); let gana = 0, extra = 0;
  for (const k of sube) {
    const viejo = p.extra[k] || 0; p.extra[k] = Math.max(viejo, Math.round(ahora[k] * pct / 100)); if (!p.extra[k]) delete p.extra[k];
    extra += (p.extra[k] || 0) - viejo; gana += ahora[k] - (antes[k] || 0) + (p.extra[k] || 0) - viejo;
  }
  return { gana, extra, pct, doble: sube.some((k) => ahora[k] === valeDe(k) * 200), ahora };
}
const nivelDe = (k) => { const [c, a] = k.split('|'); return c === 'L' ? tema[a].nivel : c === 'V' ? verbo[a].nivel : a.match(/[ABC]\d/)[0]; };
const valeDe = (k) => VALE[nivelDe(k)] * (k[0] === 'E' ? EXAMEN : 1);

// Compra si alcanza. Devuelve si se pudo.
export function comprar(p, id, ahora = Date.now()) {
  if (p.tienda[id]) return true; if (!(id in PRECIO) || PRECIO[id] * 100 > saldo(p)) return false;
  p.tienda[id] = ahora; return true;
}
export const tiene = (p, id) => PRECIO[id] === 0 || id in p.tienda;
export const texto = (c) => (c / 100).toLocaleString('es-MX', { maximumFractionDigits: 2 });
