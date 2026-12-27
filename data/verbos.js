// Lista de verbos para la práctica de verbos, del más usado al más formal.
// base|pasado|participio|significado|con qué se usa (los regulares dejan vacío el
// pasado y el participio). "*": no se usa en -ing (know, need...).
const LISTA = {
  A0: `be*|was|been|ser, estar|at home
have*|had|had|tener|a car
go|went|gone|ir|to school
eat|ate|eaten|comer|an apple
drink|drank|drunk|beber|a coffee
sleep|slept|slept|dormir|in a hotel
work|||trabajar|in a bank
live|||vivir|in a small house
play|||jugar|a new game
open|||abrir|the window
close|||cerrar|the door
want*|||querer|a new phone
like*|||gustar|this music
need*|||necesitar|some help
see|saw|seen|ver|a good friend
say|said|said|decir|a new word
come|came|come|venir|to the party
walk|||caminar|to the store
talk|||hablar, conversar|to a friend
help|||ayudar|a friend
cook|||cocinar|the rice
clean|||limpiar|the kitchen
buy|bought|bought|comprar|some bread
read|read|read|leer|a short book
write|wrote|written|escribir|an email`,
  A1: `do|did|done|hacer|the homework
make|made|made|hacer, preparar|a cake
take|took|taken|tomar, llevar|the bus
give|gave|given|dar|a gift to a friend
get|got|gotten|obtener, recibir|a letter
know*|knew|known|saber, conocer|the answer
think|thought|thought|pensar|about the trip
speak|spoke|spoken|hablar|to the manager
hear|heard|heard|oír|a strange noise
find|found|found|encontrar|the keys
lose|lost|lost|perder|the ticket
pay|paid|paid|pagar|the bill
sell|sold|sold|vender|the old car
send|sent|sent|enviar|a package
meet|met|met|conocer, reunirse con|the new teacher
wear|wore|worn|llevar puesto|a uniform
wash|||lavar|the car
watch|||mirar, ver|a movie
wait|||esperar|for the train
start|||empezar|a new class
finish|||terminar|the report
call|||llamar|the doctor
ask|||preguntar|a question
answer|||contestar|the phone
study|||estudiar|for the exam
visit|||visitar|the museum
travel|||viajar|by train
carry|||cargar, llevar|a heavy box
listen|||escuchar|to the radio
use|||usar|the printer`,
  A2: `begin|began|begun|empezar|a new project
break|broke|broken|romper|a glass
bring|brought|brought|traer|some food
build|built|built|construir|a bridge
catch|caught|caught|atrapar, tomar|the early train
choose|chose|chosen|elegir|a new color
cut|cut|cut|cortar|the paper
drive|drove|driven|conducir|a truck
fall|fell|fallen|caer|on the stairs
feed|fed|fed|dar de comer|the horses
feel|felt|felt|sentir, sentirse|tired
fly|flew|flown|volar|to another city
forget|forgot|forgotten|olvidar|the password
hold|held|held|sostener|the ladder
keep|kept|kept|guardar, conservar|the receipt
leave|left|left|salir, dejar|the office early
pick|||recoger, elegir|a flower
put|put|put|poner|the keys on the table
ride|rode|ridden|montar|a bicycle
run|ran|run|correr, dirigir|a small store
sing|sang|sung|cantar|a song
sit|sat|sat|sentarse|near the door
stand|stood|stood|estar de pie|near the exit
swim|swam|swum|nadar|in the lake
teach|taught|taught|enseñar|a class
wake|woke|woken|despertar|the children
win|won|won|ganar|a prize
book|||reservar|a room
check|||revisar|the list
fix|||arreglar|the computer
paint|||pintar|the wall
print|||imprimir|the tickets
repair|||reparar|the engine
return|||devolver, regresar|the package
taste|||probar, saborear|the soup
water|||regar|the plants
change|||cambiar|the date
count|||contar|the chairs
plan|||planear|a trip
plant|||plantar|a tree
practice|||practicar|the song
remove|||quitar|the old paint
repeat|||repetir|the question
share|||compartir|the food
bake|||hornear|a cake
wrap|||envolver|a gift`,
  B1: `accept|||aceptar|the invitation
apply|||solicitar|for the job
arrange|||organizar, acordar|a meeting
assist|||ayudar, asistir|the customers
attend|||asistir a|the conference
cancel|||cancelar|the order
collect|||recoger, reunir|the forms
complain|||quejarse|about the noise
complete|||completar|the survey
confirm|||confirmar|the reservation
deliver|||entregar|the furniture
describe|||describir|the problem
develop|||desarrollar|a new app
discuss|||hablar de|the plan
examine|||examinar|the patient
exchange|||cambiar|the shoes
explain|||explicar|the rules
greet|||saludar|the guests
hire|||contratar|a new assistant
improve|||mejorar|the service
include|||incluir|the price
inspect|||inspeccionar|the building
install|||instalar|the software
introduce|||presentar|the speaker
invite|||invitar|the neighbors
lead|led|led|dirigir, guiar|the team
manage|||administrar|the store
offer|||ofrecer|a discount
order|||pedir|the supplies
organize|||organizar|the event
pack|||empacar|the boxes
prepare|||preparar|the documents
protect|||proteger|the environment
receive|||recibir|a complaint
recommend|||recomendar|a restaurant
reduce|||reducir|the cost
rent|||alquilar|an apartment
replace|||reemplazar|the battery
request|||solicitar|a refund
schedule|||programar|an appointment
serve|||servir|the dinner
spend|spent|spent|gastar, pasar tiempo|a lot of money
train|||entrenar, capacitar|the new employees
update|||actualizar|the website
avoid|||evitar|the traffic
contact|||contactar|the customer
design|||diseñar|a brochure
display|||mostrar, exhibir|the products
download|||descargar|the file
edit|||editar, corregir|the text
film|||filmar|a short video
grade|||calificar|the exams
harvest|||cosechar|the crop
label|||etiquetar|the bottles
load|||cargar|the truck
measure|||medir|the room
park|||estacionar|the car
perform|||presentar, realizar|a play
record|||grabar|a message
recycle|||reciclar|the bottles
report|||informar de|an accident
test|||probar|the app
track|||rastrear|the shipment
translate|||traducir|the letter
treat|||tratar|the patient
weigh|||pesar|the package`,
  B2: `achieve|||lograr|the goal
adjust|||ajustar|the schedule
advertise|||anunciar|the new product
announce|||anunciar|the results
appoint|||nombrar|a new director
approve|||aprobar|the budget
assemble|||armar, montar|the furniture
assign|||asignar|the tasks
calculate|||calcular|the total cost
conduct|||realizar|an interview
consult|||consultar|a lawyer
contribute|||contribuir|to the project
demonstrate|||demostrar|the new machine
distribute|||distribuir|the brochures
encourage|||animar|the students
estimate|||estimar, calcular|the price
evaluate|||evaluar|the proposal
expand|||ampliar|the business
handle|||manejar, encargarse de|the complaints
implement|||poner en práctica|the new policy
increase|||aumentar|the production
launch|||lanzar|a new product
maintain|||mantener|the equipment
negotiate|||negociar|the contract
obtain|||obtener|a permit
postpone|||posponer|the meeting
promote|||promover, ascender|the event
publish|||publicar|the article
purchase|||comprar|the equipment
recruit|||reclutar, contratar|volunteers
resolve|||resolver|the problem
review|||revisar|the contract
seek|sought|sought|buscar|legal advice
supervise|||supervisar|the workers
sign|||firmar|the agreement
submit|||presentar, entregar|the application
withdraw|withdrew|withdrawn|retirar|some money
analyze|||analizar|the data
extend|||extender, prolongar|the contract
gain|||ganar, adquirir|experience
observe|||observar|the animals
prescribe|||recetar|a new medicine
present|||presentar|the results`,
  C1: `accommodate|||alojar, adaptarse a|a large group
acknowledge|||reconocer|the mistake
acquire|||adquirir|a smaller company
allocate|||asignar|the resources
anticipate|||prever|the changes
authorize|||autorizar|the payment
clarify|||aclarar|the instructions
collaborate|||colaborar|with another team
comply|||cumplir|with the rules
compensate|||compensar|the passengers
consolidate|||consolidar, unir|the two offices
delegate|||delegar|the work
enforce|||hacer cumplir|the regulations
enhance|||mejorar, realzar|the design
exceed|||superar|the limit
facilitate|||facilitar|the process
forecast|forecast|forecast|pronosticar|the demand
foresee*|foresaw|foreseen|prever|a problem
justify|||justificar|the expense
merge|||fusionarse|with another company
oversee|oversaw|overseen|supervisar|the construction
prioritize|||dar prioridad a|the urgent cases
reimburse|||reembolsar|the travel expenses
relocate|||trasladarse|to a new building
renovate|||renovar|the lobby
restructure|||reestructurar|the department
retain|||retener, conservar|the best employees
streamline|||agilizar|the process
undergo|underwent|undergone|pasar por, someterse a|a medical exam
undertake|undertook|undertaken|emprender|a difficult project
verify|||verificar|the information
waive|||perdonar, no cobrar|the fee
overcome|overcame|overcome|superar|the obstacle`,
};

