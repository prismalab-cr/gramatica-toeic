import { MAS } from './verbos-mas.js';

// Lista de verbos para la práctica de verbos, del más usado al más formal.
// base|pasado|participio|significado|con qué se usa (los regulares dejan vacío el
// pasado y el participio). "*": no se usa en -ing (know, need...).
// El último campo dice cómo se usa de verdad, para que cada oración suene natural. Sin él: nnn.
//   Una letra por complemento: d, se hace a diario; w, de vez en cuando; n, algo de una sola vez.
//   e: estado (is, have, live), no lleva "every week". ?: pasa sin querer (lose, forget).
//   ~: dura un rato (sit, wait), no lleva "already" ni "yet". !: dura un instante (find, accept), no lleva "right now".
//   Quién lo hace: p, alguien de la oficina; c, una empresa; h, un hotel; a, una aerolínea;
//   m, un médico; t, un docente. Sin letra: cualquier persona.
const LISTA = {
  A0: `be*|was|been|ser, estar|at home;in the garden;very happy|e
have*|had|had|tener|a car;a big house;a red bicycle|e
go|went|gone|ir|to school;to the beach;to the hospital|dwn
eat|ate|eaten|comer|an apple;fruit;chicken with rice|ddd
drink|drank|drunk|beber|a coffee;water;a glass of milk|ddd
sleep|slept|slept|dormir|in a hotel;on the sofa;in a small bed|wdd~
work|||trabajar|in a bank;at a hospital;with computers|e
live|||vivir|in a small house;near the park;in the city|e
play|||jugar|a new game;with the children;soccer in the park|ndd
open|||abrir|the window;the door;a blue box|ddn
close|||cerrar|the door;the window;the book|ddn
want*|||querer|a new phone;a new job;a small dog|e
like*|||gustar|this music;chocolate;old movies|e
need*|||necesitar|help;a new coat;more time|e
see|saw|seen|ver|an old friend;the doctor;a big bird|nwn!
say|said|said|decir|hello;thank you;goodbye to everyone|ddd
come|came|come|venir|to the party;to our house;by bus|nwd!
walk|||caminar|to the store;in the park;to school|ddd
talk|||hablar, conversar|to a friend;about the weather;with the teacher|ddd
help|||ayudar|a friend;the old man;the new student|dnn
cook|||cocinar|rice;fish;dinner for the family|ddd
clean|||limpiar|the kitchen;the bathroom;the windows|ddw
buy|bought|bought|comprar|bread;a new shirt;fruit|dwd
read|read|read|leer|a short book;the newspaper;a letter|wdn
write|wrote|written|escribir|an email;a letter;a short story|dww`,
  A1: `do|did|done|hacer|the homework;the shopping;the housework|ddd
make|made|made|hacer, preparar|a cake;coffee;a sandwich|wdd
take|took|taken|tomar, llevar|the bus;a photo;a taxi|ddd
give|gave|given|dar|a gift to a friend;money to the school;an apple to the horse|nwd
get|got|gotten|obtener, recibir|a letter;a present;a phone call|wwd!
know*|knew|known|saber, conocer|the answer;the way to the station;the owner of the store|e
think|thought|thought|pensar|about the trip;about the future;about a new idea|ddn~
speak|spoke|spoken|hablar|to the manager;to the class;in English|ndd
hear|heard|heard|oír|the news;that song;the story|nnn!
find|found|found|encontrar|the keys;a cheap hotel;the lost dog|nnn!
lose|lost|lost|perder|the keys;the passport;the umbrella|?
pay|paid|paid|pagar|the bill;the rent;for the coffee|nnd
sell|sold|sold|vender|the old car;fresh bread;the bicycle|ndn
send|sent|sent|enviar|a package;a message;the photos to a friend|wdn
meet|met|met|conocer, reunirse con|the new teacher;a famous singer;the new neighbors|nnn!
wear|wore|worn|llevar puesto|a uniform;a black hat;a warm coat|ddd~
wash|||lavar|the car;the dishes;the clothes|ddd
watch|||mirar, ver|a movie;the game on TV;the birds in the garden|ddd
wait|||esperar|for the train;for the bus;near the elevator|ddn~
start|||empezar|a new class;a new job;the lesson|nnn!
finish|||terminar|the report;the homework;the book
call|||llamar|the doctor;a taxi;the hotel
ask|||preguntar|a question;for the bill;the teacher for help|dnd
answer|||contestar|the phone;the email;the last question|dnn
study|||estudiar|for the exam;English;in the library|ddd
visit|||visitar|the museum;a friend in Boston;the old church|www
travel|||viajar|by train;to another country;with two friends|www
carry|||cargar, llevar|a heavy box;a small bag;the books to class|ndd
listen|||escuchar|to the radio;to the teacher;to music|ddd
use|||usar|the printer;the elevator;a map of the city|ddn`,
  A2: `begin|began|begun|empezar|a new project;the lesson;a new book|nnn!
break|broke|broken|romper|a glass;a window;a cup|?
bring|brought|brought|traer|food to the office;a cake to the party;the children to the park|dnd!
build|built|built|construir|a table;a small house;a wall
catch|caught|caught|atrapar, tomar|the early train;a big fish;the last bus|dnd!
choose|chose|chosen|elegir|a new color;a good restaurant;a birthday card|nnn!
cut|cut|cut|cortar|the paper;the bread;flowers from the garden|ndw
drive|drove|driven|conducir|a truck;to the airport;an old car|dnd
fall|fell|fallen|caer|on the stairs;off the horse;asleep on the bus|?
feed|fed|fed|dar de comer|the horses;the cat;the baby|ddd
feel|felt|felt|sentir, sentirse|tired;sick;nervous|?
fly|flew|flown|volar|to another city;to Tokyo;over the mountains|wwn
forget|forgot|forgotten|olvidar|the password;the meeting;the umbrella|?
hold|held|held|sostener|the ladder;the baby;a big sign|ndn~
keep|kept|kept|guardar, conservar|the receipt;the letters in a box;the change|nnn!
leave|left|left|salir, dejar|the office early;the keys at home;a message|dnn!
pick|||recoger, elegir|a flower;apples;a new color|nwn
put|put|put|poner|the keys on the table;the milk in the refrigerator;a stamp on the envelope
ride|rode|ridden|montar|a bicycle;a horse;the bus to work|dwd
run|ran|run|correr, dirigir|in the park;five kilometers;to the station|ddn
sing|sang|sung|cantar|a song;with the band;to the baby|ddd
sit|sat|sat|sentarse|near the door;on the floor;next to the window|ddd~
stand|stood|stood|estar de pie|near the exit;behind the desk;under a tree|nnn~
swim|swam|swum|nadar|in the lake;in the ocean;in the hotel pool|www
teach|taught|taught|enseñar|a class;English;math to children|ddd
wake|woke|woken|despertar|the children;the baby;the whole family|dnd!
win|won|won|ganar|a prize;the game;a trip to Paris|nnn!
book|||reservar|a room;a table for four;a flight to Madrid
check|||revisar|the list;the oil in the car;the answers|dwn
fix|||arreglar|the computer;the door;a broken lamp
paint|||pintar|the wall;the kitchen;a picture of the sea
print|||imprimir|the tickets;the photos;two copies of the form
repair|||reparar|the engine;the roof;an old radio
return|||devolver, regresar|the package;the books to the library;the wrong shirt|nnn!
taste|||probar, saborear|the soup;the sauce;the local food
water|||regar|the plants;the garden;the flowers|ddd
change|||cambiar|the date;the light bulb;the password|nnw
count|||contar|the chairs;the money;the boxes|ndn
plan|||planear|a trip;a birthday party;a family dinner|www
plant|||plantar|a tree;flowers;tomatoes in the garden|www
practice|||practicar|the song;the piano;the dialogue|ddd
remove|||quitar|the old paint;the label;the snow from the car
repeat|||repetir|the question;the instructions;the last word
share|||compartir|the food;the taxi;a room|dnn
bake|||hornear|a cake;bread;cookies for the class|wdw
wrap|||envolver|a gift;the package;the glasses in paper`,
  B1: `accept|||aceptar|the invitation;the job;the apology|nnn!
apply|||solicitar|for the job;for a loan;for a visa
arrange|||organizar, acordar|a meeting;the flowers;a trip for the staff|wnwp
assist|||ayudar, asistir|the customers;the doctor;the new employees|dnnp
attend|||asistir a|the conference;the training;a wedding in Lima|wnn
cancel|||cancelar|the order;the appointment;the flight|nnn!
collect|||recoger, reunir|the forms;the tickets;old stamps
complain|||quejarse|about the noise;about the food;to the manager|ddd
complete|||completar|the survey;the form;the training
confirm|||confirmar|the reservation;the date;the order by phone|nnn!
deliver|||entregar|the furniture;the mail;a pizza|ndn
describe|||describir|the problem;the missing bag;the new office
develop|||desarrollar|a new app;a sales plan;a new skill|nnnp
discuss|||hablar de|the plan;the budget;the results|nwwp
examine|||examinar|the patient;the injury;the test results|nnnm
exchange|||cambiar|the shoes;euros;business cards
explain|||explicar|the rules;the delay;the new system|nnnp
greet|||saludar|the guests;the visitors;the clients at the door|dddp
hire|||contratar|a new assistant;two drivers;a photographer|nnnp
improve|||mejorar|the service;the design;the quality of the product|nnnp
include|||incluir|the price;a free breakfast;the names of the guests|nnn!p
inspect|||inspeccionar|the building;the kitchen;the elevator|wwwp
install|||instalar|the software;a new camera;the air conditioner
introduce|||presentar|the speaker;the new manager;a friend to the group|nnnp
invite|||invitar|the neighbors;the whole team;a guest speaker|nww
lead|led|led|dirigir, guiar|the team;the discussion;a group of tourists|dndp
manage|||administrar|the store;the hotel;a team of ten people|ep
offer|||ofrecer|a discount;a free class;help to the visitor|nnn!p
order|||pedir|the supplies;a large pizza;new uniforms|wdwp
organize|||organizar|the event;the files;a trip to the museum|nnwp
pack|||empacar|the boxes;the suitcase;the lunch|nnd
prepare|||preparar|the documents;the presentation;a cup of tea|nnd
protect|||proteger|the environment;the plants from the cold;the customers' data|ep
receive|||recibir|a complaint;a package;an email|wdd!
recommend|||recomendar|a restaurant;a good dentist;the fish soup|nnn!
reduce|||reducir|the cost;the price;the noise in the office|nnnp
rent|||alquilar|an apartment;a car;a small office|nwn
replace|||reemplazar|the battery;the old printer;the broken glass
request|||solicitar|a refund;more information;a day off|nnn!
schedule|||programar|an appointment;a call;the next meeting|ndnp
serve|||servir|dinner;the customers;coffee to the guests|ddd
spend|spent|spent|gastar, pasar tiempo|a lot of money;time with the family;two hours in traffic|ddd
train|||entrenar, capacitar|the new employees;the volunteers;a young athlete|wwnp
update|||actualizar|the website;the address;the price list|dnwp
avoid|||evitar|the traffic;fast food;the busy streets|ddd~
contact|||contactar|the customer;the supplier;the police|nnnp
design|||diseñar|a brochure;a new logo;a small garden|nnnp
display|||mostrar, exhibir|the products;the prices;the photos in the lobby|nnnp
download|||descargar|the file;the app;the latest report
edit|||editar, corregir|the text;the video;the article|nnnp
film|||filmar|a short video;the wedding;the birds
grade|||calificar|the exams;the homework;the final papers|ddwt
harvest|||cosechar|the corn;the grapes;the apples|www
label|||etiquetar|the bottles;the boxes;the shelves
load|||cargar|the truck;the dishwasher;the van|ndn
measure|||medir|the room;the window;the length of the table
park|||estacionar|the car;the truck;the van near the entrance|ddn
perform|||presentar, realizar|a play;a dance;a difficult song|wwn
record|||grabar|a message;a new song;the interview
recycle|||reciclar|the bottles;the newspapers;the old batteries|ddw
report|||informar de|the accident;the problem;the missing package|nnn!
test|||probar|the app;the engine;the new product|nnnp
track|||rastrear|the shipment;the expenses;the flight online|nnnp
translate|||traducir|the letter;the menu;the contract into Spanish|nnnp
treat|||tratar|the patient;the injury;the children|nnnm
weigh|||pesar|the package;the fruit;the suitcase`,
  B2: `achieve|||lograr|the goal;a good result;the sales target|nnn!p
adjust|||ajustar|the schedule;the temperature;the height of the chair|nnnp
advertise|||anunciar|the new product;the job online;the summer sale|nnnp
announce|||anunciar|the results;the winner;a change in the schedule|nnn!p
appoint|||nombrar|a new director;a new manager;a team leader|nnn!p
approve|||aprobar|the budget;the design;the vacation request|wnn!p
assemble|||armar, montar|the furniture;a bicycle;the parts of the machine
assign|||asignar|the tasks;a new room;the seats|nnnp
calculate|||calcular|the total cost;the distance;the tax on the order|nnnp
conduct|||realizar|an interview;a survey;a safety test|wwwp
consult|||consultar|a lawyer;a doctor;the user guide
contribute|||contribuir|to the project;money to the school;to the discussion|nwnp
demonstrate|||demostrar|the new machine;the correct method;a new app to the clients|nnnp
distribute|||distribuir|the brochures;the food;the free samples|nnnp
encourage|||animar|the students;the team;the children to read|dddt
estimate|||estimar, calcular|the price;the cost of the repair;the number of visitors|nnnp
evaluate|||evaluar|the proposal;the results;the new teachers|nnnp
expand|||ampliar|the business;the parking lot;the menu|nnnp
handle|||manejar, encargarse de|the complaints;the phone calls;the boxes with care|dddp
implement|||poner en práctica|the new policy;the new system;a recycling program|nnnp
increase|||aumentar|the production;the price;the size of the team|nnnp
launch|||lanzar|a new product;a website;an advertising campaign|nnn!p
maintain|||mantener|the equipment;the garden;the machines|dddp
negotiate|||negociar|the contract;a better price;with the supplier|nnnp
obtain|||obtener|a permit;the results;a copy of the certificate|nnn!p
postpone|||posponer|the meeting;the trip;the opening of the store|nnn!p
promote|||promover, ascender|the event;the new book;a healthy diet|nnnp
publish|||publicar|the article;a magazine;the results of the study|nwn!p
purchase|||comprar|the equipment;a new truck;the tickets online|nnn!p
recruit|||reclutar, contratar|volunteers;new members;two engineers|wwnp
resolve|||resolver|the problem;the conflict;a computer error|nnnp
review|||revisar|the contract;the application;the final draft|nnnp
seek|sought|sought|buscar|legal advice;a new job;help from an expert|nnnp
supervise|||supervisar|the workers;the children;the construction work|dddp
sign|||firmar|the agreement;the form;a letter of thanks|nnnp
submit|||presentar, entregar|the application;the report;the photos for the contest|nnn!p
withdraw|withdrew|withdrawn|retirar|money;the application;cash from the bank|dnd!
analyze|||analizar|the data;the sales figures;a blood sample|nnnp
extend|||extender, prolongar|the contract;the deadline;the visit by two days|nnn!p
gain|||ganar, adquirir|experience;the trust of the clients;weight|nnn!
observe|||observar|the animals;the students;the stars|ddd
prescribe|||recetar|a new medicine;two weeks of rest;pills for the pain|nnnm
present|||presentar|the results;the new plan;an award to the winner|nnwp`,
  C1: `accommodate|||alojar, adaptarse a|a large group;two hundred guests;the special requests|nnnh
acknowledge|||reconocer|the mistake;the problem;the help of the team|nnn!p
acquire|||adquirir|a smaller company;a new building;a piece of land|nnn!c
allocate|||asignar|the resources;the budget;more staff to the project|nnnp
anticipate|||prever|the changes;a problem;a rise in prices|ep
authorize|||autorizar|the payment;the repair;access to the building|nnn!p
clarify|||aclarar|the instructions;the rules;the main point|nnnp
collaborate|||colaborar|with another team;on a research project;with a local artist|wnnp
comply|||cumplir|with the rules;with the law;with the safety standards|ec
compensate|||compensar|the passengers;the workers for the delay;the owner of the car|nnn!a
consolidate|||consolidar, unir|the two offices;the reports;the old debts|nnnc
delegate|||delegar|the work;the small tasks;duties to the assistant|nnnp
enforce|||hacer cumplir|the regulations;the dress code;the parking rules|ep
enhance|||mejorar, realzar|the design;the quality of the photos;the customer experience|nnnp
exceed|||superar|the limit;the budget;the time limit|?p
facilitate|||facilitar|the process;the discussion;communication between the teams|nnnp
forecast|forecast|forecast|pronosticar|the demand;the weather;next year's sales|nnnp
foresee*|foresaw|foreseen|prever|a problem;the crisis;a change in the market|ep
justify|||justificar|the expense;the decision;the high price|nnnp
merge|||fusionarse|with another company;with a smaller company;with a local company|nnn!c
oversee|oversaw|overseen|supervisar|the construction;the project;the work of ten people|ep
prioritize|||dar prioridad a|the urgent cases;the safety of the staff;the most important tasks|dddp
reimburse|||reembolsar|the travel expenses;the customer;the cost of the hotel|nnn!c
relocate|||trasladarse|to a new building;to another city;to a bigger office|nnn!c
renovate|||renovar|the lobby;the old theater;the kitchen|nnnp
restructure|||reestructurar|the department;the company;the team|nnnp
retain|||retener, conservar|the best employees;the documents;the loyal customers|ec
streamline|||agilizar|the process;the workflow;the ordering system|nnnp
undergo|underwent|undergone|pasar por, someterse a|a medical exam;a blood test;a long treatment|wnn
undertake|undertook|undertaken|emprender|a difficult project;a long journey;a study of the market|nnnp
verify|||verificar|the information;the address;the identity of the caller|nnnp
waive|||perdonar, no cobrar|the fee;the delivery charge;the entry fee|nnn!c
overcome|overcame|overcome|superar|the obstacle;the fear of flying;a serious illness|nnn!`,
};

