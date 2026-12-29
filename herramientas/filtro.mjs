// Convierte las listas de groserías en huellas, para que la página no traiga las palabras escritas.
// npm i naughty-words && node herramientas/filtro.mjs   (LDNOOBW, CC BY 4.0)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { huella, iguala, junta } from '../js/filtro.js';

const lista = createRequire(process.cwd() + '/')('naughty-words'), partes = { dentro: [], sola: [], bien: [], normal: [] };
let en; for (const l of readFileSync(new URL('filtro-palabras.txt', import.meta.url), 'utf8').split('\n')) {
  if (l[0] === '#' || !l.trim()) continue; const m = l.match(/^\[(\w+)\]/); if (m) { en = m[1]; continue; } partes[en].push(...l.trim().split(/\s+/));
}
const limpia = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[ _'`.-]/g, '');
// En mi lista, una palabra corta con _ al final puede ser parte de otra normal: va como palabra suelta.
const dentro = new Set(), sola = new Set(partes.sola.filter((w) => !w.endsWith('_')).map(limpia));
for (const w of partes.dentro) (w.endsWith('_') ? sola : dentro).add(limpia(w));
// Términos de LDNOOBW que en español o como nombre son normales.
const NORMALES = new Set('anita johny pinche_ martillo trio brinca regina spagnola quaglia amador pinto mama aranha cerveja torneira saco monta pesce palle balle casci schatje matje standje muna reika tavara jajko olla stake moona mutta pele marha pina pofa barom franc fing kimme rosette mufti mose lummel muts hol gat balen palen poot pot paal knor eikel griet nicht del mof kanen hard hot fan bur kur maal pataka gol byk aso asbak peter gerbe folle fava mona topa sega vacca cagna pompa battere belino bander jouir pedale homme gay lesbian lesbica bisexual homosexual heterosexual bissexual transexual travesti nipples goatse_ yaoi yiff snowballing birdlock kinky mound rosypalm santorum playboy sucks suck xx sm 3p tongue threesome_ strapon_ nsfwimages_ voyeur panty panties lolita humping hardcore incest_ hooker_ grope futanari escort ecchi domination dommes doublepenetration_ camgirl camslut_ bareback barenaked bondage babeland asesinato asno infierno inferno maciza orina pis maldito idiota imbecil sadico racista erotism eunuch figging fingering girlon juggs kamasutra poon raging_ rectum scat seduced sodomy splooge tied topless throating tosser undressing urophilia vibrator bisexual negro negre'.split(' '));
for (const [k, l] of Object.entries(lista)) if (Array.isArray(l)) for (const x of l) {
  const w = limpia(x); if (!/^[a-z0-9]{3,24}$/.test(w) || NORMALES.has(w) || dentro.has(w)) continue;
  (w.length > 6 ? dentro : sola).add(w);
}
// [normal]: aunque una grosería suene igual que esta palabra ("cazzo" y "caso"), la palabra se acepta.
const normal = new Set(partes.normal.flatMap((w) => [iguala(w), iguala(junta(w))])), formas = (w) => [iguala(w), ...(junta(w).length > 3 ? [iguala(junta(w))] : [])].filter((x) => !normal.has(x));
if (process.argv[2]) for (const w of process.argv.slice(2)) console.log(w, [...dentro].filter((x) => formas(x).some((y) => iguala(w).includes(y))), [...sola].filter((x) => formas(x).includes(iguala(w))));
const huellas = (s) => [...new Set([...s].flatMap(formas).map(huella))].sort();
const a = huellas(dentro), b = huellas(sola), bien = [...new Set(partes.bien.filter((w) => !w.endsWith('_')))].sort((x, y) => y.length - x.length || (x < y ? -1 : 1));
writeFileSync(new URL('../data/filtro.js', import.meta.url), `// Hecho con herramientas/filtro.mjs: huellas de groserías y ofensas en más de 40 idiomas. No se edita a mano.
// Parte viene de "List of Dirty, Naughty, Obscene, and Otherwise Bad Words" (LDNOOBW), CC BY 4.0, convertida en huellas.
export const DENTRO = '${a.join('')}';
export const SOLA = '${b.join('')}';
export const BIEN = '${bien.join(' ')}';
`);
console.log(a.length, 'dentro,', b.length, 'solas,', bien.length, 'normales');
