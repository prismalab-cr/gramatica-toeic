// Tablero 3D: cada tipo de palabra es una pieza y cada espacio un hueco.
// Es adorno con significado: si no hay WebGL, la página funciona igual.
import * as T from './vendor/three.module.min.js';

const COLOR = { n: '#1f4fd8', v: '#e0402a', j: '#ff7fb5', r: '#0c7a5c' };
const NOMBRE = { n: 'noun', v: 'verb', j: 'adjective', r: 'adverb' };
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const TODOS = ['n', 'v', 'j', 'r'];

function puntos(tipo, R) {
  const p = [];
  if (tipo === 'n') return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new T.Vector2(x * R * 0.82, y * R * 0.82));
  if (tipo === 'v') for (let i = 0; i < 48; i++) p.push([i / 48, R * 0.95]);
  if (tipo === 'j') for (let i = 0; i < 3; i++) p.push([i / 3 + 0.25, R * 1.22]);
  if (tipo === 'r') for (let i = 0; i < 10; i++) p.push([i / 10 + 0.25, i % 2 ? R * 0.62 : R * 1.2]);
  return p.map(([a, r]) => new T.Vector2(Math.cos(a * 2 * Math.PI) * r, Math.sin(a * 2 * Math.PI) * r - (tipo === 'j' ? R * 0.22 : 0)));
}

