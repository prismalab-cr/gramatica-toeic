import { MAS } from './figuras-mas.js';

// Vocabulario con figuras: seis temas de 8 palabras por nivel, los tres primeros aquí y los
// otros tres en figuras-mas.js (se agregan al final: el orden es la clave del progreso). Son palabras que en
// ese nivel ya cuestan, y luego salen en las oraciones de sus lecciones.
// palabra|significado|oración donde solo cabe esa palabra del tema|verbo que la usa
const TEMAS = {
  A0: [['La casa', `house|casa|We live in a small ___ with a garden.|clean
door|puerta|Please close the ___ when you go out.|close
window|ventana|Open the ___. It is hot in here.|open
chair|silla|Sit on this ___, please.|clean
bed|cama|I sleep in a big ___.|buy
key|llave|I can't open my car without the ___.|need
clock|reloj|The ___ says it is nine in the morning.|see
phone|teléfono|I call my mother on the ___.|use`],
  ['La comida', `bread|pan|I make a sandwich with ___ and cheese.|buy
milk|leche|The baby drinks warm ___.|drink
egg|huevo|I eat one ___ in the morning.|cook
apple|manzana|This red ___ is from our tree.|eat
coffee|café|He drinks a hot black ___ every morning.|drink
rice|arroz|In Asia, many people eat white ___ every day.|cook
fish|pescado, pez|The ___ lives in the water.|cook
water|agua|Plants need sun and ___.|drink`],
  ['La calle', `car|carro|My father drives his ___ to work.|wash
bus|autobús|Forty people go to work in the same ___.|take
dog|perro|The ___ says "woof" when he sees a stranger.|walk
cat|gato|The ___ drinks milk and says "meow".|feed
school|escuela|The children study at ___.|visit
hospital|hospital|The doctor works in a ___.|visit
tree|árbol|The bird sleeps in that tall ___.|see
shoe|zapato|I have one ___ on my left foot.|clean`]],
  A1: [['De viaje', `luggage|equipaje|Put your clothes in the ___.|carry
passport|pasaporte|You need a ___ to enter another country.|check
map|mapa|Look at the ___ to find the street.|check
airplane|avión|The ___ flies over the ocean.|clean
umbrella|paraguas|It is raining. Take your ___.|open
camera|cámara|She takes photos with her new ___.|repair
ticket|boleto, entrada|Show your train ___ to the driver.|print
hotel|hotel|We slept two nights in a ___ near the beach.|visit`],
  ['En el trabajo', `calendar|calendario|Write the date of the party on the ___.|check
envelope|sobre|Put the letter in this ___.|open
newspaper|periódico|My grandfather reads the ___ every morning.|deliver
printer|impresora|The ___ has no paper.|repair
briefcase|maletín|The lawyer carries her papers in a ___.|carry
badge|gafete, insignia|Your name is on your ___.|check
scissors|tijeras|Cut the paper with the ___.|clean
computer|computadora|He writes emails on his ___.|repair`],
  ['Salud y casa', `medicine|medicina|Take this ___ after you eat.|buy
thermometer|termómetro|The ___ says you have a fever.|use
bandage|venda, curita|Put a ___ on that cut.|replace
glove|guante|I lost one ___ and now my hand is cold.|find
helmet|casco|Builders wear a ___ on their heads.|clean
ladder|escalera de mano|He climbs the ___ to paint the roof.|use
toolbox|caja de herramientas|The hammer is inside the ___.|open
basket|canasta|Put the dirty clothes in the ___.|carry`]],
  A2: [['Compras', `receipt|recibo|Keep the ___ if you want to return the shoes.|check
wallet|billetera, cartera|He keeps his money in his ___.|find
gift|regalo|She opened her birthday ___.|wrap
label|etiqueta|The price is on the ___.|print
package|paquete|The mail carrier left a ___ at the door.|deliver
coin|moneda|The machine needs a one-dollar ___.|collect
necklace|collar|She wears a gold ___ around her neck.|sell
dress|vestido|She bought a long red ___ for the wedding.|return`],
  ['Transporte', `truck|camión|The ___ delivers furniture to our store.|wash
bridge|puente|The cars cross the river on the ___.|paint
ferry|transbordador|The ___ takes people to the island.|book
fuel|combustible|The car stopped because it had no ___.|buy
ambulance|ambulancia|The ___ took the patient to the hospital.|call
anchor|ancla|The ship dropped its ___ near the port.|clean
helicopter|helicóptero|A ___ can land on the roof of a building.|repair
seat|asiento|Please return to your ___ and stay there.|book`],
  ['Oficina y taller', `battery|batería, pila|My phone is off because the ___ is dead.|replace
flashlight|linterna|Use a ___ when the lights go out.|use
lock|candado, cerradura|Nobody can open this ___ without the code.|replace
chart|gráfico|The ___ shows our sales for each month.|update
folder|carpeta|Keep all these documents in one ___.|organize
hammer|martillo|Hit the nail with the ___.|use
bell|campana, timbre|The ___ rings when the class ends.|check
clipboard|tabla para escribir|The nurse writes on a ___ while she walks.|use`]],
  B1: [['Oficina', `agreement|acuerdo|After a long talk, both companies reached an ___.|review
signature|firma|The contract is not valid without your ___.|check
salary|salario|She accepted the job because the ___ was high.|increase
announcement|anuncio|Everyone listened to the ___ over the speakers.|prepare
deadline|fecha límite|We must finish today because the ___ is midnight.|change
agenda|orden del día|The first item on the ___ is the new office.|prepare
award|premio|The best employee receives an ___ every year.|receive
suggestion|sugerencia|He made a ___ to improve the service.|review`],
  ['Industria', `factory|fábrica|The ___ produces two thousand cars a day.|inspect
shipment|envío, cargamento|The ___ left the port with three hundred boxes.|track
crop|cultivo, cosecha|The farmers lost their ___ because of the storm.|harvest
equipment|equipo, equipamiento|All the kitchen ___ must be cleaned after use.|inspect
warning|advertencia|The red light is a ___ of danger.|print
recycling|reciclaje|Bottles and paper go in the ___ bin.|collect
crane|grúa|A tall ___ lifted the steel to the tenth floor.|inspect
brick|ladrillo|They built the wall with red ___.|order`],
  ['Servicios', `prescription|receta médica|The pharmacist needs a ___ from your doctor.|write
laboratory|laboratorio|The blood samples are tested in the ___.|clean
emergency|emergencia|In an ___, leave the building by the stairs.|report
audience|público|The ___ clapped at the end of the play.|greet
performance|función, desempeño|Tonight's ___ starts at eight on the main stage.|record
exhibition|exposición|The museum opened an ___ of modern paintings.|visit
beverage|bebida|Your meal includes a cold ___.|serve
reservation|reservación|I have a ___ for two nights under the name Kim.|confirm`]],
  B2: [['Finanzas', `refund|reembolso|The store gave me a full ___ for the broken lamp.|request
growth|crecimiento|Sales went from ten to fifty, which is rapid ___.|measure
decline|descenso|Fewer visitors came, so there was a ___ in income.|explain
target|meta, objetivo|We sold 500 units, exactly our monthly ___.|review
invoice|factura|Please pay this ___ within thirty days.|send
investment|inversión|Buying that land was a good long-term ___.|protect
lawsuit|demanda judicial|The customer filed a ___ against the company in court.|win
savings|ahorros|She used her ___ to open a small bakery.|check`],
  ['Operaciones', `headquarters|sede central|The company moved its ___ to a taller building downtown.|visit
obstacle|obstáculo|The lack of time was the main ___ to the project.|remove
warehouse|almacén, bodega|The products are stored in a ___ before delivery.|inspect
component|componente|Each ___ fits into the next one to form the machine.|install
procedure|procedimiento|Follow the safety ___ step by step.|review
inventory|inventario|We count the ___ to know how many products are left.|update
expiration|vencimiento|Check the ___ date on the milk.|check
certificate|certificado|You will receive a ___ when you complete the course.|print`],
  ['Clientes y viajes', `itinerary|itinerario|Our ___ includes three cities in five days.|change
feedback|comentarios, opinión|We ask customers for ___ to improve our service.|collect
brochure|folleto|The ___ has photos of all our tours.|design
accommodation|alojamiento|The price covers ___ in a four-star hotel.|book
vehicle|vehículo|Every ___ in the parking lot needs a permit.|rent
souvenir|recuerdo de viaje|He bought a small ___ to remember the trip.|buy
passenger|pasajero|One ___ missed the flight to Boston.|help
appliance|electrodoméstico|A washing machine is a common home ___.|repair`]],
  C1: [['Estrategia', `breakthrough|avance decisivo|The new vaccine was a major scientific ___.|announce
milestone|hito|Reaching one million users was an important ___.|achieve
incentive|incentivo|Extra vacation days are an ___ to work harder.|offer
scrutiny|escrutinio, examen minucioso|The accounts are under close ___ by the inspectors.|avoid
leverage|influencia, ventaja|Having two offers gave her ___ in the negotiation.|gain
turnover|rotación de personal; facturación|High staff ___ means people leave the company often.|reduce
merger|fusión de empresas|The ___ joined the two banks into one.|approve
setback|contratiempo|The fire was a serious ___, but the work continued.|overcome`],
  ['Legal y finanzas', `compliance|cumplimiento|The audit confirmed full ___ with the law.|verify
liability|responsabilidad legal|The company accepted ___ for the damage it caused.|accept
warranty|garantía|The repair is free because the car is under ___.|extend
surplus|excedente|We produced too much and now have a ___ of parts.|sell
reimbursement|reembolso|Submit your hotel receipts for ___.|request
bankruptcy|bancarrota|The airline lost all its money and declared ___.|avoid
tenant|inquilino|The new ___ pays the rent on the first of the month.|contact
subsidiary|filial|The parent company opened a ___ in Peru.|sell`],
  ['Personas e ideas', `consensus|consenso|After hours of debate, everyone agreed and reached a ___.|build
expertise|pericia, conocimiento experto|We hired her for her ___ in tax law.|share
resignation|renuncia|The director handed in her ___ and left in May.|accept
endorsement|respaldo, apoyo público|The famous player's ___ helped sell the shoes.|receive
venue|sede, lugar del evento|The concert was moved to a larger ___.|book
draft|borrador|This is only a first ___; we will correct it later.|edit
outage|corte de servicio|The power ___ left the city dark for hours.|report
workforce|personal, fuerza laboral|Half of the company's ___ works from home.|train`]],
};
export const figuras = Object.entries(TEMAS).flatMap(([nivel, l]) => [...l, ...MAS[nivel]].map(([nombre, t], i) => ({
  id: `${nivel}-${i}`, nivel, nombre, palabras: t.split('\n').map((x) => { const [w, es, frase, v] = x.split('|'); return { w, es, frase, v }; }),
})));
export const figura = Object.fromEntries(figuras.map((x) => [x.id, x]));
export const palabrasDe = (nivel) => figuras.filter((x) => x.nivel === nivel).flatMap((x) => x.palabras);
// Palabras correctas que en Estados Unidos, el inglés del TOEIC, se usan poco así.
export const usoRaro = { accommodation: 'En Estados Unidos lo normal es <b lang="en">accommodations</b>, con -s. Sin -s se usa más en el Reino Unido.' };
