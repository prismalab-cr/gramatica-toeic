// Las 14 áreas de las que hablan las oraciones. Cada pregunta toma la siguiente
// área de la lista, así una ronda nunca se queda en un solo tema.
//  verbos:    base:objetos (la conjugación está en FORMAS)
//  derivados: verbo/noun:objetos
//  adj:       adjective:cosas que describe (las formas están en vocabulario.js)
// Un objeto debe tener sentido con SU verbo y con cualquier persona del área,
// y solo termina en -s si es plural. Lleva the, salvo con ~ (~breakfast: serve breakfast).
const l = (s) => s.split('|');

// base|-s|pasado|participio|-ing
const FORMAS = Object.fromEntries(`analyze|analyzes|analyzed|analyzed|analyzing
approve|approves|approved|approved|approving
bake|bakes|baked|baked|baking
book|books|booked|booked|booking
build|builds|built|built|building
buy|buys|bought|bought|buying
cancel|cancels|canceled|canceled|canceling
change|changes|changed|changed|changing
check|checks|checked|checked|checking
choose|chooses|chose|chosen|choosing
clean|cleans|cleaned|cleaned|cleaning
collect|collects|collected|collected|collecting
complete|completes|completed|completed|completing
confirm|confirms|confirmed|confirmed|confirming
cook|cooks|cooked|cooked|cooking
count|counts|counted|counted|counting
deliver|delivers|delivered|delivered|delivering
design|designs|designed|designed|designing
develop|develops|developed|developed|developing
display|displays|displayed|displayed|displaying
download|downloads|downloaded|downloaded|downloading
edit|edits|edited|edited|editing
examine|examines|examined|examined|examining
exchange|exchanges|exchanged|exchanged|exchanging
explain|explains|explained|explained|explaining
feed|feeds|fed|fed|feeding
film|films|filmed|filmed|filming
grade|grades|graded|graded|grading
greet|greets|greeted|greeted|greeting
harvest|harvests|harvested|harvested|harvesting
inspect|inspects|inspected|inspected|inspecting
install|installs|installed|installed|installing
label|labels|labeled|labeled|labeling
lead|leads|led|led|leading
load|loads|loaded|loaded|loading
measure|measures|measured|measured|measuring
observe|observes|observed|observed|observing
order|orders|ordered|ordered|ordering
organize|organizes|organized|organized|organizing
pack|packs|packed|packed|packing
paint|paints|painted|painted|painting
park|parks|parked|parked|parking
perform|performs|performed|performed|performing
plan|plans|planned|planned|planning
plant|plants|planted|planted|planting
practice|practices|practiced|practiced|practicing
prepare|prepares|prepared|prepared|preparing
prescribe|prescribes|prescribed|prescribed|prescribing
present|presents|presented|presented|presenting
print|prints|printed|printed|printing
protect|protects|protected|protected|protecting
publish|publishes|published|published|publishing
record|records|recorded|recorded|recording
recycle|recycles|recycled|recycled|recycling
rent|rents|rented|rented|renting
repair|repairs|repaired|repaired|repairing
repeat|repeats|repeated|repeated|repeating
replace|replaces|replaced|replaced|replacing
return|returns|returned|returned|returning
review|reviews|reviewed|reviewed|reviewing
schedule|schedules|scheduled|scheduled|scheduling
sell|sells|sold|sold|selling
send|sends|sent|sent|sending
serve|serves|served|served|serving
sign|signs|signed|signed|signing
taste|tastes|tasted|tasted|tasting
teach|teaches|taught|taught|teaching
test|tests|tested|tested|testing
track|tracks|tracked|tracked|tracking
train|trains|trained|trained|training
translate|translates|translated|translated|translating
treat|treats|treated|treated|treating
update|updates|updated|updated|updating
wash|washes|washed|washed|washing
watch|watches|watched|watched|watching
water|waters|watered|watered|watering
weigh|weighs|weighed|weighed|weighing
wrap|wraps|wrapped|wrapped|wrapping
write|writes|wrote|written|writing`.split('\n').map((s) => { const x = l(s); return [x[0], x]; }));

