// Progreso del estudiante: funciones puras, sin tocar la página.
export const META = 0.8; // se pasa con 80 de 100
// De un resultado cualquiera a la escala de 5 que se guarda: 4 es pasar (80) y 5 solo si todo salió bien.
export const quinto = (ok, n) => (ok === n ? 5 : Math.min(4.5, Math.floor((ok / n) * 10) / 2));
// Marco de un resultado guardado: 0 si no pasa, 1 (bronce) desde 80, 2 (plata) desde 90 y 3 (oro) con 100.
export const medalla = (v) => (v >= 5 ? 3 : v >= 4.5 ? 2 : v >= 4 ? 1 : 0);
// Al corregir lo que falló, lo recuperado se suma al resultado anterior: a = { ok, n } o nada.
export const trasCorregir = (a, ok, n) => (a ? [ok === n ? a.n : Math.floor((a.ok + (a.n - a.ok) * (ok / n)) * 4) / 4, a.n] : [ok, n]);
export const nuevo = () => ({ v: 2, temas: {}, sesiones: {}, caja: {}, pasos: {}, piezas: {}, conf: {}, dias: {}, verbos: {}, verbosN: {}, vocab: {}, fallos: {}, memoria: {}, trucos: {}, areas: {}, ritmo: {}, extra: {}, seguidas: [0, 0], tienda: {}, perfil: {}, toeic: [], sugerido: '' });
// Sin nada practicado todavía.
export const vacio = (p) => !['temas', 'pasos', 'sesiones', 'piezas', 'verbos', 'vocab', 'dias', 'caja'].some((c) => Object.keys(p[c] || {}).length) && !p.sugerido;

export const fecha = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function masDias(hoy, n) {
  const [a, m, d] = hoy.split('-').map(Number);
  return fecha(new Date(a, m - 1, d + n));
}

// Respuestas y aciertos de cada día, para el resumen. Guarda los últimos 60 días.
export function contar(p, ok, hoy = fecha()) {
  const d = (p.dias[hoy] ||= [0, 0]); d[1]++; if (ok) d[0]++;
  const l = Object.keys(p.dias).sort(); if (l.length > 60) delete p.dias[l[0]];
}

// Aciertos seguidos: dan un porcentaje extra de puntos. Medio acierto ni suma ni corta.
export function seguir(p, valor, ahora = Date.now()) {
  if (valor >= 1) p.seguidas = [p.seguidas[0] + 1, ahora]; else if (!valor) p.seguidas = [0, ahora];
  return p.seguidas[0];
}

// Días seguidos con práctica, contando hoy o hasta ayer.
export function racha(p, hoy = fecha()) {
  let n = 0, d = p.dias[hoy] ? hoy : masDias(hoy, -1);
  while (p.dias[d]) { n++; d = masDias(d, -1); }
  return n;
}
// [aciertos, respuestas] de los `n` días que terminan hace `atras` días.
export function tramo(p, n, atras = 0, hoy = fecha()) {
  const r = [0, 0]; for (let i = atras; i < atras + n; i++) { const d = p.dias[masDias(hoy, -i)]; if (d) { r[0] += d[0]; r[1] += d[1]; } }
  return r;
}

// Registra el PRIMER intento de una lección.
export function responder(p, tema, ok, hoy = fecha()) {
  const t = (p.temas[tema] ||= [0, 0]);
  t[1]++;
  contar(p, ok, hoy);
  if (ok) t[0]++;
}

