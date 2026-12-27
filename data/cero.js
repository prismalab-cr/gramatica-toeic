// Nivel A0: cómo funciona el inglés, desde cero. Cada oración trae su traducción (es),
// porque aquí todavía no se conocen las palabras. Mismo formato que temas.js.
const l = (s) => s.split('|');
const p = (a) => a[Math.floor(Math.random() * a.length)];
const may = (s) => s.replace(/\p{L}/u, (c) => c.toUpperCase());
const q = (frase, buena, malas, porque, es) => ({ frase: frase.startsWith('___') || frase.startsWith('[___') ? frase : may(frase), buena, malas, porque, es: may(es) });

export const ELLAS = l('Ana|Emma|Sara|Nina|Mia|Julia|Laura|Kate');
export const ELLOS = l('Tom|Leo|Omar|Paul|David|Daniel|Mark|Peter');
const ella = () => p(ELLAS), el = () => p(ELLOS), alguien = () => p([ella, el])();
const par = () => [ella(), el()];
// Personas: [inglés, español, forma de "be", posición en la conjugación]
const YO = ['I', 'yo', 'am', 0], TU = ['you', 'tú', 'are', 1], NOS = ['we', 'nosotros', 'are', 3], ELLOS_ = ['they', 'ellos', 'are', 4];
const UNA = () => { const n = alguien(); return p([[n, n, 'is', 2], [n, n, 'is', 2], ['he', 'él', 'is', 2], ['she', 'ella', 'is', 2]]); };
const VARIAS = () => { const [a, b] = par(); return p([TU, NOS, ELLOS_, [`${a} and ${b}`, `${a} y ${b}`, 'are', 4]]); };
const SER = l('soy|eres|es|somos|son'), ESTAR = l('estoy|estás|está|estamos|están');
const SOYDE = l('from Lima:de Lima|from Madrid:de Madrid|from Boston:de Boston|from Toronto:de Toronto|from Dublin:de Dublín|from Chicago:de Chicago').map((x) => [...x.split(':'), SER]);
const ESTOY = l('at home:en casa|at work:en el trabajo|at school:en la escuela|in the kitchen:en la cocina|in the car:en el carro|at the hospital:en el hospital|here:aquí|at the bank:en el banco|in the garden:en el jardín|on the bus:en el autobús').map((x) => [...x.split(':'), ESTAR]);
const lugar = () => p([...SOYDE, ...ESTOY]);
const CUANDO = l('today:hoy|now:ahora|this week:esta semana|this morning:esta mañana').map((x) => x.split(':'));

