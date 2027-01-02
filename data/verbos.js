import { MAS } from './verbos-mas.js';

// Lista de verbos para la práctica de verbos, del más usado al más formal.
// base|pasado|participio|significado|con qué se usa (los regulares dejan vacío el
// pasado y el participio). "*": no se usa en -ing (know, need...).
const LISTA = {
  A0: `be*|was|been|ser, estar|at home;in the garden;very happy
have*|had|had|tener|a car;two brothers;a red bicycle
go|went|gone|ir|to school;to the beach;to the hospital
eat|ate|eaten|comer|an apple;some fruit;chicken with rice
drink|drank|drunk|beber|a coffee;some water;a glass of milk
sleep|slept|slept|dormir|in a hotel;on the sofa;in a small bed
work|||trabajar|in a bank;at a hospital;with computers
live|||vivir|in a small house;near the park;in the city
play|||jugar|a new game;with the children;soccer in the park
open|||abrir|the window;the door;a blue box
close|||cerrar|the door;the window;the book
want*|||querer|a new phone;a glass of water;a small dog
like*|||gustar|this music;chocolate;the new teacher
need*|||necesitar|some help;a new coat;more time
see|saw|seen|ver|a good friend;the doctor;a big bird
say|said|said|decir|a new word;thank you;goodbye to everyone
come|came|come|venir|to the party;to our house;by bus
walk|||caminar|to the store;in the park;to school
talk|||hablar, conversar|to a friend;about the weather;with the teacher
help|||ayudar|a friend;the old man;the new student
cook|||cocinar|the rice;some fish;dinner for the family
clean|||limpiar|the kitchen;the bathroom;the windows
buy|bought|bought|comprar|some bread;a new shirt;some fruit
read|read|read|leer|a short book;the newspaper;a letter
write|wrote|written|escribir|an email;a letter;a short story`,
  A1: `do|did|done|hacer|the homework;the shopping;the housework
make|made|made|hacer, preparar|a cake;some coffee;a sandwich
take|took|taken|tomar, llevar|the bus;a photo;a taxi
give|gave|given|dar|a gift to a friend;some money to the man;an apple to the horse
get|got|gotten|obtener, recibir|a letter;a present;a phone call
know*|knew|known|saber, conocer|the answer;the way to the station;the owner of the store
think|thought|thought|pensar|about the trip;about the future;about a new idea
speak|spoke|spoken|hablar|to the manager;to the class;in English
hear|heard|heard|oír|a strange noise;the news;a song on the radio
find|found|found|encontrar|the keys;a cheap hotel;the lost dog
lose|lost|lost|perder|the ticket;the passport;a black umbrella
pay|paid|paid|pagar|the bill;the rent;for the coffee
sell|sold|sold|vender|the old car;fresh bread;the bicycle
send|sent|sent|enviar|a package;a message;the photos to a friend
meet|met|met|conocer, reunirse con|the new teacher;a famous singer;the new neighbors
wear|wore|worn|llevar puesto|a uniform;a black hat;a warm coat
wash|||lavar|the car;the dishes;the clothes
watch|||mirar, ver|a movie;the game on TV;the birds in the garden
wait|||esperar|for the train;for the bus;near the elevator
start|||empezar|a new class;a new job;the lesson
finish|||terminar|the report;the homework;the book
call|||llamar|the doctor;a taxi;the hotel
ask|||preguntar|a question;for the bill;the teacher for help
answer|||contestar|the phone;the email;the last question
study|||estudiar|for the exam;English at night;in the library
visit|||visitar|the museum;a friend in Boston;the old church
travel|||viajar|by train;to another country;with two friends
carry|||cargar, llevar|a heavy box;a small bag;the books to class
listen|||escuchar|to the radio;to the teacher;to some music
use|||usar|the printer;the elevator;a map of the city`,
  A2: `begin|began|begun|empezar|a new project;the lesson;a new book
break|broke|broken|romper|a glass;a window;the old chair
bring|brought|brought|traer|some food;a cake to the party;the children to the park
build|built|built|construir|a bridge;a small house;a wall
catch|caught|caught|atrapar, tomar|the early train;a big fish;the last bus
choose|chose|chosen|elegir|a new color;a good restaurant;a birthday card
cut|cut|cut|cortar|the paper;the bread;some flowers
drive|drove|driven|conducir|a truck;to the airport;an old car
fall|fell|fallen|caer|on the stairs;off the horse;asleep in class
feed|fed|fed|dar de comer|the horses;the cat;the baby
feel|felt|felt|sentir, sentirse|tired;very happy;the cold wind
fly|flew|flown|volar|to another city;to Tokyo;over the mountains
forget|forgot|forgotten|olvidar|the password;the meeting;the umbrella at home
hold|held|held|sostener|the ladder;the baby;a big sign
keep|kept|kept|guardar, conservar|the receipt;the letters in a box;the change
leave|left|left|salir, dejar|the office early;the keys at home;a message
pick|||recoger, elegir|a flower;some apples;a new color
put|put|put|poner|the keys on the table;the milk in the refrigerator;a stamp on the envelope
ride|rode|ridden|montar|a bicycle;a horse;the bus to work
run|ran|run|correr, dirigir|a small store;in the park;five kilometers
sing|sang|sung|cantar|a song;in a band;to the baby
sit|sat|sat|sentarse|near the door;on the floor;next to the window
stand|stood|stood|estar de pie|near the exit;behind the desk;under a tree
swim|swam|swum|nadar|in the lake;in the ocean;in the hotel pool
teach|taught|taught|enseñar|a class;English;math to children
wake|woke|woken|despertar|the children;the baby;the whole family
win|won|won|ganar|a prize;the game;a trip to Paris
book|||reservar|a room;a table for four;a flight to Madrid
check|||revisar|the list;the oil in the car;the answers
fix|||arreglar|the computer;the door;a broken lamp
paint|||pintar|the wall;the kitchen;a picture of the sea
print|||imprimir|the tickets;the photos;two copies of the form
repair|||reparar|the engine;the roof;an old radio
return|||devolver, regresar|the package;the books to the library;the wrong shirt
taste|||probar, saborear|the soup;the sauce;the local food
water|||regar|the plants;the garden;the flowers
change|||cambiar|the date;the light bulb;the password
count|||contar|the chairs;the money;the boxes
plan|||planear|a trip;a birthday party;the weekend
plant|||plantar|a tree;some flowers;tomatoes in the garden
practice|||practicar|the song;the piano;the dialogue
remove|||quitar|the old paint;the label;the snow from the car
repeat|||repetir|the question;the instructions;the same mistake
share|||compartir|the food;the taxi;a room
bake|||hornear|a cake;some bread;cookies for the class
wrap|||envolver|a gift;the package;the glasses in paper`,
  B1: `accept|||aceptar|the invitation;the job;the apology
apply|||solicitar|for the job;for a loan;for a visa
arrange|||organizar, acordar|a meeting;the flowers;a trip for the staff
assist|||ayudar, asistir|the customers;the doctor;the new employees
attend|||asistir a|the conference;the training;a wedding in Lima
cancel|||cancelar|the order;the appointment;the flight
collect|||recoger, reunir|the forms;the tickets;old stamps
complain|||quejarse|about the noise;about the food;to the manager
complete|||completar|the survey;the form;the training
confirm|||confirmar|the reservation;the date;the order by phone
deliver|||entregar|the furniture;the mail;a pizza
describe|||describir|the problem;the missing bag;the new office
develop|||desarrollar|a new app;a sales plan;a new skill
discuss|||hablar de|the plan;the budget;the results
examine|||examinar|the patient;the contract;the old painting
exchange|||cambiar|the shoes;some euros;business cards
explain|||explicar|the rules;the delay;the new system
greet|||saludar|the guests;the visitors;the clients at the door
hire|||contratar|a new assistant;two drivers;a photographer
improve|||mejorar|the service;the design;the quality of the product
include|||incluir|the price;a free breakfast;the names of the guests
inspect|||inspeccionar|the building;the kitchen;the elevator
install|||instalar|the software;a new camera;the air conditioner
introduce|||presentar|the speaker;the new manager;a friend to the group
invite|||invitar|the neighbors;the whole team;a guest speaker
lead|led|led|dirigir, guiar|the team;the discussion;a group of tourists
manage|||administrar|the store;the hotel;a team of ten people
offer|||ofrecer|a discount;a free class;some help to the visitor
order|||pedir|the supplies;a large pizza;new uniforms
organize|||organizar|the event;the files;a trip to the museum
pack|||empacar|the boxes;the suitcase;the lunch
prepare|||preparar|the documents;the presentation;a cup of tea
protect|||proteger|the environment;the plants from the cold;the customers' data
receive|||recibir|a complaint;a package;good news
recommend|||recomendar|a restaurant;a good dentist;the fish soup
reduce|||reducir|the cost;the price;the noise in the office
rent|||alquilar|an apartment;a car;a small office
replace|||reemplazar|the battery;the old printer;the broken glass
request|||solicitar|a refund;more information;a day off
schedule|||programar|an appointment;a call;the next meeting
serve|||servir|the dinner;the customers;coffee to the guests
spend|spent|spent|gastar, pasar tiempo|a lot of money;the weekend at home;two hours in traffic
train|||entrenar, capacitar|the new employees;the volunteers;a young athlete
update|||actualizar|the website;the address;the price list
avoid|||evitar|the traffic;fast food;the busy streets
contact|||contactar|the customer;the supplier;the police
design|||diseñar|a brochure;a new logo;a small garden
display|||mostrar, exhibir|the products;the prices;the photos in the lobby
download|||descargar|the file;the app;the latest report
edit|||editar, corregir|the text;the video;the article
film|||filmar|a short video;the wedding;the birds
grade|||calificar|the exams;the homework;the final papers
harvest|||cosechar|the crop;the corn;the grapes
label|||etiquetar|the bottles;the boxes;the shelves
load|||cargar|the truck;the dishwasher;the van
measure|||medir|the room;the window;the length of the table
park|||estacionar|the car;the truck;the van near the entrance
perform|||presentar, realizar|a play;a dance;a difficult song
record|||grabar|a message;a new song;the interview
recycle|||reciclar|the bottles;the newspapers;the old batteries
report|||informar de|an accident;the problem;the missing package
test|||probar|the app;the engine;the new product
track|||rastrear|the shipment;the expenses;the flight online
translate|||traducir|the letter;the menu;the contract into Spanish
treat|||tratar|the patient;the injury;the customers with respect
weigh|||pesar|the package;the fruit;the suitcase`,
  B2: `achieve|||lograr|the goal;a good result;the sales target
adjust|||ajustar|the schedule;the temperature;the height of the chair
advertise|||anunciar|the new product;the job online;the summer sale
announce|||anunciar|the results;the winner;a change in the schedule
appoint|||nombrar|a new director;a new manager;a team leader
approve|||aprobar|the budget;the design;the vacation request
assemble|||armar, montar|the furniture;a bicycle;the parts of the machine
assign|||asignar|the tasks;a new room;the seats
calculate|||calcular|the total cost;the distance;the tax on the order
conduct|||realizar|an interview;a survey;a safety test
consult|||consultar|a lawyer;a doctor;the user guide
contribute|||contribuir|to the project;some money to the school;to the discussion
demonstrate|||demostrar|the new machine;the correct method;a new app to the clients
distribute|||distribuir|the brochures;the food;the free samples
encourage|||animar|the students;the team;the children to read
estimate|||estimar, calcular|the price;the cost of the repair;the number of visitors
evaluate|||evaluar|the proposal;the results;the new teachers
expand|||ampliar|the business;the parking lot;the menu
handle|||manejar, encargarse de|the complaints;the phone calls;the boxes with care
implement|||poner en práctica|the new policy;the new system;a recycling program
increase|||aumentar|the production;the price;the size of the team
launch|||lanzar|a new product;a website;an advertising campaign
maintain|||mantener|the equipment;the garden;a good relationship with the clients
negotiate|||negociar|the contract;a better price;with the supplier
obtain|||obtener|a permit;the results;a copy of the certificate
postpone|||posponer|the meeting;the trip;the opening of the store
promote|||promover, ascender|the event;the new book;a healthy diet
publish|||publicar|the article;a magazine;the results of the study
purchase|||comprar|the equipment;a new truck;the tickets online
recruit|||reclutar, contratar|volunteers;new members;two engineers
resolve|||resolver|the problem;the conflict;a computer error
review|||revisar|the contract;the application;the final draft
seek|sought|sought|buscar|legal advice;a new job;help from an expert
supervise|||supervisar|the workers;the children;the construction work
sign|||firmar|the agreement;the form;a letter of thanks
submit|||presentar, entregar|the application;the report;the photos for the contest
withdraw|withdrew|withdrawn|retirar|some money;the application;cash from the bank
analyze|||analizar|the data;the sales figures;a blood sample
extend|||extender, prolongar|the contract;the deadline;the visit by two days
gain|||ganar, adquirir|experience;the trust of the clients;a little weight
observe|||observar|the animals;the students;the stars at night
prescribe|||recetar|a new medicine;two weeks of rest;some pills for the pain
present|||presentar|the results;the new plan;an award to the winner`,
  C1: `accommodate|||alojar, adaptarse a|a large group;two hundred guests;the special requests
acknowledge|||reconocer|the mistake;the problem;the help of the team
acquire|||adquirir|a smaller company;new skills;a piece of land
allocate|||asignar|the resources;the budget;more staff to the project
anticipate|||prever|the changes;the questions;a rise in prices
authorize|||autorizar|the payment;the repair;access to the building
clarify|||aclarar|the instructions;the rules;the main point
collaborate|||colaborar|with another team;on a research project;with a local artist
comply|||cumplir|with the rules;with the law;with the safety standards
compensate|||compensar|the passengers;the workers for the delay;the owner of the car
consolidate|||consolidar, unir|the two offices;the reports;the company's debts
delegate|||delegar|the work;the small tasks;some duties to the assistant
enforce|||hacer cumplir|the regulations;the dress code;the parking rules
enhance|||mejorar, realzar|the design;the quality of the photos;the customer experience
exceed|||superar|the limit;the budget;the sales target
facilitate|||facilitar|the process;the discussion;communication between the teams
forecast|forecast|forecast|pronosticar|the demand;the weather;next year's sales
foresee*|foresaw|foreseen|prever|a problem;the crisis;a change in the market
justify|||justificar|the expense;the decision;the high price
merge|||fusionarse|with another company;the two files;the two departments
oversee|oversaw|overseen|supervisar|the construction;the project;the work of ten people
prioritize|||dar prioridad a|the urgent cases;the safety of the staff;the most important tasks
reimburse|||reembolsar|the travel expenses;the customer;the cost of the hotel
relocate|||trasladarse|to a new building;the office;to another city
renovate|||renovar|the lobby;the old theater;the kitchen
restructure|||reestructurar|the department;the company;the team
retain|||retener, conservar|the best employees;the documents;the loyal customers
streamline|||agilizar|the process;the workflow;the ordering system
undergo|underwent|undergone|pasar por, someterse a|a medical exam;a safety inspection;a big change
undertake|undertook|undertaken|emprender|a difficult project;a long journey;a study of the market
verify|||verificar|the information;the address;the identity of the caller
waive|||perdonar, no cobrar|the fee;the delivery charge;the entry fee
overcome|overcame|overcome|superar|the obstacle;the fear of flying;a serious illness`,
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
  const [w, p, pp, es, o] = x.split('|'), b = w.replace('*', ''), f = { ...formas(b), ...RARAS[b] };
  return { b, s: f.s, p: p || f.ed, pp: pp || f.ed, g: f.g, es, o: o.split(';')[0], os: o.split(';'), nivel, quieto: w !== b, irregular: !!p };
}));
// Los no esenciales. `verbos` son solo los esenciales: con ellos se cuenta el avance y se reconoce el verbo de una respuesta.
export const mas = Object.entries(MAS).flatMap(([nivel, t]) => t.split('\n').map((x) => {
  const [w, p, pp, es, o, g] = x.split('|'), [b, m = ''] = w.split('/'), f = formas(b, m.includes('2'));
  return { b, s: f.s, p: p || f.ed, pp: pp || f.ed, g: g || f.g, es, o: o.split(';')[0], os: o.split(';'), nivel, quieto: /[ec]/.test(m), irregular: !!p, mas: true, marcas: m };
}));
export const todos = [...verbos, ...mas];
export const verbo = Object.fromEntries(todos.map((v) => [v.b, v]));