// Memoria: todo lo aprendido vuelve cada vez más separado.
// { clave: [etapa, día en que toca, último formato, cuándo cambió, repasos fallados] }
// Claves: L|lección|variante, V|verbo|todo y W|tema|palabra.
export const SEPARA = [1, 3, 7, 16, 35, 75];
export const claveM = (k) => (k[0] === 'V' ? k.replace(/\|[^|]*$/, '|todo') : /^[LW]/.test(k) ? k : null);
// Lo nuevo toca mañana. Lo que ya estaba conserva su etapa, pero no se queda para después de mañana.
export function aprender(p, k, hoy = fecha(), ahora = Date.now()) {
  const m = p.memoria[k], manana = masDias(hoy, SEPARA[0]);
  p.memoria[k] = m ? [m[0], m[1] < manana ? m[1] : manana, m[2], ahora, m[4] || 0] : [0, manana, '', ahora, 0];
}
// Lo completado antes de que existiera la memoria entra repartido en 14 días. Con cambio 1, cualquier repaso real le gana.
export function sembrar(p, claves, hoy = fecha()) {
  const l = claves.filter((k) => !p.memoria[k]); l.forEach((k, i) => { p.memoria[k] = [0, masDias(hoy, 1 + (i % 14)), '', 1, 0]; });
  return l.length;
}
// Resultado de un repaso. Acertar antes de la fecha no adelanta nada.
export function repasar(p, k, valor, formato, hoy = fecha(), ahora = Date.now()) {
  const [e, para, , , malas = 0] = p.memoria[k] || [0, hoy, '', 0, 0], manana = masDias(hoy, 1);
  if (valor >= 1 && para > hoy) return;
  const sube = Math.min(e + 1, SEPARA.length - 1);
  p.memoria[k] = valor >= 1 ? [sube, masDias(hoy, SEPARA[sube]), formato, ahora, malas] : valor > 0 ? [e, manana, formato, ahora, malas] : [Math.max(0, e - 2), manana, formato, ahora, Math.min(malas + 1, 9)];
}
// Lo que toca hoy: primero lo más atrasado en proporción a su intervalo.
const atraso = ([e, para], hoy) => (Date.parse(hoy) - Date.parse(para)) / 864e5 / SEPARA[e];
export const debidas = (p, hoy = fecha()) => Object.entries(p.memoria).filter(([, m]) => m[1] <= hoy).sort(([, a], [, b]) => atraso(b, hoy) - atraso(a, hoy)).map(([k, m]) => ({ k, e: m[0], f: m[2] }));
// Lo que se recordó después de más de dos semanas sin verlo.
export const recordadas = (p) => Object.values(p.memoria).filter((m) => m[0] >= 4).length;

// Lista de fallos: { clave: [veces que falta corregirlo, cuándo cambió] }. La clave dice qué
// practicar otra vez, no la oración: L|lección|variante, V|verbo|forma, W|tema|palabra,
// H|conversación o lectura|etapa, T|nivel|tipo. Con 0 ya está corregido; se guarda un tiempo
// para que otro dispositivo no lo reviva.
const TOPE = 400;
export function fallar(p, k, ahora = Date.now()) {
  if (!k) return; p.fallos[k] = [Math.min((p.fallos[k]?.[0] || 0) + 1, 3), ahora];
  const l = Object.entries(p.fallos); if (l.length > TOPE) l.sort(([, a], [, b]) => (a[0] > 0) - (b[0] > 0) || a[1] - b[1]).slice(0, l.length - TOPE).forEach(([x]) => delete p.fallos[x]);
}
export function corregir(p, k, ahora = Date.now()) {
  if (!p.fallos[k]?.[0]) return; p.fallos[k] = [p.fallos[k][0] - 1, ahora];
  // Corregido hoy, vuelve mañana: acertar enseguida no prueba que se recordará.
  if (!p.fallos[k][0] && claveM(k)) aprender(p, claveM(k), fecha(new Date(ahora)), ahora);
}
// Los que faltan: primero los más repetidos y luego los más viejos.
export const fallosDe = (p) => Object.entries(p.fallos).filter(([, v]) => v[0]).sort(([, a], [, b]) => b[0] - a[0] || a[1] - b[1]).map(([k, v]) => [k, v[0]]);

