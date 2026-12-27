// Vocabulario del generador. Cada lista se combina con las demás, así que
// una palabra nueva aquí crea miles de frases nuevas. Reglas:
//  - Los objetos llevan "the" y son plurales solo si terminan en -s.
//  - Un objeto debe tener sentido con SU verbo y con cualquier persona.
import { areas } from './areas.js';
import { ELLAS, ELLOS } from './cero.js';

const l = (s) => s.split('|');

export const apellidos = l('Rivera|Tanaka|Kim|Soto|Novak|Patel|Chen|Moreau|Silva|Haddad|Olsen|Rossi|Kowalski|Mensah|Nguyen|Garcia|Weber|Ivanov|Suzuki|Park|Dubois|Costa|Ahmed|Larsen|Bianchi|Okafor|Singh|Murphy|Castro|Lind');
export const nombresPila = [...ELLAS, ...ELLOS];
export const dias = l('Monday|Tuesday|Wednesday|Thursday|Friday|Saturday');
export const meses = l('January|February|March|April|May|June|July|August|September|October|November|December');
export const ciudades = l('Madrid|Toronto|Osaka|Lisbon|Chicago|Seoul|Berlin|Lima|Dublin|Nairobi|Bogota|Vienna|Denver|Milan|Panama City|Boston');
export const empresas = [...new Set(areas.flatMap((a) => a.empresas))];
export const neutras = l('Nortek|Velmora|Brightline|Altamar|Sunport|Delvia|Tresol|Quanta|Bluepeak|Orbis'); // no dicen a qué se dedican
export const calles = l('Main Street|Park Avenue|River Road|Oak Street|Harbor Street|Lake Drive|King Street|Station Road|Hill Street|Garden Avenue|Bridge Street|Market Street');
export const edificios = l('bank|hotel|library|museum|post office|train station|pharmacy|hospital|bakery|supermarket|gym|city hall|stadium|theater|school|clinic|airport|laboratory');

// Adjetivo|otras formas con su tipo. "m" = también va con very. Las cosas que
// describe cada uno están en areas.js.
export const adjetivos = Object.fromEntries([
  'm creative|creatively:r|creation:n|create:v', 'm impressive|impressively:r|impression:n|impress:v', 'm reliable|reliably:r|reliability:n|rely:v',
  'm successful|successfully:r|success:n|succeed:v', 'm informative|informatively:r|informs:v|inform:v', 'm attractive|attractively:r|attraction:n|attract:v',
  'm competitive|competitively:r|competition:n|compete:v', 'm professional|professionally:r|profession:n|professionalism:n', 'm effective|effectively:r|effectiveness:n|effect:n',
  'm persuasive|persuasively:r|persuasion:n|persuade:v', '- annual|annually:r|annuity:n|annualize:v', '- significant|significantly:r|significance:n|signify:v',
  '- confidential|confidentially:r|confidence:n|confide:v', '- additional|additionally:r|addition:n|add:v',
].map((s) => { const [a, ...otras] = s.slice(2).split('|'); return [a, { muy: s[0] === 'm', a, otras }]; }));

// Adverbio|adjetivo|sustantivo|otra
export const adverbios = l('carefully:r careful:j carefulness:n care:n|quickly:r quick:j quickness:n quicken:v|efficiently:r efficient:j efficiency:n efficiencies:n|professionally:r professional:j profession:n professionalism:n|correctly:r correct:j correction:n corrects:v|successfully:r successful:j success:n succeed:v|promptly:r prompt:j promptness:n prompts:v|personally:r personal:j personality:n personalize:v|properly:r proper:j property:n properties:n');

// Acción + adverbio: sujeto y verbo con su familia
export const acciones = [
  ['spoke', 'openly:r open:j openness:n opens:v|clearly:r clear:j clarity:n clarify:v|calmly:r calm:j calmness:n calms:v|confidently:r confident:j confidence:n confide:v', ' about the changes| to the audience| at the meeting| during the interview| to the patients| after the game| in class'],
  ['responded', 'quickly:r quick:j quickness:n quicken:v|politely:r polite:j politeness:n politer:j|promptly:r prompt:j promptness:n prompts:v|professionally:r professional:j profession:n professionalism:n', ' to the complaint| to every question| to the email| to the customer| to the patient| to the passengers'],
  ['worked', 'efficiently:r efficient:j efficiency:n efficiencies:n|carefully:r careful:j carefulness:n care:n|independently:r independent:j independence:n independents:n|patiently:r patient:j patience:n patients:n', ' on the project| in the laboratory| on the farm| in the kitchen| with the new team| during the busy season| on the movie'],
];

export const cosasAdj = ['m clear|clearly:r|clarity:n|clarify:v:instructions|rules|directions|photos|recipes', 'm accurate|accurately:r|accuracy:n|accuracies:n:figures|test results|measurements|maps', 'm profitable|profitably:r|profit:n|profitability:n:new stores|online sales|hotels|farms|movies', 'm different|differently:r|difference:n|differ:v:new prices|rules|two songs|flavors|two teams', 'm comfortable|comfortably:r|comfort:n|comforts:v:new chairs|beds|uniforms|seats|running shoes']
  .map((s) => { const p = s.slice(2).split('|'), i = p[3].split(':'); return { a: p[0], otras: [p[1], p[2], i[0] + ':' + i[1]], cosas: [i[2], ...p.slice(4)] }; });

export const intensos = l('surprisingly:r surprising:j surprise:n surprised:j|extremely:r extreme:j extremity:n extremes:n|unusually:r unusual:j unusualness:n usual:j|remarkably:r remarkable:j remark:n remarks:n');