const DOBLA = /^(run|sit|get|put|cut|swim|win|begin|forget|submit|stop|plan|wrap)$/; // running, submitted
const conY = (v) => /[^aeiou]y$/.test(v);
export function formas(v) {
  const s = conY(v) ? v.slice(0, -1) + 'ies' : /(s|sh|ch|x|z|o)$/.test(v) ? v + 'es' : v + 's';
  const g = DOBLA.test(v) ? v + v.at(-1) + 'ing' : /[^eoy]e$/.test(v) && v !== 'be' ? v.slice(0, -1) + 'ing' : v + 'ing';
  const ed = conY(v) ? v.slice(0, -1) + 'ied' : DOBLA.test(v) ? v + v.at(-1) + 'ed' : v.endsWith('e') ? v + 'd' : v + 'ed';
  return { s, g, ed };
}
const RARAS = { be: { s: 'is' }, have: { s: 'has' }, cancel: { ed: 'canceled' } };

export const verbos = Object.entries(LISTA).flatMap(([nivel, t]) => t.split('\n').map((x) => {
  const [w, p, pp, es, o] = x.split('|'), b = w.replace('*', ''), f = { ...formas(b), ...RARAS[b] };
  return { b, s: f.s, p: p || f.ed, pp: pp || f.ed, g: f.g, es, o, nivel, quieto: w !== b, irregular: !!p };
}));
export const verbo = Object.fromEntries(verbos.map((v) => [v.b, v]));