// Estadísticas que no se muestran al practicar: en qué se falla y qué toma más tiempo.
// areas: { clave: [respuestas, fallos, aciertos lentos, cuándo cambió] }, con claves como L|lección,
// V|verbo, W|tema, H|conversación y T|nivel. ritmo: { formato: [cuántas, ms en promedio] }.
// "Lento" es contra el ritmo propio en ese formato, porque escribir siempre toma más que elegir.
export function medir(p, clave, formato, valor, ms = 0, ahora = Date.now()) {
  if (!clave) return; const id = clave.split('|').slice(0, 2).join('|'), a = (p.areas[id] ||= [0, 0, 0, 0]), r = p.ritmo[formato] || [0, 0];
  const falla = valor < 0.75, bien = valor >= 1 && ms > 0, lento = bien && r[0] >= 10 && ms > r[1] * 1.7;
  if (bien) { const n = Math.min(r[0] + 1, 40); p.ritmo[formato] = [n, Math.round(r[1] + (ms - r[1]) / n)]; }
  if (a[0] >= 12) for (const i of [0, 1, 2]) a[i] = Math.floor(a[i] / 2); // lo reciente pesa más
  a[0]++; if (falla) a[1]++; else if (lento) a[2]++; a[3] = ahora;
}
// Lo que más cuesta, de más a menos: [[clave, respuestas, fallos, lentos]]. Un fallo suelto no alcanza.
export const flojas = (p) => Object.entries(p.areas).map(([k, [n, f, l]]) => [k, n, f, l, (f + l / 2) / (n + 2)]).filter(([, n, f, l, x]) => n >= 4 && f + l / 2 >= 1.5 && x >= 0.18).sort((a, b) => b[4] - a[4]).map((x) => x.slice(0, 4));

// Se guardan las 20 últimas, y siempre la mejor.
const ultimas = (l) => { const m = l.reduce((a, b) => (b[1] / b[2] >= a[1] / a[2] ? b : a), l[0]), u = l.slice(-20); return u.includes(m) || !m ? u : [m, ...l.slice(-19)]; };
export function cerrarSesion(p, cual, ok, total, hoy = fecha()) {
  p.sesiones[cual] = ultimas([...(p.sesiones[cual] || []), [hoy, ok, total]]);
}
export const aprobada = (p, cual, meta = META) => (p.sesiones[cual] || []).some(([, ok, n]) => ok / n >= meta);

const mejor = (p, cual) => Math.max(0, ...(p.sesiones[cual] || []).map(([, ok, n]) => quinto(ok, n)));

export function paso(p, tema, cual, valor) {
  const a = (p.pasos[tema] ||= [0, 0, 0, 0, 0]);
  while (a.length < Math.max(5, cual + 1)) a.push(0);
  a[cual] = Math.max(a[cual], valor);
}
// Los niveles de una lección: entiende, identifica, elige, corrige, escribe y examen.
// Devuelve el marco de cada uno (0 es que falta).
// En pasos se guardan todos menos "elige", que sale de sus sesiones.
export function pasosHechos(p, tema) {
  const [m = 0, i = 0, c = 0, e = 0, x = 0] = p.pasos[tema] || [];
  return [m > 0 ? 3 : 0, medalla(i), medalla(mejor(p, tema)), medalla(c), medalla(e), medalla(quinto(x, 10))];
}
// Después del examen queda un reto extra: escribir la oración completa.
export const retoHecho = (p, tema) => medalla(p.pasos[tema]?.[5] || 0);
// Dominada: examen final con al menos 8 de 10.
export const dominada = (p, tema) => pasosHechos(p, tema)[5] > 0;

// Reto de piezas: mejor resultado (de 5) en cada una de las 5 etapas de un nivel.
export function etapa(p, nivel, k, ok) {
  const a = (p.piezas[nivel] ||= [0, 0, 0, 0, 0]);
  a[k] = Math.max(a[k], ok);
}
export const etapasHechas = (p, nivel) => (p.piezas[nivel] || [0, 0, 0, 0, 0]).map(medalla);