// Causa: [la cosa, la oración, efecto malo compatible con todas]
export const causas = [['the storm', 'there was a storm'], ['the heavy rain', 'it was raining heavily'], ['the snow', 'it was snowing'], ['the heavy traffic', 'the traffic was heavy'], ['the power failure', 'the power failed'], ['the strike', 'the drivers were on strike'], ['the technical problems', 'there were technical problems'], ['the accident', 'there was an accident'], ['the road work', 'the main road was closed'], ['the fire alarm', 'the fire alarm rang']];
export const efectos = l('the package arrived late|the meeting was postponed|the event was canceled|the store closed early|the delivery was delayed|the tour was rescheduled|the interviews were postponed|the workshop started late|the guests arrived late|the concert was canceled|the flight was delayed|the game was postponed|the class ended early|the museum closed early|the surgery was postponed|the movie started late');
export const logros = l('the package arrived on time|the meeting started on time|the event was a success|the store stayed open|the delivery arrived early|the tour continued|the workshop began on time|the team finished the project|the guests arrived on time|the concert began on time|the flight left on time|the game continued|the class ended on time|the museum stayed open|the harvest was a success|the race ended on time|the experiment worked');

// Vocabulario de cada área: palabra|tipo de tema|frase con ___
export const vocabulario = [
  'invoice|Finanzas|S sent the client an ___ [showing the amount to pay]',
  'receipt|Finanzas|S kept the ___ as [proof of payment] for the taxi',
  'refund|Finanzas|S [returned the broken lamp] and asked for a full ___',
  'budget|Finanzas|S [reduced spending] because the department was over ___',
  'loan|Finanzas|S [asked the bank] for a ___ to open a second store',
  'discount|Pedidos|S [paid less] because the store offered a 20 percent ___',
  'warranty|Pedidos|S [got a free repair] because the laptop was still under ___',
  'shipment|Pedidos|S tracked the ___ [until the boxes reached the warehouse]',
  'inventory|Pedidos|S [counted every item] in the warehouse to update the ___',
  'candidate|Recursos humanos|S [interviewed] the last ___ for the job',
  'salary|Recursos humanos|S [accepted the job] because of the higher ___',
  'resume|Recursos humanos|S [listed all previous jobs] on the ___',
  'vacancy|Recursos humanos|S [applied] as soon as the company advertised the ___',
  'retirement|Recursos humanos|S [worked for the company for 40 years] until ___',
  'itinerary|Viajes|S checked the ___ to see the [flight times] and hotel names',
  'luggage|Viajes|S waited at the airport because the airline had [lost the] ___',
  'fare|Viajes|S took the bus because the [taxi] ___ was too expensive',
  'passport|Viajes|S could not board the [international flight] without a valid ___',
  'agenda|Reuniones|S added one more topic to the ___ [before the meeting]',
  'deadline|Reuniones|S [worked all weekend] to finish before the ___',
  'minutes|Reuniones|S [took notes] and later sent everyone the ___ of the meeting',
  'colleague|Oficina|S [shares an office] with a ___ from the same department',
  'stationery|Oficina|S ordered [pens, envelopes], and other ___ for the office',
  'maintenance|Producción|S [stopped the machine] for its regular ___',
  'assembly|Producción|S [put the parts together] on the ___ line',
  'defect|Producción|S [rejected the product] because it had a serious ___',
  'campaign|Marketing|S planned an [advertising] ___ to promote the new product',
  'brochure|Marketing|S gave visitors a printed ___ with [photos of the hotel]',
  'survey|Marketing|S asked 500 customers to [answer the questions] in a ___',
  'subscription|Marketing|S [pays every month] for a ___ to a science magazine',
  "prescription|Salud|S took the doctor's ___ to the pharmacy [to buy the medicine]",
  'symptom|Salud|S told the doctor that [a headache] was the first ___',
  'ambulance|Salud|S called an ___ [to take the injured man to the hospital]',
  'recipe|Cocina|S followed the ___ [step by step to bake the cake]',
  'ingredient|Cocina|S forgot an important ___, so [the soup had no salt]',
  'waiter|Cocina|S asked the ___ [for the menu and a glass of water]',
  'scholarship|Educación|S [studied at the university for free] thanks to a ___',
  'semester|Educación|S is taking [four classes at the university] this ___',
  'password|Tecnología|S could not [log in] because the ___ was wrong',
  'backup|Tecnología|S [did not lose any files] because there was a ___',
  'ladder|Construcción|S [climbed] the ___ to repair the roof',
  'blueprint|Construcción|S looked at the ___ [to see where the walls would go]',
  'rent|Construcción|S pays the ___ [for the apartment every month]',
  'harvest|Ambiente|S [picked the corn] in September, during the ___',
  'drought|Ambiente|S lost all the corn because of the ___: [it had not rained for months]',
  'traffic|Transporte|S arrived late because of the ___ [on the highway]',
  'engine|Transporte|S [opened the front of the car] to check the ___',
  'audience|Arte|at the end of the play, S saw the ___ [stand up and clap]',
  'rehearsal|Arte|S [practiced the play] one last time at the final ___',
  'exhibition|Arte|S went to the museum to see an ___ [of modern paintings]',
  'injury|Deporte|S [could not play for a month] because of a knee ___',
  'trophy|Deporte|S [won the tournament] and took home the ___',
  'size|Tiendas|the jacket was too small, so S [asked for a larger] ___',
  'telescope|Ciencia|S [looked at the stars] through a ___',
  'experiment|Ciencia|S [repeated the] ___ in the laboratory to check the results',
].map((s) => { const [w, tema, f] = s.split('|'); return { w, tema, f }; });
