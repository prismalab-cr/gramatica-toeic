// Pantallas de la cuenta y de privacidad.
import * as Nube from './nube.js';

const campo = (id, texto, tipo, extra) => `<label for="${id}">${texto}</label><input id="${id}" type="${tipo}" required ${extra}>`;
const CORREO = campo('correo', 'Correo', 'email', 'autocomplete="email" inputmode="email"');
const clave = (nueva) => campo('clave', nueva ? 'Contraseña (8 letras o más)' : 'Contraseña', 'password', nueva ? 'autocomplete="new-password" minlength="8"' : 'autocomplete="current-password"');
const GOOGLE = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const limpio = (s) => s.replace(/[<>&"]/g, '');

const alInicio = () => { if (Nube.estado().modo === 'dentro') location.hash = 'inicio'; };

export function cuenta(app, pantalla, modo = 'crear') {
  const e = Nube.estado(), otra = (m) => cuenta(app, pantalla, m), q = (s) => app.querySelector(s);
  const dice = (t, mal) => { const a = q('#aviso'); if (a) { a.textContent = t; a.classList.toggle('mal', !!mal); } };
  // Hace algo que tarda: bloquea los botones, y si falla lo explica.
  const hacer = async (f) => {
    const b = [...app.querySelectorAll('.cuenta button')]; b.forEach((x) => { x.disabled = true; }); dice('Un momento…');
    try { await f(); } catch (x) { dice(Nube.mensaje(x), true); } finally { b.forEach((x) => { x.disabled = false; }); }
  };
  const marco = (dentro) => pantalla(`<section class="cuenta">${dentro}<p id="aviso" role="status"></p></section>`);

  if (e.modo === 'dentro') {
    const G = { si: 'Tu progreso está guardado.', guardando: 'Guardando…', error: 'Sin conexión. Se guardará cuando vuelva.' };
    marco(`<h1>Tu cuenta</h1><p class="gordo">${limpio(e.correo)}</p><p>${G[e.guardado] || ''}</p>
      ${e.porPasar ? '<div class="pasar"><p><b>Tienes progreso de invitado en este dispositivo.</b> Puedes pasarlo a esta cuenta. Solo se puede hacer una vez.</p><button class="b" id="pasa">Transferir progreso</button></div>' : ''}
      <div class="fila"><a class="b" href="#inicio">Practicar</a><button class="b claro" id="salir">Salir</button></div>
      <button class="enlace" id="borra">Borrar mi cuenta</button>
      <form hidden><p>Se borran tu correo, tu nombre y todo tu progreso. No se puede deshacer. ${e.google ? 'Confirma con tu cuenta de Google.' : 'Escribe tu contraseña para confirmar.'}</p>${e.google ? '' : clave()}<button class="b peligro">Borrar para siempre</button></form>`);
    if (q('#pasa')) q('#pasa').onclick = () => ofrece();
    q('#salir').onclick = () => hacer(Nube.salir);
    q('#borra').onclick = () => { q('form').hidden = false; q('#clave, .peligro').focus(); q('#borra').hidden = true; };
    q('form').onsubmit = (ev) => { ev.preventDefault(); hacer(async () => { await Nube.borrar(q('#clave')?.value); dice('Tu cuenta se borró.'); }); };
    return;
  }
  if (e.modo === 'sin-verificar') {
    marco(`<h1>Revisa tu correo</h1><p>Enviamos un enlace a <b>${limpio(e.correo)}</b>. Ábrelo para confirmar que es tuyo. Si no lo ves, mira en correo no deseado.</p>
      <div class="fila"><button class="b" id="ya">Ya lo abrí</button><button class="b claro" id="otro">Enviar otra vez</button></div><button class="enlace" id="cambia">Usar otro correo</button>`);
    q('#ya').onclick = () => hacer(async () => { if (!await Nube.revisar()) dice('Todavía no aparece confirmado. Abre el enlace del correo.', true); });
    q('#otro').onclick = () => hacer(async () => { await Nube.reenviar(); dice('Enviado. Puede tardar un par de minutos.'); });
    q('#cambia').onclick = () => hacer(Nube.salir);
    return;
  }
  const inv = e.invitado, pasa = inv && e.avance;
  const T = { crear: inv ? ['Estás como invitado', `Tu progreso está solo en este dispositivo.${pasa ? ' Puedes transferirlo una vez, a una sola cuenta.' : ' Con una cuenta lo sigues en cualquier otro.'}`, 'Crear cuenta'] : ['Crea tu cuenta', 'Tu progreso se guarda y lo sigues en cualquier dispositivo.', 'Crear cuenta'], entrar: ['Entra a tu cuenta', '', 'Entrar'], olvide: ['Cambia tu contraseña', 'Te enviamos un enlace al correo.', 'Enviar enlace'] }[modo];
  marco(`<h1>${T[0]}</h1>${T[1] ? `<p>${T[1]}</p>` : ''}
    ${modo === 'olvide' ? '' : `<button type="button" class="b claro google">${GOOGLE}${pasa ? 'Transferir mi progreso a Google' : 'Continuar con Google'}</button><p class="o">o con tu correo</p><div class="par"><button type="button" data-m="crear" aria-pressed="${modo === 'crear'}">Crear cuenta</button><button type="button" data-m="entrar" aria-pressed="${modo === 'entrar'}">Entrar</button></div>`}
    <form>${CORREO}${modo === 'olvide' ? '' : clave(modo === 'crear')}<button class="b">${T[2]}</button></form>
    ${modo === 'crear' ? '' : `<button class="enlace" data-m="${modo === 'olvide' ? 'entrar' : 'olvide'}">${modo === 'olvide' ? 'Volver' : 'Olvidé mi contraseña'}</button>`}${modo === 'olvide' ? '' : '<p class="nota">Al crear tu cuenta aceptas el <a href="#privacidad">aviso de privacidad</a>.</p>'}`);
  if (modo !== 'olvide') q('.google').onclick = () => hacer(async () => { await Nube.entrarGoogle(); alInicio(); });
  app.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { const c = q('#correo').value; otra(b.dataset.m); q('#correo').value = c; }; });
  q('form').onsubmit = (ev) => {
    ev.preventDefault(); const c = q('#correo').value.trim(), k = q('#clave')?.value;
    hacer(async () => {
      if (modo === 'olvide') { await Nube.olvide(c); dice('Si ese correo tiene cuenta, el enlace ya va en camino.'); return; }
      await (modo === 'crear' ? Nube.crear : Nube.entrar)(c, k); alInicio();
    });
  };
  Nube.cargar().catch(() => dice('No hay conexión. Inténtalo otra vez.', true));
}

