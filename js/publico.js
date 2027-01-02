// Lo que ven los demás en el ranking: nombre, figura, puntos y, solo si la persona quiere, su nivel y su racha.
// Vive en jugadores/{uid}; nombres/{nombre en minúsculas} guarda de quién es cada nombre, para que no se repitan.
// Un invitado no tiene cuenta: para salir en el ranking se le da una identidad anónima, sin datos suyos.
import config from './firebase-config.js';
import * as Nube from './nube.js';
import * as P from './progreso.js';
import { ganados } from './puntos.js';
const TOPE_P = 1500000; // el máximo que aceptan las reglas de Firebase

const HECHO = 'gramatica-publico', SOLTAR = 'gramatica-soltar'; // lo último publicado ("uid|datos") y si hay que quitar al invitado que ya pasó a una cuenta
const lee = (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const deja = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch { /* sin almacenamiento */ } };

let anon, reloj, turno = Promise.resolve();
const invitado = () => {
  anon ||= (async () => {
    const [{ initializeApp }, A, F] = await Promise.all([import('./vendor/firebase/firebase-app.js'), import('./vendor/firebase/firebase-auth.js'), import('./vendor/firebase/firebase-firestore-lite.js')]);
    const app = initializeApp(config, 'invitado'), auth = A.getAuth(app), db = F.getFirestore(app);
    if (config.emulador) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8080); }
    await auth.authStateReady(); return { A, F, auth, db };
  })();
  anon.catch(() => { anon = null; }); return anon;
};
async function acceso() {
  const c = Nube.conexion(); if (c) return c;
  if (!Nube.estado().invitado) return null;
  const { A, F, auth, db } = await invitado(); if (!auth.currentUser) await A.signInAnonymously(auth);
  return { F, db, uid: auth.currentUser.uid };
}

// El nivel de inglés: el del examen de ubicación o, si no lo ha hecho, el que sugirió la web o el último examen final aprobado.
export function nivelIngles(p) {
  const l = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'], examen = p.toeic?.at(-1)?.[4]; if (l.includes(examen)) return examen;
  return l.findLast((n) => n === p.sugerido || P.aprobada(p, `examen-${n.toLowerCase()}`)) || '';
}
export function ficha(p) {
  const f = p.perfil, dias = Object.keys(p.dias).sort();
  return { nombre: f.nombre, clave: f.nombre.toLowerCase(), avatar: f.avatar || 'm0', marco: f.marco || 'nada', fondo: f.fondo || 'celeste', puntos: Math.min(ganados(p), TOPE_P), nivel: f.nivel ? nivelIngles(p) : '', racha: f.racha ? P.racha(p) : 0, dia: f.racha ? dias.at(-1) || '' : '' };
}

async function escribe({ F, db, uid }, d) {
  const yo = F.doc(db, 'jugadores', uid), nom = F.doc(db, 'nombres', d.clave);
  await F.runTransaction(db, async (t) => {
    const [a, n] = [await t.get(yo), await t.get(nom)];
    if (n.exists() && n.data().uid !== uid) throw Object.assign(new Error(), { code: 'ocupado' });
    if (!n.exists()) t.set(nom, { uid });
    if (a.exists() && a.data().clave !== d.clave) t.delete(F.doc(db, 'nombres', a.data().clave));
    t.set(yo, d);
  });
}
async function quita({ F, db, uid }) {
  const yo = F.doc(db, 'jugadores', uid);
  await F.runTransaction(db, async (t) => { const a = await t.get(yo); if (a.exists()) { t.delete(yo); t.delete(F.doc(db, 'nombres', a.data().clave)); } });
}
// Quita al invitado que pasó a ser una cuenta, para que su nombre quede libre y no salga dos veces.
async function limpia() {
  if (!lee(SOLTAR) || Nube.estado().invitado) return;
  const { A, F, auth, db } = await invitado(), u = auth.currentUser; if (u) { await quita({ F, db, uid: u.uid }); await A.deleteUser(u).catch(() => A.signOut(auth)); } deja(SOLTAR, '');
}

// Publica si algo cambió. Devuelve 'si', 'ocupado' (el nombre es de otra persona) o 'error'.
export function publica(p) {
  clearTimeout(reloj);
  turno = turno.then(async () => {
    if (!Nube.disponible || !p.perfil.nombre) return '';
    try {
      const hecho = lee(HECHO); if (!p.perfil.visible && !hecho) return '';
      const c = await acceso(); if (!c) return ''; await limpia();
      if (!p.perfil.visible) { await quita(c); deja(HECHO, ''); return ''; }
      const d = ficha(p), va = `${c.uid}|${JSON.stringify(d)}`; if (va === hecho) return 'si';
      await escribe(c, d); deja(HECHO, va); guardada = null; return 'si';
    } catch (e) { return e?.code === 'ocupado' ? 'ocupado' : 'error'; }
  });
  return turno;
}
// Tras un cambio espera un poco, para juntar varios en una sola escritura.
export function pronto(leer, alChocar) { clearTimeout(reloj); reloj = setTimeout(async () => { if (await publica(leer()) === 'ocupado') alChocar(); }, 5000); }
export const suelta = () => deja(SOLTAR, '1');
// Al borrar la cuenta, también sale del ranking.
export async function despide() { clearTimeout(reloj); await turno; const c = Nube.conexion(); if (c) await quita(c).catch((e) => { if (e?.code !== 'permission-denied') throw e; }); deja(HECHO, ''); } // sin permiso es que el ranking no está activado: no hay nada que quitar

// Los 50 primeros y el puesto propio. Se guarda dos minutos.
let guardada = null;
export async function tabla(p) {
  if (guardada && Date.now() - guardada.al < 12e4) return guardada;
  const c = await acceso(); if (!c) throw new Error('sin acceso'); const { F, db, uid } = c, todos = F.collection(db, 'jugadores');
  const l = (await F.getDocs(F.query(todos, F.orderBy('puntos', 'desc'), F.limit(50)))).docs.map((s) => ({ ...s.data(), yo: s.id === uid }));
  let puesto = l.findIndex((x) => x.yo) + 1;
  if (!puesto && p.perfil.visible) puesto = (await F.getCount(F.query(todos, F.where('puntos', '>', ganados(p))))).data().count + 1;
  return (guardada = { l, puesto, al: Date.now() });
}
// La racha publicada solo vale si practicó hoy o ayer (con un día de margen por la hora de cada país).
export const rachaViva = (x, hoy = P.fecha()) => (x.dia >= P.masDias(hoy, -2) ? x.racha : 0);