const DOBLA = /^(run|sit|get|put|cut|swim|win|begin|forget|submit|stop|plan|wrap)$/; // running, submitted
const conY = (v) => /[^aeiou]y$/.test(v);
export function formas(v, dobla = DOBLA.test(v)) {
  const s = conY(v) ? v.slice(0, -1) + 'ies' : /(s|sh|ch|x|z|o)$/.test(v) ? v + 'es' : v + 's';
  const g = dobla ? v + v.at(-1) + 'ing' : /[^eoy]e$/.test(v) && v !== 'be' ? v.slice(0, -1) + 'ing' : v + 'ing';
  const ed = conY(v) ? v.slice(0, -1) + 'ied' : dobla ? v + v.at(-1) + 'ed' : v.endsWith('e') ? v + 'd' : v + 'ed';
  return { s, g, ed };
}
const RARAS = { be: { s: 'is' }, have: { s: 'has' }, cancel: { ed: 'canceled' } };

export const verbos = Object.entries(LISTA).flatMap(([nivel, t]) => t.split('\n').map((x) => {
  const [w, p, pp, es, o, u = 'nnn'] = x.split('|'), b = w.replace('*', ''), f = { ...formas(b), ...RARAS[b] };
  return { b, s: f.s, p: p || f.ed, pp: pp || f.ed, g: f.g, es, o: o.split(';')[0], os: o.split(';'), nivel, usos: u.match(/^[dwn]{3}/)?.[0] || '', modo: u.match(/[e?!~]/)?.[0] || '', quien: u.match(/[pchamt]/)?.[0] || '', quieto: w !== b, irregular: !!p };
}));
// Los no esenciales. `verbos` son solo los esenciales: con ellos se cuenta el avance y se reconoce el verbo de una respuesta.
export const mas = Object.entries(MAS).flatMap(([nivel, t]) => t.split('\n').map((x) => {
  const [w, p, pp, es, o, g] = x.split('|'), [b, m = ''] = w.split('/'), f = formas(b, m.includes('2'));
  return { b, s: f.s, p: p || f.ed, pp: pp || f.ed, g: g || f.g, es, o: o.split(';')[0], os: o.split(';'), nivel, quieto: /[ec]/.test(m), irregular: !!p, mas: true, marcas: m };
}));
export const todos = [...verbos, ...mas];
export const verbo = Object.fromEntries(todos.map((v) => [v.b, v]));