function placa(w, h, r) {
  const s = new T.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

// Un texto largo va en dos renglones lo más parejos posible, para que se lea completo.
function enDos(t) {
  if (t.length <= 18 || !t.includes(' ')) return [t];
  const w = t.split(' '); let mejor = [t], n = Infinity;
  for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], m = Math.max(l[0].length, l[1].length); if (m < n) { n = m; mejor = l; } }
  return mejor;
}
function letrero(texto, w, h, px, tinta = '#0d1b33') {
  const c = document.createElement('canvas');
  c.width = w * 128; c.height = h * 128;
  const g = c.getContext('2d');
  g.fillStyle = tinta; g.font = `600 ${px}px Lexend, system-ui, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const l = enDos(texto), ancho = () => Math.max(...l.map((x) => g.measureText(x).width));
  while (ancho() > c.width * 0.94 && px > 12) { px -= 2; g.font = `600 ${px}px Lexend, system-ui, sans-serif`; }
  l.forEach((x, i) => g.fillText(x, c.width / 2, c.height / 2 + px * (0.05 + (i - (l.length - 1) / 2) * 1.08)));
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
}

const suave = (k) => 1 - (1 - k) ** 3;
const cae = (k) => k * k;
const rebote = (k) => {
  const n = 7.5625, d = 2.75;
  if (k < 1 / d) return n * k * k;
  if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75;
  if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375;
  return n * (k -= 2.625 / d) * k + 0.984375;
};
const FIESTA = ['#1f4fd8', '#e0402a', '#ff7fb5', '#0c7a5c', '#ffffff', '#5b2a86'];

// Calidad según lo que aguanta el equipo: [puntos por píxel, sombra, se mueve también en reposo].
// Empieza arriba y baja sola si los cuadros tardan. Sin tarjeta gráfica empieza en la penúltima.
const CALIDAD = [[1.75, 1024, true], [1, 512, true], [1, 512, false], [1, 0, false]], GUARDA = 'gramatica-3d';
export function sinTarjeta() {
  try {
    const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
    g.getExtension('WEBGL_lose_context')?.loseContext(); return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
  } catch { return false; }
}

export class Tablero {
  constructor() {
    const floja = sinTarjeta(); let n = floja ? 2 : 0;
    try { n = Math.max(n, Math.min(+sessionStorage.getItem(GUARDA) || 0, CALIDAD.length - 1)); } catch { /* sin almacenamiento */ }
    this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true;
    this.r.domElement.setAttribute('aria-hidden', 'true');
    this.r.domElement.addEventListener('click', (e) => this.tocar(e));
    this.cam = new T.PerspectiveCamera(28, 1, 0.1, 100);
    this.escena = new T.Scene();
    this.escena.add(new T.HemisphereLight('#ffffff', '#9cc4ff', 2));
    const sol = new T.DirectionalLight('#ffffff', 2.6);
    sol.position.set(-5, 5, 11); sol.castShadow = true;
    sol.shadow.radius = 5; this.sol = sol;
    Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
    this.escena.add(sol);
    const piso = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: 0.22 }));
    piso.receiveShadow = true; this.escena.add(piso);
    this.tweens = new Set(); this.turno = 0; this.visible = true; this.zoom = 1; this.reloj = 0;
    this.calidad(n);
    this.sonar = () => {}; this.puntero = [0, 0];
    addEventListener('pointermove', (e) => { this.puntero = [e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5]; }, { passive: true });
    this.ro = new ResizeObserver(() => this.medir());
    document.addEventListener('visibilitychange', () => this.pedir());
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.pedir(); });
  }

  calidad(n) {
    const [puntos, sombra] = CALIDAD[n]; this.nivel = n; this.lento = 0; this.cuenta = 0;
    this.r.setPixelRatio(Math.min(devicePixelRatio, puntos));
    this.sol.castShadow = sombra > 0; this.sol.shadow.mapSize.set(sombra || 1, sombra || 1); this.sol.shadow.map?.dispose(); this.sol.shadow.map = null;
  }
  // Con 14 cuadros de promedio lento, baja un escalón y lo recuerda mientras dure la visita.
  vigila(ms) {
    if (ms > 400 || ++this.cuenta < 6) return; // los primeros cuadros preparan la escena
    this.lento += ((ms > 23 ? 1 : 0) - this.lento) / 14;
    if (this.lento < 0.6 || this.nivel === CALIDAD.length - 1) return;
    this.calidad(this.nivel + 1); try { sessionStorage.setItem(GUARDA, this.nivel); } catch { /* sin almacenamiento */ }
  }

  limpiar() {
    this.turno++; this.tweens.clear(); this.alTocar = null; this.tapa = null; this.hueco = null;
    this.g?.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    this.g?.removeFromParent();
    this.g = new T.Group(); this.escena.add(this.g); this.piezas = {}; this.flotan = new Set(); this.zoom = 1; this.sigue = false; this.lados = null; this.palabra = null;
  }

  montar(lugar) {
    if (this.lugar !== lugar) {
      this.ro.disconnect(); this.io.disconnect();
      lugar.append(this.r.domElement); this.lugar = lugar;
      this.ro.observe(lugar); this.io.observe(lugar);
    }
    this.medir();
  }

  tabla(w, h, huecos) {
    const s = placa(w, h, 0.5);
    for (const [tipo, x, y] of huecos) s.holes.push(new T.Path(puntos(tipo, 0.8).map((p) => p.add(new T.Vector2(x, y))).reverse()));
    const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.6, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 16 }),
      new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6 }));
    m.position.z = 0.06; m.castShadow = m.receiveShadow = true;
    const fondo = new T.Mesh(new T.PlaneGeometry(w - 0.6, h - 0.6), new T.MeshBasicMaterial({ color: '#1b3157' }));
    fondo.position.z = 0.03;
    this.g.add(m, fondo);
  }

  pieza(tipo, x, y, z) {
    const cuerpo = new T.Mesh(new T.ExtrudeGeometry(new T.Shape(puntos(tipo, 0.68)), { depth: 0.95, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }),
      new T.MeshStandardMaterial({ color: COLOR[tipo], roughness: 0.38 }));
    cuerpo.castShadow = cuerpo.receiveShadow = true;
    // El grupo se mueve entre lugares; el cuerpo flota dentro del grupo.
    const m = new T.Group(); m.add(cuerpo);
    m.position.set(x, y, z); m.userData.casa = [x, y, z]; m.userData.fase = x * 1.7;
    this.g.add(m); this.piezas[tipo] = m;
    return m;
  }

  // Portada: las cuatro piezas entran y salen de su hueco.
  portada(lugar) {
    this.limpiar(); this.caja = [7.5, 7.4]; this.dir = [0.18, -0.5, 0.85]; this.cy = 0;
    const sitio = { n: [-1.5, 1.75], v: [1.5, 1.75], j: [-1.5, -1.15], r: [1.5, -1.15] };
    this.tabla(6.1, 6.1, TODOS.map((t) => [t, ...sitio[t]]));
    for (const t of TODOS) {
      const [x, y] = sitio[t];
      const l = letrero(NOMBRE[t], 2.6, 0.55, 46);
      l.position.set(x, y - 1.33, 0.73); this.g.add(l);
      const m = this.pieza(t, x, y, t === 'r' ? 1.9 : 0.1);
      if (!quieto.matches && t !== 'r') { m.position.z = 7; this.espera(150 + TODOS.indexOf(t) * 160).then(() => this.mover(m, { z: 0.1 }, 750, rebote)); }
    }
    this.piezas.r.rotation.set(0.25, -0.2, 0.3); this.flotan.add(this.piezas.r);
    this.sigue = true;
    this.montar(lugar);
    if (!quieto.matches) this.ciclo(this.turno);
  }

  async ciclo(turno) {
    const orden = ['r', 'n', 'j', 'v'];
    for (let i = 0; turno === this.turno; i++) {
      const baja = this.piezas[orden[i % 4]], sube = this.piezas[orden[(i + 1) % 4]];
      await this.espera(i ? (this.nivel > 1 ? 2400 : 700) : 1500);
      if (turno !== this.turno) return;
      this.flotan.delete(baja);
      await this.mover(baja, { z: 0.1, rx: 0, ry: 0, rz: 0 }, 650, rebote);
      if (turno !== this.turno) return;
      await this.mover(sube, { z: 1.9, rx: 0.25, ry: i % 2 ? -0.2 : 0.2, rz: 0.3 + Math.PI * 2 * (sube === this.piezas.v ? 0 : 1) }, 800);
      sube.rotation.z = 0.3; this.flotan.add(sube);
    }
  }

  // Identificar: cuatro huecos y las piezas flotando encima. Se pueden tocar.
  identificar(lugar, alTocar) {
    this.limpiar(); this.caja = [12.2, 4.6]; this.dir = [0, -0.6, 0.8]; this.cy = 0.35;
    const x = { n: -3.6, v: -1.2, j: 1.2, r: 3.6 };
    this.tabla(9.8, 2.7, TODOS.map((t) => [t, x[t], 0]));
    for (const t of TODOS) { const m = this.pieza(t, x[t], 0, 1.9); m.rotation.set(0.2, 0, 0.15); this.entrar(m, TODOS.indexOf(t)); }
    this.alTocar = alTocar;
    this.montar(lugar);
  }

  tocar(e) {
    if (!this.alTocar) return;
    const c = this.r.domElement.getBoundingClientRect(), ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2(((e.clientX - c.left) / c.width) * 2 - 1, 1 - ((e.clientY - c.top) / c.height) * 2), this.cam);
    const [h] = ray.intersectObjects(Object.values(this.piezas), true);
    const t = h && TODOS.find((k) => this.piezas[k] === h.object.parent);
    if (t) this.alTocar(t);
  }

  async encajar(buena, elegida) {
    this.alTocar = null;
    const turno = this.turno, p = this.piezas[elegida];
    if (elegida !== buena) {
      this.sonar('mal');
      for (const rz of [0.6, -0.4, 0.15]) { await this.mover(p, { rz }, 110); if (turno !== this.turno) return; }
    }
    this.flotan.delete(this.piezas[buena]);
    await this.mover(this.piezas[buena], { z: 0.1, rx: 0, rz: 0 }, 420, cae);
    if (turno === this.turno) this.celebrar(this.piezas[buena], elegida === buena);
  }

  // Marcar la oración: la pieza elegida salta; al revisar, entran las que están bien.
  salta(t) {
    const m = this.piezas[t]; if (!m) return;
    this.flotan.delete(m); this.sonar('clic');
    this.mover(m, { z: 3, rz: 0.5 }, 150).then(() => this.mover(m, { z: 1.9, rz: 0.15 }, 260, rebote)).then(() => this.flotan.add(m));
  }

  async revisar(bien, mal) {
    this.alTocar = null; const turno = this.turno;
    for (const t of bien) {
      const m = this.piezas[t]; this.flotan.delete(m);
      await this.mover(m, { z: 0.1, rx: 0, rz: 0 }, 260, cae); if (turno !== this.turno) return;
      this.celebrar(m, !mal.length && t === bien.at(-1));
    }
    if (!mal.length) return;
    this.sonar('mal');
    await Promise.all(mal.map(async (t) => { for (const rz of [0.6, -0.4, 0.15]) { await this.mover(this.piezas[t], { rz }, 110); if (turno !== this.turno) return; } }));
  }

  // Ejercicio: el hueco empieza tapado para no regalar la respuesta.
  pregunta(lugar, tipo) {
    this.limpiar(); this.tipo = tipo; this.caja = [12, 3.9]; this.dir = [0, -0.62, 0.78]; this.cy = 0.1;
    this.tabla(3, 2.8, [[tipo, 0, 0]]);
    this.tapa = new T.Mesh(new T.BoxGeometry(2.1, 2.1, 0.16), new T.MeshStandardMaterial({ color: '#ffde3b', roughness: 0.5 }));
    this.tapa.position.z = 0.8; this.tapa.castShadow = true;
    const q = letrero('?', 1.6, 1.6, 150); q.position.z = 0.09; this.tapa.add(q); this.g.add(this.tapa);
    TODOS.forEach((t, i) => { this.entrar(this.pieza(t, [-4.5, -2.6, 2.6, 4.5][i], 0, 0.25), i); });
    this.montar(lugar);
  }

  async destapar() {
    const t = this.tapa; if (!t) return;
    this.tapa = null; this.sonar('vuela');
    await this.mover(t, { z: 2.6, y: 2.4, rx: -1.2, s: 0.01 }, 380);
    t.visible = false; this.pedir();
  }

  async respuesta(tipo, ok, confeti = true) {
    const turno = this.turno, p = this.piezas[tipo], [x, y, z] = p.userData.casa;
    await this.destapar();
    if (turno !== this.turno) return;
    this.flotan.delete(p);
    await this.mover(p, { x: 0, y: 0, z: 2.6, rz: ok ? Math.PI * 2 : 0 }, 480);
    p.rotation.z = 0;
    if (turno !== this.turno) return;
    if (ok) { await this.mover(p, { z: 0.1 }, 260, cae); if (turno === this.turno) this.celebrar(p, confeti); return; }
    await this.mover(p, { z: 0.82, rz: 0.35 }, 220, cae); // choca con el borde
    this.sonar('mal');
    if (turno !== this.turno) return;
    await this.mover(p, { x: x * 0.5, z: 2, rz: -0.5 }, 260);
    if (turno !== this.turno) return;
    return this.mover(p, { x, y, z, rz: 0 }, 320, cae).then(() => this.flotan.add(p));
  }

  // Cae desde arriba con rebote y se queda flotando.
  entrar(m, i) {
    if (quieto.matches) return;
    const z = m.position.z; m.position.z = 9;
    this.espera(60 + i * 90).then(() => this.mover(m, { z }, 620, rebote)).then(() => this.flotan.add(m));
  }

  // Encajó: golpe, estirón, acercamiento de cámara y confeti.
  celebrar(m, confeti) {
    this.sonar('toc');
    this.mover(m, { s: 1.14 }, 90).then(() => this.mover(m, { s: 1 }, 420, rebote));
    if (!confeti) return;
    this.sonar('bien'); this.confeti(m.position, 60);
    this.tween(700, (k) => { this.zoom = 1 - Math.sin(k * Math.PI) * 0.09; this.medir(true); });
  }

  confeti(p, n) {
    if (quieto.matches) return;
    const m = new T.InstancedMesh(new T.BoxGeometry(0.22, 0.13, 0.05), new T.MeshStandardMaterial({ roughness: 0.6 }), n), o = new T.Object3D(), c = new T.Color();
    const v = Array.from({ length: n }, () => { const a = Math.random() * 6.28, r = 1.5 + Math.random() * 3.6; return [Math.cos(a) * r, Math.sin(a) * r, 5 + Math.random() * 5, Math.random() * 9]; });
    v.forEach((_, i) => m.setColorAt(i, c.set(FIESTA[i % FIESTA.length])));
    m.frustumCulled = false; this.g.add(m);
    this.tween(1500, (k) => {
      const t = k * 1.5;
      v.forEach(([x, y, z, g], i) => {
        o.position.set(p.x + x * t, p.y + y * t, Math.max(0.05, 1 + z * t - 7 * t * t));
        o.rotation.set(g + t * 7, g * 2 + t * 5, g); o.scale.setScalar(k > 0.75 ? (1 - k) * 4 : 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    }).then(() => { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); m.dispose(); });
  }

  /* ---- Puente: bloques con palabras y un hueco entre ellos ---- */
  bloque(texto, color, tinta) {
    const w = Math.min(Math.max(Math.max(...enDos(texto).map((x) => x.length)) * 0.34 + 0.9, 1.7), 7.6), g = new T.Group();
    const m = new T.Mesh(new T.ExtrudeGeometry(placa(w, 1.6, 0.28), { depth: 0.7, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }), new T.MeshStandardMaterial({ color, roughness: 0.45 }));
    m.castShadow = m.receiveShadow = true;
    const l = letrero(texto, w, 1.4, 78, tinta); l.position.z = 0.78; m.add(l);
    g.add(m); g.userData.w = w; g.userData.fase = w; this.g.add(g);
    return g;
  }

  puente(lugar, antes, despues, palabra) {
    this.limpiar(); this.dir = [0, -0.5, 0.86]; this.cy = 0; this.buena = palabra;
    const izq = antes ? this.bloque(antes, '#ffffff') : null, der = despues ? this.bloque(despues, '#ffffff') : null;
    this.lados = { izq, der };
    const total = (izq?.userData.w || 0) + (der?.userData.w || 0) + Math.min(Math.max(palabra.length * 0.34 + 0.9, 3), 7) + 2.8;
    this.caja = [Math.max(total, 8), 4.4];
    this.hueco = this.bloque('?', '#ffde3b'); this.hueco.scale.set(1.5, 1, 0.35);
    this.acomodar(this.hueco.userData.w * 1.5, 0);
    [izq, this.hueco, der].filter(Boolean).forEach((m, i) => this.entrar(m, i));
    this.montar(lugar);
  }

  // Centra la fila según el ancho del hueco.
  acomodar(w, ms) {
    const { izq, der } = this.lados, a = izq?.userData.w || 0, b = der?.userData.w || 0, s = 0.35;
    const x0 = -(a + b + w + (izq ? s : 0) + (der ? s : 0)) / 2, cx = x0 + a + (izq ? s : 0) + w / 2;
    const pon = (m, x) => { if (!m) return; if (ms) this.mover(m, { x }, ms); else m.position.x = x; };
    pon(izq, x0 + a / 2); pon(der, cx + w / 2 + s + b / 2);
    if (!ms) this.hueco.position.x = cx;
    return cx;
  }

  async poner(texto, ok, confeti = true) {
    const turno = this.turno, m = this.bloque(texto, '#5b2a86', '#ffffff'), vivo = () => turno === this.turno;
    m.position.set(this.hueco.position.x, -6, 3); m.rotation.x = -1; this.sonar('vuela');
    const cx = this.acomodar(ok ? m.userData.w : Math.max(m.userData.w, 2.5), 380);
    this.mover(this.hueco, { x: cx }, 380);
    await this.mover(m, { x: cx, y: 0, z: 2.6, rx: 0 }, 480); if (!vivo()) return;
    if (ok) {
      this.hueco.visible = false;
      await this.mover(m, { z: 0.05 }, 240, cae); if (!vivo()) return;
      this.celebrar(m, confeti);
      for (const l of Object.values(this.lados)) if (l) this.mover(l, { z: 0.9 }, 160).then(() => this.mover(l, { z: 0 }, 420, rebote));
      return;
    }
    await this.mover(m, { z: 0.6 }, 200, cae); if (!vivo()) return;
    this.sonar('mal');
    await this.mover(m, { z: 2.2, y: -1.4, rx: 0.7, rz: 0.25 }, 240); if (!vivo()) return;
    await this.mover(m, { z: -0.5, y: -7, rx: 2.4, rz: 0.8 }, 460, cae);
    m.visible = false;
  }

  // Buscar la pista: la palabra ya está puesta y faltan los bloques de al lado.
  sinPista(lugar, antes, despues, palabra) {
    this.puente(lugar, antes, despues, palabra);
    this.hueco.visible = false;
    const m = this.bloque(palabra, '#5b2a86', '#ffffff');
    m.position.x = this.acomodar(m.userData.w, 0); this.entrar(m, 0); this.palabra = m;
    for (const l of Object.values(this.lados)) if (l) { this.flotan.delete(l); l.visible = false; }
  }

  async mostrarPista(ok) {
    const turno = this.turno;
    if (!ok) this.sonar('mal');
    this.flotan.delete(this.palabra);
    await Promise.all(Object.values(this.lados).filter(Boolean).map((l, i) => {
      l.visible = true; l.position.z = 8; return this.espera(i * 120 + 1).then(() => this.mover(l, { z: 0 }, 420, cae));
    }));
    if (turno === this.turno) this.celebrar(this.palabra, ok);
  }

  // Final de una sesión.
  fiesta(lugar, buena) {
    this.limpiar(); this.caja = [9, 4.6]; this.dir = [0, -0.62, 0.78]; this.cy = 0.4;
    TODOS.forEach((t, i) => this.entrar(this.pieza(t, (i - 1.5) * 2.1, 0, 0.2), i));
    this.montar(lugar);
    this.sonar(buena ? 'fin' : 'toc');
    if (buena && !quieto.matches) this.baile(this.turno);
  }

  async baile(turno) {
    for (let i = 0; i < 12 && turno === this.turno; i++) {
      await this.espera(i ? 120 : 900); if (turno !== this.turno) return;
      const m = this.piezas[TODOS[i % 4]]; this.flotan.delete(m);
      if (i % 4 === 0) this.confeti(m.position, 40);
      await this.mover(m, { z: 2.2, rz: Math.PI }, 260); if (turno !== this.turno) return;
      await this.mover(m, { z: 0.2, rz: Math.PI * 2 }, 300, cae); m.rotation.z = 0;
    }
  }

  mover(o, a, ms, curva = suave) {
    const lee = () => ({ x: o.position.x, y: o.position.y, z: o.position.z, rx: o.rotation.x, ry: o.rotation.y, rz: o.rotation.z, s: o.scale.x });
    const de = lee(), fin = { ...de, ...a };
    return this.tween(ms, (k) => {
      const e = curva(k), v = (c) => de[c] + (fin[c] - de[c]) * e;
      o.position.set(v('x'), v('y'), v('z')); o.rotation.set(v('rx'), v('ry'), v('rz')); o.scale.setScalar(v('s'));
    });
  }

  espera(ms) { return this.tween(ms, () => {}); }

  tween(ms, f) {
    if (quieto.matches) { f(1); this.pedir(); return Promise.resolve(); }
    return new Promise((fin) => { this.tweens.add({ t: 0, ms, f, fin }); this.pedir(); });
  }

  pedir() {
    if (this.raf || !this.visible || !this.lugar || document.hidden) return;
    // La primera vez se preparan los materiales antes de mover nada, para que la entrada no se trabe.
    if (!this.listo) { if (this.listo === undefined) { this.listo = false; this.r.compileAsync(this.escena, this.cam).catch(() => {}).then(() => { this.listo = true; this.pedir(); }); } return; }
    this.antes = performance.now();
    const paso = (ahora) => {
      this.raf = 0; this.vigila(ahora - this.antes);
      const dt = Math.min(Math.max(ahora - this.antes, 0), 100); this.antes = ahora;
      for (const w of [...this.tweens]) {
        w.t += dt; w.f(Math.min(w.t / w.ms, 1));
        if (w.t >= w.ms) { this.tweens.delete(w); w.fin(); }
      }
      this.flotar(dt);
      this.r.render(this.escena, this.cam);
      // Las promesas agregan el siguiente movimiento antes del próximo cuadro.
      Promise.resolve().then(() => { if ((this.tweens.size || this.vivo()) && this.visible && !document.hidden && !this.raf) this.raf = requestAnimationFrame(paso); });
    };
    this.raf = requestAnimationFrame(paso);
  }

  vivo() { return !quieto.matches && CALIDAD[this.nivel][2] && (this.flotan.size > 0 || this.sigue); }

  flotar(dt) {
    if (quieto.matches) return;
    this.reloj += dt / 1000;
    for (const p of Object.values(this.piezas).concat(Object.values(this.lados || {}), this.hueco || [], this.palabra || [])) {
      const c = p?.children[0]; if (!c) continue;
      const si = this.flotan.has(p) ? 1 : 0, f = this.reloj * 2 + p.userData.fase;
      c.position.z += (si * (0.14 + Math.sin(f) * 0.14) - c.position.z) * 0.15;
      c.rotation.z += (si * Math.sin(f * 0.7) * 0.05 - c.rotation.z) * 0.15;
    }
    if (this.sigue) {
      this.g.rotation.y += (this.puntero[0] * 0.35 - this.g.rotation.y) * 0.08;
      this.g.rotation.x += (this.puntero[1] * 0.25 - this.g.rotation.x) * 0.08;
    }
  }

  medir(solo) {
    const w = this.lugar.clientWidth, h = this.lugar.clientHeight;
    if (!w || !h) return;
    if (!solo) this.r.setSize(w, h);
    const asp = w / h, tan = Math.tan((this.cam.fov * Math.PI) / 360);
    const d = Math.max(this.caja[1] / 2 / tan, this.caja[0] / 2 / tan / asp) * this.zoom + 0.8;
    const v = new T.Vector3(...this.dir).normalize().multiplyScalar(d);
    this.cam.aspect = asp; this.cam.position.copy(v); this.cam.position.y += this.cy;
    this.cam.lookAt(0, this.cy, 0.4); this.cam.updateProjectionMatrix();
    if (!solo) this.pedir();
  }
}
