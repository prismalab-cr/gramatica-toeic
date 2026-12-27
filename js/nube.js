// Cuenta y progreso en línea con Firebase. Para practicar hay que entrar; quien ya
// entró en este dispositivo puede seguir sin conexión y su avance se sube después.
import config from './firebase-config.js';
import { exportar, importar, nuevo, unir } from './progreso.js';

const SESION = 'gramatica-cuenta'; // "uid|rev": de quién es lo guardado aquí y qué versión en línea ya incluye
const lee = () => { try { return localStorage.getItem(SESION) || ''; } catch { return ''; } };
const anota = (v) => { try { if (v) localStorage.setItem(SESION, v); else localStorage.removeItem(SESION); } catch { /* sin almacenamiento */ } };

export const disponible = !!config.apiKey && /(^|\.)github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
let A, F, auth, db, listo, local = { leer: nuevo, poner() {}, ids: [] };
let guardado = '', pendiente = false, reloj, enCurso = null, borrando = false, cargado = false;
const oyentes = new Set(), avisa = () => { for (const f of oyentes) f(); };
export const alCambiar = (f) => { oyentes.add(f); };

const conGoogle = (u) => !!u?.providerData.some((p) => p.providerId === 'google.com');
// 'fuera', 'sin-verificar' o 'dentro'. guardado: '', 'si', 'guardando' o 'error'.
export const estado = () => { const u = auth?.currentUser; return { modo: !u ? 'fuera' : u.emailVerified ? 'dentro' : 'sin-verificar', correo: u?.email || '', google: conGoogle(u), guardado }; };

// Si aquí ya hubo sesión, no se hace esperar a Firebase (ni a la conexión) para practicar.
export const abierta = () => !disponible || (cargado ? estado().modo === 'dentro' : !!lee());

export function cargar() {
  listo ||= (async () => {
    const [{ initializeApp }, a, f] = await Promise.all([import('./vendor/firebase/firebase-app.js'), import('./vendor/firebase/firebase-auth.js'), import('./vendor/firebase/firebase-firestore-lite.js')]);
    A = a; F = f;
    const app = initializeApp(config); auth = A.getAuth(app); db = F.getFirestore(app); auth.languageCode = 'es';
    if (config.emulador) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8080); }
    await auth.authStateReady(); cargado = true;
    if (auth.currentUser && !auth.currentUser.emailVerified) revisar().catch(() => {}); // quizá ya abrió el enlace
    A.onAuthStateChanged(auth, (u) => { avisa(); if (u?.emailVerified) sincroniza(); });
  })();
  listo.catch(() => { listo = null; });
  return listo;
}

export function iniciar(l) {
  local = l;
  if (!disponible) return;
  cargar().catch(() => { if (lee()) { guardado = 'error'; avisa(); } });
  addEventListener('online', () => { if (pendiente || guardado === 'error') cargar().then(sincroniza).catch(() => {}); });
  addEventListener('visibilitychange', () => { if (document.hidden) { if (pendiente) sincroniza(); } else if (auth?.currentUser && !auth.currentUser.emailVerified) revisar().catch(() => {}); });
}

// Se llama con cada cambio del progreso; espera un momento para juntar varios.
export function cambio() {
  if (!lee() || borrando) return;
  pendiente = true; clearTimeout(reloj); reloj = setTimeout(sincroniza, 4000);
}

// Sube lo de aquí. Si otro dispositivo guardó algo desde la última vez, primero lo une.
export function sincroniza() {
  if (enCurso) return enCurso.then(() => (pendiente ? sincroniza() : undefined));
  const u = auth?.currentUser; if (!u?.emailVerified || borrando) return Promise.resolve();
  clearTimeout(reloj); pendiente = false; guardado = 'guardando'; avisa();
  enCurso = (async () => {
    const [dueno, r] = lee().split('|');
    if (dueno && dueno !== u.uid) local.poner(nuevo()); // lo de este dispositivo era de otra cuenta
    if (dueno !== u.uid) anota(`${u.uid}|0`); // desde ya es de esta cuenta, aunque falle la conexión
    const rev = dueno === u.uid ? +r || 0 : -1, ref = F.doc(db, 'progreso', u.uid);
    const [junto, nueva] = await F.runTransaction(db, async (t) => {
      const s = await t.get(ref), d = s.exists() ? s.data() : null, nube = d && importar(d.datos, local.ids);
      if (!d && rev > 0) await u.reload().catch((e) => { throw Object.assign(new Error(), { code: e.code }); }); // ya no está: si la cuenta se borró en otro dispositivo, no se vuelve a crear
      if (d && !nube) throw new Error('progreso ilegible'); // no se pisa algo que esta versión no entiende
      const m = nube && d.rev !== rev ? unir(local.leer(), nube) : local.leer(), n = (d?.rev || 0) + 1;
      t.set(ref, { datos: exportar(m), rev: n, al: F.serverTimestamp() });
      return [nube && d.rev !== rev ? m : null, n];
    });
    if (junto) local.poner(unir(local.leer(), junto));
    anota(`${u.uid}|${nueva}`); guardado = 'si';
  })().catch((e) => {
    if (/user-token-expired|user-not-found/.test(e?.code)) { anota(''); guardado = ''; local.poner(nuevo()); } else { guardado = 'error'; pendiente = true; }
  }).finally(() => { enCurso = null; avisa(); });
  return enCurso;
}