// verbo/noun: verbo|noun|participio|-ing|-s
const NOMBRES = Object.fromEntries(l(`cancel/cancellation|celebrate/celebration|collect/collection|confirm/confirmation|construct/construction|decorate/decoration|deliver/delivery|develop/development|distribute/distribution|evaluate/evaluation|examine/examination|inspect/inspection|install/installation|observe/observation|organize/organization|perform/performance|prepare/preparation|present/presentation|produce/production|promote/promotion|protect/protection|publish/publication|reduce/reduction|renew/renewal|renovate/renovation|replace/replacement|select/selection|translate/translation|treat/treatment|vaccinate/vaccination`).map((s) => {
  const [v, n] = s.split('/'), e = v.endsWith('e'), raiz = e ? v.slice(0, -1) : v;
  return [v, { v, n, pp: raiz + 'ed', g: raiz + 'ing', s: /sh$/.test(v) ? v + 'es' : v + 's' }];
}));

const area = (id, nombre, d) => ({
  id, nombre,
  roles: l(d.roles), plurales: l(d.plurales), gente: l(d.gente), deptos: l(d.deptos), empresas: l(d.empresas),
  verbos: l(d.verbos).flatMap((s) => { const [b, o] = s.split(':'), [, s3, p, pp, g] = FORMAS[b]; return o.split(',').map((x) => ({ b, s: s3, p, pp, g, o: x[0] === '~' ? x.slice(1) : 'the ' + x })); }),
  derivados: l(d.derivados).flatMap((s) => { const [v, o] = s.split(':'); return o.split(',').map((x) => ({ ...NOMBRES[v], o: x[0] === '~' ? x.slice(1) : 'the ' + x })); }),
  adj: Object.fromEntries(l(d.adj).map((s) => { const [a, c] = s.split(':'); return [a, c.split(',')]; })),
});