// Oraciones para practicar una forma del verbo: [oración con ___, forma, qué la pide].
// Cambian la persona, el momento y la estructura, pero siempre según cómo se usa el verbo:
// "closes the door every day", pero "Please call me when Tom signs the form".
const p = (a) => a[Math.floor(Math.random() * a.length)];
const GENTE = {
  '': [['Ana', 'Tom', 'My sister', 'My brother', 'Ms. Kim', 'Mr. Costa', 'My neighbor', 'Emma', 'My uncle', 'My cousin', 'Omar', 'My friend'], ['My parents', 'My friends', 'Ana and Tom', 'My neighbors', 'My cousins', 'The two brothers', 'Emma and Omar']],
  p: [['The manager', 'Ms. Kim', 'Mr. Costa', 'My boss', 'The director', 'Our supervisor', 'The new manager'], ['The managers', 'The directors', 'Ms. Kim and Mr. Costa', 'The two managers', 'Our supervisors']],
  c: [['The company', 'The bank', 'The hotel', 'The airline', 'The store'], ['The two companies', 'The hotels', 'The airlines', 'The banks', 'The stores']],
  h: [['The hotel', 'The restaurant', 'The museum'], ['The hotels', 'The two hotels', 'The museums']],
  a: [['The airline', 'The company'], ['The airlines', 'The companies', 'The two companies']],
  m: [['The doctor', 'The nurse', 'My doctor', 'Our doctor'], ['The doctors', 'The nurses', 'The two doctors']],
  t: [['The teacher', 'Our teacher', 'Ms. Kim', 'Mr. Costa', 'My teacher'], ['The teachers', 'Our teachers', 'Ms. Kim and Mr. Costa']],
};
// Nadie "visita a un amigo" siendo "My friends": no se repite el sustantivo del complemento.
const raiz = (w) => w.toLowerCase().replace(/ies$/, 'y').replace(/s$/, '');
const sujeto = (i) => (v, o) => { const ya = o.split(' ').map(raiz); return p(GENTE[v.quien || ''][i].filter((x) => !ya.includes(raiz(x.split(' ').at(-1))))); };
export const quien = sujeto(0), quienes = sujeto(1);
const CERCA = ['yesterday', 'yesterday morning', 'yesterday afternoon', 'an hour ago', 'two days ago', 'on Monday'], LEJOS = ['last week', 'last month', 'last year', 'two weeks ago', 'three months ago'], OFICINA = ['yesterday', 'last week', 'last month', 'two weeks ago', 'on Monday', 'two days ago'];
const PRONTO = ['tomorrow', 'tomorrow morning', 'this afternoon', 'on Friday', 'this weekend'], LUEGO = ['next week', 'next month', 'next year', 'this weekend'], AGENDA = ['tomorrow', 'next week', 'on Friday', 'next month'];
const DIARIO = ['every day', 'every week', 'on Fridays', 'every weekend'], RARO = ['every month', 'every year', 'twice a year'];
// Una empresa no se fusiona ni un teatro se renueva de un día para otro.
const GRANDE = /^(develop|expand|increase|launch|achieve|gain|overcome|undergo|undertake|renovate|restructure|streamline|recruit|hire)$/;
const may = (t) => t[0].toUpperCase() + t.slice(1), min = (t) => t.replace(/^(My|Our|The) /, (m) => m.toLowerCase());
const una = (buena, casos) => { const [t, q] = p(casos); return [may(t), buena, q]; };
const SOLA = 'Una sola persona: con -s', YA = 'Ya pasó: pasado';