// base|-s|-ing|objeto|yo|tú|él|nosotros|ellos|gerundio|objeto en español
const ACCIONES = `drink|drinks|drinking|coffee|bebo|bebes|bebe|bebemos|beben|bebiendo|café
eat|eats|eating|an apple|como|comes|come|comemos|comen|comiendo|una manzana
read|reads|reading|a book|leo|lees|lee|leemos|leen|leyendo|un libro
cook|cooks|cooking|rice|cocino|cocinas|cocina|cocinamos|cocinan|cocinando|arroz
buy|buys|buying|bread|compro|compras|compra|compramos|compran|comprando|pan
clean|cleans|cleaning|the kitchen|limpio|limpias|limpia|limpiamos|limpian|limpiando|la cocina
wash|washes|washing|the car|lavo|lavas|lava|lavamos|lavan|lavando|el carro
open|opens|opening|the window|abro|abres|abre|abrimos|abren|abriendo|la ventana
write|writes|writing|an email|escribo|escribes|escribe|escribimos|escriben|escribiendo|un correo
work|works|working|at a school|trabajo|trabajas|trabaja|trabajamos|trabajan|trabajando|en una escuela
play|plays|playing|with the dog|juego|juegas|juega|jugamos|juegan|jugando|con el perro
study|studies|studying|English|estudio|estudias|estudia|estudiamos|estudian|estudiando|inglés
watch|watches|watching|a movie|veo|ves|ve|vemos|ven|viendo|una película
walk|walks|walking|to the store|camino|caminas|camina|caminamos|caminan|caminando|a la tienda`.split('\n').map((x) => { const a = x.split('|'); return { b: a[0], s: a[1], g: a[2], o: a[3], c: a.slice(4, 9), ger: a[9], oe: a[10] }; });
const accion = () => p(ACCIONES);
const SIEMPRE = l('every day:todos los días|every morning:todas las mañanas|every week:todas las semanas|on Mondays:los lunes|on Fridays:los viernes|every night:todas las noches').map((x) => x.split(':'));
const GUSTOS = l('coffee:el café|milk:la leche|fish:el pescado|music:la música|cats:los gatos|dogs:los perros|movies:las películas|rice:el arroz|cheese:el queso|books:los libros').map((x) => x.split(':'));
// uno|varios|un...|varios en español
const COSAS = l('book:books:un libro:libros|car:cars:un carro:carros|key:keys:una llave:llaves|chair:chairs:una silla:sillas|egg:eggs:un huevo:huevos|table:tables:una mesa:mesas|window:windows:una ventana:ventanas|phone:phones:un teléfono:teléfonos|ticket:tickets:un boleto:boletos|picture:pictures:una foto:fotos').map((x) => x.split(':'));
const CON_ES = l('box:boxes:una caja:cajas|bus:buses:un autobús:autobuses|dress:dresses:un vestido:vestidos|glass:glasses:un vaso:vasos|watch:watches:un reloj:relojes|class:classes:una clase:clases').map((x) => x.split(':'));
const RAROS = l('child:children:un niño:niños|man:men:un hombre:hombres|woman:women:una mujer:mujeres|person:people:una persona:personas|foot:feet:un pie:pies|tooth:teeth:un diente:dientes').map((x) => x.split(':'));
const NUM = l('two:dos|three:tres|four:cuatro|five:cinco|six:seis|ten:diez|many:muchos').map((x) => x.split(':'));
const CHICAS = [...COSAS, ...CON_ES].filter((x) => /book|key|chair|egg|phone|ticket|picture|box|glass|watch/.test(x[0]));
const COMIDA = GUSTOS.filter((x) => /coffee|milk|fish|rice|cheese/.test(x[0]));
const num = () => p(NUM.slice(0, 6));
const cuantas = (n, x) => `${n} ${x}`;
// adjetivo: [inglés, -o, -a, -os, -as]
const ADJ = l('red:rojo:roja:rojos:rojas|new:nuevo:nueva:nuevos:nuevas|small:pequeño:pequeña:pequeños:pequeñas|old:viejo:vieja:viejos:viejas|white:blanco:blanca:blancos:blancas|black:negro:negra:negros:negras|expensive:caro:cara:caros:caras|clean:limpio:limpia:limpios:limpias').map((x) => x.split(':'));
const fem = (c) => /^una/.test(c[2]);
const TIENE = l('tengo|tienes|tiene|tenemos|tienen');
const TRABAJOS = l('nurse:nurses:enfermera|teacher:teachers:maestra|driver:drivers:conductora|waiter:waiters:mesera|doctor:doctors:doctora|cook:cooks:cocinera').map((x) => x.split(':'));
const CON_AN = l('engineer:engineers:ingeniera|artist:artists:artista|actor:actors:actriz|architect:architects:arquitecta|assistant:assistants:asistente').map((x) => x.split(':'));
const T = (id, nombre, clave, patrones, plantillas, porque) => ({ id: `a0-${id}`, nombre, clave, patrones: patrones.map((x) => x.split('=')), plantillas, porque });
const persona = () => p([YO, TU, NOS, ELLOS_]);
const tuyo = { 0: ['my', 'mi'], 1: ['your', 'tu'], 3: ['our', 'nuestro'], 4: ['their', 'su'] };
const DUENO = l('dog:perro|car:carro|phone:teléfono|book:libro|cat:gato|clock:reloj|laptop:computadora portátil').slice(0, 6).map((x) => x.split(':'));
const COMO = l('small:pequeño|new:nuevo|black:negro|old:viejo|white:blanco').map((x) => x.split(':'));

