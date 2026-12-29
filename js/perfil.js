// Nombre, figura, puntos, tienda y ranking. Lo que se guarda va en prog.perfil y prog.tienda.
import * as Nube from './nube.js';
import * as Pub from './publico.js';
import * as Pt from './puntos.js';
import { MAX, revisa, sugiere } from './filtro.js';
import { AVATARES, COSAS, FONDOS, MARCOS, PRECIO } from '../data/tienda.js';
import * as P from './progreso.js';
import { chispas } from './practica.js';
import * as Son from './sonido.js';

const rutaDe = (a) => (/^[mh]\d$/.test(a) ? `figuras/personas/${a}.webp` : `figuras/avatares/${a}.webp`);
const vuelta = (n, f) => Array.from({ length: n }, (_, i) => f((i * 360) / n, i)).join('');
// Los marcos con adornos se dibujan; el resto son puro color y están en css/perfil.css.
const ADORNOS = {
  laurel: () => vuelta(18, (g, i) => (i ? `<path transform="rotate(${g} 50 50)" fill="${i % 2 ? '#1c9c5f' : '#3cc381'}" d="M${i < 9 ? '43 6q9-8 15 1-9 6-15-1' : '57 6q-9-8-15 1 9 6 15-1'}"/>` : '<circle cx="50" cy="6" r="4.500" fill="#ea3d2a"/>')),
  estrellas: () => vuelta(10, (g, i) => `<path transform="rotate(${g} 50 50)" fill="${i % 2 ? '#ffc21a' : '#ff9f1a'}" d="m50 ${i % 2 ? 0 : -1} 2 4.600 5 .5-3.800 3.300 1.100 4.900-4.300-2.600-4.300 2.600 1.100-4.900L43 5.100l5-.5z"/>`),
  fuego: () => vuelta(16, (g, i) => `<g transform="rotate(${g} 50 50)"><path class="llama" style="animation-delay:-${(i * 0.37) % 1.1}s" fill="${i % 2 ? '#ff5a1f' : '#ffb020'}" d="M42 9q2-5 6-10 1 4 5 5 5 3 4 8z"/></g>`),
};
// La figura con su fondo y su marco. d = { avatar, marco, fondo }, y solo se dibuja lo que existe en la tienda.
export function retrato(d, lado = 48) {
  const a = Object.hasOwn(AVATARES, d.avatar) ? d.avatar : 'm0', m = Object.hasOwn(MARCOS, d.marco) ? d.marco : 'nada', f = Object.hasOwn(FONDOS, d.fondo) ? d.fondo : 'celeste';
  return `<span class="av ma-${m}" style="--l:${lado}px" aria-hidden="true"><span class="fo fo-${f}"><img src="${rutaDe(a)}" alt="" decoding="async"></span>${ADORNOS[m] ? `<svg viewBox="-6 -6 112 112">${ADORNOS[m]()}</svg>` : ''}</span>`;
}
export const MONEDA = '<svg class="mon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#e39a00"/><circle cx="12" cy="11.300" r="9.600" fill="#ffc928"/><path fill="#b87400" d="m12 5.500 1.800 3.700 4 .6-2.900 2.800.7 4-3.600-1.900-3.600 1.900.7-4-2.900-2.800 4-.6z"/></svg>';
const pts = (c) => `${Pt.texto(c)} ${c === 100 ? 'punto' : 'puntos'}`;