// Los verbos de estado dicen cómo son las cosas, no algo que se hace a cada rato.
// # es una persona y @ son varias; en minúscula se ponen solas si no van al principio.
const ESTADO = {
  otro: {
    b: [['@ ___ o.', 'Varias personas: forma base'], ['Do @ ___ o?', 'do + forma base'], ['Does # ___ o?', 'does + forma base'], ['@ don\'t ___ o.', 'don\'t + forma base'], ['# didn\'t ___ o last year.', 'didn\'t + forma base'], ['@ want to ___ o.', 'to + forma base'], ['# will ___ o next year.', 'will + forma base']],
    s: [['# ___ o now.', SOLA], ['# still ___ o.', SOLA], ['I think that # ___ o.', SOLA], ['# ___ o, but @ don\'t.', SOLA]],
    p: [['# ___ o last year.', YA], ['Last year, # ___ o.', YA], ['# ___ o two years ago.', YA], ['Ten years ago, # ___ o.', YA]],
    pp: [['# has ___ o for two years.', 'has + participio'], ['@ have ___ o since last year.', 'have + participio'], ['# has never ___ o.', 'has + participio'], ['Have you ever ___ o?', 'have + participio'], ['@ have always ___ o.', 'have + participio']],
    g: [['# is ___ o right now.', 'is + -ing'], ['@ are ___ o this year.', 'are + -ing'], ['Is # ___ o now?', 'is + -ing'], ['@ aren\'t ___ o this year.', 'aren\'t + -ing'], ['# was ___ o last year.', 'was + -ing']],
  },
  be: {
    b: [['# will ___ o tomorrow.', 'will + forma base'], ['@ want to ___ o.', 'to + forma base'], ['# won\'t ___ o tomorrow.', 'won\'t + forma base'], ['It is nice to ___ o.', 'to + forma base'], ['Will @ ___ o this weekend?', 'will + forma base']],
    s: [['# ___ o today.', SOLA], ['# ___ still o.', SOLA], ['I think that # ___ o.', SOLA], ['# ___ o, but @ aren\'t.', SOLA], ['# ___ always o.', SOLA]],
    p: [['# ___ o yesterday.', YA], ['Yesterday morning, # ___ o.', YA], ['# ___ o when I called.', YA], ['# ___ still o an hour ago.', YA], ['Last night, # ___ o.', YA]],
    pp: [['# has ___ o all day.', 'has + participio'], ['@ have ___ o all morning.', 'have + participio'], ['@ have ___ o since this morning.', 'have + participio'], ['# hasn\'t ___ o today.', 'hasn\'t + participio']],
  },
  want: { b: [0, 1, 2, 3, 4], pp: [0, 1, 2, 4] },
  need: { b: [0, 1, 2, 3, 4], p: [['# ___ o yesterday.', YA], ['Last week, # ___ o.', YA], ['# ___ o two days ago.', YA]], pp: [['# has ___ o for a long time.', 'has + participio'], ['@ have ___ o since Monday.', 'have + participio'], ['# has never ___ o.', 'has + participio'], ['Have you ever ___ o?', 'have + participio']] },
  like: { b: [0, 1, 2, 3], s: [['# really ___ o.', SOLA], 1, 2, 3], p: [['Years ago, # ___ o.', YA], ['# ___ o last year.', YA], ['# ___ o two years ago.', YA]], pp: [['# has ___ o for years.', 'has + participio'], 2, ['# has always ___ o.', 'has + participio'], 4] },
  have: { b: [0, 1, 2, 3, 4, 6] },
  know: { b: [0, 1, 2, 3, ['# didn\'t ___ o yesterday.', 'didn\'t + forma base'], 5], s: [['# already ___ o.', SOLA], 1, 2, 3], p: [['# already ___ o yesterday.', YA], ['# ___ o an hour ago.', YA], ['Two days ago, # already ___ o.', YA]], pp: [['# has ___ o for a long time.', 'has + participio'], ['@ have ___ o since Monday.', 'have + participio'], ['# has never ___ o.', 'has + participio'], 4] },
  manage: { b: [0, 1, 2, 3, 4, 5, 6] },
  foresee: {
    b: [['Did # ___ o?', 'did + forma base'], ['# didn\'t ___ o.', 'didn\'t + forma base'], ['@ can\'t ___ o.', 'can\'t + forma base'], ['Do @ ___ o?', 'do + forma base'], ['@ ___ o this year.', 'Varias personas: forma base']],
    s: [['# ___ o this year.', SOLA], ['# already ___ o.', SOLA], ['I think that # ___ o.', SOLA], ['# ___ o, but @ don\'t.', SOLA]],
    p: [['# ___ o last year.', YA], ['Two months ago, # ___ o.', YA], ['Last month, # ___ o.', YA]],
    pp: [['# has already ___ o.', 'has + participio'], ['@ have ___ o for months.', 'have + participio'], ['@ had ___ o before the meeting.', 'had + participio'], ['Has # ___ o?', 'has + participio']],
    g: [['# is ___ o this year.', 'is + -ing'], ['@ are ___ o right now.', 'are + -ing'], ['Is # ___ o?', 'is + -ing'], ['@ aren\'t ___ o this year.', 'aren\'t + -ing']],
  },
};
ESTADO.anticipate = ESTADO.foresee;
const estado = (f) => (v, o = p(v.os)) => { const de = ESTADO.otro[f], [t, q] = p((ESTADO[v.b]?.[f] || de).map((x) => (typeof x === 'number' ? de[x] : x)).filter((x) => !(/^Have you/.test(x[0]) && (v.quien === 'c' || /^(the|this) /.test(o))))); const pon = (x, i) => (i ? min(x) : x); return [may(t.replace(/#/, (_, i) => pon(quien(v, o), i)).replace(/@/, (_, i) => pon(quienes(v, o), i)).replace(/\bo(?=[ .,?]| for)/, () => o)), v[f], q]; };

const frases = {
  b: (v, o, k) => [
    [`${quien(v, o)} didn't ___ ${o} ${p(k.antes)}.`, 'didn\'t + forma base'], [`Did ${min(quien(v, o))} ___ ${o} ${p(k.antes)}?`, 'did + forma base'],
    ...(k.mal ? [[`${quienes(v, o)} don't want to ___ ${o}.`, 'to + forma base'], [`Try not to ___ ${o}.`, 'to + forma base'], [`${quienes(v, o)} sometimes ___ ${o}.`, 'Varias personas: forma base']]
      : [[`${quien(v, o)} will ___ ${o} ${p(k.luego)}.`, 'will + forma base'], [`${quienes(v, o)} want to ___ ${o}.`, 'to + forma base'], [`${quien(v, o)} can't ___ ${o} ${p(k.cabe)}.`, 'can\'t + forma base']]),
    ...(k.vez ? [[`${quienes(v, o)} ___ ${o} ${p(k.vez)}.`, 'Varias personas: forma base'], [`Do ${min(quienes(v, o))} ___ ${o} ${p(k.vez)}?`, 'do + forma base'], [`Does ${min(quien(v, o))} ___ ${o} ${p(k.vez)}?`, 'does + forma base'], [`${quienes(v, o)} don't ___ ${o} very often.`, 'don\'t + forma base']] : []),
  ],
  s: (v, o, k) => (k.mal ? [[`${quien(v, o)} never ___ ${o}.`, SOLA], [`${quien(v, o)} sometimes ___ ${o}.`, SOLA], [`Please call me if ${min(quien(v, o))} ___ ${o}.`, SOLA], [`I hope that ${min(quien(v, o))} never ___ ${o}.`, SOLA]]
    : k.vez ? [[`${quien(v, o)} ___ ${o} ${p(k.vez)}.`, SOLA], [`${p(k.vez)}, ${min(quien(v, o))} ___ ${o}.`, SOLA], [`${quien(v, o)} ${p(['always', 'never', 'often', 'usually', 'sometimes'].slice(k.raro ? 1 : 0))} ___ ${o}.`, SOLA], [`${quien(v, o)} ___ ${o}, but ${min(quienes(v, o))} don't.`, SOLA]]
      : [[`Please call me when ${min(quien(v, o))} ___ ${o}.`, SOLA], [`We will wait until ${min(quien(v, o))} ___ ${o}.`, SOLA], [`If ${min(quien(v, o))} ___ ${o}, I will tell you.`, SOLA], [`I hope that ${min(quien(v, o))} ___ ${o} ${p(k.luego)}.`, SOLA]]),
  p: (v, o, k) => [
    [`${quien(v, o)} ___ ${o} ${p(k.antes)}.`, YA], [`${p(k.antes)}, ${min(quien(v, o))} ___ ${o}.`, YA], [`${quien(v, o)} ___ ${o} when I was on vacation.`, 'when I was: pasado'],
    ...(k.mal ? [] : [[`I was there when ${min(quien(v, o))} ___ ${o}.`, 'I was: ya pasó']]), ...(k.raro ? [[`${p(k.antes)}, ${min(quien(v, o))} ___ ${o} for the first time.`, YA]] : []),
  ],
  pp: (v, o, k) => [
    [`${quienes(v, o)} had ___ ${o} before I arrived.`, 'had + participio'],
    ...(k.mal ? [[`${quien(v, o)} has ___ ${o} again.`, 'has + participio'], [`I think that ${min(quien(v, o))} has ___ ${o}.`, 'has + participio']]
      : v.modo === '~' ? [[`${quien(v, o)} has ___ ${o} all morning.`, 'has + participio'], [`${quienes(v, o)} have ___ ${o} all week.`, 'have + participio'], [`${quienes(v, o)} haven't ___ ${o} today.`, 'haven\'t + participio']]
      : [[`${quienes(v, o)} have already ___ ${o}.`, 'have + participio'], [`${quien(v, o)} has just ___ ${o}.`, 'has + participio'], [`${quien(v, o)} hasn't ___ ${o} yet.`, 'hasn\'t + participio'], [`Has ${min(quien(v, o))} ___ ${o} yet?`, 'has + participio']]),
    ...((k.vez || k.mal) && !/^(the|that|goodbye) /.test(o) ? [[`${quien(v, o)} has never ___ ${o}.`, 'has + participio'], [`Have you ever ___ ${o}?`, 'have + participio']] : []),
    ...(k.vez ? [[`${quien(v, o)} hasn't ___ ${o} since ${p(k.raro ? ['last year', 'January', 'the summer'] : ['Monday', 'last week'])}.`, 'hasn\'t + participio']] : []),
  ],
  g: (v, o, k) => (k.mal ? [[`${quien(v, o)} keeps ___ ${o}.`, 'keep + -ing'], [`${quien(v, o)} is always ___ ${o}.`, 'is + -ing'], [`${quien(v, o)} is worried about ___ ${o}.`, 'about + -ing'], [`${quienes(v, o)} are always ___ ${o}.`, 'are + -ing']]
    : v.modo === '!' ? [[`${quien(v, o)} talked about ___ ${o}.`, 'about + -ing'], [`${quienes(v, o)} are talking about ___ ${o}.`, 'about + -ing'], ...(/^[ca]$/.test(v.quien) ? [[`${quien(v, o)} is thinking about ___ ${o}.`, 'about + -ing']] : [[`I remember ___ ${o}.`, 'remember + -ing'], [`${quienes(v, o)} don't remember ___ ${o}.`, 'remember + -ing']])]
      : [[`${quien(v, o)} is ___ ${o} right now.`, 'is + -ing'], [`${quienes(v, o)} are ___ ${o} at the moment.`, 'are + -ing'], [`${quien(v, o)} was ___ ${o} when I called.`, 'was + -ing'], [`Is ${min(quien(v, o))} ___ ${o} ${p(['today', 'right now'])}?`, 'is + -ing'], [`${quienes(v, o)} aren't ___ ${o} today.`, 'aren\'t + -ing']]),
};
// Cuándo pasa: lo diario, hace poco; lo ocasional y el trabajo, también hace meses.
const cuando = (v, o) => { const u = v.usos?.[v.os.indexOf(o)] || 'n', mal = v.modo === '?', raro = u === 'w', lento = raro || v.quien === 'c' || GRANDE.test(v.b), oficina = /B|C/.test(v.nivel); return { mal, raro, vez: mal ? null : raro ? RARO : u === 'd' ? DIARIO : null, cabe: lento && !raro ? ['this month', 'this year'] : ['today', 'this week'], antes: lento ? LEJOS : oficina && u !== 'd' ? OFICINA : CERCA, luego: lento ? LUEGO : oficina && u !== 'd' ? AGENDA : PRONTO }; };
export const TIEMPOS = Object.fromEntries(Object.keys(frases).map((f) => [f, (v, o = p(v.os)) => (v.modo === 'e' ? estado(f)(v, o) : una(v[f], frases[f](v, o, cuando(v, o))))]));
export const tiemposDe = (v) => ['b', 's', 'p', 'pp', ...(v.quieto ? [] : ['g'])];