// Oraciones para practicar una forma del verbo: [oración con ___, forma, qué la pide].
const p = (a) => a[Math.floor(Math.random() * a.length)];
const UNO = ['Ana', 'Tom', 'My sister', 'My brother', 'Ms. Kim', 'Mr. Costa', 'My neighbor', 'The manager', 'Our teacher'];
const VARIOS = ['My parents', 'My friends', 'Ana and Tom', 'The students', 'My neighbors'];
export const TIEMPOS = {
  b: (v) => [`${v.b === 'be' ? 'My friends want to' : p(VARIOS)} ___ ${v.o}${v.b === 'be' ? '' : v.quieto ? ' now' : p([' every week', ' every month'])}.`, v.b, v.b === 'be' ? 'to + forma base' : 'Varias personas: forma base'],
  s: (v) => [`${p(UNO)} ___ ${v.o}${v.quieto ? ' now' : p([' every week', ' every month'])}.`, v.s, 'Una sola persona: con -s'],
  p: (v) => [`${p(UNO)} ___ ${v.o} ${p(['yesterday', 'last week', 'two days ago'])}.`, v.p, 'Ya pasó: pasado'],
  pp: (v) => [`${p(UNO)} has ___ ${v.o} before.`, v.pp, 'has + participio'],
  g: (v) => [`${p(UNO)} is ___ ${v.o} right now.`, v.g, 'is + -ing'],
};
export const tiemposDe = (v) => ['b', 's', 'p', 'pp', ...(v.quieto ? [] : ['g'])];