// Oraciones para practicar una forma del verbo: [oración con ___, forma, qué la pide].
// Cambian la persona, el momento, de qué se habla y también la estructura.
const p = (a) => a[Math.floor(Math.random() * a.length)];
const UNO = ['Ana', 'Tom', 'My sister', 'My brother', 'Ms. Kim', 'Mr. Costa', 'My neighbor', 'The manager', 'Our teacher', 'Emma', 'My uncle', 'Her husband', 'The new student', 'Omar', 'The driver', 'My boss'];
const VARIOS = ['My parents', 'My friends', 'Ana and Tom', 'The students', 'My neighbors', 'The nurses', 'My cousins', 'Our clients', 'The two brothers', 'Some tourists'];
const PASO = ['yesterday', 'last week', 'two days ago', 'last night', 'last month', 'on Monday', 'three weeks ago', 'last year'];
const VEZ = ['every week', 'every month', 'every year', 'on Fridays', 'twice a year', 'every summer'];
const FUTURO = ['tomorrow', 'next week', 'next month', 'on Friday', 'next year', 'this weekend'];
const may = (t) => t[0].toUpperCase() + t.slice(1), min = (t) => t.replace(/^(My|Our|Her|The|Some) /, (m) => m.toLowerCase());
const una = (buena, casos) => { const [t, q] = p(casos); return [may(t), buena, q]; };
export const TIEMPOS = {
  b: (v, o = p(v.os)) => una(v.b, [
    ...(v.b === 'be' ? [] : [[`${p(VARIOS)} ___ ${o}${v.quieto ? ' now' : ` ${p(VEZ)}`}.`, 'Varias personas: forma base'], [`Do ${min(p(VARIOS))} ___ ${o}?`, 'do + forma base'], [`Does ${min(p(UNO))} ___ ${o}?`, 'does + forma base'], [`${p(UNO)} didn't ___ ${o} ${p(PASO)}.`, 'didn\'t + forma base'], [`${p(VARIOS)} don't ___ ${o}${v.quieto ? '' : ' very often'}.`, 'don\'t + forma base']]),
    [`${p(UNO)} will ___ ${o} ${p(FUTURO)}.`, 'will + forma base'], [`${p(VARIOS)} want to ___ ${o}.`, 'to + forma base'], [`${p(UNO)} can't ___ ${o} ${p(['today', 'this week', 'right now'])}.`, 'can\'t + forma base'],
  ]),
  s: (v, o = p(v.os)) => una(v.s, [
    [`${p(UNO)} ___ ${o}${v.quieto ? ' now' : ` ${p(VEZ)}`}.`, 'Una sola persona: con -s'], [`${may(p(VEZ))}, ${min(p(UNO))} ___ ${o}.`, 'Una sola persona: con -s'],
    ...(v.quieto ? [[`${p(UNO)} still ___ ${o}.`, 'Una sola persona: con -s'], [`I think that ${min(p(UNO))} ___ ${o}.`, 'Una sola persona: con -s']] : [[`${p(UNO)} ${p(['always', 'never', 'often', 'usually', 'sometimes'])} ___ ${o}.`, 'Una sola persona: con -s'], [`${p(UNO)} ___ ${o}, but ${min(p(VARIOS))} don't.`, 'Una sola persona: con -s']]),
  ]),
  p: (v, o = p(v.os)) => una(v.p, [
    [`${p(UNO)} ___ ${o} ${p(PASO)}.`, 'Ya pasó: pasado'], [`${p(PASO)}, ${min(p(UNO))} ___ ${o}.`, 'Ya pasó: pasado'], [`${p(UNO)} ___ ${o} when I was on vacation.`, 'when I was: pasado'],
    [`${p(PASO)}, ${min(p(UNO))} ___ ${o} for the first time.`, 'Ya pasó: pasado'], [`It was late, but ${min(p(UNO))} ___ ${o}.`, 'It was: ya pasó'],
  ]),
  pp: (v, o = p(v.os)) => una(v.pp, [
    [`${p(UNO)} has ___ ${o} before.`, 'has + participio'], [`${p(VARIOS)} have already ___ ${o}.`, 'have + participio'], [`${p(UNO)} has never ___ ${o}.`, 'has + participio'],
    [`Have you ever ___ ${o}?`, 'have + participio'], [`${p(UNO)} hasn't ___ ${o} since ${p(['Monday', 'last year', 'January', 'the summer'])}.`, 'hasn\'t + participio'], [`${p(VARIOS)} had ___ ${o} before I arrived.`, 'had + participio'],
  ]),
  g: (v, o = p(v.os)) => una(v.g, [
    [`${p(UNO)} is ___ ${o} right now.`, 'is + -ing'], [`${p(VARIOS)} are ___ ${o} at the moment.`, 'are + -ing'], [`Look! ${p(UNO)} is ___ ${o}.`, 'is + -ing'],
    [`${p(UNO)} was ___ ${o} when I called.`, 'was + -ing'], [`Is ${min(p(UNO))} ___ ${o} today?`, 'is + -ing'], [`${p(VARIOS)} aren't ___ ${o} this week.`, 'aren\'t + -ing'],
  ]),
};
export const tiemposDe = (v) => ['b', 's', 'p', 'pp', ...(v.quieto ? [] : ['g'])];