// Pregunta si se pasa el progreso de invitado a la cuenta que se acaba de abrir.
export function ofrece() {
  if (document.querySelector('#pasar')) return;
  const d = document.createElement('dialog'), q = (s) => d.querySelector(s); d.id = 'pasar'; d.className = 'invita'; d.setAttribute('aria-labelledby', 'pasar-t');
  d.innerHTML = `<h2 id="pasar-t">¿Transferir tu progreso de invitado?</h2><p>Pasa a <b>${limpio(Nube.estado().correo)}</b>. Solo se puede hacer una vez y a una sola cuenta. Si esta cuenta ya tenía avance, se juntan y queda tu mejor resultado.</p>
    <button class="b" id="si">Transferir a esta cuenta</button><button class="b claro" id="no">Ahora no</button><p class="nota">Si eliges Ahora no, lo encuentras después en Tu cuenta.</p>`;
  d.onclose = () => d.remove(); q('#no').onclick = () => d.close();
  q('#si').onclick = async () => {
    q('#si').disabled = q('#no').disabled = true; await Nube.transferir(); const bien = Nube.estado().guardado === 'si';
    d.innerHTML = `<h2 id="pasar-t">Progreso transferido</h2><p>${bien ? 'Ya está guardado en tu cuenta.' : 'Ya está en tu cuenta en este dispositivo. Se subirá cuando vuelva la conexión.'}</p><button class="b">Seguir</button>`;
    q('.b').onclick = () => d.close();
  };
  document.body.append(d); d.showModal();
}

// La puerta: mientras no se entra ni se sigue como invitado, tapa la página con una ventana que no se puede cerrar.
let ventana;
export function puerta(cerrada, seguir) {
  if (!cerrada) { const v = ventana; ventana = null; v?.close(); return; }
  if (ventana) return;
  const d = ventana = document.createElement('dialog'), q = (s) => d.querySelector(s); d.className = 'invita'; d.setAttribute('aria-labelledby', 'invita-t'); d.setAttribute('closedby', 'none');
  d.innerHTML = `<h2 id="invita-t">Empieza a practicar</h2><p>Es gratis. Con una cuenta sigues tu progreso en cualquier dispositivo.</p>
    <button class="b claro google">${GOOGLE}Continuar con Google</button><a class="b" href="#cuenta">Usar mi correo</a><button class="b claro" id="sin">Entrar como invitado</button><p role="status"></p>
    <p class="nota">Como invitado, tu progreso queda solo en este dispositivo y tu nombre sale en el ranking. Al crear tu cuenta aceptas el <a href="#privacidad">aviso de privacidad</a>.</p>`;
  q('#sin').onclick = Nube.invitar;
  d.oncancel = (e) => e.preventDefault();
  d.onclose = () => { d.remove(); if (ventana === d) { ventana = null; seguir(); } }; // si el navegador la cierra igual, vuelve
  q('.google').onclick = async () => {
    const b = q('.google'); b.disabled = true; q('[role=status]').textContent = '';
    try { await Nube.entrarGoogle(); } catch (x) { q('[role=status]').textContent = Nube.mensaje(x); } finally { b.disabled = false; }
  };
  document.body.append(d); d.showModal();
}

export const privacidad = (pantalla) => pantalla(`<section class="cuenta"><h1>Privacidad</h1>
  <p><b>Qué guardamos:</b> tu correo, tu nombre de usuario y tu progreso, para que sigas en cualquier dispositivo. El progreso incluye tus aciertos y fallos y cuánto tardas en responder; con eso te recomendamos qué practicar. Si entras con Google, la cuenta incluye también tu nombre y tu foto; no los usamos.</p>
  <p><b>Qué es público:</b> tu nombre de usuario, tu figura y tus puntos salen en el ranking. Tu nivel de inglés y tu racha de días salen solo si los activas. En Perfil puedes cambiarlo, o quitarte del ranking, cuando quieras.</p>
  <p><b>En tu dispositivo:</b> queda una copia de tu progreso, que se borra al salir de la cuenta. Si practicas como invitado, tu progreso queda solo ahí; lo único que recibimos es lo que sale en el ranking, con un número al azar en vez de tu correo. No usamos publicidad ni rastreadores.</p>
  <p><b>Dónde:</b> en Firebase, un servicio de Google. Si creas una contraseña, la guarda Google cifrada y nosotros no la vemos.</p>
  <p><b>Quién lo ve:</b> tú y quien administra esta página. No vendemos ni compartimos tus datos.</p>
  <p><b>Borrar todo:</b> entra a tu cuenta y toca Borrar mi cuenta. Se elimina en el momento, también del ranking. Si eres invitado, apaga Salir en el ranking en tu Perfil.</p>
  <p><b>Menores de edad:</b> pide permiso a una persona adulta antes de crear una cuenta.</p>
  <a class="b claro" href="#inicio">Volver</a></section>`);
