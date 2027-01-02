# Gramática por patrones

Web en español para practicar la gramática del TOEIC por patrones: 62 lecciones desde cero (A0) hasta C1, cada una con 5 niveles (entiende, identifica, elige, corrige, escribe) y un examen final que recomienda qué repasar; reto de piezas (noun, verb, adjective, adverb) en cinco niveles, traducción y pronunciación al tocar cualquier palabra, examen de nivel, simulacro de la Parte 5, plan de 12 semanas y repaso a 1, 3 y 7 días.

Es un sitio estático: no se compila nada y no necesita servidor. Las frases se inventan en el navegador combinando plantillas y vocabulario, y cada dispositivo recuerda las que ya salieron para no repetirlas.

## Publicar en GitHub Pages

En el repositorio: Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Probar en tu computadora

    python3 -m http.server 8000     # abre http://localhost:8000
    npm test                        # genera miles de preguntas y las revisa

## Antes de publicar

    node herramientas/versiones.mjs # pone la huella de cada archivo en index.html; npm test avisa si falta

## Dónde está cada cosa

- `data/areas.js`: las 14 áreas de las que hablan las frases (oficina, viajes, hotel, restaurante, salud, educación, tecnología, construcción, ambiente, transporte, arte, deporte, tiendas y ciencia). Cada pregunta toma un área distinta. Agregar verbos y objetos aquí multiplica las frases.
- `data/vocabulario.js`: nombres de personas, ciudades, adjetivos y vocabulario que comparten todas las áreas.
- `data/temas.js`: niveles, lecciones, patrones y plantillas de preguntas.
- `data/cero.js`: el nivel A0, desde cero, con traducción en cada oración.
- `data/porque.js` y `data/porque-largo.js`: la explicación corta y la completa de cada lección.
- `data/verbos.js`, `data/figuras.js`, `data/slang.js`: verbos, palabras con figura y slang por nivel.
- `data/verbos-niveles.js`: las oraciones de los 6 niveles de cada verbo, de A0 a C1. Un verbo se completa al pasar los 6. Lo hecho antes de que hubiera niveles cuenta como A0.
- `data/verbos-mas.js`: los verbos no esenciales, con marcas que dicen qué oraciones les quedan. Se ven con el filtro de la lista de verbos. El avance de la portada cuenta solo los esenciales.
- `voz/palabras/pendientes.txt`: palabras nuevas que aún no tienen grabación. Al grabarlas se quitan de la lista; `npm test` avisa si falta alguna que no esté ahí.
- `js/practica.js`: práctica de verbos, figuras y slang. `js/explica.js`: explicación completa y ayuda.
- `figuras/`: las 288 figuras del vocabulario y `figuras/personas/`, los personajes de los diálogos. Son originales: se modelan y se generan en 3D con `herramientas/figuras.py`, `herramientas/figuras_mas.py` (los temas 4, 5 y 6 de cada nivel) y `herramientas/caras.py` (Blender, módulo `bpy`), con las piezas de `herramientas/base3d.py`.
- `js/ortografia.js`: compara lo escrito letra por letra. Casi bien vale medio punto; si solo falta el apóstrofo, 0.75.
- `data/piezas.js`: oraciones con cada palabra marcada, para el reto de piezas.
- `data/diccionario.js`: significado de cada palabra. Si agregas vocabulario, `npm test` avisa qué palabras faltan aquí o no tienen audio.
- `js/progreso.js`: puntaje, marcos (bronce desde 80, plata desde 90, oro con 100), lecciones dominadas, fechas de repaso y lista de fallos. Un fallo sale de la lista al acertarlo tantas veces como se falló, hasta 3.
- `js/historias.js`: conversaciones y lecturas por tema, en 5 etapas. Los guiones están en `data/historias.js` (temas 1 a 3) y `data/historias-mas.js` (temas 4 a 6); cambian de nombres, datos y guion. Cada guion cuenta una sola cosa de principio a fin y trae 3 preguntas de 4 respuestas, como las partes 3 y 7 del TOEIC. Dos datos que dependen uno del otro se unen con `{y~x:...}`.
- `js/examen.js` y `data/examen.js`: examen final de cada nivel, de 10, 20 o 30 preguntas. Solo se escribe donde hay una respuesta posible.
- `js/toeic.js`, `js/toeic-arma.js` y `css/toeic.css`: examen estilo TOEIC, completo (200 preguntas) o corto (50). `toeic-arma.js` arma el examen, califica y calcula el nivel, sin pantalla. Pasar de aciertos a puntos es una aproximación: ETS no publica su tabla exacta. El nivel usa los mínimos por sección del MCER y queda en el menor de los dos.
- `data/toeic/`: preguntas originales de las 7 partes, instrucciones y consejos por habilidad. Si cambias un texto de Listening, vuelve a grabarlo: `node herramientas/toeic_guion.mjs` escribe el guion y `herramientas/toeic_audio.py` graba `toeic/audio/` y rehace `data/toeic/cortes.js`.
- `js/enteras.js`: ninguna palabra de una tarjeta se parte en dos renglones; si no cabe, baja la letra de todo el grupo.
- `js/viudas.js`: ninguna palabra queda sola en el último renglón; sube achicando un poco la letra o bajan dos o más.
- `js/hoja.js`: el texto de una lectura va tan grande como quepa en su cuadro (de 20 a 36 px); si es largo, se desliza.
- `js/escenas.js`: la escena del final según el tema o la lección, y el confeti.
- `js/memoria.js`: el "Repaso de hoy", que mezcla lo aprendido y cambia el formato. Las fechas (1, 3, 7, 16, 35 y 75 días) están en `js/progreso.js`.
- `data/figuras-mas.js` y `data/oraciones-mas.js`: los temas 4, 5 y 6 de cada nivel. Todavía no tienen conversaciones ni lecturas; cuando un tema tenga su guion en `data/historias.js`, aparecen solas.
- `data/oraciones.js`: oraciones de las palabras con figura y del slang.
- `marca/`: iconos con el símbolo de PRISMA Lab en blanco sobre azul. La pantalla de carga está al inicio de `index.html` y es la misma de prismalabcr.com.
- `js/app.js`: pantallas. `leer()` y `guardar()` son el único punto donde se guarda el progreso.
- `js/crono.js`: cuánto se tarda en cada respuesta. Con eso y los fallos, `medir()` y `flojas()` de `js/progreso.js` deciden qué recomienda "Para ti".
- `figuras/chicas/`: copias de 180 px para donde las figuras se ven pequeñas. Se rehacen con `herramientas/chicas.py`. `figuras/anda/dog.webp` es el perro caminando, en 8 cuadros: `herramientas/figuras.py carpeta 240 40 0/1 camina`.
- El menú tiene cinco entradas. Practicar abre `#practicar`, y Perfil y Progreso reúnen varias pantallas con pestañas: `GRUPOS` y `cima()` en `js/app.js`. Sonido, voz y cuenta están en Ajustes.
- `js/camino.js`: el camino de paradas de cada nivel, con sus personajes y letreros. Todas las paradas están abiertas.
- `js/tablero3d.js`: piezas y bloques 3D, con Three.js 0.185.0 (licencia MIT, en `js/vendor`).
- `js/palabras.js`: globo con el significado, icono para escuchar, botón de voz natural y Traducir.
- `js/voz-worker.js` dice las oraciones cortas después de una frase previa que recorta, porque el modelo deja mudas sus primeras palabras. `js/hora.js` (`renglones`) pone la respuesta de una pregunta en su propio renglón.
- En `js/app.js`, `paradas(n)` es el orden del camino de un nivel, `siguiente()` da lo primero que falta y `lleno(n)` es el avance que muestran todas las pantallas. `errores(n)` es la práctica extra de tocar el error.
- `js/nube.js` y `js/cuenta.js`: cuentas con Google o con correo verificado, y progreso en línea, con Firebase. Los datos del proyecto van en `js/firebase-config.js` y las reglas de acceso en `firebase/firestore.rules`. Se practica con cuenta o como invitado. El progreso de invitado queda solo en el dispositivo y se puede transferir una vez, a una sola cuenta. Con la configuración vacía, la página funciona sin cuentas. Cada guardado lleva un número (`rev`) que debe ser el siguiente al anterior: las reglas rechazan el de un dispositivo atrasado. Cambiar el archivo de reglas no cambia nada en línea hasta publicarlo en la consola de Firebase.
- `js/puntos.js`: puntos por nivel completo. A0 da 1, A1 2, A2 3, B1 4, B2 5 y C1 6, por la nota (80 da 0.8, 90 da 0.9 y 100 da el doble), más 1% por cada acierto seguido, hasta 100%. Salen del progreso, así que no se cobran dos veces.
- `js/perfil.js` y `css/perfil.css`: nombre de usuario, perfil, tienda, ranking y las monedas que vuelan al saldo al terminar (`vuela()`, con el sonido de `monedas()` en `js/sonido.js`). Precios y nombres en `data/tienda.js`. Los avatares se modelan con `herramientas/avatares.py`.
- `js/zorro.js`: el zorro 3D de la portada, que saluda al tocarlo (`saludo()` en `js/sonido.js`). `figuras/zorro/zorro.glb` y el saludo se generan con `herramientas/zorro.mjs` a partir del archivo de Meshy, que no está en el repositorio.
- Figuras de Meshy: `node herramientas/avatar-meshy.mjs personaje.glb zorro` hace la foto y el saludo animado, y el id se agrega a `VIVOS` en `data/tienda.js`. Conserva su id, su nombre y su precio, así que quien ya la tenía la sigue teniendo.
- `js/filtro.js`: qué nombres se aceptan. La lista está en `herramientas/filtro-palabras.txt`; al cambiarla, `node herramientas/filtro.mjs` rehace `data/filtro.js`, que solo trae huellas.
- `js/publico.js`: lo que se publica en el ranking. Un invitado usa una identidad anónima de Firebase. Necesita activado el ingreso **Anónimo** en Authentication y publicadas las reglas de `firebase/firestore.rules`. El navegador calcula los puntos: las reglas limitan formatos, topes y nombres, pero no pueden comprobar que alguien hizo de verdad las lecciones.
- `js/voz.js` y `js/voz-worker.js`: 10 voces, 5 de mujer y 5 de hombre (`data/voces.js`), que se eligen en Ajustes. `voz/muestras/` trae la presentación de cada una. `voz/palabras/` trae las palabras grabadas; `voz/frases/` trae grabadas las oraciones de las conversaciones y lecturas, un archivo por texto y voz (`m-` mujer, `h-` hombre; las conversaciones reparten 13 voces de Kokoro 82M, Apache 2.0): un índice `{oración: [inicio, largo]}` seguido de los MP3. Si cambias un texto de `data/historias.js`, las oraciones nuevas las dice el modelo hasta que se graben. Las demás oraciones las crea el modelo de `voz/modelo3/` en el navegador de cada persona. El modelo pesa 103 MB, se baja solo si la persona acepta y queda guardado en su dispositivo.
- `js/candado.js`: impide seleccionar, copiar, arrastrar, guardar e imprimir el texto, menos en los campos donde se escribe. Frena lo directo; no es una protección total, porque el repositorio es público.
- `js/sonido.js`: efectos de sonido y volúmenes. `js/musica.js` y `musica/calma.mp3`: música de fondo original, creada con `herramientas/musica.py`.