// Verbos: cada uno se practica en 6 niveles, de A0 (i = 0) a C1 (i = 5). El primero se guarda en
// `verbos`, donde ya estaba lo practicado antes de que hubiera niveles, y los otros 5 en `verbosN`.
// Un verbo está completo solo con los 6. Vocabulario: las 4 etapas de cada tema.
export const GRADOS_V = 6;
export function verboA(p, v, i, n) { if (!i) p.verbos[v] = Math.max(p.verbos[v] || 0, n); else { const a = (p.verbosN[v] ||= [0, 0, 0, 0, 0]); a[i - 1] = Math.max(a[i - 1], n); } }
export const verboHecho = (p, v) => [p.verbos[v] || 0, ...(p.verbosN[v] || [0, 0, 0, 0, 0])].map(medalla);
export const verboVan = (p, v) => verboHecho(p, v).filter(Boolean).length;
export const verboListo = (p, v) => verboVan(p, v) === GRADOS_V;
export function vocabA(p, id, k, n) { const a = (p.vocab[id] ||= [0, 0, 0, 0, 0]); a[k] = Math.max(a[k] || 0, n); }
export const vocabHecho = (p, id) => [0, 1, 2, 3, 4].map((i) => medalla(p.vocab[id]?.[i] || 0));

// Confusiones entre tipos de palabra: "rj" es un adverb que se tomó por adjective.
export function confundir(p, buena, dicha) { p.conf[buena + dicha] = Math.min((p.conf[buena + dicha] || 0) + 1, 9); }
// Acertar ese tipo va borrando sus confusiones.
export function acertar(p, buena) { for (const k of Object.keys(p.conf)) if (k[0] === buena && !--p.conf[k]) delete p.conf[k]; }
export const confusiones = (p) => Object.entries(p.conf).sort((a, b) => b[1] - a[1]);

