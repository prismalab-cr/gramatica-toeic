// Pone en index.html la huella del contenido de cada archivo (?v=...), para que una recarga normal traiga
// siempre todo de la misma versión y el navegador solo baje lo que cambió. Corre esto antes de publicar:
//   node herramientas/versiones.mjs
// Los módulos se importan con su ruta de siempre; el importmap de index.html los manda a la ruta con huella.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RAIZ = new URL('../', import.meta.url), lee = (f) => readFileSync(new URL(f, RAIZ));
const huella = (b) => createHash('sha1').update(b).digest('hex').slice(0, 8);
// Dentro de un módulo, las rutas a estos archivos llevan su huella escrita.
const SUELTOS = /(css\/toeic\.css|figuras\/zorro\/[\w-]+\.\w+)(\?v=\w+)?(?=['"])/g;

// Devuelve { archivo: contenido } con todo lo que debería cambiar.
export function pendientes() {
  const js = ['js', 'data'].flatMap((d) => readdirSync(new URL(d, RAIZ), { recursive: true }).map((f) => `${d}/${String(f).replaceAll('\\', '/')}`)).filter((f) => /\.m?js$/.test(f) && !/vendor\/ort|voz-worker/.test(f)).sort();
  const cambia = {}, mapa = {};
  for (const f of js) {
    const antes = lee(f).toString(), ya = f.includes('vendor') ? antes : antes.replace(SUELTOS, (_, r) => `${r}?v=${huella(lee(r))}`);
    if (ya !== antes) cambia[f] = ya; mapa[`./${f}`] = `./${f}?v=${huella(ya)}`;
  }
  const html = lee('index.html').toString(), linea = `<script type="importmap">${JSON.stringify({ imports: mapa })}</script>`;
  let nuevo = html.replace(/<script type="importmap">.*?<\/script>\n/s, '').replace('<link rel="modulepreload"', () => `${linea}\n<link rel="modulepreload"`);
  nuevo = nuevo.replace(/((?:href|src)=")((?:js|data)\/[\w/.-]+\.js)(?:\?v=\w+)?"/g, (_, a, f) => `${a}${mapa[`./${f}`].slice(2)}"`).replace(/(href=")(css\/[\w-]+\.css)(?:\?v=\w+)?"/g, (_, a, f) => `${a}${f}?v=${huella(lee(f))}"`);
  if (nuevo !== html) cambia['index.html'] = nuevo;
  return cambia;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const c = pendientes(); for (const [f, t] of Object.entries(c)) writeFileSync(new URL(f, RAIZ), t); console.log(Object.keys(c).join('\n') || 'Todo al día'); }
