// Vocabulario con figuras: tres temas de 8 palabras por nivel. Son palabras que en
// ese nivel ya cuestan, y luego salen en las oraciones de sus lecciones.
// palabra|significado|figura|oración donde solo cabe esa palabra del tema|verbo que la usa
const TEMAS = {
  A0: [['La casa', `house|casa|house|We live in a small ___ with a garden.|clean
door|puerta|door|Please close the ___ when you go out.|close
window|ventana|window|Open the ___. It is hot in here.|open
chair|silla|chair|Sit on this ___, please.|clean
bed|cama|bed|I sleep in a big ___.|buy
key|llave|key|I can't open my car without the ___.|need
clock|reloj|mantelpiece-clock|The ___ says it is nine in the morning.|see
phone|teléfono|mobile-phone|I call my mother on the ___.|use`],
  ['La comida', `bread|pan|bread|I make a sandwich with ___ and cheese.|buy
milk|leche|glass-of-milk|The baby drinks warm ___.|drink
egg|huevo|egg|The chicken has one white ___.|cook
apple|manzana|red-apple|This red ___ is from our tree.|eat
coffee|café|hot-beverage|He drinks a hot black ___ every morning.|drink
rice|arroz|cooked-rice|In Asia, many people eat white ___ every day.|cook
fish|pescado, pez|fish|The ___ lives in the water.|cook
water|agua|droplet|Plants need sun and ___.|drink`],
  ['La calle', `car|carro|automobile|My father drives his ___ to work.|wash
bus|autobús|bus|Forty people go to work in the same ___.|take
dog|perro|dog-face|The ___ says "woof" when he sees a stranger.|walk
cat|gato|cat-face|The ___ drinks milk and says "meow".|feed
school|escuela|school|The children study at ___.|visit
hospital|hospital|hospital|The doctor works in a ___.|visit
tree|árbol|deciduous-tree|The bird sleeps in that tall ___.|see
shoe|zapato|running-shoe|I have one ___ on my left foot.|clean`]],
  A1: [['De viaje', `luggage|equipaje|luggage|Put your clothes in the ___.|carry
passport|pasaporte|passport-control|You need a ___ to enter another country.|check
map|mapa|world-map|Look at the ___ to find the street.|check
airplane|avión|airplane|The ___ flies over the ocean.|clean
umbrella|paraguas|umbrella-with-rain-drops|It is raining. Take your ___.|open
camera|cámara|camera|She takes photos with her new ___.|repair
ticket|boleto, entrada|ticket|Show your train ___ to the driver.|print
hotel|hotel|hotel|We slept two nights in a ___ near the beach.|visit`],
  ['En el trabajo', `calendar|calendario|calendar|Write the date of the party on the ___.|check
envelope|sobre|envelope|Put the letter in this ___.|open
newspaper|periódico|newspaper|My grandfather reads the ___ every morning.|deliver
printer|impresora|printer|The ___ has no paper.|repair
briefcase|maletín|briefcase|The lawyer carries her papers in a ___.|carry
badge|gafete, insignia|name-badge|Your name is on your ___.|check
scissors|tijeras|scissors|Cut the paper with the ___.|clean
computer|computadora|laptop|He writes emails on his ___.|repair`],
  ['Salud y casa', `medicine|medicina|pill|Take this ___ after you eat.|buy
thermometer|termómetro|thermometer|The ___ says you have a fever.|use
bandage|venda, curita|adhesive-bandage|Put a ___ on that cut.|replace
glove|guante|gloves|I lost one ___ and now my hand is cold.|find
helmet|casco|rescue-workers-helmet|Builders wear a ___ on their heads.|clean
ladder|escalera de mano|ladder|He climbs the ___ to paint the roof.|use
toolbox|caja de herramientas|toolbox|The hammer is inside the ___.|open
basket|canasta|basket|Put the dirty clothes in the ___.|carry`]],
  A2: [['Compras', `receipt|recibo|receipt|Keep the ___ if you want to return the shoes.|check
wallet|billetera, cartera|purse|He keeps his money in his ___.|find
gift|regalo|wrapped-gift|She opened her birthday ___.|wrap
label|etiqueta|label|The price is on the ___.|print
package|paquete|package|The mail carrier left a ___ at the door.|deliver
coin|moneda|coin|The machine needs a one-dollar ___.|collect
necklace|collar|prayer-beads|She wears a gold ___ around her neck.|sell
dress|vestido|dress|She bought a long red ___ for the wedding.|return`],
  ['Transporte', `truck|camión|delivery-truck|The ___ delivers furniture to our store.|wash
bridge|puente|bridge-at-night|The cars cross the river on the ___.|paint
ferry|transbordador|ferry|The ___ takes people to the island.|book
fuel|combustible|fuel-pump|The car stopped because it had no ___.|buy
ambulance|ambulancia|ambulance|The ___ took the patient to the hospital.|call
anchor|ancla|anchor|The ship dropped its ___ near the port.|clean
helicopter|helicóptero|helicopter|A ___ can land on the roof of a building.|repair
seat|asiento|seat|Please return to your ___ and stay there.|book`],
  ['Oficina y taller', `battery|batería, pila|battery|My phone is off because the ___ is dead.|replace
flashlight|linterna|flashlight|Use a ___ when the lights go out.|use
lock|candado, cerradura|locked|Nobody can open this ___ without the code.|replace
chart|gráfico|bar-chart|The ___ shows our sales for each month.|update
folder|carpeta|file-folder|Keep all these documents in one ___.|organize
hammer|martillo|hammer|Hit the nail with the ___.|use
bell|campana, timbre|bell|The ___ rings when the class ends.|check
clipboard|tabla para escribir|clipboard|The nurse writes on a ___ while she walks.|use`]],
  B1: [['Oficina', `agreement|acuerdo|handshake|After a long talk, both companies reached an ___.|review
signature|firma|writing-hand|The contract is not valid without your ___.|check
salary|salario|money-bag|She accepted the job because the ___ was high.|increase
announcement|anuncio|loudspeaker|Everyone listened to the ___ over the speakers.|prepare
deadline|fecha límite|hourglass-not-done|We must finish today because the ___ is midnight.|change
agenda|orden del día|spiral-notepad|The first item on the ___ is the new office.|prepare
award|premio|trophy|The best employee receives an ___ every year.|receive
suggestion|sugerencia|light-bulb|He made a ___ to improve the service.|review`],
  ['Industria', `factory|fábrica|factory|The ___ produces two thousand cars a day.|inspect
shipment|envío, cargamento|ship|The ___ left the port with three hundred boxes.|track
crop|cultivo, cosecha|sheaf-of-rice|The farmers lost their ___ because of the storm.|harvest
equipment|equipo, equipamiento|hammer-and-wrench|All the kitchen ___ must be cleaned after use.|inspect
warning|advertencia|warning|The red light is a ___ of danger.|print
recycling|reciclaje|recycling-symbol|Bottles and paper go in the ___ bin.|collect
crane|grúa|building-construction|A tall ___ lifted the steel to the tenth floor.|inspect
brick|ladrillo|brick|They built the wall with red ___.|order`],
  ['Servicios', `prescription|receta médica|pill|The pharmacist needs a ___ from your doctor.|write
laboratory|laboratorio|test-tube|The blood samples are tested in the ___.|clean
emergency|emergencia|police-car-light|In an ___, leave the building by the stairs.|report
audience|público|busts-in-silhouette|The ___ clapped at the end of the play.|greet
performance|función, desempeño|performing-arts|Tonight's ___ starts at eight on the main stage.|record
exhibition|exposición|framed-picture|The museum opened an ___ of modern paintings.|visit
beverage|bebida|cup-with-straw|Your meal includes a cold ___.|serve
reservation|reservación|bellhop-bell|I have a ___ for two nights under the name Kim.|confirm`]],
  B2: [['Finanzas', `refund|reembolso|money-with-wings|The store gave me a full ___ for the broken lamp.|request
growth|crecimiento|chart-increasing|Sales went from ten to fifty, which is rapid ___.|measure
decline|descenso|chart-decreasing|Fewer visitors came, so there was a ___ in income.|explain
target|meta, objetivo|bullseye|We sold 500 units, exactly our monthly ___.|review
invoice|factura|page-facing-up|Please pay this ___ within thirty days.|send
investment|inversión|seedling|Buying that land was a good long-term ___.|protect
lawsuit|demanda judicial|balance-scale|The customer filed a ___ against the company in court.|win
savings|ahorros|money-bag|She used her ___ to open a small bakery.|check`],
  ['Operaciones', `headquarters|sede central|office-building|The company moved its ___ to a taller building downtown.|visit
obstacle|obstáculo|construction|The lack of time was the main ___ to the project.|remove
warehouse|almacén, bodega|department-store|The products are stored in a ___ before delivery.|inspect
component|componente|puzzle-piece|Each ___ fits into the next one to form the machine.|install
procedure|procedimiento|gear|Follow the safety ___ step by step.|review
inventory|inventario|card-file-box|We count the ___ to know how many products are left.|update
expiration|vencimiento|hourglass-done|Check the ___ date on the milk.|check
certificate|certificado|scroll|You will receive a ___ when you complete the course.|print`],
  ['Clientes y viajes', `itinerary|itinerario|world-map|Our ___ includes three cities in five days.|change
feedback|comentarios, opinión|speech-balloon|We ask customers for ___ to improve our service.|collect
brochure|folleto|open-book|The ___ has photos of all our tours.|design
accommodation|alojamiento|hotel|The price covers ___ in a four-star hotel.|book
vehicle|vehículo|sport-utility-vehicle|Every ___ in the parking lot needs a permit.|rent
souvenir|recuerdo de viaje|snow-capped-mountain|He bought a small ___ to remember the trip.|buy
passenger|pasajero|person-walking|One ___ missed the flight to Boston.|help
appliance|electrodoméstico|electric-plug|A washing machine is a common home ___.|repair`]],
  C1: [['Estrategia', `breakthrough|avance decisivo|rocket|The new vaccine was a major scientific ___.|announce
milestone|hito|chequered-flag|Reaching one million users was an important ___.|achieve
incentive|incentivo|carrot|Extra vacation days are an ___ to work harder.|offer
scrutiny|escrutinio, examen minucioso|magnifying-glass-tilted-left|The accounts are under close ___ by the inspectors.|avoid
leverage|influencia, ventaja|level-slider|Having two offers gave her ___ in the negotiation.|gain
turnover|rotación de personal; facturación|counterclockwise-arrows-button|High staff ___ means people leave the company often.|reduce
merger|fusión de empresas|link|The ___ joined the two banks into one.|approve
setback|contratiempo|cloud-with-lightning|The fire was a serious ___, but the work continued.|overcome`],
  ['Legal y finanzas', `compliance|cumplimiento|check-mark-button|The audit confirmed full ___ with the law.|verify
liability|responsabilidad legal|balance-scale|The company accepted ___ for the damage it caused.|accept
warranty|garantía|shield|The repair is free because the car is under ___.|extend
surplus|excedente|package|We produced too much and now have a ___ of parts.|sell
reimbursement|reembolso|money-with-wings|Submit your hotel receipts for ___.|request
bankruptcy|bancarrota|chart-decreasing|The airline lost all its money and declared ___.|avoid
tenant|inquilino|key|The new ___ pays the rent on the first of the month.|contact
subsidiary|filial|deciduous-tree|The parent company opened a ___ in Peru.|sell`],
  ['Personas e ideas', `consensus|consenso|handshake|After hours of debate, everyone agreed and reached a ___.|build
expertise|pericia, conocimiento experto|brain|We hired her for her ___ in tax law.|share
resignation|renuncia|waving-hand|The director handed in her ___ and left in May.|accept
endorsement|respaldo, apoyo público|thumbs-up|The famous player's ___ helped sell the shoes.|receive
venue|sede, lugar del evento|stadium|The concert was moved to a larger ___.|book
draft|borrador|memo|This is only a first ___; we will correct it later.|edit
outage|corte de servicio|electric-plug|The power ___ left the city dark for hours.|report
workforce|personal, fuerza laboral|busts-in-silhouette|Half of the company's ___ works from home.|train`]],
};
export const figuras = Object.entries(TEMAS).flatMap(([nivel, l]) => l.map(([nombre, t], i) => ({
  id: `${nivel}-${i}`, nivel, nombre, palabras: t.split('\n').map((x) => { const [w, es, icono, frase, v] = x.split('|'); return { w, es, icono, frase, v }; }),
})));
export const figura = Object.fromEntries(figuras.map((x) => [x.id, x]));
export const palabrasDe = (nivel) => figuras.filter((x) => x.nivel === nivel).flatMap((x) => x.palabras);