/* ---------- Entrar, salir y verificar ---------- */
const vuelta = () => ({ url: `${location.origin}${location.pathname}#entrar` });
export async function crear(correo, clave) { await cargar(); const { user } = await A.createUserWithEmailAndPassword(auth, correo, clave); await A.sendEmailVerification(user, vuelta()); avisa(); }
export async function entrar(correo, clave) { await cargar(); await A.signInWithEmailAndPassword(auth, correo, clave); await sincroniza(); }
// Si ya cargó, la ventana se abre sin esperas: así el navegador no la bloquea.
export async function entrarGoogle() { if (!auth) await cargar(); await A.signInWithPopup(auth, new A.GoogleAuthProvider()); avisa(); await sincroniza(); }
export const reenviar = () => A.sendEmailVerification(auth.currentUser, vuelta());
export async function olvide(correo) { await cargar(); await A.sendPasswordResetEmail(auth, correo, vuelta()); }
// Vuelve a preguntar si ya se abrió el enlace del correo.
export async function revisar() {
  const u = auth.currentUser; await u.reload(); if (!u.emailVerified) return false;
  await u.getIdToken(true); avisa(); await sincroniza(); return true;
}
// Al salir se guarda en línea y se limpia este dispositivo, por si es compartido.
export async function salir() {
  const { modo } = estado();
  if (modo === 'dentro') { await sincroniza(); if (guardado !== 'si' || pendiente) throw Object.assign(new Error(), { code: 'sin-guardar' }); }
  borrando = true; try { await A.signOut(auth); } finally { borrando = false; }
  anota(''); guardado = ''; if (modo === 'dentro') local.poner(nuevo()); avisa();
}
// Antes de borrar confirma quién es: con Google si entra así, o con su contraseña.
export async function borrar(clave) {
  const u = auth.currentUser;
  if (conGoogle(u)) await A.reauthenticateWithPopup(u, new A.GoogleAuthProvider());
  else await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, clave));
  await enCurso; clearTimeout(reloj); borrando = true;
  try { await F.deleteDoc(F.doc(db, 'progreso', u.uid)); await A.deleteUser(u); anota(''); guardado = ''; pendiente = false; local.poner(nuevo()); } finally { borrando = false; }
  avisa();
}

const ERRORES = {
  'auth/email-already-in-use': 'Ese correo ya tiene cuenta. Toca Entrar.', 'auth/invalid-email': 'Revisa el correo: parece incompleto.', 'auth/missing-email': 'Escribe tu correo.',
  'auth/weak-password': 'Usa una contraseña de 8 letras o más.', 'auth/password-does-not-meet-requirements': 'Esa contraseña es muy fácil. Prueba otra más larga.',
  'auth/invalid-credential': 'El correo o la contraseña no coinciden.', 'auth/wrong-password': 'La contraseña no coincide.', 'auth/user-not-found': 'El correo o la contraseña no coinciden.',
  'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos.', 'auth/network-request-failed': 'No hay conexión. Inténtalo otra vez.', 'auth/popup-closed-by-user': 'Se cerró la ventana de Google. Inténtalo otra vez.', 'auth/cancelled-popup-request': 'Se cerró la ventana de Google. Inténtalo otra vez.',
  'auth/popup-blocked': 'El navegador bloqueó la ventana de Google. Permite ventanas emergentes o usa tu correo.', 'auth/user-mismatch': 'Elige la misma cuenta de Google con la que entraste.',
  'sin-guardar': 'No pudimos guardar tu avance. Revisa tu conexión antes de salir.',
};
export const mensaje = (e) => ERRORES[e?.code] || 'Algo falló. Inténtalo otra vez.';
