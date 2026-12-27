// Slang y expresiones informales, 8 por nivel.
// expresión|significado|oración donde va|cómo se dice formal|uso
// Un diálogo separa a las dos personas con " // ".
// uso: t = de trabajo y diaria, del tipo que usa el TOEIC; i = informal, solo al hablar; c = de la calle
const LISTA = {
  A0: `hey|hola, oye|___, Tom! How are you?|hello|i
yeah|sí|- Are you ready? // - ___, I am.|yes|t
nope|no|- Is it raining? // - ___, it is sunny.|no|i
bye|adiós|It is late. ___! See you tomorrow.|goodbye|t
thanks|gracias|___ for your help!|thank you|t
guys|chicos, gente|Hello, ___! Are you all here?|everyone|t
mom|mamá|My ___ is fifty and my father is sixty.|mother|t
cool|genial|This new game is really ___. I love it!|great|i`,
  A1: `gonna|ir a (hacer algo)|I'm ___ call you tomorrow.|going to|i
wanna|querer|Do you ___ eat pizza tonight?|want to|i
gotta|tener que|It's late. I ___ go now.|have to|i
kids|niños, hijos|They have two ___: a boy and a girl.|children|t
no problem|no hay de qué|- Thank you! // - ___!|you're welcome|t
what's up|¿qué tal?|Hey, Leo, ___? Are you OK?|how are you|i
hang out|pasar el rato|We ___ at the park with our friends on Sundays.|spend time|i
dude|amigo, tipo|Hey, ___, that's a nice car!|my friend|c`,
  A2: `broke|sin dinero|I can't buy lunch. I'm ___.|without money|i
grab a bite|comer algo rápido|I'm hungry. Let's ___ before the movie.|eat something|t
bucks|dólares|The ticket costs twenty ___.|dollars|i
give me a hand|ayudarme|This box is heavy. Can you ___?|help me|t
take a break|descansar un momento|We worked for three hours. Let's ___.|rest|t
kinda|un poco, más o menos|I'm ___ tired today.|a little|i
hit the road|salir de viaje, irse|We have a long drive home. Let's ___.|leave|t
chill out|calmarse|Please ___. There is no reason to be angry.|calm down|c`,
  B1: `call it a day|terminar por hoy|The report is ready, so let's ___ and go home.|stop working|t
run out of|quedarse sin|Order more paper before we ___ it.|have no more of|t
touch base|hablar un momento|I'll phone you on Monday to ___ about the plan.|talk briefly|t
a piece of cake|pan comido, muy fácil|The exam was ___. I finished in ten minutes.|very easy|t
under the weather|con malestar|She stayed home in bed because she felt ___.|slightly ill|t
on the house|gratis, por cuenta del local|Don't pay for the dessert. It's ___.|free of charge|t
gimme|dame|___ a minute, please. I'm coming.|give me|i
my bad|fue mi culpa|Oh, ___! I sent the email to the wrong person.|my mistake|c`,
  B2: `ballpark figure|cifra aproximada|I don't need the exact cost, just a ___.|rough estimate|t
cut corners|ahorrar haciendo mal las cosas|If builders ___, the house will not be safe.|work carelessly|t
on the same page|de acuerdo|Let's meet to be sure that we are all ___.|in agreement|t
get the ball rolling|poner algo en marcha|It's time to start. Let's ___ with the first call.|begin|t
back to square one|de vuelta al principio|The plan failed, so now we are ___.|at the beginning again|t
swamped|con muchísimo trabajo|I can't help you today because I'm ___ with orders.|very busy|t
a no-brainer|una decisión obvia|It's cheaper and better, so buying it is ___.|an easy decision|t
ASAP|lo antes posible|Please reply ___ because the client is waiting.|as soon as possible|t`,
  C1: `think outside the box|pensar de forma original|The old ideas don't work, so we need to ___.|think creatively|t
cut to the chase|ir al grano|We only have two minutes, so I'll ___.|be direct|t
up in the air|sin decidir|Nobody has set the date. It's still ___.|undecided|t
in the loop|al tanto|Copy me on every email to keep me ___.|informed|t
a win-win|algo bueno para todos|Both companies earn more with this deal. It's ___.|good for both sides|t
pull some strings|mover influencias|The restaurant was full, but he could ___ to get a table.|use his influence|t
bite the bullet|aguantar y hacerlo|The repair is expensive, but we must ___ and pay.|be brave|i
ghosted|dejó de contestar|She never answered my messages again. She ___ me.|ignored|c`,
};
export const USOS = { t: 'Tipo TOEIC', i: 'Solo al hablar', c: 'De la calle: no es para el examen' };
export const slang = Object.entries(LISTA).map(([nivel, t]) => ({
  id: `S${nivel}-0`, nivel, nombre: `Slang ${nivel}`, slang: true,
  palabras: t.split('\n').map((x) => { const [w, es, frase, formal, uso] = x.split('|'); return { w, es, frase, formal, uso }; }),
}));