export const areas = [
  area('oficina', 'Oficina y finanzas', {
    roles: 'manager|assistant|accountant|receptionist|office manager|analyst|intern|team leader|sales agent', plurales: 'managers|assistants|accountants|interns|employees|analysts|team leaders', gente: 'clients|investors|employees', deptos: 'sales|marketing|accounting|legal|human resources', empresas: 'Nortek|Harbor Bank|Casa Lumen',
    verbos: 'review:contract,budget,sales report,proposal,agreement|send:invoice,documents,catalog,contract|approve:budget,design,request,proposal|update:website,price list,customer list,schedule|organize:conference,workshop,files,company dinner|sign:contract,lease,agreement,form|present:results,sales figures,marketing plan,proposal|translate:manual,contract,brochure,letter|print:brochures,name tags,report,invitations|complete:form,survey,project,training course',
    derivados: 'translate:manual,contract,letter|renew:contract,lease,license|evaluate:project,results,proposal|cancel:meeting,order,event|organize:conference,files,workshop',
    adj: 'creative:solution,campaign|impressive:presentation,report|persuasive:argument,letter,speech|informative:seminar,brochure|competitive:salary,offer|professional:presentation,attitude|annual:meeting,report,budget|confidential:document,file,report',
  }),
  area('viajes', 'Viajes y aeropuertos', {
    roles: 'pilot|flight attendant|travel agent|guide|captain|ticket agent', plurales: 'pilots|flight attendants|travel agents|guides|ticket agents', gente: 'passengers|tourists|travelers', deptos: 'reservations|security|baggage|customer service', empresas: 'Altamar Airlines|Fenwick Travel|Lindero Tours',
    verbos: 'book:flight,seats,tour,train tickets|check:luggage,passports,itinerary,gate number|cancel:flight,tour,reservation|confirm:reservation,itinerary,departure time|change:flight,seats,travel dates|pack:suitcase,luggage,camera|print:boarding passes,tickets,map|plan:trip,tour,route',
    derivados: 'cancel:flight,tour,trip|confirm:reservation,itinerary,flight|select:seats,destination|inspect:luggage,airplane,passports',
    adj: 'reliable:airline,guide|informative:tour,map,guidebook|impressive:view,airport|competitive:fare,price|attractive:destination,offer|additional:fee,stop',
  }),
  area('hotel', 'Hoteles y turismo', {
    roles: 'concierge|housekeeper|hotel manager|receptionist|porter', plurales: 'housekeepers|receptionists|porters|hotel managers', gente: 'guests|visitors|tourists', deptos: 'housekeeping|reservations|maintenance|events', empresas: 'Marlow Hotel|Casa Brisa|Sunport Resort',
    verbos: 'clean:rooms,lobby,pool,windows|prepare:rooms,~breakfast,guest list|greet:guests,visitors|serve:~breakfast,drinks,~dinner|book:rooms,spa,banquet hall|replace:towels,lamps,carpet,pillows|check:room list,reservations,room keys',
    derivados: 'renovate:lobby,rooms,pool,rooftop terrace|inspect:rooms,kitchen,pool|decorate:lobby,ballroom,rooms|replace:carpet,beds,towels',
    adj: 'attractive:lobby,garden,room|professional:service,concierge|impressive:pool,ballroom,view|competitive:rate,price|successful:season,banquet|additional:bed,towel',
  }),
  area('restaurante', 'Cocina y restaurantes', {
    roles: 'chef|waiter|cook|baker|server|restaurant owner', plurales: 'chefs|waiters|cooks|bakers|servers', gente: 'diners|customers|guests', deptos: 'catering|kitchen|bakery|delivery', empresas: 'Orbis Kitchen|Tresol Café|Oliva Bakery',
    verbos: 'cook:soup,~dinner,vegetables,fish|serve:~dessert,soup,~coffee,~lunch|prepare:salad,sauce,menu,dessert|order:vegetables,ingredients,fish,bread|taste:soup,sauce,new recipe|wash:dishes,fruit,vegetables|bake:bread,cake,cookies|change:menu,recipe,opening hours',
    derivados: 'prepare:menu,salad,banquet,sauce|deliver:ingredients,bread,vegetables|select:ingredients,wine,menu|inspect:kitchen,freezer',
    adj: 'creative:recipe,menu,dessert,chef|impressive:menu,dessert,kitchen|reliable:waiter,supplier|attractive:menu,table|successful:recipe,restaurant|additional:dessert,ingredient',
  }),
  area('salud', 'Salud y hospitales', {
    roles: 'nurse|doctor|dentist|pharmacist|surgeon|therapist|paramedic', plurales: 'nurses|doctors|dentists|pharmacists|surgeons|therapists|paramedics', gente: 'patients|families|visitors', deptos: 'emergency|surgery|nutrition|pharmacy', empresas: 'Velmora Clinic|Ribera Hospital|Alba Pharmacy',
    verbos: 'examine:patient,results,blood sample|treat:patient,injury,infection|schedule:surgery,appointment,checkup|explain:treatment,diagnosis,results|update:medical records,patient list|prescribe:medicine,treatment,vitamins|check:temperature,prescription,blood pressure|prepare:operating room,medicine,vaccine',
    derivados: 'treat:infection,injury,patients|examine:patient,results,blood sample|vaccinate:patients,hospital staff|distribute:medicine,vitamins,masks',
    adj: 'effective:treatment,medicine,vaccine|reliable:nurse,test,clinic|professional:nurse,dentist|informative:leaflet,talk|successful:surgery,treatment|significant:improvement,change|confidential:diagnosis,file',
  }),
  area('educacion', 'Educación', {
    roles: 'teacher|professor|librarian|principal|tutor', plurales: 'teachers|professors|librarians|tutors', gente: 'students|parents|teachers', deptos: 'history|science|music|language', empresas: 'Tresol Academy|Kestrel College|Lumbre School',
    verbos: 'teach:class,course,lesson|prepare:exam,lesson,classroom|grade:exams,essays,homework|explain:lesson,homework,rules|organize:library,school trip,science fair|write:essay,textbook,letter|complete:homework,project,essay|review:essay,lesson,textbook',
    derivados: 'present:project,results,awards|evaluate:students,essays,course|select:students,textbooks|organize:science fair,library,school trip',
    adj: 'informative:lecture,textbook,class|creative:essay,student,lesson|effective:teacher,method|successful:student,program|impressive:essay,library|annual:exam,festival',
  }),
  area('tecnologia', 'Tecnología', {
    roles: 'programmer|web designer|engineer|technician|developer|data analyst', plurales: 'programmers|web designers|engineers|technicians|developers', gente: 'users|developers|gamers', deptos: 'software|security|robotics|support', empresas: 'Bluepeak Software|Quanta Labs|Delvia Robotics',
    verbos: 'test:app,website,software,battery|update:software,website,password,app|repair:laptop,screen,server,printer|design:app,logo,website,robot|install:camera,software,antenna|develop:app,game,robot,program|download:files,video,app|protect:network,passwords,server',
    derivados: 'install:software,camera,solar panels|develop:app,game,robot|protect:network,passwords,server|evaluate:software,prototype,website',
    adj: 'reliable:network,app,laptop|creative:app,game,design|effective:software,update|attractive:website,design,screen|impressive:robot,prototype|additional:battery,feature',
  }),
  area('construccion', 'Construcción y vivienda', {
    roles: 'architect|builder|electrician|plumber|carpenter|painter|real estate agent', plurales: 'architects|builders|electricians|plumbers|carpenters|painters', gente: 'tenants|neighbors|homeowners', deptos: 'design|safety|planning|real estate', empresas: 'Pilar Builders|Greenway Homes|Cobalto Design',
    verbos: 'build:house,bridge,wall,garage|paint:wall,kitchen,fence,house|repair:roof,stairs,pipes,door|measure:room,windows,floor|design:house,garden,office tower,bridge|sell:house,apartment,land|rent:apartment,house,garage|inspect:roof,building,elevator',
    derivados: 'construct:house,bridge,stadium|renovate:kitchen,apartment,building|inspect:roof,building,elevator|install:windows,pipes,elevator',
    adj: 'attractive:house,apartment,garden|impressive:bridge,building|reliable:builder,electrician|professional:architect,plumber|competitive:price,offer|significant:change,improvement',
  }),
  area('ambiente', 'Naturaleza y agricultura', {
    roles: 'farmer|gardener|biologist|park ranger|volunteer|veterinarian', plurales: 'farmers|gardeners|biologists|park rangers|volunteers', gente: 'farmers|volunteers|visitors', deptos: 'recycling|wildlife|water|energy', empresas: 'Greenway Farms|Ceibo Park|Rocío Gardens',
    verbos: 'plant:trees,flowers,vegetables,corn|water:garden,flowers,plants|clean:beach,river,park|protect:forest,birds,river,animals|feed:animals,horses,chickens|harvest:corn,coffee,vegetables,apples|collect:seeds,eggs,water samples|recycle:~paper,~plastic,bottles',
    derivados: 'protect:forest,river,animals|collect:seeds,~plastic,water samples|produce:~coffee,~corn,~solar energy|reduce:~waste,~pollution,~water use',
    adj: 'effective:program,fertilizer,method|successful:harvest,farm|informative:guide,park tour|impressive:forest,waterfall,garden|significant:change,reduction|annual:harvest,festival',
  }),
  area('transporte', 'Transporte y logística', {
    roles: 'driver|mechanic|courier|warehouse manager|ship captain|dispatcher', plurales: 'drivers|mechanics|couriers|dispatchers|warehouse workers', gente: 'drivers|customers|commuters', deptos: 'shipping|purchasing|safety|delivery', empresas: 'Fenwick Logistics|Rumbo Express|Altamar Shipping',
    verbos: 'load:truck,boxes,ship,containers|track:package,shipment,truck,containers|deliver:furniture,package,mail,boxes|repair:truck,engine,tires,van|park:truck,van,car|inspect:engine,brakes,ship,containers|weigh:package,boxes,truck|label:boxes,containers,package',
    derivados: 'distribute:packages,food,mail|deliver:package,furniture,mail|replace:tires,engine,brakes|inspect:engine,brakes,ship',
    adj: 'reliable:driver,truck,engine|competitive:price,company|effective:route,system|professional:driver,service|annual:inspection,report|additional:truck,package',
  }),
  area('arte', 'Arte, cine y música', {
    roles: 'musician|photographer|actor|film director|singer|artist|dancer', plurales: 'musicians|photographers|actors|singers|artists|dancers', gente: 'fans|critics|visitors', deptos: 'costume|sound|lighting|publishing', empresas: 'Kestrel Studios|Nácar Theater|Marea Records',
    verbos: 'record:song,album,concert,video|film:scene,documentary,interview,concert|edit:movie,video,photos,magazine|paint:portrait,mural,stage|perform:song,play,dance|publish:novel,photos,magazine|sell:painting,tickets,sculpture|review:movie,play,novel,album',
    derivados: 'perform:song,play,dance|publish:novel,magazine,photos|produce:movie,album,play,documentary|promote:concert,album,movie',
    adj: 'creative:artist,song,film|impressive:concert,painting,performance|successful:movie,album,actor|persuasive:actor,scene|attractive:poster,stage|annual:festival,concert',
  }),
  area('deporte', 'Deporte y bienestar', {
    roles: 'coach|player|trainer|referee|swimmer|runner|team captain', plurales: 'coaches|players|trainers|referees|swimmers|runners', gente: 'players|fans|members', deptos: 'fitness|nutrition|swimming|events', empresas: 'Sunport Gym|Cóndor Club|Ola Fitness',
    verbos: 'train:players,team,swimmers|watch:game,race,replay|clean:pool,court,locker room|lead:team,class,practice|organize:marathon,tournament,training camp|measure:track,distance,field|buy:uniforms,shoes,tickets,equipment|practice:routine,exercise,jump',
    derivados: 'organize:marathon,tournament,race|prepare:team,players,field|cancel:race,game,tournament|celebrate:victory,championship',
    adj: 'competitive:team,player,race|impressive:game,victory,player|professional:player,coach,team|effective:exercise,workout|successful:season,team|annual:race,tournament',
  }),
  area('tiendas', 'Tiendas y moda', {
    roles: 'cashier|sales clerk|store owner|fashion designer|tailor|shop assistant', plurales: 'cashiers|sales clerks|fashion designers|tailors|shop assistants', gente: 'shoppers|customers|buyers', deptos: 'shoe|toy|jewelry|clothing', empresas: 'Brightline Stores|Moda Lino|Bazar Sol',
    verbos: 'sell:shoes,jacket,jewelry,shirts|design:jacket,uniform,shoes,window display|order:shoes,coats,fabric|return:jacket,shoes,shirt|wrap:gift,package,shoes|display:new collection,jackets,watches|count:money,shirts,coupons|exchange:jacket,shirt,shoes',
    derivados: 'promote:sale,new collection,store|select:fabric,shoes,colors|distribute:coupons,catalogs,samples|deliver:shoes,coats,gift',
    adj: 'attractive:jacket,store,window display|competitive:price,store|creative:designer,collection|significant:discount,difference|additional:discount,coupon|successful:sale,brand',
  }),
  area('ciencia', 'Ciencia y laboratorios', {
    roles: 'scientist|researcher|chemist|astronomer|lab technician|geologist', plurales: 'scientists|researchers|chemists|astronomers|lab technicians', gente: 'researchers|students|colleagues', deptos: 'chemistry|physics|biology|research', empresas: 'Quanta Labs|Órbita Institute|Cuarzo Research',
    verbos: 'analyze:results,water sample,soil|test:theory,vaccine,material,soil|record:results,temperature,sounds|measure:temperature,distance,pressure|publish:study,results,article|observe:stars,planet,cells,whales|repeat:experiment,test,calculation|clean:microscope,laboratory,test tubes',
    derivados: 'observe:stars,planet,cells|prepare:experiment,samples,slides|publish:study,results,article|evaluate:results,experiment,theory',
    adj: 'reliable:test,method,microscope|significant:discovery,result|successful:experiment,test|informative:study,article|additional:test,sample|impressive:telescope,discovery',
  }),
];

