// Verbos no esenciales: los que siguen después de dominar los de verbos.js. Se ven con el filtro.
// base/marcas|pasado|participio|significado|con qué se usa (los regulares dejan vacío el pasado y el participio).
// Marcas: d dura un rato (cry), e estado, sin -ing (own), i pasa sin querer (slip), x pasa en un
// instante (arrive), h se hace seguido (smile), 2 dobla la última letra (stop, stopped), c lo hace una cosa, no una persona (cost).
// Un sexto campo da el -ing cuando no sigue la regla (lie, lying).
export const MAS = {
  A0: `cry/idh|||llorar|at the party;in the kitchen
dance/dh|||bailar|at the party;with a friend
draw/h|drew|drawn|dibujar|a horse;a small house
jump/d|||saltar|on the bed;in the garden
laugh/dh|||reírse|at the movie;with the children
love/e|||amar, encantar|this song;the beach;the old house
rest/dh|||descansar|on the sofa;at home
show|showed|shown|mostrar|the photos to a friend;the new car
smile/dh|||sonreír|at the baby;at the teacher
stop/x2|||parar|the car;the bus
turn/x|||girar|to the left;to the right
touch/x|||tocar|the cat;the wet paint
shop/dh2|||ir de compras|at the market;with a friend
brush/h|||cepillar|the dog;the horse
kiss/x|||besar|the baby;the children
hug/x2|||abrazar|the children;an old friend`,
  A1: `add/x|||agregar|the salt;the milk to the coffee
arrive/x|||llegar|at the airport;at the hotel
borrow/x|||pedir prestado|a pen;a book from the library
burn/i|||quemar|the bread;the old letters
celebrate|||celebrar|a birthday;the new year
climb|||subir, escalar|the stairs;a mountain
compare|||comparar|the prices;the two hotels
copy|||copiar|the list;the address
cover|||cubrir|the table;the car
cross|||cruzar|the street;the bridge
decorate|||decorar|the room;the cake
dress|||vestir|the baby;the children
drop/ix2|||dejar caer|the glass;the phone
enter/x|||entrar en|the building;the room
fight/id|fought|fought|pelear|with a friend;for a better job
fill|||llenar|the glass;the bottle
follow|||seguir|the instructions;the red car
guess/x|||adivinar|the answer;the price
hate/e|||odiar|the cold;loud music
hide|hid|hidden|esconder|the gift;the money
hit/ix2|hit|hit|golpear|the wall;the ball
hope/e|||esperar, tener esperanza|for a better job;for good news
hunt/d|||cazar|in the mountains;in winter
invent|||inventar|a new game;a machine
iron|||planchar|the shirt;the uniform
join/x|||unirse a|the club;the team
kick/x|||patear|the ball;the door
knock/x|||tocar, golpear|on the door;on the window
learn/h|||aprender|a new word;a song in English
lend/x|lent|lent|prestar|the car to a friend;a pen
lie/d|lay|lain|estar acostado|on the bed;on the beach|lying
lift|||levantar|the box;the baby
lock/x|||cerrar con llave|the door;the office
mix|||mezclar|the eggs and the milk;the two colors
move|||mover, mudarse|the table;to another city
own/e|||ser dueño de|a small hotel;a boat
pass/x|||pasar, aprobar|the exam;the salt
peel|||pelar|an apple;the oranges
prefer/e2|||preferir|tea;the blue shirt
pull|||jalar|the door;the rope
push|||empujar|the door;the car
relax/dh|||relajarse|at home;on the beach
remember/e|||recordar|the trip;the first day of school
ring/x|rang|rung|tocar (un timbre)|the bell;the doorbell
save|||guardar, ahorrar|the file;money for the trip
skate/dh|||patinar|in the park;with two friends
ski/d|||esquiar|in the mountains;with a friend
slice|||rebanar|the bread;the tomatoes
smell/ix|||oler|the flowers;the fresh bread
smoke/dh|||fumar|in the garden;near the door
snore/idh|||roncar|on the sofa;in class
spell|||deletrear|a name;the word
stay/d|||quedarse|at home;in a cheap hotel
surf/dh|||surfear|in the ocean;with a friend
thank/x|||agradecer|the driver;the nurse
throw/x|threw|thrown|lanzar|the ball;a stone
tie|||atar|the shoes;the rope|tying
try|||probar, intentar|the soup;a new recipe
understand/e|understood|understood|entender|the question;the rules of the game
unlock/x|||abrir (lo cerrado con llave)|the door;the phone
wave/x|||saludar con la mano|to a friend;to the children
whisper/d|||susurrar|to a friend;in the library
whistle/dh|||silbar|a song;in the street
worry/id|||preocuparse|about the exam;about the money
yell/id|||gritar|at the dog;at the driver
comb|||peinar|the baby's hair;the horse
cost/c|cost|cost|costar|a lot of money;ten dollars`,
  A2: `admire/e|||admirar|the teacher;the singer
agree/x|||estar de acuerdo|with the teacher;with the plan
apologize/x|||disculparse|to the customer;for the mistake
argue/id|||discutir|with a neighbor;about the bill
attach|||adjuntar|the file;a photo to the email
attack/ix|||atacar|the city;the castle
believe/e|||creer|the story;the news
belong/e|||pertenecer|to the club;to the team
bite/ix|bit|bitten|morder|the apple;a cookie
blame/ix|||culpar|the driver;the weather
blow|blew|blown|soplar|the whistle;on the hot soup
boil|||hervir|the water;two eggs
bury|||enterrar|the treasure;the old cat
camp/d|||acampar|near the lake;in the mountains
care/e|||preocuparse, interesarse|about the environment;about the animals
chase|||perseguir|the cat;the bus
chat/dh2|||charlar|with a friend;with the neighbors
cheat/ix|||hacer trampa|on the exam;at cards
cheer/d|||animar, vitorear|for the team;at the game
chew/d|||masticar|the meat;a piece of bread
chop/2|||picar, cortar|the onions;the wood
clap/d2|||aplaudir|after the song;at the end of the show
connect|||conectar|the printer;the two computers
control/2|||controlar|the machine;the temperature
correct|||corregir|the mistake;the exams
cough/idh|||toser|in class;at night
crash/ix|||chocar|the car;the truck
create|||crear|a password;a new game
damage/i|||dañar|the car;the floor
dig/2|dug|dug|cavar|a hole;in the garden
discover/ix|||descubrir|a small beach;the truth
dislike/e|||no gustar|the food;loud music
dive/d|||bucear, lanzarse al agua|in the lake;into the pool
divide|||dividir|the cake;the class into two groups
doubt/e|||dudar de|the story;the results
dream/d|||soñar|about the beach;about a new house
dry|||secar|the dishes;the clothes
earn|||ganar (dinero)|a good salary;extra money
empty|||vaciar|the basket;the bottle
enjoy/d|||disfrutar|the party;the music
escape/x|||escapar|from the city;from the fire
exercise/dh|||hacer ejercicio|in the park;at home
explore|||explorar|the forest;the old city
fail/ix|||reprobar, fallar|the exam;the test
fear/e|||temer|the dark;the results
fish/dh|||pescar|in the river;in the lake
float/d|||flotar|in the pool;on the water
fold|||doblar|the clothes;the letter
freeze|froze|frozen|congelar|the meat;the soup
fry|||freír|an egg;the fish
grab/x2|||agarrar|the bag;a sandwich
grill|||asar a la parrilla|the meat;the vegetables
grow|grew|grown|cultivar|tomatoes;flowers in the garden
guard/d|||vigilar|the door;the museum
guide|||guiar|the tourists;the group to the hotel
hang|hung|hung|colgar|the picture;the coat on the door
heat|||calentar|the soup;the milk
hurry/d|||apurarse|to the station;to the office
hurt/ix|hurt|hurt|lastimar|the dog;a friend
imagine/|||imaginar|a better world;a life without phones
joke/d|||bromear|about the weather;with the waiter
jog/dh2|||trotar|in the park;near the river
kill/ix|||matar|the mosquito;the plants
knit/2|||tejer|a sweater;a hat for the baby
land/x|||aterrizar|in Tokyo;at the airport
lick|||lamer|the spoon;the ice cream
light|lit|lit|encender|the candles;a fire
mail|||enviar por correo|the letter;a package
marry/x|||casarse con|a doctor;an old friend
melt|||derretir|the butter;the chocolate
miss/ix|||perder, extrañar|the bus;the last train
notice/ix|||notar|the mistake;a strange noise
obey|||obedecer|the rules;the teacher
pause/x|||pausar|the movie;the music
phone/x|||llamar por teléfono|the hotel;the doctor
pour|||servir, verter|the coffee;a glass of milk
pray/dh|||rezar|in the church;for a friend
pretend/d|||fingir|to be sick;to sleep
program/2|||programar|the computer;a robot
promise/x|||prometer|a gift to the children;a better service
punish|||castigar|the students;the thief
reach/x|||llegar a, alcanzar|the top of the mountain;the city
recognize/ix|||reconocer|the voice;an old friend
refuse/x|||rechazar|the invitation;the job
remind/x|||recordar (a alguien)|the students about the exam;a friend about the party
rescue|||rescatar|the cat;the passengers
respect/e|||respetar|the rules;the teacher
roll|||rodar, enrollar|the ball;the carpet
rub/2|||frotar|the table;the window with a cloth
sail/d|||navegar|to the island;around the world
scare/ix|||asustar|the birds;the cat
scratch/i|||rayar, rascar|the car;the table
scream/id|||gritar|at the concert;for help
search/d|||buscar|for the keys;for a cheap flight
sew|sewed|sewn|coser|a dress;the button
shake|shook|shaken|agitar, sacudir|the bottle;the tree
shave|||afeitar|the beard;the patient
shine|shined|shined|sacar brillo|the shoes;the silver spoons
shout/d|||gritar|at the driver;in the street
shut/x2|shut|shut|cerrar|the door;the window
slip/ix2|||resbalar|on the ice;on the wet floor
sneeze/ix|||estornudar|in class;on the bus
solve|||resolver|the problem;the puzzle
spill/ix|||derramar|the coffee;the milk on the floor
spread|spread|spread|untar, extender|the butter;the map on the table
squeeze|||exprimir, apretar|the oranges;a lemon
steal/ix|stole|stolen|robar|the car;a bicycle
stir/2|||revolver|the soup;the coffee
stretch/dh|||estirar, estirarse|before the game;after the class
suggest/x|||sugerir|a good restaurant;a new plan
support/e|||apoyar|the team;the idea
surprise/x|||sorprender|the teacher;the whole family
sweep|swept|swept|barrer|the floor;the kitchen
switch/x|||cambiar|the lights;to a new phone
tell/x|told|told|contar, decir|a story;the truth
tear/i|tore|torn|romper, rasgar|the paper;the shirt
text/x|||enviar un mensaje a|a friend;the boss
trade|||intercambiar|stamps;the old phone for a new one
trust/e|||confiar en|the doctor;the driver
type|||escribir en el teclado|the letter;the password
warn/x|||advertir|the tourists;the neighbors about the dog
waste/i|||desperdiciar|the food;the water
welcome/x|||dar la bienvenida a|the guests;the new student
wipe|||limpiar, pasar un trapo|the table;the window
wish/e|||desear|for good weather;for a better job
wonder/d|||preguntarse|about the future;about the price
zip/2|||subir el cierre de|the bag;the jacket
contain/c|||contener|a mistake;the answer
depend/c|||depender|on the weather;on the price
last/c|||durar|for two weeks;until Friday
matter/c|||importar|to the team;to the customers`,
  B1: `absorb|||absorber|the water;the information
abandon/x|||abandonar|the car;the project
access/x|||acceder a|the file;the account
activate/x|||activar|the card;the alarm
adapt|||adaptar, adaptarse|to the new job;the recipe
address|||atender, dirigirse a|the problem;the audience
adopt/x|||adoptar|a dog;a new method
advise|||aconsejar|the students;the clients
aim/d|||apuntar, aspirar|for a better result;for the top prize
alter|||modificar|the dress;the plan
amuse|||divertir|the children;the guests
annoy/i|||molestar|the neighbors;the boss
appreciate/e|||valorar, agradecer|the help;the good service
approach/x|||acercarse a|the building;the manager
arrest/x|||arrestar|the thief;the driver
assume/e|||suponer|the worst;a low price
attract|||atraer|new customers;young people
back|||respaldar|the plan;the new manager
balance|||equilibrar|the budget;work and family life
ban/x2|||prohibir|plastic bags;phones in class
beat/x|beat|beaten|vencer, batir|the other team;the eggs
beg/d2|||rogar, pedir|for help;for more time
bend|bent|bent|doblar|the metal;the spoon
bet/x2|bet|bet|apostar|on the game;a lot of money
bill/x|||facturar, cobrar|the client;the company
blend|||mezclar, licuar|the fruit;the two colors
block/i|||bloquear|the road;the entrance
board/x|||abordar|the plane;the train
boost|||impulsar|the sales;the economy
bother/i|||molestar|the neighbors;the driver
bow/x|||hacer una reverencia|to the audience;to the king
brainstorm/d|||hacer lluvia de ideas|with the team;about the new product
breathe/d|||respirar|through the nose;the fresh air
browse/d|||mirar, navegar|the website;the catalog
charge|||cobrar, cargar|the phone;the customer
chill|||enfriar|the juice;the dessert
classify|||clasificar|the documents;the samples
click/x|||hacer clic|on the link;on the photo
coach|||entrenar|the team;a young player
comfort|||consolar|the baby;a sad friend
comment/x|||comentar|on the article;on the results
commute/dh|||viajar al trabajo|by train;to the city
compete/d|||competir|in the race;with a larger company
compose|||componer|a song;a short letter
concentrate/d|||concentrarse|on the work;on the exam
conclude|||concluir|the meeting;the speech
congratulate/x|||felicitar|the winner;the whole team
consider|||considerar|the offer;another option
construct|||construir|a bridge;a new hospital
convert|||convertir|the file;the garage into an office
convince/x|||convencer|the client;the boss
criticize|||criticar|the plan;the government
decrease|||disminuir|the speed;the number of errors
defeat/x|||derrotar|the other team;the champion
defend|||defender|the idea;the client
delay|||retrasar|the flight;the meeting
delete/x|||borrar|the file;the old messages
demand/x|||exigir|a refund;an explanation
deny/x|||negar|the story;the mistake
deposit/x|||depositar|the check;the money in the bank
deserve/e|||merecer|a raise;the award
destroy/i|||destruir|the old building;the documents
detect/ix|||detectar|a problem;an error in the report
determine|||determinar|the cause;the price
disagree/ix|||no estar de acuerdo|with the manager;with the decision
disappoint/i|||decepcionar|the fans;the customers
dispose/x|||deshacerse|of the trash;of the old batteries
distract/i|||distraer|the driver;the students
disturb/i|||molestar|the neighbors;the meeting
donate/x|||donar|blood;the old clothes
double|||duplicar|the price;the number of staff
drag/2|||arrastrar|the heavy box;the file to the folder
drain|||vaciar, drenar|the pool;the pasta
educate|||educar|the public;the young people
email/x|||enviar por correo electrónico|the client;the report to the boss
employ|||emplear|ten people;a young designer
enclose|||adjuntar, incluir|a check;a copy of the receipt
engage/d|||participar, captar|in the discussion;with the audience
enroll/x|||inscribirse|in the course;in a language school
entertain|||entretener|the guests;the children
envy/e|||envidiar|the neighbors;the winner
establish|||establecer|a new company;clear rules
exhibit|||exhibir|the paintings;the new car
experience/i|||experimentar|a delay;a lot of stress
experiment/d|||experimentar|with new colors;with a new recipe
export|||exportar|coffee;the data to a file
express|||expresar|an opinion;thanks to the team
face/i|||enfrentar|a difficult decision;a big challenge
fasten|||abrochar|the seat belt;the rope
favor/e|||preferir, favorecer|the first option;the new plan
file|||archivar, presentar|the documents;a complaint
fire/x|||despedir|the manager;two employees
fit/2|fit|fit|colocar, encajar|the shelf;a new lock
focus/d|||enfocarse|on the project;on the customer
force/x|||forzar|the door;the lock
forgive/x|forgave|forgiven|perdonar|the mistake;an old friend
format/2|||dar formato a|the document;the table
frame|||enmarcar|the photo;the certificate
gather|||reunir|the information;the team
glue|||pegar|the paper;the broken cup
guarantee/x|||garantizar|the quality;a full refund
handwrite|handwrote|handwritten|escribir a mano|the note;the invitations
heal|||curar|the patient;the injury
hesitate/id|||dudar, vacilar|before the interview;at the door
highlight|||resaltar|the main idea;the key words
host|||ser anfitrión de|a dinner;the conference
identify/x|||identificar|the problem;the owner of the car
ignore/d|||ignorar|the noise;the warning
illustrate|||ilustrar|the book;the idea with an example
import|||importar|cars;fruit from another country
impress/i|||impresionar|the boss;the clients
influence|||influir en|the decision;the results
inform/x|||informar|the police;the passengers
injure/ix|||lesionar|the driver;a player
insist/d|||insistir|on a refund;on the original plan
inspire|||inspirar|the team;young artists
insult/ix|||insultar|the waiter;the other driver
insure|||asegurar|the house;the car
interpret|||interpretar|the results;the speech
interrupt/ix|||interrumpir|the speaker;the meeting
interview|||entrevistar|the candidate;a famous writer
invest/x|||invertir|in a new company;money in the business
investigate|||investigar|the accident;the complaint
invoice/x|||facturar|the client;the company
judge|||juzgar|the contest;the quality of the work
lay|laid|laid|poner, colocar|the bricks;the carpet
lease|||arrendar|an office;a new car
limit|||limitar|the costs;the number of visitors
link|||enlazar, vincular|the two accounts;the page to the website
list|||enumerar|the prices;the items
locate/x|||localizar|the package;the office on the map
lower|||bajar|the price;the volume
mark|||marcar|the date;the correct answer
match|||combinar, emparejar|the colors;the words with the pictures
memorize|||memorizar|the speech;the list of words
mention/ix|||mencionar|the price;the problem
motivate|||motivar|the staff;the students
multiply|||multiplicar|the two numbers;the price by ten
mute/x|||silenciar|the phone;the microphone
nominate/x|||nominar|a colleague;the film for an award
occupy|||ocupar|the room;the first seat
operate|||operar|the machine;a small business
oppose/e|||oponerse a|the plan;the new law
outline|||esbozar, resumir|the plan;the main points
overhear/ix|overheard|overheard|oír por casualidad|the conversation;the phone call
owe/e|||deber (dinero)|money to the bank;an apology to the client
participate/d|||participar|in the meeting;in the study
persuade/x|||persuadir|the client;the committee
photograph|||fotografiar|the building;the wedding
polish|||pulir|the floor;the presentation
pose/d|||posar|for the photo;for the artist
post|||publicar, enviar|the photo;the job online
praise|||elogiar|the team;the new design
preserve|||conservar|the old building;the fruit
press/x|||presionar|the button;the key
prevent|||prevenir|an accident;the spread of the disease
process|||procesar|the payment;the order
produce|||producir|a film;electric cars
profit/i|||beneficiarse|from the sale;from the experience
project|||proyectar|the images;the costs
pronounce|||pronunciar|the word;the name of the city
propose/x|||proponer|a solution;a new date
prove|proved|proven|demostrar|the theory;the error
provide|||proporcionar|a service;information to the public
question|||cuestionar, interrogar|the decision;the witness
quit/x2|quit|quit|dejar, renunciar a|the job;the team
quote|||citar, cotizar|the author;a price for the job
raise|||subir, recaudar|the price;money for the hospital
rank|||clasificar|the candidates;the hotels
rate|||calificar|the service;the hotel
react/ix|||reaccionar|to the news;to the noise
realize/ix|||darse cuenta de|the mistake;the danger
rebuild|rebuilt|rebuilt|reconstruir|the bridge;the old house
recall/e|||recordar|the name of the hotel;the conversation
recover/i|||recuperarse, recuperar|from the accident;the lost files
refer/x2|||referirse, remitir|to the report;the patient to an expert
refund/x|||reembolsar|the ticket;the customer
register/x|||registrarse, registrar|for the course;the new company
regret/e2|||arrepentirse de|the decision;the mistake
rehearse|||ensayar|the play;the speech
reject/x|||rechazar|the offer;the application
release/x|||lanzar, liberar|the new song;the birds
rely/e|||depender, confiar|on the team;on public transportation
renew/x|||renovar|the passport;the contract
reply/x|||responder|to the email;to the customer
represent|||representar|the company;the clients
research|||investigar|the market;the history of the city
reserve/x|||reservar|a table;two seats
reset/x2|reset|reset|restablecer|the password;the alarm
resign/x|||renunciar|from the job;from the board
restart/x|||reiniciar|the computer;the engine
reuse|||reutilizar|the bags;the paper
reveal/x|||revelar|the secret;the results
reverse|||invertir, dar marcha atrás|the car;the decision
revise|||revisar, modificar|the text;the schedule
reward|||recompensar|the staff;the loyal customers
risk/i|||arriesgar|the money;a serious injury
rush/d|||ir de prisa|to the airport;through the report
satisfy|||satisfacer|the customers;the requirements
scan/2|||escanear|the document;the code
score/x|||anotar, puntuar|a goal;the tests
seal|||sellar|the envelope;the window
select/x|||seleccionar|the candidate;the best photo
separate|||separar|the eggs;the two groups
settle|||resolver, saldar|the argument;the bill
ship/2|||enviar|the order;the products to the customer
shorten|||acortar|the speech;the meeting
shred/2|||triturar|the old documents;the cheese
sink/i|sank|sunk|hundir|the boat;the ship
sort|||ordenar, clasificar|the mail;the files by date
spoil/i|spoiled|spoiled|arruinar|the surprise;the food
sponsor|||patrocinar|the event;a local team
spot/ix2|||ver, detectar|the error;a rare bird
spray|||rociar|the plants;the wall
stack|||apilar|the chairs;the boxes
staple|||engrapar|the pages;the receipt to the form
stare/d|||mirar fijamente|at the screen;at the painting
steam|||cocinar al vapor|the vegetables;the rice
steer|||dirigir, conducir|the boat;the company
stock|||surtir, abastecer|the shelves;the store
store|||almacenar|the food;the files in the cloud
strengthen|||fortalecer|the team;the relationship
stress/|||recalcar|the main point;the importance of safety
struggle/id|||tener dificultades, luchar|with the new system;with the heavy bag
succeed/ix|||tener éxito|in the exam;in the new job
suffer/di|||sufrir|from stress;from the heat
summarize|||resumir|the article;the meeting
surround|||rodear|the building;the house with trees
survive/i|||sobrevivir a|the accident;the winter
suspect/e|||sospechar de|the driver;an error in the system
swallow/x|||tragar|the pill;the food
swap/x2|||intercambiar|the seats;the shifts
tip/x2|||dar propina a|the waiter;the driver
tour|||recorrer|the factory;the museum
transfer/2|||transferir|the money;the files to the new computer
transform|||transformar|the business;the old factory
transport|||transportar|the furniture;the patients
trim/2|||recortar|the trees;the budget
trip/ix2|||tropezar|on the stairs;on the carpet
upgrade|||mejorar, actualizar|the system;the seat
upload|||subir (a internet)|the video;the photos
upset/ix2|upset|upset|molestar, alterar|the boss;the children
vacuum|||aspirar|the carpet;the living room
value/e|||valorar|the experience;the opinion of the team
volunteer/d|||ser voluntario|at the hospital;for the project
vote/x|||votar|for the plan;in the election
weaken|||debilitar|the company;the wall
witness/ix|||presenciar|the accident;the signing of the contract
consist/c|||consistir|of three parts;of ten lessons
exist/c|||existir|in two versions;in another country
involve/c|||implicar, incluir|a big team;a lot of work
require/c|||requerir|a lot of time;a large budget
suit/c|||convenir a|the team;the young people`,
  B2: `abolish|||abolir|the tax;the old law
accelerate|||acelerar|the process;the growth of the company
accompany|||acompañar|the visitors;the patient to the hospital
accomplish|||lograr|the mission;the main goal
accumulate/i|||acumular|a lot of debt;points on the card
accuse/x|||acusar|the manager;the company of fraud
adhere/d|||atenerse|to the rules;to the schedule
administer|||administrar, aplicar|the test;the medicine
advance|||avanzar, adelantar|the project;the date of the event
affect/i|||afectar|the results;the whole industry
afford/e|||poder pagar|a new car;the rent
aggravate/i|||agravar|the problem;the injury
aid|||ayudar|the victims;the investigation
align|||alinear|the text;the goals of the two teams
amend|||enmendar|the contract;the law
appeal/d|||apelar|to the public;against the decision
apprehend/x|||detener|the thief;the suspect
approximate|||aproximar|the cost;the size of the room
assess|||evaluar|the damage;the risk
assert|||afirmar|the right to speak;the importance of the plan
associate/e|||asociar|the brand with quality;the song with summer
assure/x|||asegurar a|the customers;the investors
attain/i|||alcanzar|a high score;the sales target
attempt|||intentar|a difficult task;a new method
audit|||auditar|the company;the accounts
automate|||automatizar|the process;the payments
award/x|||otorgar|a prize;the contract to a local company
bargain/d|||regatear|with the seller;for a lower price
benefit/i|||beneficiarse, beneficiar|from the change;the whole community
bid/x2|bid|bid|ofertar|on the contract;on the old painting
bind|bound|bound|atar, encuadernar|the report;the pages
blur/2|||difuminar|the photo;the background
breach/i|||incumplir|the contract;the security rules
breed|bred|bred|criar|horses;dogs
broadcast|broadcast|broadcast|transmitir|the game;the interview
broaden|||ampliar|the search;the experience of the team
calm|||calmar|the passengers;the baby
campaign/d|||hacer campaña|for better schools;against the new law
capture|||capturar|the moment;the attention of the audience
categorize|||categorizar|the expenses;the products
cater/d|||atender, servir comida|for the wedding;to young customers
cease/x|||cesar|the production;the sale of the product
certify|||certificar|the document;the quality of the product
chair|||presidir|the meeting;the committee
challenge|||desafiar, cuestionar|the decision;the champion
circulate|||circular, distribuir|the memo;the list among the staff
cite|||citar|the article;two sources
coincide/ix|||coincidir|with the manager;with the visitors
collapse/ix|||desplomarse|on the floor;in the office
combine|||combinar|the two lists;work with study
command|||comandar|the ship;a large team
commemorate|||conmemorar|the anniversary;the end of the war
commission|||encargar|a study;a painting for the lobby
commit/2|||comprometerse, cometer|to the project;an error
communicate/d|||comunicarse|with the clients;with the team by email
compile|||recopilar|the data;a list of suppliers
complement|||complementar|the menu;the report with a chart
complicate/i|||complicar|the situation;the process
comprehend/e|||comprender|the text;the size of the problem
compress|||comprimir|the file;the images
compromise/d|||ceder, llegar a un acuerdo|on the price;with the other team
conceal|||ocultar|the truth;the cost from the clients
concede/x|||admitir, conceder|the point;the election
condemn/x|||condenar|the attack;the decision
confer/d2|||consultar, conferenciar|with a lawyer;with the board
confess/x|||confesar|the truth;the crime to the police
confine|||limitar, confinar|the discussion to one topic;the dog to the garden
confront/x|||confrontar|the manager;the problem
confuse/i|||confundir|the customers;the two names
conserve|||conservar|the energy;the water
consume|||consumir|a lot of energy;less sugar
contemplate/d|||contemplar|a change of career;the view
contend/d|||competir, lidiar|with a strong rival;for the title
contest|||impugnar, disputar|the decision;the results of the election
contract|||contratar, contraer|a cleaning company;a disease
contradict/ix|||contradecir|the boss;the official report
contrast|||contrastar|the two reports;the prices of both stores
cooperate/d|||cooperar|with the police;with another company
coordinate|||coordinar|the event;the work of the two teams
cope/d|||arreglárselas|with the pressure;with the extra work
counsel|||asesorar, aconsejar|the students;the clients
craft|||elaborar|a message;a wooden table
credit/x|||acreditar, atribuir|the account;the team for the success
cultivate|||cultivar|the land;a good relationship with the suppliers
curb|||frenar|the expenses;the use of plastic
customize|||personalizar|the product;the report
debate|||debatir|the issue;the new law
declare/x|||declarar|the income;the end of the event
decline/x|||rechazar|the offer;the invitation
decode|||descifrar|the message;the signal
dedicate/x|||dedicar|the book;more time to the project
deduct/x|||deducir, descontar|the tax;the cost from the total
define|||definir|the goal;the terms of the contract
defy/i|||desafiar|the order;the rules
demolish|||demoler|the old building;the wall
deploy|||desplegar|the new software;more staff
derive/i|||obtener, derivar|a benefit from the sale;the answer from the data
deter/2|||disuadir|the thieves;new customers
diagnose|||diagnosticar|the disease;the problem with the engine
dictate|||dictar|a letter;the terms of the deal
differentiate|||diferenciar|the two brands;the product from others
digest|||digerir|the food;the information
dilute|||diluir|the juice;the paint with water
diminish/i|||disminuir|the value of the house;the role of the team
disclose/x|||divulgar|the details;the price to the public
discount|||descontar|the price;the old models
discourage/i|||desanimar|the students;the investors
dismiss/x|||despedir, descartar|the employee;the idea
dispatch/x|||despachar|the order;a truck to the warehouse
displace/i|||desplazar|the old system;the local residents
dispute|||disputar|the bill;the facts
disrupt/i|||interrumpir|the meeting;the service
distinguish|||distinguir|the two sounds;the copy from the original
diversify|||diversificar|the business;the products
divert/x|||desviar|the traffic;the funds
dominate/d|||dominar|the market;the conversation
draft|||redactar (un borrador)|the contract;a letter to the client
elect/x|||elegir (por voto)|a new president;a leader
elevate|||elevar|the platform;the level of the debate
eliminate|||eliminar|the errors;the extra costs
embark/x|||emprender, embarcarse|on a new project;on a long trip
embrace|||abrazar, adoptar|the change;the new technology
emerge/ix|||salir, surgir|from the building;from the crisis
emphasize|||enfatizar|the importance of safety;the main point
enable|||permitir, habilitar|the option;the new feature
encounter/ix|||encontrarse con|a problem;an old friend
endorse/x|||respaldar|the product;the candidate
endure/di|||soportar|the pain;the long winter
enlarge|||agrandar|the photo;the store
enrich|||enriquecer|the program;the soil
ensure|||asegurar|the quality;the safety of the staff
entitle/|||titular, dar derecho|the report;the employee to a day off
entrust/x|||confiar|the keys to a neighbor;the project to a colleague
equip/2|||equipar|the office;the kitchen with new machines
evacuate|||evacuar|the building;the passengers
evolve/i|||evolucionar|into a great leader;with the company
execute|||ejecutar|the plan;the order
exploit|||aprovechar, explotar|the opportunity;the natural resources
expose/x|||exponer|the truth;the problem to the public
fabricate/i|||fabricar, inventar|the metal parts;the story
filter|||filtrar|the water;the results by date
finance|||financiar|the project;the new building
fluctuate/i|||fluctuar|between two options;in weight
formulate|||formular|a plan;a clear question
foster|||fomentar|the growth of the team;a good relationship with the clients
found/x|||fundar|a company;a school for artists
fulfill|||cumplir|the order;the requirements
fund|||financiar|the study;a new school
generate|||generar|more sales;a monthly report
govern/d|||gobernar|the country;the city
grant/x|||conceder|the request;a loan to the company
halt/x|||detener|the production;the work
harm/i|||dañar|the environment;the reputation of the company
hinder/i|||obstaculizar|the progress of the team;the investigation
illuminate|||iluminar|the stage;the street
imitate|||imitar|the teacher;the style of the painter
immigrate/x|||inmigrar|to Canada;to another country
impact/i|||impactar|the sales;the whole community
impose/x|||imponer|a tax;new rules
incorporate|||incorporar|the changes;the new data into the report
induce|||inducir|sleep;a change in the market
inhabit/e|||habitar|the island;the old house
inherit/ix|||heredar|the house;a piece of land
initiate/x|||iniciar|the process;a new program
innovate/d|||innovar|in the kitchen;with new materials
inquire/x|||preguntar, consultar|about the job;about the price
insert/x|||insertar|the card;a photo in the document
instruct|||instruir|the new staff;the class
integrate|||integrar|the two systems;the new employees
intend/e|||tener la intención de|to travel;to study more
interact/d|||interactuar|with the customers;with the other students
intervene/x|||intervenir|in the discussion;in the conflict
isolate|||aislar|the patient;the cause of the problem
itemize|||detallar|the expenses;the bill
jeopardize/i|||poner en peligro|the deal;the safety of the team
leak/ix|||filtrar|the report;the news to the press
license|||autorizar, dar licencia|the software;the music
liquidate|||liquidar|the company;the stock
market|||comercializar|the product;the new app to students
master/i|||dominar|the language;a new skill
maximize|||maximizar|the profit;the space in the store
mediate/d|||mediar|between the two sides;in the conflict
merit/e|||merecer|a second look;a better salary
minimize|||minimizar|the risk;the cost of the project
mislead/i|misled|misled|engañar|the customers;the public
mistake/ix|mistook|mistaken|confundir|the date;the sugar for salt
modify|||modificar|the contract;the design
monitor/d|||monitorear|the progress;the temperature of the room
navigate|||navegar, orientarse|the website;the ship
neglect/i|||descuidar|the garden;the needs of the clients
notify/x|||notificar|the police;the staff of the change
offset/x2|offset|offset|compensar|the losses;the cost of the trip
omit/ix2|||omitir|a detail;the name of the client
originate|||originar|the idea;the payment
outsource|||subcontratar|the cleaning;the design of the website
overlook/ix|||pasar por alto|the mistake;an important detail
overtake/x|overtook|overtaken|adelantar, superar|the truck;the main rival
penalize/x|||penalizar|the player;the late customers
perceive/i|||percibir|a change;a small difference
persist/di|||persistir|with the plan;in the search
pioneer|||ser pionero en|a new method;the use of robots
predict/x|||predecir|the results;the winner of the game
presume/e|||suponer|the worst;the answer
proceed/x|||proceder|with the plan;to the gate
procure|||adquirir, conseguir|the materials;a new supplier
prohibit/x|||prohibir|the use of phones;smoking in the building
prolong/i|||prolongar|the meeting;the visit
pursue|||perseguir, dedicarse a|a career in law;the goal
qualify/ix|||calificar|for the final;for a loan
recede/i|||retroceder|from the window;into the background
reconsider|||reconsiderar|the offer;the decision
rectify|||rectificar|the error;the situation
redeem/x|||canjear|the coupon;the points for a flight
redesign|||rediseñar|the website;the package
refine|||refinar, perfeccionar|the plan;the recipe
reflect/d|||reflexionar|on the experience;on the results
refrain/d|||abstenerse|from the discussion;from fast food
refurbish|||renovar|the hotel;the old computers
regulate|||regular|the temperature;the sale of medicine
reinforce|||reforzar|the wall;the main idea
relieve/i|||aliviar|the pain;the pressure on the staff
remodel|||remodelar|the kitchen;the store
reorganize|||reorganizar|the office;the files
resist/d|||resistir|the temptation;the pressure
respond/x|||responder|to the complaint;to the email
restore|||restaurar|the painting;the old car
restrict|||restringir|the access;the use of water
resume/x|||reanudar|the meeting;the work after lunch
retire/x|||jubilarse|from the company;to a small town
retrieve/x|||recuperar|the file;the lost bag
salvage|||salvar, rescatar|the ship;the old furniture
sample|||probar|the food;the new perfume
secure/x|||conseguir, asegurar|the contract;a loan from the bank
simplify|||simplificar|the process;the form
simulate|||simular|an emergency;the conditions in space
specialize/d|||especializarse|in tax law;in Italian food
specify/x|||especificar|the size;the date of the event
speculate/d|||especular|about the results;on the cause of the fire
stabilize|||estabilizar|the patient;the economy
stimulate|||estimular|the economy;the interest of the students
substitute|||sustituir|the butter with oil;the injured player
sue/x|||demandar|the company;the owner of the building
supply|||suministrar|the materials;food to the hospital
suspend/x|||suspender|the service;the player
sustain|||mantener, sostener|the growth;the interest of the audience
target|||dirigirse a|young customers;a new market
terminate/x|||terminar, rescindir|the contract;the service
testify/x|||testificar|in court;against the owner
tolerate/d|||tolerar|the noise;the heat
trace|||rastrear|the call;the origin of the product
trigger/ix|||provocar, activar|the alarm;a strong reaction
unify|||unificar|the two teams;the design of the brand
utilize|||utilizar|the space;all the tools
validate|||validar|the ticket;the results
violate/i|||violar, infringir|the rules;the agreement
widen|||ampliar|the road;the search
constitute/c|||constituir|a risk;a big change
resemble/e|||parecerse a|the old manager;a famous actor`,
  C1: `abide/d|||acatar|by the rules;by the decision
abstain/d|||abstenerse|from the vote;from alcohol
accredit|||acreditar|the school;the laboratory
adjourn/x|||levantar, aplazar (una sesión)|the meeting;the trial
advocate/d|||abogar|for the patients;for a shorter week
affirm/x|||afirmar|the decision;the need for change
affiliate/x|||afiliarse|with a larger group;with the union
alleviate|||aliviar|the pain;the traffic problem
amass/i|||acumular|a fortune;a large collection of books
amortize|||amortizar|the loan;the cost of the machine
annotate|||anotar|the text;the contract
appease|||apaciguar|the critics;the angry customers
append/x|||anexar|a note;the results to the report
appraise|||tasar|the house;the value of the painting
arbitrate|||arbitrar|the dispute;the case
articulate|||articular, expresar|the vision;a clear message
ascertain|||averiguar|the facts;the cause of the accident
aspire/d|||aspirar|to a better position;to the top job
assimilate|||asimilar|the information;the new ideas
attribute/x|||atribuir|the success to the team;the error to the system
augment|||aumentar|the income;the size of the staff
avert/i|||evitar, impedir|a crisis;a strike
bolster|||reforzar|the confidence of the team;the economy
bypass/x|||evitar, saltarse|the city center;the usual process
calibrate|||calibrar|the machine;the scale
capitalize/x|||sacar provecho|on the opportunity;on the success of the product
cede/x|||ceder|the control;the land to the city
champion/d|||defender, promover|the cause;the rights of the workers
coerce/ix|||coaccionar|the witness;the employees
coin/x|||acuñar|a new term;a phrase
collate|||cotejar, compilar|the pages;the data
commence/x|||comenzar|the work;the legal process
commend/x|||elogiar|the staff;the work of the volunteers
compel/2|||obligar|the witness to speak;the company to pay
conceive|||concebir|a plan;an original idea
concur/x2|||coincidir, estar de acuerdo|with the board;with the decision
condense|||condensar|the report;the speech
confiscate/x|||confiscar|the phone;the illegal goods
conform/d|||ajustarse|to the rules;to the standards
consign/x|||consignar|the goods;the package to the carrier
constrain/i|||limitar|the budget;the growth of the business
contaminate/i|||contaminar|the water;the samples
convene/x|||convocar|a meeting;the board
convey|||transmitir|the message;the idea to the public
corroborate|||corroborar|the story;the results of the study
counteract|||contrarrestar|the effect of the medicine;the loss
culminate/i|||culminar|in a great victory;with a speech
curtail|||recortar|the expenses;the use of energy
debunk/x|||desmentir|the myth;the theory
decentralize|||descentralizar|the company;the services
deduce/x|||deducir|the answer;the cause of the problem
default/ix|||incumplir un pago|on the loan;on the payment
defer/x2|||aplazar|the payment;the decision
defraud/i|||estafar|the bank;the customers
delineate|||delinear|the border;the duties of the staff
denounce/x|||denunciar|the crime;the unfair rules
depict|||representar, retratar|the battle;life in the city
deplete/i|||agotar|the resources;the savings
designate/x|||designar|a new leader;the area as a park
deviate/i|||desviarse|from the plan;from the usual route
devise|||idear|a plan;a clever solution
devote/x|||dedicar|more time to the family;a full page to the topic
diffuse|||difundir, calmar|the light;the tension in the room
discard/x|||desechar|the old files;the packaging
discern/i|||discernir|the truth;a pattern in the data
discontinue/x|||descontinuar|the product;the service
discredit|||desacreditar|the witness;the theory
disseminate|||difundir|the information;the results of the study
dissolve|||disolver|the sugar in water;the company
dissuade/x|||disuadir|the investors;a friend from the trip
downsize|||reducir (personal o tamaño)|the company;the office
elaborate/d|||dar más detalles|on the plan;on the main idea
elicit/x|||obtener, provocar|a response;useful information from the client
elucidate|||aclarar|the meaning of the text;the cause of the problem
embed/x2|||incrustar|the video;a link in the text
embezzle/i|||malversar|the funds;money from the company
emulate|||emular|the success of the company;a great artist
enact/x|||promulgar|a law;the new policy
encroach/i|||invadir|on the property;on the land of a neighbor
endeavor/d|||esforzarse|to help;to improve
endow/x|||dotar|the school with funds;the museum
entice|||atraer, tentar|new customers;the investors with a discount
envisage/e|||prever, imaginar|a better future;a different plan
envision/e|||imaginar, visualizar|a greener city;the final result
eradicate|||erradicar|the disease;poverty in the region
escalate/i|||intensificar|the conflict;the complaint to the manager
evade/i|||evadir|the question;the tax
evoke/i|||evocar|happy memories;the spirit of the city
exacerbate/i|||exacerbar|the problem;the conflict
exclude/x|||excluir|the tax;the small companies from the study
exempt/x|||eximir|the students from the fee;the small companies
exert/d|||ejercer|a strong influence;pressure on the board
expedite|||agilizar|the process;the delivery
expend|||gastar|a lot of energy;the whole budget
extract|||extraer|the data;oil from the seeds
extrapolate|||extrapolar|the results;the data to the whole country
finalize|||finalizar|the contract;the details of the trip
forfeit/ix|||perder (un derecho)|the deposit;the game
forge|||forjar, falsificar|a strong relationship;the signature
forgo/x|forwent|forgone|renunciar a|the dessert;the annual bonus
garner/i|||obtener, reunir|a lot of support;praise from the critics
gauge|||medir, evaluar|the interest of the clients;the temperature
harness|||aprovechar|the energy of the sun;the power of technology
impede/i|||impedir|the progress of the project;the traffic
implicate/i|||implicar|the manager;two companies in the crime
imply/e|||insinuar|the opposite;a change of plans
incentivize|||incentivar|the staff;the use of bicycles
incur/i2|||incurrir en|a fine;extra costs
infer/x2|||inferir|the meaning;the cause from the data
infringe/i|||infringir|the law;on the rights of the author
inhibit/i|||inhibir|the growth of the plant;the progress of the team
instigate/i|||instigar|the protest;a change in the law
instill|||inculcar|confidence in the team;good habits in the children
intensify|||intensificar|the search;the training
interfere/di|||interferir|with the investigation;in the decision
invalidate/i|||invalidar|the contract;the results
invoke/x|||invocar|the law;a special rule
leverage|||aprovechar|the experience of the team;the data
levy/x|||gravar, recaudar|a tax;a fine on the company
lobby/d|||cabildear|for a new law;against the tax
mandate/x|||ordenar, exigir|the use of helmets;a full inspection
manipulate/i|||manipular|the data;the public
mitigate|||mitigar|the risk;the effects of the storm
mobilize|||movilizar|the volunteers;the resources
negate/i|||anular|the benefits;the effect of the discount
nullify/x|||anular|the agreement;the vote
nurture|||fomentar, criar|young talent;the relationship with the clients
obscure/i|||oscurecer, ocultar|the truth;the view of the lake
obstruct/i|||obstruir|the entrance;the investigation
optimize|||optimizar|the website;the use of space
orchestrate|||orquestar|the campaign;the merger
outpace/i|||superar en ritmo|the competition;the other runners
outperform/i|||superar en rendimiento|the market;the rest of the team
overhaul|||reformar a fondo|the system;the engine
override/x|overrode|overridden|anular, invalidar|the decision;the automatic settings
ponder/d|||meditar|the question;the meaning of life
postulate|||postular|a theory;a new explanation
preclude/i|||impedir|a quick solution;a second vote
preside/d|||presidir|over the meeting;over the trial
prevail/i|||prevalecer|in court;over a strong rival
probe|||investigar a fondo|the cause of the crash;the company
propagate|||propagar|the plants;the rumor
prosecute|||procesar (en juicio)|the thief;the company for fraud
prosper/di|||prosperar|in the new city;in business
provoke/i|||provocar|a debate;the dog
quantify|||cuantificar|the loss;the effect of the change
ratify/x|||ratificar|the agreement;the decision
rationalize|||racionalizar, justificar|the decision;the use of resources
recapitulate|||recapitular|the main points;the discussion
reconcile|||conciliar|the accounts;the two versions of the story
recoup/i|||recuperar (dinero)|the investment;the losses
redirect/x|||redirigir|the traffic;the call to another office
rekindle/i|||reavivar|the friendship;the interest of the public
relinquish/x|||ceder, renunciar a|the control;the right to vote
remit/x2|||remitir|the payment;the fee to the office
render|||prestar, volver|a service;the file useless
repeal/x|||derogar|the law;the tax
replenish|||reponer|the stock;the supplies
replicate|||replicar|the results;the success of the first store
repudiate/x|||repudiar|the agreement;the violent act
rescind/x|||rescindir|the contract;the offer
resort/x|||recurrir|to legal action;to a loan
revamp|||renovar|the menu;the company image
revoke/x|||revocar|the license;the permission
safeguard|||salvaguardar|the data;the interests of the clients
sanction/x|||sancionar|the company;the player
scrutinize|||examinar a fondo|the contract;the accounts
secede/x|||separarse|from the union;from the group
segregate|||segregar, separar|the waste;the two groups
shelve/x|||archivar, posponer|the project;the plan for a year
showcase|||exhibir, presentar|the product;the work of local artists
solicit|||solicitar|donations;the opinion of the public
spearhead|||encabezar|the campaign;the research
stipulate/x|||estipular|the price;the terms of the sale
subcontract|||subcontratar|the work;a local company
subsidize|||subsidiar|the tickets;the cost of housing
substantiate|||fundamentar|the claim;the accusation with facts
supersede/i|||reemplazar|the former director;the old leader
supplement|||complementar|the income;the diet with vitamins
suppress|||suprimir|the news;a laugh
surmount/i|||superar|the obstacle;the difficulty
surpass/i|||superar|the record;the sales target
synthesize|||sintetizar|the information;a new material
tackle|||abordar|the problem;the most difficult task
tarnish/i|||manchar|the reputation of the company;the image of the school
thrive/di|||prosperar|in the new job;under pressure
transcend/i|||trascender|the limits of the genre;the differences
transcribe|||transcribir|the interview;the recording
transmit/2|||transmitir|the data;the signal to the station
undercut/x2|undercut|undercut|vender más barato que|the competition;the other stores
undermine/i|||socavar|the authority of the manager;the project
underscore|||subrayar|the importance of the vote;the main point
unveil/x|||presentar, develar|the new model;the statue
uphold|upheld|upheld|mantener, defender|the decision;the values of the company
vet/2|||investigar, evaluar|the candidates;the suppliers
vindicate/i|||vindicar|the witness;the decision
withhold/x|withheld|withheld|retener|the payment;the information from the public
withstand/i|withstood|withstood|resistir|the pressure;the cold
comprise/c|||comprender, abarcar|three stages;ten lessons
encompass/c|||abarcar|the whole area;all the topics
entail/c|||implicar|a risk;a lot of work
predate/c|||ser anterior a|the merger;the new law
outweigh/c|||pesar más que|the other options;the risks`,
};