export function hazPerfil({ app, pantalla, atras, guardar, prog, repinta }) {
  const q = (s, d = app) => d.querySelector(s);
  let choca = false, dialogo = null;
  const pon = (c) => { const p = prog(); p.perfil = { nombre: '', avatar: '', marco: '', fondo: '', nivel: false, racha: false, visible: true, ...p.perfil, ...c, al: Date.now() }; guardar(); arriba(); };

  // Figura y puntos, siempre a la vista arriba. falta: lo ganado que todavía va en camino.
  let falta = 0;
  const cifra = () => Pt.texto(Math.floor(Math.max(0, Pt.saldo(prog()) - falta) / 10) * 10);
  function saldoYa() {
    const a = document.getElementById('ficha'), b = q('b', a); if (!b) return; b.textContent = cifra();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) a.animate([{ scale: 1 }, { scale: 1.09, offset: 0.35 }, { scale: 1 }], { duration: 170, easing: 'ease-out' });
  }
  function arriba() {
    const a = document.getElementById('ficha'), p = prog(); a.hidden = !p.perfil.nombre || !Nube.abierta(); if (a.hidden) return;
    a.innerHTML = `${retrato(p.perfil, 36)}<b>${cifra()}</b>${MONEDA}`; a.setAttribute('aria-label', `Tu perfil. Tienes ${pts(Pt.saldo(p))}`);
  }

  /* ---------- Nombre ---------- */
  // Campo con aviso al escribir. Devuelve una función que da el nombre, o '' si no sirve.
  function campoNombre(d, alValer) {
    const e = q('#nombre', d), av = q('.dice-n', d), ve = () => { const v = e.value.trim(), mal = revisa(v), corto = v.length < 3, mio = v === prog().perfil.nombre; av.textContent = mio && v ? '' : v && !corto ? mal || 'Se ve bien.' : 'De 3 a 16 letras o números.'; av.classList.toggle('mal', !!mal && !corto); av.classList.toggle('si', !mal); e.setAttribute('aria-invalid', !!mal && !corto); alValer?.(!mal); return mal ? '' : v; };
    e.oninput = ve; q('#sugiere', d).onclick = () => { e.value = sugiere(); ve(); }; ve(); return ve;
  }
  const CAMPO = (v) => `<label for="nombre">Nombre de usuario</label><div class="cam"><input id="nombre" value="${v}" maxlength="${MAX}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="dice-n"><button type="button" class="b claro" id="sugiere">Sugerir</button></div><p class="dice-n" id="dice-n" role="status"></p>`;
  const llave = (id, t, s, si) => `<label class="lla"><span><b>${t}</b><small>${s}</small></span><input type="checkbox" role="switch" id="${id}" ${si ? 'checked' : ''}></label>`;
  // Guarda el nombre y pregunta si está libre. Sin conexión se acepta y se comprueba después.
  async function registra(cambios) {
    const antes = { ...prog().perfil }; pon(cambios);
    const r = await Promise.race([Pub.publica(prog()), new Promise((f) => setTimeout(f, 7000, 'lento'))]);
    if (r !== 'ocupado') { choca = false; return ''; }
    if (antes.nombre && antes.nombre !== cambios.nombre) pon(antes); else pon({ nombre: '' });
    return 'Ese nombre ya lo usa otra persona. Prueba con otro.';
  }

  // Se pide una vez, al entrar con cuenta o como invitado. Una cuenta espera a tener su progreso, por si ya traía nombre.
  function pide() {
    const e = Nube.estado(), p = prog(); arriba();
    if (dialogo || !Nube.disponible || !Nube.abierta() || (p.perfil.nombre && !choca) || !(e.invitado || (e.modo === 'dentro' && e.guardado === 'si'))) return;
    if (document.body.classList.contains('fija') || /^#(cuenta|entrar|privacidad)$/.test(location.hash)) return;
    const otro = document.querySelector('dialog[open]'); if (otro) { otro.addEventListener('close', () => setTimeout(pide), { once: true }); return; }
    const d = dialogo = document.createElement('dialog'), libres = Object.keys(AVATARES).filter((a) => !AVATARES[a][1]); let mia = p.perfil.avatar || libres[Math.floor(Math.random() * libres.length)];
    d.className = 'invita bautizo'; d.setAttribute('aria-labelledby', 'bau-t'); d.setAttribute('closedby', 'none');
    d.innerHTML = `<h2 id="bau-t">${choca ? 'Elige otro nombre' : '¿Cómo te llamamos?'}</h2><p>${choca ? 'El que tenías ya lo usa otra persona.' : 'Con este nombre sales en el ranking. No uses tu nombre completo.'}</p>
      <form>${choca ? '' : `<div class="caras" role="group" aria-label="Tu figura">${libres.map((a) => `<button type="button" data-a="${a}" aria-pressed="${a === mia}" aria-label="${AVATARES[a][0]}">${retrato({ avatar: a }, 60)}</button>`).join('')}</div>`}
      ${CAMPO('')}
      ${choca ? '' : `<fieldset><legend>¿Qué pueden ver los demás?</legend>${llave('v-nivel', 'Mi nivel de inglés', 'Por ejemplo, B1', false)}${llave('v-racha', 'Mi racha de días', 'Cuántos días seguidos practicas', false)}</fieldset>`}
      <button class="b">Listo</button></form><p class="nota">Lo puedes cambiar después en Perfil. <a href="#privacidad">Privacidad</a></p>`;
    const listo = q('form .b:not(.claro)', d), nombre = campoNombre(d, (v) => { listo.disabled = !v; });
    d.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { mia = b.dataset.a; d.querySelectorAll('[data-a]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
    d.oncancel = (ev) => ev.preventDefault();
    q('.nota a', d).onclick = () => d.close();
    q('form', d).onsubmit = async (ev) => {
      ev.preventDefault(); const n = nombre(); if (!n) return; const av = q('.dice-n', d); listo.disabled = true; av.className = 'dice-n'; av.textContent = 'Un momento…';
      const mal = await registra(choca ? { nombre: n } : { nombre: n, avatar: mia, nivel: q('#v-nivel', d).checked, racha: q('#v-racha', d).checked });
      listo.disabled = false; if (mal) { av.textContent = mal; av.classList.add('mal'); return; } d.close(); repinta();
    };
    d.onclose = () => { d.remove(); dialogo = null; };
    document.body.append(d); d.showModal(); (q('[data-a][aria-pressed=true]', d) || q('#nombre', d)).focus();
  }

  /* ---------- Perfil ---------- */
  function yo() {
    const p = prog(), f = p.perfil, nivel = Pub.nivelIngles(p), racha = P.racha(p), seg = p.seguidas[0];
    pantalla(`<section class="ancho yo">${atras('#inicio')}
      <div class="quien">${retrato(f, 132)}<div><h1>${f.nombre || 'Tu perfil'}</h1><p>${nivel ? `Nivel ${nivel} aproximado` : 'Aún sin nivel de inglés'}. ${racha} ${racha === 1 ? 'día seguido' : 'días seguidos'}.</p></div></div>
      <div class="datos"><div class="dato"><b>${Pt.texto(Pt.saldo(p))}</b><span>puntos para gastar</span></div><div class="dato"><b>${Pt.texto(Pt.ganados(p))}</b><span>puntos ganados en total</span></div><div class="dato"><b>${seg}</b><span>${seg === 1 ? 'acierto seguido' : 'aciertos seguidos'}${seg ? `: +${Math.min(seg, Pt.TOPE)}% de puntos` : ''}</span></div></div>
      <div class="fila"><a class="b" href="#tienda">Cambiar mi figura</a><a class="b claro" href="#ranking">Ver ranking</a></div>
      <form class="cambia">${CAMPO(f.nombre || '')}<button class="b claro">Guardar nombre</button></form>
      <h2>Qué ven los demás</h2>
      ${llave('v-visible', 'Salir en el ranking', 'Tu nombre, tu figura y tus puntos', f.visible !== false)}${llave('v-nivel', 'Mostrar mi nivel de inglés', nivel ? `Ahora: ${nivel}` : 'Aparecerá cuando hagas un examen de nivel', f.nivel)}${llave('v-racha', 'Mostrar mi racha de días', racha ? `Ahora: ${racha}` : 'Empieza hoy', f.racha)}
      <h2>Cómo se ganan puntos</h2>
      <table class="tarifa"><caption class="oculto">Puntos por nivel de una lección</caption><thead><tr><th scope="col">Nota</th>${Object.keys(Pt.VALE).map((n) => `<th scope="col"><span class="chip n${n}">${n}</span></th>`).join('')}</tr></thead>
        <tbody>${[['80', 0.8], ['90', 0.9], ['100', 2]].map(([t, x]) => `<tr><th scope="row">${t}</th>${Object.values(Pt.VALE).map((v) => `<td>${Pt.texto(Math.round(v * x * 100))}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <ul class="reglas"><li>Es lo que da cada nivel completo de una lección. Con 100 vale el doble.</li><li>Cada acierto seguido suma 1%: con 30 seguidos, 1 punto pasa a 1.30. El máximo es 100%.</li><li>Los verbos, las palabras, las piezas, el slang y las conversaciones dan lo mismo. El examen final de un nivel vale por cinco.</li><li>Cada cosa da sus puntos una vez. Si mejoras tu nota, ganas la diferencia.</li></ul></section>`);
    const nombre = campoNombre(app), av = q('.dice-n');
    q('.cambia').onsubmit = async (ev) => { ev.preventDefault(); const n = nombre(); if (!n) return; av.textContent = 'Un momento…'; const mal = await registra({ nombre: n }); if (!av.isConnected) return; if (mal) { av.textContent = mal; av.classList.remove('si'); av.classList.add('mal'); } else { av.textContent = 'Guardado.'; q('.quien h1').textContent = n; } };
    for (const c of ['visible', 'nivel', 'racha']) q(`#v-${c}`).onchange = (ev) => { pon({ [c]: ev.target.checked }); Pub.publica(prog()).then((r) => { if (r === 'ocupado') { choca = true; pide(); } }); };
  }

  /* ---------- Tienda ---------- */
  function tienda(cual = 'a') {
    const p = prog(), [c, campo, , l] = COSAS.find((x) => x[0] === cual), puesto = p.perfil[campo] || { avatar: 'm0', marco: 'nada', fondo: 'celeste' }[campo], tengo = Pt.saldo(p);
    pantalla(`<section class="ancho tienda">${atras('#yo', 'Volver a tu perfil')}<div class="mostrador">${retrato(p.perfil, 116)}<div><h1>Tienda</h1><p class="tengo">${MONEDA}<b>${Pt.texto(tengo)}</b> puntos</p></div></div>
      <div class="par" role="group" aria-label="Qué ver">${COSAS.map(([k, , t]) => `<button data-c="${k}" aria-pressed="${k === c}">${t}</button>`).join('')}</div>
      <p class="aviso" role="status"></p>
      <div class="vitrina">${Object.entries(l).map(([id, [nombre, precio]]) => {
    const k = `${c}-${id}`, mio = Pt.tiene(p, k), usa = id === puesto, falta = precio * 100 - tengo, estado = usa ? 'En uso' : mio ? 'Usar' : `${MONEDA}${precio}`;
    return `<button data-id="${id}" class="${usa ? 'usa' : mio ? 'mio' : falta > 0 ? 'lejos' : ''}" aria-label="${nombre}: ${usa ? 'en uso' : mio ? 'usar' : `cuesta ${precio} puntos${falta > 0 ? `, te faltan ${Pt.texto(falta)}` : ''}`}">${retrato({ ...p.perfil, [campo]: id }, 84)}<b>${nombre}</b><span>${estado}</span></button>`;
  }).join('')}</div><p class="nota">Gastar puntos no te baja en el ranking.</p></section>`);
    app.querySelectorAll('.par button').forEach((b) => { b.onclick = () => { tienda(b.dataset.c); q(`[data-c=${b.dataset.c}]`).focus({ preventScroll: true }); }; });
    app.querySelectorAll('.vitrina button').forEach((b) => { b.onclick = () => toca(c, campo, b.dataset.id, l[b.dataset.id]); });
  }
  const dice = (t) => { q('.aviso').textContent = t; };
  function usa(c, campo, id, t) { const y = scrollY; pon({ [campo]: id }); tienda(c); scrollTo(0, y); dice(t); q(`[data-id="${id}"]`).focus({ preventScroll: true }); }
  function toca(c, campo, id, [nombre, precio]) {
    const p = prog(), k = `${c}-${id}`; if (Pt.tiene(p, k)) { usa(c, campo, id, `Ahora usas: ${nombre}.`); return; }
    const falta = precio * 100 - Pt.saldo(p); if (falta > 0) { Son.sonar('toc'); dice(`Para ${nombre} te faltan ${pts(falta)}.`); return; }
    const d = document.createElement('dialog'); d.className = 'invita compra'; d.setAttribute('aria-labelledby', 'com-t');
    d.innerHTML = `${retrato({ ...p.perfil, [campo]: id }, 132)}<h2 id="com-t">¿Canjear ${nombre}?</h2><p>Cuesta ${precio} puntos. Te quedan ${Pt.texto(Pt.saldo(p) - precio * 100)}.</p><button class="b" id="si">Canjear</button><button class="b claro" id="no">Ahora no</button>`;
    d.onclose = () => d.remove(); q('#no', d).onclick = () => d.close();
    q('#si', d).onclick = () => { d.close(); if (!Pt.comprar(prog(), k)) return; usa(c, campo, id, `${nombre} ya es tuyo.`); Son.sonar('fin'); const x = q('.mostrador .av'); if (x) chispas(x, 34); };
    document.body.append(d); d.showModal();
  }

  /* ---------- Ranking ---------- */
  async function ranking(otra) {
    const p = prog(), f = p.perfil;
    pantalla(`<section class="ancho rank">${atras('#inicio')}<h1>Ranking</h1><p>Los que más puntos han ganado.</p><div class="lista" aria-busy="true"><p class="vacio">Cargando…</p></div></section>`);
    const lugar = q('.lista'); let r; if (Nube.disponible) await Pub.publica(p);
    try { r = await Pub.tabla(p); } catch { r = null; } if (!lugar.isConnected) return;
    lugar.removeAttribute('aria-busy');
    if (!r) { lugar.innerHTML = '<p class="vacio">No pudimos cargar el ranking. Tus puntos están guardados.</p><button class="b claro" id="re">Intentar otra vez</button>'; q('#re').onclick = () => ranking(true); return; }
    // Lo que llega de otros se revisa otra vez: el nombre pasa por el filtro y lo demás solo vale si existe.
    const fila = (x, i) => { const n = !revisa(String(x.nombre)) ? x.nombre : 'Jugador', dias = Pub.rachaViva(x), niv = /^[ABC][0-2]$/.test(x.nivel) ? x.nivel : ''; return `<li class="${x.yo ? 'mia' : ''}${i < 3 ? ` top t${i + 1}` : ''}"><b class="pu">${i + 1}</b>${retrato(x, i < 3 ? 60 : 48)}<span class="nom"><b>${n}${x.yo ? ' <small>(tú)</small>' : ''}</b><span>${niv ? `<span class="chip n${niv}" title="Nivel aproximado, no oficial">${niv}</span>` : ''}${dias > 0 ? `<em>${+dias} ${dias === 1 ? 'día' : 'días'} de racha</em>` : ''}</span></span><b class="pt">${Pt.texto(+x.puntos || 0)}${MONEDA}</b></li>`; };
    lugar.innerHTML = `${r.puesto && f.visible !== false ? `<p class="puesto">Vas en el puesto <b>${r.puesto}</b> con ${pts(Pt.ganados(p))}.</p>` : f.visible === false ? '<p class="puesto">No sales en el ranking. Puedes activarlo en <a href="#yo">tu perfil</a>.</p>' : ''}
      ${r.l.length ? `<ol>${r.l.map(fila).join('')}</ol>` : '<p class="vacio">Todavía no hay nadie. Completa una lección y sé la primera persona.</p>'}
      <p class="nota">El nivel es aproximado, no oficial. Cada persona decide si muestra su nivel y su racha.</p>`;
  }

  /* ---------- Monedas ---------- */
  // Lo ganado sale de la nota, una moneda por punto, y vuela al saldo, que sube al recibir cada una.
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), MUCHAS = 24;
  let capa = null, calla = () => {};
  function corta() { if (!capa) return; capa.remove(); capa = null; calla(); falta = 0; arriba(); }
  function vuela(gana) {
    corta(); const chip = document.getElementById('ficha'), nota = q('.nota-m'); if (gana <= 0 || chip.hidden || !nota) { arriba(); return; }
    const n = Math.min(MUCHAS, Math.max(1, Math.round(gana / 100))), c = nota.getBoundingClientRect(), m = q('.mon', chip).getBoundingClientRect();
    // Junto a la nota; si no hay lugar al lado, encima de ella.
    const lado = innerWidth - c.right > 150, ox = lado ? c.right + Math.min(110, (innerWidth - c.right) / 2) : c.left + c.width / 2, oy = c.top + c.height / 2, tx = m.left + m.width / 2, ty = m.top + m.height / 2;
    const mia = capa = document.createElement('div'); mia.className = 'monedas'; mia.innerHTML = `<b style="left:${ox}px;top:${oy}px" role="status">+${Pt.texto(gana)}<span class="oculto"> puntos</span></b>`; document.body.append(mia);
    falta = gana; arriba();
    const llega = (i) => { if (capa !== mia) return; falta = i + 1 === n ? 0 : Math.round(gana * (1 - (i + 1) / n)); saldoYa(); };
    const paso = Math.min(110, 1300 / n), SALE = 700, VUELO = 620, espera = 650, dura = (i) => 320 + espera + i * paso + VUELO;
    calla = Son.monedas(Array.from({ length: n }, (_, i) => (SALE + dura(i)) / 1000));
    if (quieto.matches) for (let i = 0; i < n; i++) setTimeout(llega, SALE + dura(i), i);
    else {
      q('b', mia).animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.5)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1.12)', offset: 0.7 }, { opacity: 1, transform: 'translate(-50%,-50%)' }], { duration: 380, delay: SALE, easing: 'ease-out', fill: 'both' });
      for (let i = 0; i < n; i++) {
        const e = document.createElement('i'); e.innerHTML = MONEDA; mia.append(e);
        const a = -Math.PI / 2 + (i / n) * 6.283, r = lado ? 58 + (i % 2) * 16 : 74 + (i % 2) * 14, x = ox + Math.cos(a) * r, y = oy + Math.sin(a) * r * 0.8, t = dura(i), en = (ms) => ms / t;
        const pon = (px, py, s, g) => `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) scale(${s}) rotateY(${g}deg)`, cx = (x + tx) / 2 - 60, cy = Math.max(y, ty) + 30 - (i % 3) * 30; // vuela en curva
        const curva = Array.from({ length: 9 }, (_, k) => { const u = ((k + 1) / 9) ** 1.6, w = 1 - u; return { offset: Math.min(1, en(t - VUELO + (VUELO * (k + 1)) / 9)), opacity: 1, transform: pon(w * w * x + 2 * w * u * cx + u * u * tx, w * w * y + 2 * w * u * cy + u * u * ty, 1 - u * 0.4, 360 * u) }; });
        const anim = e.animate([{ offset: 0, opacity: 0, transform: pon(ox, oy, 0.2, 0) }, { offset: en(230), opacity: 1, transform: pon(x, y - 8, 1.15, 0) }, { offset: en(320), opacity: 1, transform: pon(x, y, 1, 0) }, { offset: en(t - VUELO), opacity: 1, transform: pon(x, y, 1, 0) }, ...curva], { duration: t, delay: SALE, fill: 'both' });
        anim.onfinish = () => { e.remove(); llega(i); };
      }
      q('b', mia).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: SALE + dura(n - 1), fill: 'forwards' });
    }
    setTimeout(() => { if (capa === mia) corta(); }, SALE + dura(n - 1) + 900);
  }
  const inicio = () => (prog().perfil.nombre ? `<section class="juego"><a href="#ranking"><img src="figuras/chicas/award.webp" alt=""><span><b>Ranking</b>${Pt.texto(Pt.ganados(prog()))} puntos ganados</span></a><a href="#tienda"><img src="figuras/chicas/gift.webp" alt=""><span><b>Tienda</b>Figuras, marcos y fondos</span></a></section>` : '');
  return {
    arriba, pide, vuela, corta, inicio, choco: () => { choca = true; pide(); },
    ruta: (h) => { const f = { yo, ranking: () => ranking(), tienda: () => tienda() }[h]; if (f) f(); return !!f; },
  };
}