export const cero = [
  T('ser', 'I am, you are, she is', 'I am', ['I _=am', 'she _=is', 'they _=are'], [
    () => { const [a, e, c] = lugar(), [t, te] = p(CUANDO); return c === SER ? q(`[I] ___ ${a}.`, 'am', ['is', 'are', 'be'], 'I siempre va con am.', `Yo ${c[0]} ${e}.`) : q(`[I] ___ ${a} ${t}.`, 'am', ['is', 'are', 'be'], 'I siempre va con am.', `Yo ${c[0]} ${e} ${te}.`); },
    () => { const [a, e, c] = lugar(), [s, se, , k] = UNA(); return q(`[${s}] ___ ${a}.`, 'is', ['am', 'are', 'be'], 'Una sola persona (he, she, un nombre): is.', `${se} ${c[k]} ${e}.`); },
    () => { const [a, e, c] = lugar(), [s, se, , k] = VARIAS(); return q(`[${s}] ___ ${a}.`, 'are', ['is', 'am', 'be'], 'You, we, they y dos nombres: are.', `${se} ${c[k]} ${e}.`); },
  ], ['"Ser" y "estar" son un solo verbo en inglés: be. Cambia según la persona.', 'No digas "I is" ni "they is".', ['I es yo: siempre am.', 'Una sola persona: is.', 'Varias personas: are.']]),
  T('quien-es', 'He, she, it, they', 'she', ['Ana = _=she', 'Tom = _=he', 'the book = _=it', 'Ana and Tom = _=they'], [
    () => { const n = ella(), [a, e, c] = lugar(); return q(`This is [${n}]. ___ is ${a}.`, 'She', ['He', 'It', 'They'], `${n} es una mujer: she.`, `Ella es ${n}. ${may(c[2])} ${e}.`); },
    () => { const n = el(), [a, e, c] = lugar(); return q(`This is [${n}]. ___ is ${a}.`, 'He', ['She', 'It', 'They'], `${n} es un hombre: he.`, `Él es ${n}. ${may(c[2])} ${e}.`); },
    () => { const c = p(COSAS), [a, e] = p(l('on the table:en la mesa|in the car:en el carro|in the kitchen:en la cocina|at home:en casa').map((x) => x.split(':'))); return q(`Where is [the ${c[0]}]? ___ is ${a}.`, 'It', ['He', 'She', 'They'], 'Una cosa no es él ni ella: it.', `¿Dónde está ${c[2].replace('una', 'la').replace('un ', 'el ')}? Está ${e}.`); },
    () => { const [a, b] = par(), [x, e, c] = lugar(); return q(`[${a} and ${b}] are friends. ___ are ${x}.`, 'They', ['He', 'She', 'It'], 'Son dos personas: they.', `${a} y ${b} son amigos. ${may(c[4])} ${e}.`); },
    () => { const n = alguien(), [x, e, c] = lugar(); return q(`[${n} and I] are friends. ___ are ${x}.`, 'We', ['They', 'He', 'It'], 'Otra persona y yo: we.', `${n} y yo somos amigos. ${may(c[3])} ${e}.`); },
  ], ['Estas palabras cambian el nombre de una persona o cosa para no repetirlo.', 'Las cosas y los animales son it, nunca he ni she.', ['Ana es una mujer: she.', 'Tom es un hombre: he.', 'Un libro es una cosa: it.', 'Dos personas o más: they.']]),
  T('orden', 'Quién + acción + qué', 'I drink coffee', ['Ana _=drinks coffee', '_ is late=it', '_ every day=I work'], [
    () => { const v = accion(), n = alguien(), [t, te] = p(SIEMPRE); return q(`[${n}] ___ [${t}].`, `${v.s} ${v.o}`, [`${v.o} ${v.s}`, `${v.o} ${v.b}`, `${v.b} ${v.o}`], 'Primero quién, luego la acción y al final qué.', `${n} ${v.c[2]} ${v.oe} ${te}.`); },
    () => { const v = accion(), [t, te] = p(SIEMPRE); return q(`___ ${v.o} [${t}].`, `I ${v.b}`, [may(v.b), `${may(v.b)} I`, `Am ${v.b}`], 'En inglés siempre se dice quién: no basta con la acción.', `${v.c[0]} ${v.oe} ${te}.`); },
    () => { const [a, e] = p(l('cold:Hace frío|hot:Hace calor|late:Es tarde|early:Es temprano|dark:Está oscuro|important:Es importante|easy:Es fácil').map((x) => x.split(':'))), [t, te] = p(CUANDO); return q(`___ [is ${a}] ${t}.`, 'It', ['He', 'There', 'They'], 'Cuando no hay persona, se pone it. En español no se dice nada.', `${e} ${te}.`); },
  ], ['La oración en inglés tiene un orden fijo: quién, acción y qué.', 'No puedes quitar el "quién": "is cold" está incompleto, es "it is cold".', ['Ana hace la acción y después dice qué.', 'Nadie llega tarde: igual hace falta it.', 'Yo trabajo: hay que decir I.']]),
  T('plural', 'One book, two books', 'books', ['two _=books', 'three _=boxes', 'many _=children', 'one _=book'], [
    () => { const c = p(COSAS), [n, ne] = num(), s = alguien(); return q(`${s} has [${n}] ___.`, c[1], [c[0], `a ${c[0]}`, `the ${c[0]}`], `${may(n)} es más de uno: se agrega -s.`, `${s} tiene ${cuantas(ne, c[3])}.`); },
    () => { const c = p(CON_ES), [n, ne] = num(), s = alguien(); return q(`${s} has [${n}] ___.`, c[1], [c[0], `a ${c[0]}`, `the ${c[0]}`], `${may(c[0])} termina en s, x o ch: se agrega -es.`, `${s} tiene ${cuantas(ne, c[3])}.`); },
    () => { const c = p(RAROS), [n, ne] = num(), s = alguien(); return q(`${s} sees [${n}] ___.`, c[1], [c[0], `a ${c[0]}`, `the ${c[0]}`], `${may(c[0])} cambia entera: ${c[1]}.`, `${s} ve ${cuantas(ne, c[3])}.`); },
    () => { const c = p([...COSAS, ...CON_ES, ...RAROS]), s = alguien(); return q(`${s} sees [one] ___.`, c[0], [c[1], `a ${c[0]}`, `two ${c[1]}`], 'One es uno solo: la palabra no cambia.', `${s} ve ${c[2]}.`); },
  ], ['Para hablar de varias cosas se agrega -s al final.', 'Algunas palabras cambian enteras: child, children.', ['Two es más de uno: -s.', 'Box termina en x: -es.', 'Child cambia entera: children.', 'Uno solo: no cambia.']]),
  T('oficio', 'She is a nurse', 'a nurse', ['she is _=a nurse', 'he is _=an engineer', 'they are _=nurses'], [
    () => { const t = p(TRABAJOS), n = ella(), [x, xe] = p(l('from Lima:de Lima|from Boston:de Boston|from Toronto:de Toronto|from Madrid:de Madrid').map((y) => y.split(':'))); return q(`[${n}] is ___ ${x}.`, `a ${t[0]}`, [t[0], `an ${t[0]}`, t[1]], 'Un trabajo lleva a: is a nurse. En español no se dice "una".', `${n} es ${t[2]} ${xe}.`); },
    () => { const t = p(CON_AN), n = ella(), [x, xe] = p(l('from Lima:de Lima|from Boston:de Boston|from Toronto:de Toronto|from Madrid:de Madrid').map((y) => y.split(':'))); return q(`[${n}] is ___ ${x}.`, `an ${t[0]}`, [t[0], `a ${t[0]}`, t[1]], `${may(t[0])} empieza con vocal: an.`, `${n} es ${t[2]} ${xe}.`); },
    () => { const t = p([...TRABAJOS, ...CON_AN]), a = ella(), b = ella(); return q(`[${a} and ${b === a ? 'I' : b}] are ___.`, t[1], [t[0], `a ${t[0]}`, `an ${t[0]}`], 'Son dos: el trabajo va en plural y sin a.', `${a} y ${b === a ? 'yo somos' : `${b} son`} ${t[2]}${/[aeiou]$/.test(t[2]) ? 's' : 'es'}.`); },
  ], ['Para decir en qué trabaja alguien se usa a o an antes del trabajo.', 'No digas "she is nurse": falta la a.', ['Una persona: a nurse.', 'Engineer empieza con vocal: an.', 'Son varias: nurses, sin a.']]),
  T('color', 'A red car', 'a red car', ['a _=red car', 'two _=red cars', 'the cars are _=red'], [
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ), n = alguien(); return q(`${n} has [a] ___.`, `${a[0]} ${c[0]}`, [`${c[0]} ${a[0]}`, `${c[1]} ${a[0]}`, `${a[0]} ${c[1]}`], `Primero cómo es (${a[0]}) y después la cosa. Al revés que en español.`, `${n} tiene ${c[2]} ${a[fem(c) ? 2 : 1]}.`); },
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ), [m, me] = num(), n = alguien(); return q(`${n} has [${m}] ___.`, `${a[0]} ${c[1]}`, [`${c[1]} ${a[0]}`, `${c[0]} ${a[0]}`, `${a[0]} ${c[0]}`], `${may(a[0])} no cambia en plural. Solo la cosa lleva -s.`, `${n} tiene ${me} ${c[3]} ${a[fem(c) ? 4 : 3]}.`); },
    () => { const c = p(COSAS), a = p(ADJ), [t, te] = p(l('in the kitchen:de la cocina|in the garden:del jardín|at the store:de la tienda|at school:de la escuela').map((x) => x.split(':'))); return q(`[The ${c[1]}] ${t} [are] ___.`, a[0], [`a ${a[0]}`, `${a[0]} ${c[0]}`, `the ${a[0]}`], 'Después de are va solo cómo son, sin -s.', `${fem(c) ? 'Las' : 'Los'} ${c[3]} ${te} son ${a[fem(c) ? 4 : 3]}.`); },
  ], ['La palabra que describe va antes de la cosa: red car.', 'Nunca lleva -s: red cars, no reds cars.', ['Primero el color, después el carro.', 'Red queda igual; cars lleva -s.', 'Después de are, el color va solo.']]),
  T('mi', 'My, your, his, her', 'my', ['I ... _ dog=my', 'Ana ... _ dog=her', 'Tom ... _ dog=his', 'they ... _ dog=their'], [
    () => { const [c, ce] = p(DUENO), [a, ae] = p(COMO); return q(`[I] have a ${c}. ___ ${c} is ${a}.`, 'My', ['I', 'Me', 'Her'], 'Es de I: my.', `Tengo un ${ce}. Mi ${ce} es ${ae}.`); },
    () => { const [c, ce] = p(DUENO), [a, ae] = p(COMO), n = ella(); return q(`[${n}] has a ${c}. ___ ${c} is ${a}.`, 'Her', ['His', 'She', 'Their'], `Es de ${n}, una mujer: her.`, `${n} tiene un ${ce}. Su ${ce} es ${ae}.`); },
    () => { const [c, ce] = p(DUENO), [a, ae] = p(COMO), n = el(); return q(`[${n}] has a ${c}. ___ ${c} is ${a}.`, 'His', ['Her', 'He', 'Their'], `Es de ${n}, un hombre: his.`, `${n} tiene un ${ce}. Su ${ce} es ${ae}.`); },
    () => { const [c, ce] = p(DUENO), [a, ae] = p(COMO), [x, y] = par(); return q(`[${x} and ${y}] have a ${c}. ___ ${c} is ${a}.`, 'Their', ['His', 'They', 'Her'], 'Es de los dos: their.', `${x} y ${y} tienen un ${ce}. Su ${ce} es ${ae}.`); },
    () => { const [c, ce] = p(DUENO), [a, ae] = p(COMO), t = p([['We', 'Our', 'Tenemos', 'Nuestro', 'Us'], ['You', 'Your', 'Tienes', 'Tu', 'You']]); return q(`[${t[0]}] have a ${c}. ___ ${c} is ${a}.`, t[1], [t[4], 'My', 'Their'], `Es de ${t[0].toLowerCase()}: ${t[1].toLowerCase()}.`, `${t[2]} un ${ce}. ${t[3]} ${ce} es ${ae}.`); },
  ], ['Estas palabras dicen de quién es algo.', '"Su" puede ser his, her o their: mira quién es el dueño.', ['Es mío: my.', 'Es de una mujer: her.', 'Es de un hombre: his.', 'Es de varias personas: their.']]),
  T('este', 'This, that, these, those', 'this', ['_ book here=this', '_ books here=these', '_ book over there=that', '_ books over there=those'], [
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ); return q(`___ [${c[0]}] [here] is ${a[0]}.`, 'This', ['These', 'Those', 'They'], 'Uno solo y cerca (here): this.', `${fem(c) ? 'Esta' : 'Este'} ${c[2].split(' ')[1]} de aquí es ${a[fem(c) ? 2 : 1]}.`); },
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ); return q(`___ [${c[1]}] [here] are ${a[0]}.`, 'These', ['This', 'That', 'It'], 'Varios y cerca (here): these.', `${fem(c) ? 'Estas' : 'Estos'} ${c[3]} de aquí son ${a[fem(c) ? 4 : 3]}.`); },
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ); return q(`___ [${c[0]}] [over there] is ${a[0]}.`, 'That', ['These', 'Those', 'They'], 'Uno solo y lejos (over there): that.', `${fem(c) ? 'Esa' : 'Ese'} ${c[2].split(' ')[1]} de allá es ${a[fem(c) ? 2 : 1]}.`); },
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ); return q(`___ [${c[1]}] [over there] are ${a[0]}.`, 'Those', ['This', 'That', 'It'], 'Varios y lejos (over there): those.', `${fem(c) ? 'Esas' : 'Esos'} ${c[3]} de allá son ${a[fem(c) ? 4 : 3]}.`); },
  ], ['Dos preguntas: ¿uno o varios?, ¿cerca o lejos?', 'This y that son para uno. These y those, para varios.', ['Uno y cerca: this.', 'Varios y cerca: these.', 'Uno y lejos: that.', 'Varios y lejos: those.']]),
  T('tener', 'I have, she has', 'has', ['I _ a car=have', 'she _ a car=has', 'she _ 20 years old=is'], [
    () => { const [s, , , k] = p([persona(), VARIAS()]), se = k === 0 ? 'yo' : k === 1 ? 'tú' : k === 3 ? 'nosotros' : s === 'they' ? 'ellos' : s.replace(' and ', ' y '), c = p([...COSAS, ...CON_ES]), a = p(ADJ); return q(`[${s}] ___ ${/^[aeiou]/.test(a[0]) ? 'an' : 'a'} ${a[0]} ${c[0]}.`, 'have', ['has', 'having', 'is'], 'I, you, we, they: have.', `${se} ${TIENE[k]} ${c[2]} ${a[fem(c) ? 2 : 1]}.`); },
    () => { const [s, se] = UNA(), c = p([...COSAS, ...CON_ES]), a = p(ADJ); return q(`[${s}] ___ ${/^[aeiou]/.test(a[0]) ? 'an' : 'a'} ${a[0]} ${c[0]}.`, 'has', ['have', 'having', 'are'], 'Una sola persona: has.', `${se} tiene ${c[2]} ${a[fem(c) ? 2 : 1]}.`); },
    () => { const [s, se] = UNA(), [n, ne] = p(l('ten:diez|twelve:doce|fifteen:quince|twenty:veinte|thirty:treinta|forty:cuarenta|fifty:cincuenta').map((x) => x.split(':'))); return q(`${s} ___ [${n} years old].`, 'is', ['has', 'have', 'are'], 'La edad en inglés se dice con be: is twenty years old.', `${se} tiene ${ne} años.`); },
  ], ['Have es tener. Con una sola persona cambia a has.', 'La edad no se tiene: se es. She is 20 years old.', ['I va con have.', 'She va con has.', 'La edad va con is, no con has.']]),
  T('hago', 'I work, she works', 'works', ['I _=work', 'she _=works', 'they _=work'], [
    () => { const v = accion(), [s, se, , k] = p([YO, TU, NOS]), [t, te] = p(SIEMPRE); return q(`[${s}] ___ ${v.o} ${t}.`, v.b, [v.s, v.g, `to ${v.b}`], 'I, you, we: la acción queda igual.', `${se} ${v.c[k]} ${v.oe} ${te}.`); },
    () => { const v = accion(), [s, se] = UNA(), [t, te] = p(SIEMPRE); return q(`[${s}] ___ ${v.o} ${t}.`, v.s, [v.b, v.g, `to ${v.b}`], 'He, she o un nombre: se agrega -s.', `${se} ${v.c[2]} ${v.oe} ${te}.`); },
    () => { const v = accion(), [a, b] = par(), t2 = p([[`${a} and ${b}`, `${a} y ${b}`], ['they', 'ellos']]), [t, te] = p(SIEMPRE); return q(`[${t2[0]}] ___ ${v.o} ${t}.`, v.b, [v.s, v.g, `to ${v.b}`], 'Son varias personas: la acción va sin -s.', `${t2[1]} ${v.c[4]} ${v.oe} ${te}.`); },
  ], ['El verbo casi no cambia: solo con he, she o it lleva -s.', 'La -s del verbo es de UNA persona, no de varias.', ['I: work, sin -s.', 'She: works, con -s.', 'They son varias: work, sin -s.']]),
  T('negar', 'I don’t, she isn’t', 'don’t', ['I _ like it=don’t', 'she _ like it=doesn’t', 'she _ here=isn’t', 'they _ here=aren’t'], [
    () => { const [g, ge] = p(GUSTOS), [s, se] = p([['I', 'no me gusta'], ['you', 'no te gusta'], ['we', 'no nos gusta'], ['they', 'a ellos no les gusta']]), [t, te] = p(l('very much:mucho|now:ahora|in the morning:en la mañana|at night:en la noche').map((x) => x.split(':'))); return q(`[${s}] ___ [like] ${g} ${t}.`, "don't", ["doesn't", "aren't", 'not'], 'Con una acción (like): don’t.', `${se}${/^(los|las) /.test(ge) ? 'n' : ''} ${ge} ${te}.`); },
    () => { const v = accion(), [s, se] = UNA(), [t, te] = p(SIEMPRE); return q(`[${s}] ___ [${v.b}] ${v.o} ${t}.`, "doesn't", ["don't", "isn't", 'not'], 'Una sola persona y una acción: doesn’t. La acción va sin -s.', `${se} no ${v.c[2]} ${v.oe} ${te}.`); },
    () => { const [s, se] = UNA(), [a, e] = p(ESTOY), [t, te] = p(CUANDO); return q(`[${s}] ___ [${a}] ${t}.`, "isn't", ["doesn't", "don't", "aren't"], 'No hay acción, solo dónde está: isn’t.', `${se} no está ${e} ${te}.`); },
    () => { const [s, se, , k] = VARIAS(), [a, e] = p(ESTOY), [t, te] = p(CUANDO); return q(`[${s}] ___ [${a}] ${t}.`, "aren't", ["doesn't", "don't", "isn't"], 'No hay acción y son varias personas: aren’t.', `${se} no ${ESTAR[k]} ${e} ${te}.`); },
  ], ['Con acciones se niega con don’t o doesn’t. Con be, con isn’t o aren’t.', 'No digas "I no like": falta don’t.', ['Like es una acción: don’t.', 'Una sola persona: doesn’t.', 'Here es un lugar, sin acción: isn’t.', 'Varias personas en un lugar: aren’t.']]),
  T('preguntar', 'Do you...? Are you...?', 'do you?', ['_ you like it?=do', '_ she like it?=does', '_ you here?=are', '_ she here?=is'], [
    () => { const v = accion(), [s, k] = p([['you', 1], ['they', 4]]), [t, te] = p(SIEMPRE); return q(`___ [${s} ${v.b}] ${v.o} ${t}?`, 'Do', ['Does', 'Are', 'Is'], 'Hay una acción: la pregunta empieza con Do.', `¿${may(v.c[k])} ${v.oe} ${te}?`); },
    () => { const v = accion(), [s, se] = UNA(), [t, te] = p(SIEMPRE); return q(`___ [${s} ${v.b}] ${v.o} ${t}?`, 'Does', ['Do', 'Is', 'Are'], 'Una sola persona y una acción: Does.', `¿${may(se)} ${v.c[2]} ${v.oe} ${te}?`); },
    () => { const [s, , , k] = p([TU, ELLOS_]), [a, e] = p(ESTOY), [t, te] = p(CUANDO); return q(`___ [${s} ${a}] ${t}?`, 'Are', ['Do', 'Is', 'Does'], 'No hay acción, solo un lugar: Are.', `¿${may(ESTAR[k])} ${e} ${te}?`); },
    () => { const [s, se] = UNA(), [a, e] = p(ESTOY), [t, te] = p(CUANDO); return q(`___ [${s} ${a}] ${t}?`, 'Is', ['Does', 'Are', 'Do'], 'No hay acción y es una persona: Is.', `¿${may(se)} está ${e} ${te}?`); },
  ], ['La pregunta empieza con una palabra de ayuda: do, does, are o is.', 'En español basta la entonación. En inglés falta esa palabra.', ['Like es una acción: do.', 'She es una persona: does.', 'Here es un lugar: are.', 'Una persona en un lugar: is.']]),
  T('hay', 'There is, there are', 'there is', ['there _ a book=is', 'there _ two books=are', '_ are two books=there'], [
    () => { const c = p(CHICAS), [a, e] = p(l('on the table:en la mesa|in the car:en el carro|in the kitchen:en la cocina|in the garden:en el jardín|at the store:en la tienda|in the box:en la caja|at school:en la escuela').map((x) => x.split(':'))), j = p(ADJ); return q(`there ___ [${/^[aeiou]/.test(j[0]) ? 'an' : 'a'} ${j[0]} ${c[0]}] ${a}.`, 'is', ['are', 'have', 'has'], 'Una sola cosa: there is.', `Hay ${c[2]} ${j[fem(c) ? 2 : 1]} ${e}.`); },
    () => { const c = p([...CHICAS, ...RAROS.slice(0, 4)]), [n, ne] = num(), [a, e] = p(l('on the bus:en el autobús|in the car:en el carro|in the kitchen:en la cocina|in the garden:en el jardín|at the store:en la tienda|at school:en la escuela').map((x) => x.split(':'))); return q(`there ___ [${n} ${c[1]}] ${a}.`, 'are', ['is', 'have', 'has'], 'Más de una cosa: there are.', `Hay ${ne} ${c[3]} ${e}.`); },
    () => { const c = p([...CHICAS, ...RAROS.slice(0, 4)]), [n, ne] = num(), [a, e] = p(l('on the bus:en el autobús|in the car:en el carro|in the kitchen:en la cocina|at school:en la escuela').map((x) => x.split(':'))); return q(`___ [are ${n} ${c[1]}] ${a}.`, 'There', ['They', 'It', 'Have'], '"Hay" siempre empieza con there.', `Hay ${ne} ${c[3]} ${e}.`); },
  ], ['"Hay" se dice there is para uno y there are para varios.', 'No uses have: "have a book on the table" no significa "hay".', ['Un libro: is.', 'Dos libros: are.', 'Hay siempre empieza con there.']]),
  T('ahora', 'She is eating now', 'is eating', ['she _ now=is eating', 'they _ now=are eating', 'she is _ now=eating'], [
    () => { const v = accion(), [s, se] = UNA(); return q(`[${s}] ___ ${v.o} [right now].`, `is ${v.g}`, [v.g, `is ${v.b}`, `are ${v.g}`], 'Pasa en este momento: is + -ing.', `${se} está ${v.ger} ${v.oe} ahora mismo.`); },
    () => { const v = accion(), [s, se, , k] = VARIAS(); return q(`[${s}] ___ ${v.o} [right now].`, `are ${v.g}`, [v.g, `are ${v.b}`, `is ${v.g}`], 'Varias personas en este momento: are + -ing.', `${se} ${ESTAR[k]} ${v.ger} ${v.oe} ahora mismo.`); },
    () => { const v = accion(), [s, se] = UNA(); return q(`${s} [is] ___ ${v.o} right now.`, v.g, [v.b, v.s, `to ${v.b}`], 'Después de is, la acción lleva -ing.', `${se} está ${v.ger} ${v.oe} ahora mismo.`); },
  ], ['Lo que pasa ahora se dice con be + -ing: is eating.', 'Hacen falta las dos partes: "she eating" está incompleto.', ['Una persona ahora: is eating.', 'Varias personas ahora: are eating.', 'Ya está is: solo falta eating.']]),
  T('donde', 'In, on, under, next to', 'on', ['_ the box=in', '_ the table (encima)=on', '_ the table (debajo)=under', '_ the bank=next to'], [
    () => { const c = p(CHICAS.filter((x) => !/chair|box/.test(x[0]))), [a, e] = p(l('box:la caja|car:el carro|kitchen:la cocina|house:la casa|bag:la bolsa|office:la oficina').map((x) => x.split(':'))), j = p(ADJ); return q(`the ${j[0]} ${c[0]} is ___ [the ${a}], not outside.`, 'in', ['on', 'under', 'next to'], 'Dentro de algo: in.', `${c[2].replace('una', 'la').replace('un ', 'el ')} ${j[fem(c) ? 2 : 1]} está dentro de ${e}, no afuera.`.replace('de el', 'del')); },
    () => { const c = p(COSAS.filter((x) => !/table|window|car/.test(x[0]))), [a, e] = p(l('table:la mesa|chair:la silla|bed:la cama|desk:el escritorio').filter((x) => !x.startsWith(c[0])).map((x) => x.split(':'))), j = p(ADJ); return q(`the ${j[0]} ${c[0]} is ___ [the ${a}], not on the floor.`, 'on', ['in', 'under', 'at'], 'Encima y tocando: on.', `${c[2].replace('una', 'la').replace('un ', 'el ')} ${j[fem(c) ? 2 : 1]} está sobre ${e}, no en el piso.`); },
    () => { const [b, be] = p(l('cat:el gato|dog:el perro|ball:la pelota|bag:la bolsa|box:la caja|shoe:el zapato').map((x) => x.split(':'))), [a, e] = p(l('table:la mesa|chair:la silla|bed:la cama|car:el carro|desk:el escritorio').map((x) => x.split(':'))), n = alguien(); return q(`${n} looks [down]: the ${b} is ___ [the ${a}].`, 'under', ['on', 'in', 'between'], 'Debajo: under.', `${n} mira hacia abajo: ${be} está debajo de ${e}.`.replace('de el ', 'del ')); },
    () => { const L = l('bank:el banco|school:la escuela|hotel:el hotel|store:la tienda|hospital:el hospital|park:el parque|library:la biblioteca|museum:el museo').map((x) => x.split(':')), a = p(L), b = p(L.filter((x) => x !== a)), n = alguien(); return q(`${n} works at the ${a[0]} ___ [the ${b[0]}].`, 'next to', ['next', 'under', 'between'], 'Al lado: next to, siempre con to.', `${n} trabaja en ${a[1]} al lado de ${b[1]}.`.replace('de el ', 'del ')); },
  ], ['Estas palabras dicen dónde está algo.', '"En" puede ser in (dentro) u on (encima).', ['Dentro de la caja: in.', 'Encima de la mesa: on.', 'Debajo de la mesa: under.', 'Al lado del banco: next to.']]),
  T('que-pregunta', 'What, who, where, how', 'what?', ['_? A book=what', '_? My sister=who', '_? At home=where', '_? Fine=how'], [
    () => { const c = p([...COSAS, ...CON_ES]), a = p(ADJ), b = p(ADJ.filter((x) => x !== a)); return q(`___ is this? "[It's ${/^[aeiou]/.test(a[0]) ? 'an' : 'a'} ${a[0]} ${c[0]}]."`, 'What', ['Who', 'Where', 'When'], 'La respuesta es una cosa: What.', `¿Qué es esto? "Es ${c[2]} ${a[fem(c) ? 2 : 1]}".`); },
    () => { const n = ella(), [x, xe] = p(l('sister:hermana|friend:amiga|teacher:maestra|boss:jefa|neighbor:vecina').map((y) => y.split(':'))), [a, e] = p(ESTOY); return q(`___ is ${a}? "[${n}], my ${x}."`, 'Who', ['What', 'Where', 'How'], 'La respuesta es una persona: Who.', `¿Quién está ${e}? "${n}, mi ${xe}".`); },
    () => { const n = alguien(), [a, e] = p(ESTOY.filter((x) => x[0] !== 'here')), [t, te] = p(CUANDO); return q(`___ is ${n} ${t}? "[${may(a)}]."`, 'Where', ['Who', 'What', 'When'], 'La respuesta es un lugar: Where.', `¿Dónde está ${n} ${te}? "${may(e)}".`); },
    () => { const n = alguien(), [t, te] = p(CUANDO), [a, ae] = p(l('Fine, thanks:Bien, gracias|Very well:Muy bien|A little tired:Con un poco de cansancio').map((x) => x.split(':'))); return q(`___ is ${n} ${t}? "[${a}]."`, 'How', ['Who', 'What', 'When'], 'La respuesta dice cómo está: How.', `¿Cómo está ${n} ${te}? "${ae}".`); },
    () => { const [c, ce] = p(l('class:la clase|party:la fiesta|exam:el examen|meeting:la reunión|movie:la película|game:el juego').map((x) => x.split(':'))), [d, de] = p(l('On Monday:El lunes|On Friday:El viernes|Tomorrow:Mañana|At nine:A las nueve|In May:En mayo|Today:Hoy').map((x) => x.split(':'))), n = alguien(); return q(`${n} asks: ___ is the ${c}? "[${d}]."`, 'when', ['who', 'where', 'what'], 'La respuesta es un tiempo: when.', `${n} pregunta: ¿cuándo es ${ce}? "${de}".`); },
  ], ['La primera palabra de la pregunta dice qué quieres saber.', 'Mira la respuesta: ahí está la pista.', ['Una cosa: what.', 'Una persona: who.', 'Un lugar: where.', 'Cómo está: how.']]),
  T('unir', 'And, but, because, or', 'because', ['coffee _ milk=and', 'I like it, _ it is expensive=but', 'I eat _ I am hungry=because', 'tea _ coffee?=or'], [
    () => { const v = accion(), w = p(ACCIONES.filter((x) => x !== v)), n = alguien(), [t, te] = p(SIEMPRE); return q(`${n} [${v.s}] ${v.o} ___ [${w.s}] ${w.o} ${t}.`, 'and', ['but not', 'because', 'or not'], 'Suma dos cosas: and.', `${n} ${v.c[2]} ${v.oe} y ${w.c[2]} ${w.oe} ${te}.`.replace(/ y (?=i)/, ' e ')); },
    () => { const [g, ge] = p(GUSTOS), [h, he] = p(GUSTOS.filter((x) => x[0] !== g)), s = alguien(); return q(`${s} [likes] ${g}, ___ [doesn't like] ${h}.`, 'but', ['because', 'or', 'so'], 'Las dos partes se oponen: but.', `A ${s} le gusta${/^(los|las) /.test(ge) ? 'n' : ''} ${ge}, pero no le gusta${/^(los|las) /.test(he) ? 'n' : ''} ${he}.`); },
    () => { const [a, ae, b, be] = p(l('is at the hospital:está en el hospital:she is sick:está enferma|is eating:está comiendo:she is hungry:tiene hambre|is at home:está en casa:it is late:es tarde|is running:está corriendo:she is late:va tarde|is happy:está feliz:it is Friday:es viernes|is studying:está estudiando:the exam is tomorrow:el examen es mañana').map((x) => x.split(':'))), n = ella(), [t, te] = p(CUANDO.slice(0, 2)); return q(`${n} ${a} ${t} ___ [${b}].`, 'because', ['but', 'or', 'and not'], 'La segunda parte dice por qué: because.', `${n} ${ae} ${te} porque ${be}.`); },
    () => { const [g, ge] = p(COMIDA), [h, he] = p(COMIDA.filter((x) => x[0] !== g)), n = alguien(); return q(`${n}, [do you want] ${g} ___ ${h}?`, 'or', ['but', 'because', 'so'], 'Hay que escoger entre dos: or.', `${n}, ¿quieres ${ge} o ${he}?`); },
  ], ['Estas palabras unen dos ideas y dicen qué relación tienen.', 'Because explica la razón; but muestra lo contrario.', ['Suma: and.', 'Lo contrario: but.', 'La razón: because.', 'Escoger: or.']]),
];