// El truco de memoria que escribe cada persona, sin caracteres que rompan el guardado.
export const truco = (t) => t.replace(/[^\x20-\x7e\xa1-\xff]|[<>&"]/g, '').trim().slice(0, 90);
export const exportar = (p) => btoa(JSON.stringify(p));

// La primera versión tenía cinco lecciones numeradas.
const VIEJAS = { 1: 'tipos', 2: 'noun-of', 3: 'adj-noun', 4: 'adv-verb', 5: 'adv-adj' };
function migrar(x) {
  const p = { v: 2, temas: {}, sesiones: {}, caja: {}, pasos: {} };
  for (const [n, id] of Object.entries(VIEJAS)) {
    const s = x.sesiones?.[n];
    if (Array.isArray(s)) { p.sesiones[id] = s; p.temas[id] = s.reduce((a, r) => [a[0] + r?.[1], a[1] + r?.[2]], [0, 0]); }
    if (x.pasos?.[n]) p.pasos[id] = x.pasos[n];
    const c = Object.entries(x.caja || {}).filter(([k]) => k.startsWith(n + '-')).map(([, v]) => v).sort((a, b) => (a?.para < b?.para ? -1 : 1))[0];
    if (c) p.caja[id] = c;
  }
  return p;
}

// Devuelve un progreso limpio o null si el código no sirve.
export function importar(codigo, temas) {
  try {
    let x = JSON.parse(atob(codigo.replace(/\s/g, '')));
    if (x.v === 1) x = migrar(x);
    if (x.v !== 2) return null;
    const p = nuevo(), int = (n) => Number.isInteger(n) && n >= 0, dia = (s) => /^\d{4}-\d\d-\d\d$/.test(s);
    const par = (a) => Array.isArray(a) && int(a[0]) && int(a[1]);
    for (const id of temas) {
      if (par(x.temas?.[id]) && x.temas[id][0] <= x.temas[id][1]) p.temas[id] = x.temas[id].slice(0, 2);
      if (Array.isArray(x.pasos?.[id])) p.pasos[id] = [1, 5, 5, 5, 10, 5].slice(0, Math.max(5, x.pasos[id].length)).map((tope, k) => { const v = x.pasos[id][k]; return int(v * 4) ? Math.min(v, tope) : 0; }); // hay cuartos de punto
      const c = x.caja?.[id];
      if (c && int(c.e) && c.e < 3 && dia(c.para)) p.caja[id] = { e: c.e, para: c.para };
    }
    for (const id of [...temas, 'simulacro', 'nivel', ...['a0', 'a1', 'a2', 'b1', 'b2', 'c1'].flatMap((n) => ['examen-' + n, 'errores-' + n])]) {
      const s = x.sesiones?.[id];
      if (Array.isArray(s)) p.sesiones[id] = s.filter((r) => Array.isArray(r) && dia(r[0]) && int(r[1] * 4) && int(r[2]) && r[2] > 0 && r[1] <= r[2]).map((r) => r.slice(0, 3)).slice(-20);
    }
    for (const n of ['A0', 'A1', 'A2', 'B1', 'B2', 'C1']) { const a = x.piezas?.[n]; if (Array.isArray(a) && a.length >= 4 && a.every((v) => int(v * 4))) p.piezas[n] = [0, 1, 2, 3, 4].map((k) => Math.min(a[k] || 0, 5)); }
    for (const [k, v] of Object.entries(x.dias || {})) if (dia(k) && par(v) && v[0] <= v[1]) p.dias[k] = v.slice(0, 2);
    const medio = (v) => int(v * 4) && v <= 5;
    for (const [k, v] of Object.entries(x.verbos || {})) if (/^[a-z]{2,20}$/.test(k) && medio(v)) p.verbos[k] = v;
    for (const [k, v] of Object.entries(x.verbosN || {})) if (/^[a-z]{2,20}$/.test(k) && Array.isArray(v) && v.length === GRADOS_V - 1 && v.every(medio)) p.verbosN[k] = v;
    for (const [k, v] of Object.entries(x.vocab || {})) if (/^[SCL]?[ABC]\d-\d$/.test(k) && Array.isArray(v) && /[45]/.test(v.length) && v.every(medio)) p.vocab[k] = v;
    for (const [k, v] of Object.entries(x.conf || {})) if (/^([nvjr])(?!\1)[nvjr]$/.test(k) && int(v) && v) p.conf[k] = Math.min(v, 9);
    for (const [k, v] of Object.entries(x.fallos || {}).slice(0, TOPE)) if (/^[LVWHT]\|[\w-]{1,30}\|[\w' -]{1,40}$/.test(k) && par(v)) p.fallos[k] = [Math.min(v[0], 3), v[1]];
    const clave = /^[LVW]\|[\w-]{1,30}\|[\w' -]{1,40}$/;
    for (const [k, m] of Object.entries(x.memoria || {}).slice(0, 2000)) if (clave.test(k) && Array.isArray(m) && int(m[0]) && m[0] < SEPARA.length && dia(m[1]) && /^[a-z]{0,12}$/.test(m[2]) && int(m[3])) p.memoria[k] = [m[0], m[1], m[2] || '', m[3], int(m[4]) ? Math.min(m[4], 9) : 0];
    for (const [k, t] of Object.entries(x.trucos || {}).slice(0, 300)) if (clave.test(k) && Array.isArray(t) && typeof t[0] === 'string' && int(t[1])) p.trucos[k] = [truco(t[0]), t[1]];
    for (const [k, a] of Object.entries(x.areas || {}).slice(0, 1700)) if (/^[LVWHT]\|[\w-]{1,30}$/.test(k) && Array.isArray(a) && a.length === 4 && a.every(int) && a[1] + a[2] <= a[0]) p.areas[k] = a.slice();
    for (const [k, r] of Object.entries(x.ritmo || {}).slice(0, 30)) if (/^\w{1,12}$/.test(k) && par(r)) p.ritmo[k] = r.slice(0, 2);
    for (const [k, v] of Object.entries(x.extra || {}).slice(0, 9000)) if (/^[LTVWE]\|[\w-]{1,30}(\|\d)?$/.test(k) && int(v)) p.extra[k] = Math.min(v, 6000);
    if (par(x.seguidas)) p.seguidas = x.seguidas.slice(0, 2);
    for (const [k, v] of Object.entries(x.tienda || {}).slice(0, 200)) if (/^[amf]-[a-z0-9]{1,16}$/.test(k) && int(v)) p.tienda[k] = v;
    const f = x.perfil; if (f && int(f.al)) p.perfil = { nombre: /^\w{3,16}$/.test(f.nombre) ? f.nombre : '', ...Object.fromEntries(['avatar', 'marco', 'fondo'].map((c) => [c, /^[a-z0-9]{1,16}$/.test(f[c]) ? f[c] : ''])), nivel: !!f.nivel, racha: !!f.racha, visible: f.visible !== false, al: f.al };
    // Exámenes TOEIC: [fecha, Listening, Reading, preguntas, nivel aproximado].
    if (Array.isArray(x.toeic)) p.toeic = x.toeic.filter((r) => Array.isArray(r) && dia(r[0]) && int(r[1]) && r[1] <= 495 && int(r[2]) && r[2] <= 495 && int(r[3]) && /^(A0|A1|A2|B1|B2|C1)$/.test(r[4])).map((r) => r.slice(0, 5)).slice(-20);
    if (/^(A0|A1|A2|B1|B2|C1)$/.test(x.sugerido)) p.sugerido = x.sugerido;
    return p;
  } catch { return null; }
}

// Une el progreso de dos dispositivos sin perder avances: gana lo más alto o lo más practicado.
export function unir(a, b) {
  const p = nuevo(), junta = (x, y, f) => Object.fromEntries([...new Set([...Object.keys(x), ...Object.keys(y)])].map((k) => [k, x[k] && y[k] ? f(x[k], y[k]) : x[k] || y[k]]));
  const altos = (x, y) => Array.from({ length: Math.max(x.length, y.length) }, (_, i) => Math.max(x[i] || 0, y[i] || 0));
  p.temas = junta(a.temas, b.temas, (x, y) => (y[1] > x[1] ? y : x)); p.pasos = junta(a.pasos, b.pasos, altos); p.piezas = junta(a.piezas, b.piezas, altos); p.vocab = junta(a.vocab, b.vocab, altos); p.verbos = junta(a.verbos, b.verbos, Math.max); p.verbosN = junta(a.verbosN || {}, b.verbosN || {}, altos);
  p.dias = junta(a.dias, b.dias, (x, y) => (y[1] > x[1] ? y : x)); p.conf = junta(a.conf, b.conf, Math.max); p.caja = junta(a.caja, b.caja, (x, y) => (y.para > x.para ? y : x));
  p.sesiones = junta(a.sesiones, b.sesiones, (x, y) => {
    const veces = (l, k) => l.filter((r) => r.join() === k).length, l = [...x];
    for (const k of new Set(y.map((r) => r.join()))) for (let i = veces(x, k); i < veces(y, k); i++) l.push(y.find((r) => r.join() === k));
    return ultimas(l.sort((r, s) => (r[0] < s[0] ? -1 : r[0] > s[0] ? 1 : 0)));
  });
  p.fallos = junta(a.fallos || {}, b.fallos || {}, (x, y) => (y[1] > x[1] ? y : x));
  for (const [c, i] of [['memoria', 3], ['trucos', 1], ['areas', 3], ['ritmo', 0]]) p[c] = junta(a[c] || {}, b[c] || {}, (x, y) => (y[i] > x[i] ? y : x));
  p.extra = junta(a.extra || {}, b.extra || {}, Math.max); p.tienda = junta(a.tienda || {}, b.tienda || {}, Math.min);
  const nuevoDe = (c, f) => (f(b[c]) > f(a[c]) ? b[c] : a[c]); p.seguidas = nuevoDe('seguidas', (x) => x?.[1] || 0) || [0, 0]; p.perfil = nuevoDe('perfil', (x) => x?.al || 0) || {};
  p.toeic = [...new Map([...(a.toeic || []), ...(b.toeic || [])].map((r) => [r.join(), r])).values()].sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)).slice(-20);
  p.sugerido = a.sugerido || b.sugerido;
  return structuredClone(p);
}
