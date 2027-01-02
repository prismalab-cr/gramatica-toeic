import { zorro } from './zorro.js';
// El camino de un nivel: paradas redondas unidas por un sendero, con personajes, letreros y
// figuras a los lados. Todas las paradas están abiertas; el camino solo muestra por dónde vas.
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const PAISAJE = {
  A0: ['tree', 'house', 'dog', 'school', 'cat', 'bus', 'phone', 'fish'], A1: ['airplane', 'hotel', 'luggage', 'camera', 'umbrella', 'map', 'ticket', 'passport'], A2: ['bridge', 'truck', 'helicopter', 'ferry', 'bell', 'gift', 'anchor', 'flashlight'],
  B1: ['factory', 'crane', 'recycling', 'laboratory', 'performance', 'agenda', 'equipment', 'audience'], B2: ['headquarters', 'warehouse', 'vehicle', 'certificate', 'target', 'souvenir', 'passenger', 'brochure'], C1: ['venue', 'milestone', 'breakthrough', 'expertise', 'merger', 'consensus', 'incentive', 'leverage'],
};
const GENTE = ['m1', 'h2', 'm3', 'h0', 'm0', 'h1', 'm2', 'h3'], ALTO = 180, AIRE = 46;
const img = (src, clase = '') => `<img class="${clase}" src="figuras/chicas/${src}.webp" decoding="async" alt="" loading="lazy">`;

// Dónde cae cada parada: x en porcentaje del ancho, y en píxeles. La que sigue lleva más aire arriba para su letrero.
export function puntosDelCamino(n, sigue = -1) {
  let y = 10; return Array.from({ length: n }, (_, i) => { if (i === sigue) y += AIRE; const p = { x: 50 + 29 * Math.sin((i * Math.PI) / 4), y }; y += ALTO; return p; });
}
// l = [{ href, nombre, dibujo, lleno (0 a 1), marco, dice }]. dice: lo que va en el letrero o lo que dice la persona.
export function camino(nivel, l) {
  const sigue = l.findIndex((p) => p.lleno < 1), ps = puntosDelCamino(l.length, sigue), alto = ps.at(-1).y + ALTO, libres = PAISAJE[nivel].filter((w) => !l.some((p) => p.dibujo.includes(`/${w}.webp`)));
  // El sendero sale por el costado de una parada, rodea su nombre y entra por arriba de la siguiente.
  const tramo = ({ x, y }, i, t) => { if (!i) return ''; const p = t[i - 1], a = p.y + 46, b = y + 40, lado = x > p.x ? 1 : -1, c = (p.x + 22 * lado - (p.x + x) / 8) / 0.75; return `M${p.x} ${a}C${c} ${a} ${c} ${b - 30} ${x} ${b}`; };
  const traza = (desde, hasta) => ps.map((p, i, t) => (i > desde && i <= hasta ? tramo(p, i, t) : '')).join(''); // cada tramo se dibuja una sola vez
  const adornos = ps.flatMap(({ x, y }, i) => {
    const v = Math.floor(i / 4), cosa = libres[v % libres.length], otra = libres[(v + 3) % libres.length];
    if (i % 4 === 2) { // en la curva, del lado libre
      const lado = x > 50 ? 'izq' : 'der', dice = l[i].dice || l[i - 1].dice || '';
      return [`<li class="adorno ${lado} ${v % 2 ? 'poste' : 'habla'}" style="top:${y - 20}px" aria-hidden="true">${v % 2 ? `<b lang="en">${dice}</b><i></i>${img(cosa)}` : `<b lang="en">${dice}</b>${img(`personas/${GENTE[(v + nivel.charCodeAt(1) + (nivel > 'B' ? 3 : 0)) % 8]}`)}`}</li>`];
    }
    return i % 4 === 0 && i ? [`<li class="adorno suelta-a ${v % 2 ? 'der' : 'izq'}" style="top:${y + 30}px" aria-hidden="true">${img(otra)}</li>`] : [];
  });
  return `<ol class="sendero" style="height:${alto}px"><svg viewBox="0 0 100 ${alto}" preserveAspectRatio="none" aria-hidden="true">${sigue < 0 ? '' : `<path d="${traza(sigue, l.length - 1)}"/>`}${sigue ? `<path class="andado" d="${traza(0, sigue < 0 ? l.length - 1 : sigue)}"/>` : ''}</svg>
    ${adornos.join('')}
    ${sigue < 0 ? '' : `<li class="guia" aria-hidden="true" data-i="${sigue}">${zorro()}</li>`}
    ${l.map((p, i) => `<li class="parada${i === sigue ? ' ahora' : ''}" style="left:${ps[i].x}%;top:${ps[i].y}px"><a href="${p.href}"${i === sigue ? ' aria-current="step"' : ''}>${i === sigue ? '<em>Sigue aquí</em>' : ''}<span class="disco${p.marco}">${p.dibujo}</span><b>${p.nombre}</b><span class="tramo" role="img" aria-label="${Math.round(p.lleno * 100)} por ciento"><i style="width:${p.lleno * 100}%"></i></span></a></li>`).join('')}</ol>`;
}
// Cada parada y cada adorno salta cuando llega a la vista.
export function animaCamino(zona) {
  const l = [...zona.querySelectorAll('.sendero>li:not(.guia)')]; if (quieto.matches || !l.length) return;
  l.forEach((x) => x.classList.add('falta'));
  const ojo = new IntersectionObserver((v) => v.filter((e) => e.isIntersecting).forEach(({ target }, i) => { ojo.unobserve(target); target.style.setProperty('--d', `${i * 0.07}s`); target.classList.replace('falta', 'llega'); }), { rootMargin: '0px 0px -40px' });
  l.forEach((x) => ojo.observe(x));
}
// Por dónde llega el zorro, en píxeles del sendero: sale de la parada anterior, sigue los puntos y se
// queda de pie junto a la que toca, del lado que no tiene adorno.
export function rutaZorro(zona) {
  const s = zona.querySelector('.sendero'), i = +s.querySelector('.guia').dataset.i, w = s.clientWidth, z = s.querySelector('.zorro'), paradas = [...s.querySelectorAll('.parada')];
  const de = (k) => { const e = paradas[k]; return [(parseFloat(e.style.left) / 100) * w, parseFloat(e.style.top)]; };
  const [x, y] = de(i), lado = Math.abs(x - w / 2) > 2 ? Math.sign(w / 2 - x) : Math.floor(i / 4) % 2 || !i ? -1 : 1, lejos = 46 + z.offsetWidth * 0.52, fin = [x + lado * lejos, y + 96];
  if (!i) return [fin];
  const [a, b] = de(i - 1), sale = x > a ? 1 : -1, p0 = [a + sale * 50, b + 90], c1 = [a + sale * 62, b + 150], l = [];
  for (let k = 0; k <= 24; k++) { const t = k / 24, u = 1 - t; l.push([0, 1].map((e) => u ** 3 * p0[e] + 3 * u * u * t * c1[e] + 3 * u * t * t * (e ? fin[1] - 50 : fin[0]) + t ** 3 * fin[e])); }
  return l;
}