// Baraja: reparte todas las áreas antes de repetir una.
let baraja = [], actual = areas[0];
export function otraArea() {
  if (!baraja.length) { baraja = [...areas]; for (let i = baraja.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [baraja[i], baraja[j]] = [baraja[j], baraja[i]]; } }
  actual = baraja.pop();
  return actual;
}
export const deAhora = () => actual;

// Qué acciones se repiten (cada lunes), cuáles duran (right now) y cuáles se hacen de cierta
// manera (carefully). "Signs the lease every week" o "quickly watching" no los diría nadie.
const ve = (t) => new Set(t.split(' '));
const SEGUIDO = ve('bake check clean collect cook count deliver feed grade greet inspect label load observe order park perform practice prepare print recycle serve taste teach test track train update use visit wash watch water weigh carry drink eat organize');
const SUELTO = /(theory|guest list|operating room|vaccine|catalog|conference|workshop|company dinner|library|school trip|science fair|marathon|tournament|training camp|ship|airplane|anchor|bridge|helicopter|milk|course|plane)$/;
const INSTANTE = ve('cancel choose complete confirm buy sell return publish approve accept achieve announce avoid book find gain lose need offer overcome receive request see win rent order extend share contact protect');
const MODO = ve('analyze book build check clean complete deliver design develop edit examine explain film grade inspect install label load measure organize pack paint prepare print record repair replace review test track train translate treat update wash weigh write harvest cook');
export const seguido = (x) => SEGUIDO.has(x.b) && !SUELTO.test(x.o);
export const dura = (x) => !INSTANTE.has(x.b);
export const conModo = (x) => MODO.has(x.b);
