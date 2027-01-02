// Lo que se canjea con puntos. Los avatares son figuras propias: herramientas/caras.py y herramientas/avatares.py.
// Los marcos y fondos se dibujan en css/perfil.css (y los que llevan adornos, en js/perfil.js).
// id: [nombre, precio en puntos]. Con precio 0 es de todos.
export const AVATARES = {
  m0: ['Ana', 0], h0: ['Leo', 0], m1: ['Zoe', 0], h1: ['Max', 0], m2: ['Eva', 0], h2: ['Ian', 0], m3: ['Mia', 0], h3: ['Teo', 0],
  rana: ['Rana', 10], conejo: ['Conejo', 10], gato: ['Gato', 15], perro: ['Perro', 15], oso: ['Oso', 25], pinguino: ['Pingüino', 30], buho: ['Búho', 40], zorro: ['Zorro', 50], panda: ['Panda', 60],
  perezoso: ['Perezoso', 80], tucan: ['Tucán', 80], fantasma: ['Fantasma', 100], ninja: ['Ninja', 120], pirata: ['Pirata', 120], robot: ['Robot', 150], extraterrestre: ['Marciano', 180],
  astronauta: ['Astronauta', 220], corona: ['Realeza', 300], unicornio: ['Unicornio', 350], dragon: ['Dragón', 500],
};
// Los que ya son de Meshy y se mueven: figuras/avatares/<id>-vivo.webp. Se hacen con herramientas/avatar-meshy.mjs.
// El número es la versión: súbelo al cambiar sus imágenes, para que nadie vea las viejas.
export const VIVOS = { zorro: 1 };
export const MARCOS = {
  nada: ['Sin marco', 0], azul: ['Azul', 8], coral: ['Coral', 8], puntos: ['Puntos', 15], doble: ['Doble', 20], dulce: ['Caramelo', 40], arcoiris: ['Arcoíris', 70],
  hielo: ['Hielo', 90], laurel: ['Laurel', 120], neon: ['Neón', 150], estrellas: ['Estrellas', 200], fuego: ['Fuego', 300], galaxia: ['Galaxia', 400], oro: ['Oro', 600],
};
export const FONDOS = {
  celeste: ['Celeste', 0], menta: ['Menta', 5], durazno: ['Durazno', 5], lavanda: ['Lavanda', 5], limon: ['Limón', 5], atardecer: ['Atardecer', 25], oceano: ['Océano', 25], bosque: ['Bosque', 40], confeti: ['Confeti', 60], noche: ['Noche', 60], aurora: ['Aurora', 100],
};
export const COSAS = [['a', 'avatar', 'Figuras', AVATARES], ['m', 'marco', 'Marcos', MARCOS], ['f', 'fondo', 'Fondos', FONDOS]];
export const PRECIO = Object.fromEntries(COSAS.flatMap(([c, , , l]) => Object.entries(l).map(([id, [, p]]) => [`${c}-${id}`, p])));
