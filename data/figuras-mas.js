// Los temas 4, 5 y 6 de cada nivel, con el mismo formato que data/figuras.js. Sus figuras se
// modelan en herramientas/figuras_mas.py y sus otras oraciones están en data/oraciones-mas.js.
// El verbo va vacío si la palabra no sirve como objeto en las oraciones de las lecciones.
export const MAS = {
  A0: [['El escritorio', `desk|escritorio|I sit at my ___ and work on my computer.|clean
pen|bolígrafo|She writes her name with a blue ___.|use
pencil|lápiz|I can erase it because I wrote it with a ___.|use
book|libro|I read a ___ every night before bed.|open
paper|papel|The printer needs more ___.|buy
bag|bolsa|The clerk puts my new shoes in a ___.|carry
lamp|lámpara|It is dark here. Turn on the ___, please.|clean
box|caja|There are twelve eggs in this ___.|open`],
  ['La mesa', `plate|plato|Put the rice and the fish on a ___.|wash
spoon|cuchara|I eat my soup with a ___.|wash
fork|tenedor|He eats his salad with a ___.|wash
knife|cuchillo|Be careful! That ___ cuts very well.|wash
glass|vaso; vidrio|Can I have a ___ of water, please?|
cheese|queso|This ___ is made from milk.|buy
chicken|pollo|We eat ___ with rice for dinner.|cook
soup|sopa|This ___ is too hot to eat.|cook`],
  ['La ciudad', `train|tren|The ___ leaves the station at eight.|clean
taxi|taxi|The ___ driver asks, "Where are you going?"|call
bicycle|bicicleta|A ___ has two wheels and no engine.|wash
store|tienda|We buy clothes at that ___.|close
bank|banco|She keeps her money in the ___.|visit
restaurant|restaurante|We have dinner at a ___ on Saturdays.|visit
park|parque|The children play under the trees in the ___.|visit
street|calle|Look both ways before you cross the ___.|clean`]],
  A1: [['La ropa', `shirt|camisa|He wears a white ___ under his jacket.|wash
pants|pantalones|These ___ are too long for my legs.|wash
jacket|chaqueta|Wear a ___ over your shirt. It is cold outside.|wash
hat|sombrero|She wears a ___ to protect her face from the sun.|
tie|corbata|He wears a ___ around his neck at the office.|buy
belt|cinturón|My pants are falling down. I need a ___.|buy
sock|calcetín|I can only find one ___. Where is the other one?|
uniform|uniforme|All the nurses wear the same blue ___.|wash`],
  ['En el hotel', `towel|toalla|Dry your hands with this ___.|wash
pillow|almohada|I put my head on a soft ___.|wash
blanket|cobija, manta|It is cold tonight. I need another ___ on my bed.|wash
soap|jabón|Wash your hands with ___ and water.|use
mirror|espejo|She looks at her face in the ___.|clean
shower|ducha|He takes a hot ___ every morning.|clean
elevator|ascensor|Take the ___ to the tenth floor.|repair
stairs|escaleras|The elevator is broken, so we must climb the ___.|clean`],
  ['La cafetería', `salad|ensalada|I want a green ___ with tomato and onion.|prepare
sandwich|sándwich, emparedado|He eats a ___ made with bread, ham and cheese.|prepare
cake|pastel|There are ten candles on her birthday ___.|bake
juice|jugo|She drinks a glass of orange ___ with breakfast.|buy
sugar|azúcar|I don't want ___ in my coffee. It is too sweet.|buy
tomato|tomate|A ripe ___ is red and soft.|
potato|papa, patata|A ___ grows under the ground.|
menu|menú, carta|The waiter gave us the ___, and we chose our lunch.|print`]],
  A2: [['Por la calle', `bench|banca, banco para sentarse|They sat on a ___ in the park to rest.|paint
fence|cerca|There is a white ___ around the garden.|paint
fountain|fuente|The water in the ___ goes up and comes down again.|visit
sidewalk|acera|Please walk on the ___, not in the street.|repair
crosswalk|paso de peatones|Cars must stop when people are in the ___.|paint
streetlight|farola|The ___ comes on when it gets dark.|replace
billboard|valla publicitaria|A huge ___ next to the highway advertises the new phone.|replace
statue|estatua|There is a stone ___ of the first president in the square.|clean`],
  ['Limpieza y arreglos', `broom|escoba|Use a ___ to sweep the dry leaves.|buy
mop|trapeador, fregona|The floor is wet because I cleaned it with a ___.|wash
bucket|balde, cubo|Fill the ___ with water and carry it here.|carry
sponge|esponja|Wash the dishes with a soft ___.|replace
sink|fregadero, lavabo|The dirty plates are in the kitchen ___.|clean
faucet|grifo, llave del agua|Turn off the ___ when you brush your teeth.|repair
hose|manguera|He waters the garden with a long ___.|repair
wrench|llave inglesa|The plumber used a ___ to turn the metal nut.|use`],
  ['En el supermercado', `shelf|estante|The cereal is on the top ___.|organize
cart|carrito|She pushes her shopping ___ around the store.|return
cashier|cajero, cajera|The ___ gave me my change and a receipt.|
counter|mostrador|The clerk stands behind the ___ to help customers.|clean
scale|báscula, balanza|Put the apples on the ___ to see how much they weigh.|repair
barcode|código de barras|The machine reads the ___ to find the price.|check
hanger|gancho de ropa, percha|Put your coat on a ___.|replace
escalator|escalera eléctrica|The ___ carries shoppers up to the second floor.|repair`]],
  B1: [['Presentaciones', `microphone|micrófono|Please speak into the ___ so everyone can hear you.|test
projector|proyector|The ___ shows the slides on the wall.|install
podium|podio, atril|The speaker stood behind the ___ and began her speech.|install
whiteboard|pizarra blanca|He wrote the schedule on the ___ with a blue marker.|clean
screen|pantalla|People in the back row can't see the ___ clearly.|install
handout|material impreso|Each person received a printed ___ with notes from the talk.|print
interview|entrevista|She has a job ___ with the manager at ten.|schedule
handshake|apretón de manos|They greeted each other with a firm ___.|`],
  ['En el aeropuerto', `gate|puerta de embarque|Passengers on flight 20 should go to ___ 14.|
runway|pista de aterrizaje|The plane is on the ___, ready to take off.|inspect
departure|salida|The ___ was delayed, so we left two hours late.|announce
arrival|llegada|Her family was waiting for her ___ at the airport.|announce
destination|destino|Paris is the most popular ___ for our travelers.|choose
currency|moneda de un país, divisa|You can exchange your dollars for the local ___.|exchange
receptionist|recepcionista|The ___ at the front desk gave us our room key.|
customs|aduana|The officers at ___ opened my luggage to inspect it.|`],
  ['La clínica', `patient|paciente|The doctor asked the ___ where it hurt.|
dentist|dentista|You should see a ___ if you have a toothache.|
pharmacy|farmacia|You can buy this medicine at any ___.|visit
vaccine|vacuna|The nurse gave him a ___ against the flu.|order
appointment|cita|I have an ___ with Dr. Kim at three o'clock.|schedule
injury|lesión|He can't play because of a knee ___.|treat
wheelchair|silla de ruedas|She used a ___ until she could walk again.|use
insurance|seguro|His health ___ pays for most of his hospital bills.|buy`]],
  B2: [['El banco', `loan|préstamo|We asked the bank for a ___ to buy new machines.|approve
deposit|depósito|She made a ___ of two hundred dollars into her account.|receive
withdrawal|retiro de dinero|I made a ___ because I needed cash.|approve
budget|presupuesto|We can't spend more; our ___ for this year is limited.|review
payroll|nómina|The accountant prepares the ___ so that employees are paid on time.|prepare
tax|impuesto|The price includes a 13 percent sales ___ that goes to the government.|pay
profit|ganancia|We earned more than we spent, so we made a ___.|
debt|deuda|He still owes money, but he pays part of his ___ every month.|reduce`],
  ['Recursos humanos', `applicant|solicitante|Each ___ must fill out a form to be considered for the job.|
resume|currículum|Send your ___ and a cover letter to apply for the position.|update
promotion|ascenso|After her ___ to manager, she got a bigger office.|announce
retirement|jubilación|He plans to travel after his ___ at sixty-five.|announce
training|capacitación|New employees receive ___ on how to use the software.|schedule
shift|turno|The night ___ starts at ten and ends at six.|change
supervisor|supervisor, jefe directo|Ask your ___ to approve your vacation days.|
evaluation|evaluación|In your annual ___, your manager will rate your work.|complete`],
  ['Publicidad', `advertisement|anuncio publicitario|We paid for a full-page ___ in the magazine.|publish
campaign|campaña|The marketing ___ will run for three months on TV and online.|launch
survey|encuesta|Customers answered ten questions in our online ___.|conduct
logo|logotipo|The company's new ___ is a blue star inside a circle.|design
discount|descuento|Members get a 20 percent ___ on every purchase.|offer
competitor|competidor, rival|Our main ___ sells a similar product for less.|
subscription|suscripción|Your monthly ___ to the magazine ends in June.|cancel
catalog|catálogo|All our products and prices are listed in the ___.|print`]],
  C1: [['Inmuebles', `blueprint|plano|The architect unrolled the ___ to show where the walls would go.|review
renovation|remodelación|The hotel is closed for ___ and will reopen with modern rooms.|complete
lease|contrato de alquiler|The tenants signed a two-year ___ for the apartment.|extend
landlord|arrendador, dueño|The ___ raised the rent for all of his tenants.|
mortgage|hipoteca|They will finish paying the ___ on their house in thirty years.|approve
premises|instalaciones|Smoking is not allowed anywhere on the ___.|inspect
scaffolding|andamio|Workers stood on the ___ to paint the outside of the tower.|install
vacancy|vacante, lugar libre|Every apartment is rented, so there isn't a single ___.|advertise`],
  ['Producción', `prototype|prototipo|Engineers built a ___ to test the idea before mass production.|test
assembly|ensamblaje|Robots put the parts together on the ___ line.|supervise
defect|defecto|The phones were recalled because of a ___ in the battery.|report
malfunction|falla, avería|The machine suddenly stopped because of an electrical ___.|report
bottleneck|cuello de botella|One slow machine is the ___ that delays the whole line.|remove
maintenance|mantenimiento|Regular ___ keeps the equipment running for years.|schedule
specification|especificación|Each part must match the exact size in the ___.|review
durability|durabilidad|The fabric was tested for ___ by washing it 500 times.|improve`],
  ['Acuerdos', `negotiation|negociación|After weeks of ___, both sides agreed on a price.|conduct
clause|cláusula|A ___ in the contract allows either side to cancel.|review
amendment|enmienda, modificación|The board voted for an ___ that changes one line of the policy.|approve
confidentiality|confidencialidad|Employees must protect the ___ of client information.|
dispute|disputa, conflicto|The two partners had a ___ over who owned the patent.|resolve
settlement|acuerdo para resolver un conflicto|The company paid a large ___ to end the lawsuit.|negotiate
shareholder|accionista|Every ___ receives a part of the company's profits.|
audit|auditoría|An independent ___ found errors in the company's accounts.|conduct`]],
};