## Licencias de terceros

- Three.js 0.185.0, con GLTFLoader y el decodificador de meshoptimizer (`js/vendor/three-gltf.min.js`): MIT.
- onnxruntime-web 1.22.0 (`js/vendor/ort`): MIT, Microsoft Corporation.
- Lexend (`fuentes/lexend.woff2`): SIL Open Font License 1.1, The Lexend Project Authors.
- Firebase JS SDK 13.5.1 (`js/vendor/firebase`): Apache 2.0.
- Lista de groserías LDNOOBW (en `data/filtro.js`, convertida en huellas y ampliada): CC BY 4.0, Shutterstock y colaboradores.
- Voces del Listening (`toeic/audio/`): creadas con Kokoro 82M, Apache 2.0. Son sintéticas.
- Fotos del Listening (`toeic/fotos/`): CC BY 2.0. Autores y enlaces en la página `#toeic-creditos`.
- Voz Supertonic 3 (`voz/`): el código es MIT (`voz/LICENSE-codigo-MIT.txt`) y el modelo es OpenRAIL-M, que permite usarlo y compartirlo con condiciones de uso: están en `voz/LICENSE-modelo-OpenRAIL-M.txt` (Attachment A) y pasan a quien copie este repositorio. Copyright (c) 2026 Supertone Inc. Los archivos están modificados: pesos guardados en 8 bits, divididos en partes y con sus 10 voces en un solo archivo. Las voces son sintéticas.

Los puntajes por nivel son los mínimos de Listening + Reading que publica ETS en su tabla del MCER.

TOEIC es una marca registrada de ETS. ETS no patrocina ni respalda este sitio.
