import { ORACIONES_MAS } from './oraciones-mas.js';

// Más oraciones para cada palabra con figura y cada expresión de slang. Cada una habla
// de una escena distinta y se arma al momento: las piezas entre llaves cambian.
// {N} nombre, {P} una persona, {R} un familiar, {D} día, {T} momento pasado, {C} ciudad, {U} número
const AZAR = {
  N: 'Ana|Tom|Emma|Leo|Sara|Omar|Nina|Paul|Mia|David|Julia|Daniel|Laura|Mark|Kate|Peter',
  P: 'My sister|My brother|Ms. Kim|Mr. Costa|My neighbor|My friend|My cousin|Our teacher|My boss|My aunt',
  R: 'my sister|my brother|my cousin|my aunt|my uncle|my friend|my neighbor',
  D: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday',
  T: 'yesterday|last night|last week|on Monday|on Friday|two days ago',
  C: 'Boston|Chicago|Toronto|Madrid|Lima|Dublin|Tokyo|Paris',
  U: 'two|three|four|five|six|seven|eight',
};
const LISTA = `house|{P} has a ___ with three rooms and a kitchen.|There are {U} people in our family, so we need a ___ with many rooms.|{N} painted the walls of the ___ white.|The kitchen and the bedrooms are inside the ___.
door|Someone is at the ___. Can you see who it is?|{P} locks the front ___ every night.|The ___ is closed, so {N} can't come in.|{N} is outside. Please go and open the ___.
window|The glass in the ___ is dirty, so {N} can't see the street.|From my ___, I can see the street and the trees.|{P} looks out of the ___ at the rain.|The bird flew into the room through the open ___.
chair|{N} is tired and wants to sit on a ___.|There is one table and only one ___ in this room.|{P} sits at the table on a wooden ___.|We are {U} people, but there is one ___ missing at the table.
bed|It is eleven at night. {N} goes to ___.|{P} is sick and stays in ___ all day.|The cat sleeps on my ___, next to the pillow.|{N} wakes up at six and gets out of ___.
key|This ___ opens the door of my room.|{P} lost the car ___ {T}.|{N} is outside because the ___ is inside the house.|Turn the ___ to start the car.
clock|Look at the ___ on the wall. It is seven.|The ___ is slow. It says two, but it is three.|{P} looks at the ___ because the bus comes at nine.|What time is it? {N} looks at the ___.
phone|The ___ is ringing. Can you answer it?|{N} sends messages with a new ___.|{P} is talking on the ___ with a friend in {C}.|Give me your ___ number, please.
bread|{P} buys fresh ___ at the bakery.|{N} eats ___ with butter in the morning.|Cut the ___ to make {U} sandwiches.|The bakery makes warm ___ every morning.
milk|{N} puts ___ in the coffee.|This ___ comes from the cows on my uncle's farm.|{P} drinks a glass of warm ___ at night.|The baby is hungry and drinks some warm ___.
egg|{N} has one boiled ___ for breakfast.|To make this cake, you need one ___ and some sugar.|{P} breaks an ___ into the hot pan.|There is a small bird inside that ___.
apple|{N} eats a green ___ after lunch.|An ___ is a fruit that can be red or green.|{P} puts an ___ in the lunch bag. It is for the break.|This fruit juice comes from one big ___.
coffee|{P} can't wake up without a cup of black ___.|Do you want sugar in your ___?|{N} drinks ___ at work, but tea at home.|This cup of ___ is too hot and too strong.
rice|{N} cooks white ___ with chicken.|In Japan, people often eat a bowl of ___.|{P} buys a big bag of white ___.|Would you like ___ and beans with your chicken?
fish|{P} caught a big ___ in the river.|{N} has one orange ___ in a glass tank.|We ate fresh ___ near the ocean {T}.|A ___ can't live out of the water.
water|{N} is thirsty and drinks a glass of cold ___.|There is a lot of ___ in the ocean.|{P} washes the car with soap and ___.|Drink ___ when you run. It is hot today.
car|{P} drives a small red ___.|{N} parks the ___ in front of the house.|We went to {C} by ___ because my father likes to drive.|There are {U} people in the ___, and {N} is driving.
bus|{N} waits for the ___ in the street every morning.|The number {U} ___ goes to the city center.|{P} takes the ___ to work with forty other people.|The ___ driver asked {N} for a ticket.
dog|{P} walks the ___ in the park every morning.|The ___ runs after the ball and brings it back.|My ___ barks when someone is at the door.|{N} has a big brown ___ that protects the house.
cat|The ___ is looking for a mouse in the kitchen.|{P}'s ___ climbs trees and catches birds.|My ___ says "meow" when it is hungry.|The small ___ plays with a mouse and drinks milk.
school|{N} has classes at ___ from Monday to Friday.|The teacher arrives at ___ at seven.|There are twenty students in my class at ___.|{P} takes the children to ___ with their books.
hospital|{N} is very sick and is in the ___.|My aunt is a nurse at the ___ in {C}.|The baby was born in the ___ {T}.|{P} broke an arm and went to the ___.
tree|There is an old ___ with green leaves in the garden.|{N} is sitting under a ___ in the park.|{P} takes an apple from the ___.|The cat is up in the ___ and can't come down.
shoe|{N} can't find the other ___. It is under the bed.|This ___ is too small for my foot.|There is a hole in my left ___.|{P} takes off one ___ because there is a stone in it.
luggage|{P} has two heavy bags. That is a lot of ___ for one weekend.|{N} lost all her ___ at the airport in {C}.|Please leave your ___ with the hotel staff. They will carry it.|How many pieces of ___ do you want to put on the plane?
passport|The officer looked at the photo in my ___ and asked my name.|{N} can't leave the country because her ___ is too old.|You must show your ___ at the airport before an international flight.|{P} needs a new ___ to travel from {C} to another country.
map|{N} is lost and is looking at a ___ of the city.|There is a ___ of the world on the classroom wall.|This ___ shows all the streets and parks in {C}.|{P} used a ___ to find the way to the museum.
airplane|The ___ from {C} lands at six in the morning.|{N} is afraid to fly in an ___.|There are {U} hundred people on this ___, and we are above the clouds.|An ___ is faster than a train or a bus.
umbrella|{P} is wet because the ___ is at home.|It rains a lot in {C}, so bring an ___.|{N} opened an ___ when the rain started.|Look at the dark clouds. You will need an ___.
camera|{N} took {U} hundred photos with this ___.|Smile and look at the ___!|{P} bought a ___ to take pictures of the trip to {C}.|The ___ is broken, so we have no photos of the party.
ticket|{N} bought a ___ for the concert on {D}.|You can't get on the train without a ___.|How much is a ___ to {C}? Is it cheaper on {D}?|{P} lost the movie ___ and couldn't enter the theater.
hotel|{N} stayed at a ___ in {C} for {U} nights.|The ___ has fifty rooms and a pool for its guests.|{P} works at the front desk of a ___.|Our room at the ___ had two beds and a view of the ocean.
calendar|{N} looks at the ___ to see what day it is.|My birthday is marked in red on the ___.|There are twelve pages in this ___, one for each month.|{P} wrote "dentist" on the ___, next to {D}.
envelope|{N} wrote the address on the ___ and put a stamp on it.|There was a birthday card inside the ___.|{P} opened the ___ and read the letter from {C}.|You need a bigger ___ to mail these papers.
newspaper|{P} saw the job advertisement in the ___.|{N} reads the sports pages of the ___ on {D}.|There is a story about our school in today's ___.|This ___ prints news from {C} every day.
printer|The ___ is out of ink, so I can't print the report.|{N} sent the document to the ___, but no pages came out.|{P} bought a color ___ for the office.|Put more paper in the ___, please. I need {U} copies.
briefcase|{P} put the contracts in a leather ___ and left the office.|{N} left her ___ on the train with all the papers inside.|A businessman walked in with a black ___ in his hand.|My father carries his work documents in an old ___.
badge|You must wear your ___ to enter the building.|{N}'s name and photo are on the ___.|The guard asked {P}, "Where is your ___?"|New employees get a ___ with their name on the first day.
scissors|{N} is cutting colored paper with ___.|Be careful with those ___. They are very sharp.|{P} cut my hair with a pair of ___.|I need ___ to open this plastic bag.
computer|{N} works on a ___ all day and her eyes hurt.|Turn on the ___ and open your email.|{P} forgot the password to the ___.|The new ___ is faster and has a bigger screen.
medicine|The doctor gave {N} some ___ for the pain.|Take the ___ two times a day with water.|{P} went to the drugstore to buy ___ for a cough.|This ___ tastes terrible, but it will make you feel better.
thermometer|The nurse used a ___ to check my temperature.|The ___ on the wall says it is thirty degrees.|{N} feels hot. Get the ___ and see if she has a fever.|{P} put the ___ in the baby's bath water to check the temperature.
bandage|{N} cut her finger and needs a ___.|The nurse put a clean ___ on my knee.|{P} fell and now has a ___ around one arm.|Change the ___ every day until the cut is better.
glove|{N} found one ___ in the snow. Whose hand is cold now?|A baseball player catches the ball with a ___.|{P} wears a rubber ___ on each hand to wash the dishes.|This ___ is for the left hand, not the right.
helmet|{N} always wears a ___ when she rides her bicycle.|The ___ protected {P}'s head in the accident.|You can't ride a motorcycle without a ___ on your head.|All visitors to the building site must put on a ___.
ladder|{N} used a ___ to change the light on the ceiling.|{P} fell off the ___ and hurt one leg.|The cat is in the tree. Bring a ___ so I can climb up.|Hold the ___, please. I am going up to clean the windows.
toolbox|{P} keeps a hammer and nails in a metal ___.|{N} opened the ___ and took out a hammer.|The plumber arrived with a heavy ___ full of tools.|I need something to fix the table. Where is the ___?
basket|{N} picked apples and put them in a ___.|There is a ___ of fresh bread on the table.|{P} filled the ___ with fruit at the market.|We took a ___ with sandwiches to the picnic.
receipt|The store can't change this shirt without a ___.|The ___ shows that {N} paid forty dollars.|{P} asked the waiter for a ___ after paying.|Would you like your ___ in the bag? It shows the price and the date.
wallet|{N} left her ___ at home and couldn't pay for lunch.|Someone stole {P}'s ___ with all the credit cards.|There are only {U} dollars in my ___.|He took a credit card out of his ___.
gift|{N} bought a birthday ___ for {R}.|Thank you for the ___! How did you know I wanted this book?|{P} brought a ___ for the couple's wedding.|We gave {N} a watch as a ___ when she left the company.
label|Read the ___ on the bottle before you take the medicine.|The ___ inside the shirt says "Wash in cold water."|{N} put a ___ with an address on the box.|The food ___ lists the sugar and salt in this soup.
package|A ___ from {C} arrived for {N} this morning.|The ___ is too heavy to send by air.|{P} opened the ___ and found the shoes she ordered online.|Please sign here to receive your ___.
coin|{N} found an old gold ___ on the beach.|{P} threw a ___ into the fountain and made a wish.|I have paper money, but not one ___.|This ___ is worth twenty-five cents.
necklace|{P} received a gold ___ to wear with the dress.|The ___ broke and {N} lost some of the stones.|That ___ looks beautiful around your neck.|The jewelry store sold a silver ___ and two rings.
dress|{N} wore a blue ___ to the party on {D}.|This ___ is too long. Can you make it shorter?|{P} tried on a white ___ for the wedding.|Do you have this ___ in a smaller size? I like the color.
truck|{P} drives a ___ full of furniture from {C} every week.|The ___ was carrying {U} tons of fruit on the highway.|{N} rented a ___ to move everything to the new house.|The garbage ___ comes to our street on {D}.
bridge|{N} walked across the ___ to the other side of the river.|The old ___ is closed, so cars can't cross the river.|The boat passed under the ___.|They built a ___ between the two sides of the river.
ferry|The ___ carries cars and people across the water.|{N} took the ___ to the island on {D}.|The ___ to the island was late because the sea was rough.|{P} felt sick on the ___ because of the waves.
fuel|{P} stopped at the gas station to buy ___.|This small car uses very little ___.|The price of ___ went up, so {N} drives less.|The plane needs more ___ before it can fly to {C}.
ambulance|{N} called an ___ when the old man fell.|The ___ arrived in {U} minutes and took {P} to the hospital.|Cars must stop when they hear an ___.|A doctor was already waiting for the ___ at the hospital.
anchor|The sailors pulled up the ___ and the ship left.|The ___ keeps the boat in one place.|{P} dropped the ___, so the boat stopped moving.|The heavy metal ___ is at the bottom of the sea.
helicopter|The rescue ___ picked up {U} people from the mountain.|{N} flew over the city in a ___ and took photos.|The ___ went straight up into the air from the roof.|A police ___ is flying above the highway.
seat|Is this ___ free, or is someone sitting here?|{N} asked for a window ___ on the flight to {C}.|{P} gave her ___ on the bus to an old man.|My ___ is number {U}, next to the window.
battery|{N}'s phone turned off because the ___ was empty.|The car won't start. It needs a new ___.|{P} put a new ___ in the clock.|This laptop ___ lasts for {U} hours.
flashlight|The lights went out, so {N} used a ___ to see.|Take a ___ if you walk in the forest at night.|{P} looked under the bed with a ___.|It is dark in here. Turn on your ___.
lock|{P} changed the ___ on the front door after the robbery.|{N} put a ___ on her bicycle so nobody could steal it.|The key doesn't fit in this ___.|You need a number to open the ___ on this box.
chart|The ___ compares the sales of {C} and Paris.|Look at the blue line on the ___. It is going up.|{N} made a ___ to show the results to the team.|According to the ___, we sold more in June than in May.
folder|{N} put the papers in a blue ___.|All the photos of the trip are in one ___ on my computer.|The documents for {P} are in the yellow ___ on the desk.|Create a new ___ and save your files there.
hammer|{P} hit the nail with a ___ and hurt one finger.|{N} needs a ___ and some nails to put up the picture.|The worker broke the old wall with a heavy ___.|A ___ is the right tool for these nails.
bell|{N} rang the ___, but nobody opened the door.|When the ___ rings, the students go home.|{P} heard the church ___ at noon.|Ring the ___ at the front desk if you need help.
clipboard|The coach walks around with a ___ and takes notes.|{N} held the form on a ___ while she wrote.|The guard wrote my name on the paper on his ___.|Use this ___ to write, because there is no table here.
agreement|The two sides signed an ___ after {U} days of talks.|Under the ___, {N} will work from home on {D}.|We talked for hours but couldn't reach an ___.|The rental ___ says that the tenant pays for the water.
signature|Please write your ___ at the bottom of the form.|The bank refused the check because it had no ___.|{N}'s ___ is on the last page of the contract.|The delivery person needs your ___ to leave the package.
salary|{N} earns a good ___ at the bank in {C}.|{P} asked for a higher ___ after two years at the company.|The company pays our ___ at the end of each month.|The job is interesting, but the ___ is low.
announcement|The airline made an ___ that the flight to {C} was late.|{N} heard the ___ that the store would close in ten minutes.|The president will make an important ___ on {D}.|Did you hear the ___? Our train is leaving from another platform.
deadline|{N} worked all night to meet the ___.|The ___ for the application is {D}, so send it soon.|{P} missed the ___ because the report was not finished on time.|We asked for {U} more days, but the client didn't extend the ___.
agenda|There are {U} topics on the ___ for today's meeting.|{N} sent the ___ to everyone before the meeting.|The budget is the first item on the ___.|We finished every point on the ___, so the meeting is over.
award|{N} won an ___ for best teacher of the year.|The movie received an ___ for its music.|{P} thanked the team when she accepted the ___.|The company gives an ___ to the best salesperson each year.
suggestion|{N} made a ___ to start the meeting earlier.|Do you have a ___ for a good restaurant in {C}?|The manager liked {P}'s ___ and used the idea.|Put your ___ in this box if you have an idea to improve the store.
factory|{P} works in a ___ that makes shoes.|The ___ in {C} employs {U} hundred workers.|The machines in the ___ run day and night.|{N} visited the ___ to see how the cars are made.
shipment|The ___ from {C} will arrive by sea on {D}.|{N} is tracking a ___ of {U} hundred computers.|Our store has no shoes because the ___ is late.|{P} checked the ___ and found two broken boxes.
crop|The farmers planted corn, and this year's ___ is excellent.|Without rain, the ___ will die in the fields.|Coffee is the main ___ on this farm.|The farmers will collect the ___ in {U} weeks.|{P} grows rice and sells the ___ in {C}.|Birds ate half of the corn ___ this summer.|The corn ___ is ready, so the farm needs more workers.|It rained at the right time, and the ___ was the best in {U} years.
equipment|The gym bought new ___ for its members.|{N} is responsible for the medical ___ in the hospital.|The band put all its sound ___ in the van.|{P} checks the safety ___ before every climb.
warning|The sign is a ___: do not swim here.|The police gave {N} a ___ for driving too fast.|There was a storm ___ on the radio {T}.|The bottle has a ___ that says "Keep away from children."
recycling|{N} puts old newspapers in the ___ box.|The city started a ___ program for glass and plastic.|{P} takes empty bottles to the ___ center on {D}.|Thanks to ___, this old paper will become new paper.
crane|The ___ lifted the heavy pipes to the top of the building.|{P} operates a ___ at the port and loads containers.|From the office, {N} can see a yellow ___ above the new tower.|They need a ___ to lift the piano to the fifth floor.
brick|The old house has red ___ walls.|{N} put one ___ on top of another to build the wall.|A ___ fell from the wall and broke the car window.|The workers covered the ___ wall with white paint.
prescription|The doctor wrote a ___ for {N}'s medicine.|You can't buy this medicine without a ___.|{P} took the ___ to the pharmacy.|Your ___ says to take one pill every {U} hours.
laboratory|{N} works in a ___ and studies bacteria.|The scientists tested the water in the ___.|The ___ will send your blood test results on {D}.|{P} wears a white coat in the ___ to do experiments.
emergency|Call this number only in an ___, such as a fire.|The pilot made an ___ landing in {C}.|The hospital treats ___ patients day and night.|{N} pressed the red button because it was an ___.
audience|The singer thanked the ___ after the last song.|There were {U} hundred people in the ___ on {D}.|The speaker answered questions from the ___.|The ___ laughed at every joke in the play.
performance|The actors were nervous before their first ___.|{N} got tickets for tonight's ___ of the play.|The singer's ___ on {D} lasted {U} hours.|Everyone stood up and clapped after the band's ___.
exhibition|The museum has an ___ of old photographs of {C}.|{N}'s paintings are part of an ___ at the gallery.|The art ___ is open until {D}.|{P} bought tickets for an ___ of Egyptian art.
beverage|Tea is the most popular ___ in this restaurant.|The flight attendant offered {N} a hot ___.|Would you like a ___ with your meal? We have juice and tea.|Coffee is a ___ that many people drink in the morning.
reservation|{N} called the restaurant to make a ___ for {U} people.|The hotel canceled {P}'s ___ by mistake.|Without a ___, you may not get a table on {D}.|I'd like to change my ___ from {D} to another night.
refund|{N} returned the shoes and asked for a ___.|The airline canceled the flight and gave every passenger a ___.|If you are not happy with the product, we will give you a full ___.|{P} got a ___ of ninety dollars because the coat had a hole.
growth|The company opened {U} new stores and reported strong ___.|The rapid ___ of the city means more houses and more traffic.|Our ___ this year is excellent: sales have doubled.|After a slow start, the business saw ___ of twenty percent.|{N} showed a report with the ___ in sales this year.|The ___ of our online store was slow last year.|The manager expects ___ of five percent next year.|New products explain most of the company's ___.
decline|The ___ in sales worried the managers in {C}.|There was a sharp ___ in visitors after the prices went up.|Because of the ___ in orders, the factory reduced its hours.|The ___ of the newspaper began when readers moved to the internet.
target|The sales team reached its ___ of one million dollars.|{N}'s ___ is to sell {U} cars this month.|We are ten units below our ___, so we must sell more by {D}.|The manager set a higher ___ for next year.
invoice|The supplier sent an ___ for the office chairs.|The ___ lists each item and the total amount to pay.|{N} paid the ___ from the printing company {T}.|There is a mistake in this ___: we ordered {U} boxes, not ten.
investment|{N} made an ___ of five thousand dollars in a new company.|Education is an ___ in your future.|The ___ paid off: the land is now worth twice as much.|{P} lost money on a bad ___ in {C}.
lawsuit|The former employee filed a ___ against the company.|{N} hired a lawyer to defend her in the ___.|The ___ ended when the judge ordered the company to pay.|The two companies settled the ___ out of court {T}.
savings|{N} put part of her salary into her ___ every month.|{P} spent all of his ___ on a trip to {C}.|With our ___, we can finally buy a small apartment.|It took {U} years to build up enough ___ for a new car.
headquarters|The company's ___ are in {C}, but it has offices in {U} countries.|{N} flew to ___ to meet the president of the company.|All important decisions are made at the main ___.|The company built its new ___ next to the airport.
obstacle|The biggest ___ to the plan is a lack of money.|{N} had to overcome one ___ after another to finish her degree.|A fallen tree was an ___ on the road to {C}.|Language can be an ___ when you work abroad.
warehouse|The boxes stay in the ___ until the truck comes.|{N} works in a ___ and loads boxes onto trucks.|There is no space left in the ___ for more products.|The company stores its furniture in a large ___ near {C}.
component|One broken ___ stopped the whole machine.|The battery is the most expensive ___ of an electric car.|{N} replaced a small ___ inside the computer.|The engine has hundreds of parts, and each ___ is tested.
procedure|{N} explained the correct ___ for opening a new account.|There is a ___ to follow when the fire alarm rings.|The ___ has {U} steps, and you must not skip any.|New nurses learn the ___ for washing their hands.
inventory|The store is closed today to take ___ of all its products.|{N} checks the ___ to see which sizes are still in stock.|According to our ___, there are {U} lamps left.|The software updates the ___ each time an item is sold.
expiration|The ___ date on this yogurt was {T}.|{N} renewed her card before its ___ date.|Never take medicine after its ___ date.|The ___ of the contract is next month, so we must sign a new one.
certificate|{N} received a ___ for finishing the safety course.|{P} has a ___ on the wall that says "Best Teacher."|You need a birth ___ to apply for a passport.|After {U} weeks of training, each student gets a ___.
itinerary|According to the ___, we arrive in {C} on {D}.|{N} planned the ___ for the trip, day by day.|The travel agent emailed us the ___ with all the flights and hotels.|Our ___ is full: {U} museums in two days.
feedback|{N} asked her manager for ___ on the presentation.|The customers' ___ helped us improve the app.|{P} gave me useful ___ about my report.|We read all your ___ to learn what you liked and didn't like.
brochure|{N} picked up a ___ about tours of {C}.|The ___ has pictures and prices of all our rooms.|{P} designed a color ___ to advertise the hotel.|Take a free ___ from the desk to read about the museum.
accommodation|The school helps students find ___ near the campus.|The tour includes flights and ___ for {U} nights.|{N} is looking for cheap ___ in {C}.|During the festival, all ___ in the city is full.
vehicle|Do not leave your ___ in front of this door.|{N} rented a ___ to drive around {C}.|The police stopped the ___ because it was going too fast.|The company owns {U} trucks, and each ___ is checked every month.
souvenir|{N} brought me a small ___ from {C}.|{P} buys a ___ in every city she visits.|This cup is a ___ of our trip to the mountains.|The shop near the beach sells T-shirts and every kind of ___.
passenger|Each ___ may bring one small bag on the plane.|The driver waited for the last ___ to get on the bus.|A ___ on the flight to {C} felt sick.|{N} was the only ___ in the taxi.
appliance|The store sells every kitchen ___, from ovens to refrigerators.|{N} called someone to repair an ___ that was leaking water.|A dishwasher is an ___ that saves a lot of time.|Unplug the ___ before you clean it.
breakthrough|Scientists in {C} announced a ___ in cancer treatment.|After years of failed tests, the team finally had a ___.|The discovery was a ___ that changed modern medicine.|{N}'s idea led to a ___ that nobody thought was possible.
milestone|The company celebrated a ___: its fiftieth anniversary.|Selling the millionth book was a ___ for the author.|{N} reached a career ___ when she became a partner.|The project plan has {U} stages, and each one ends with a ___.
incentive|The bonus is an ___ for the staff to sell more.|The city offers a tax ___ to companies that hire young people.|Free shipping is an ___ to buy online.|Without an ___, few customers will answer the survey.|{N} gets a cash ___ for every new customer.|The government offers an ___ to people who buy electric cars.|A free gym membership is a good ___ to join the company.|Last year the ___ was money. This year it is a trip to {C}.
scrutiny|The company's accounts came under ___ after the scandal.|The new law will face close ___ in the press.|Under the ___ of the inspectors, {N} answered every question.|His decisions could not survive public ___.
leverage|{N} used her experience as ___ to ask for a higher salary.|Being the only supplier gives us ___ when we discuss prices.|Without other offers, {P} had little ___ in the negotiation.|The union has more ___ now because the company needs workers.
turnover|The restaurant has a high ___: most waiters leave within {U} months.|Better salaries reduced staff ___.|Because of the high ___, we are always training new employees.|{N} studied why ___ was so high and why people were quitting.
merger|After the ___, the two airlines became one company.|The ___ of the two banks created the largest bank in {C}.|Shareholders of both companies voted for the ___.|The two firms announced a ___ and will share one name.
setback|The storm was a ___ that delayed the project by {U} weeks.|Losing the main client was a ___, but the company recovered.|{N} suffered a ___ when her first business failed.|Despite an early ___, the team finished on time.
compliance|The inspectors check ___ with the safety rules.|{N} is responsible for ___ with environmental laws.|The factory was closed because it was not in ___ with the law.|To stay in ___, the company must follow the new regulations.
liability|The company denied ___ for the accident.|Drivers need insurance that covers ___ for damage to other people.|{N} signed a form that frees the gym from ___ if she gets hurt.|The builder denied ___ for the broken roof.
warranty|The phone comes with a two-year ___.|{N} didn't pay for the repair because the ___ was still valid.|If the machine breaks this year, the ___ covers the repair.|The ___ on my laptop ended {T}, and now it doesn't work.
surplus|The farm had a ___ of corn, so it gave some away.|The government spent less than it earned and has a budget ___.|The store is selling its ___ of winter coats at half price.|We ordered too many chairs and now have a ___ of {U}.|The bakery gives its ___ of bread to a hospital every night.|The factory made too many toys and now has a big ___.|The city used its budget ___ to repair {U} schools.|{N} sold the ___ of tomatoes from her garden at the market.
reimbursement|{N} paid for the taxi and asked the company for ___.|Keep your receipts, because you need them for ___.|The company offers ___ for travel expenses.|{P} received ___ for the hotel in {C} {U} days later.
bankruptcy|The store couldn't pay its debts and filed for ___.|Many small companies faced ___ during the crisis.|A bank loan saved the airline from ___.|After the ___, the company's buildings were sold to pay its debts.|The lawyer helped the company during its ___.|{N} lost her job because of the ___ of the airline.|The old factory in {C} closed after its ___ {T}.|The owner sold his house to avoid ___.
tenant|The ___ on the second floor pays the rent late.|The owner is looking for a new ___ for the apartment.|{N} has been a ___ in this building for {U} years.|The landlord must fix the roof before a new ___ moves in.
subsidiary|The bank owns a ___ in {C} that sells insurance.|{N} was sent to manage a ___ of the company in Asia.|The ___ has its own name, but the parent company owns it.|The parent company sold its ___ in {C} {T}.`;
const RESTO = `consensus|After {U} hours of discussion, the committee reached a ___.|There is no ___ among experts about the cause.|{N} listened to everyone and tried to build ___.|All {U} members had the same opinion, so ___ was easy.
expertise|{N} was hired for her ___ in computer security.|Her ___ in tax law makes her very valuable.|The museum needs someone with ___ in Asian art.|We lack the technical ___ to repair this machine ourselves.
resignation|The director announced her ___ and will leave on {D}.|{N} handed in his letter of ___ {T}.|The scandal led to the ___ of the president.|After {P}'s ___, the company had to look for a new manager.
endorsement|The athlete's ___ of the shoes doubled the sales.|The candidate won the ___ of the city's largest newspaper.|An ___ from a famous doctor made people trust the product.|{N} signed an ___ deal to appear in the company's ads.
venue|The hotel is a popular ___ for weddings.|We need a bigger ___, because {U} hundred guests are coming.|{N} booked a ___ in {C} for the conference.|The concert moved to another ___ because of the rain.
draft|This is only the first ___ of the report, so it may have mistakes.|{N} sent a ___ of the contract to the lawyer for changes.|I rewrote the ___ {U} times before I published it.|Please read my ___ and tell me what to correct.
outage|The storm caused a power ___ in {C}.|During the ___, the hospital used its own generator.|{N} couldn't work because of an internet ___.|The ___ left {U} thousand homes without electricity.
workforce|The company plans to double its ___ and hire {U} hundred people.|Half of the ___ now works from home.|The factory has a skilled ___ of two thousand people.|As older employees retire, the ___ is getting younger.|Women make up sixty percent of the ___ at the plant in {C}.|The hotel needs a bigger ___ in summer, when more guests arrive.|{N} trains the ___ to use the new machines.|The company cut its ___ by ten percent to save money.`;
// Slang: la forma formal cabe en el mismo lugar.
export const SLANG = `hey|___, {N}! Come here, please.|___! Is this your bag?|___, my name is {N}. What's your name?|___, {N}. It is good to see you.
yeah|- Do you like coffee? // - ___, I drink it every day.|- Is {N} your friend? // - ___, she is my best friend.|- Are you from {C}? // - ___, I am.|- Can you help me? // - ___, of course.
nope|- Do you have a car? // - ___, I take the bus.|- Is it cold today? // - ___, it is hot.|- Are you hungry? // - ___, I ate a big lunch.|- Is {N} at home? // - ___, she is at work.
bye|I have to go now. ___! See you on {D}.|The class is over. ___, everyone!|___, {N}! Have a good trip to {C}.|My bus is here. ___! I'll call you tonight.
thanks|___ for the coffee, {N}.|This gift is beautiful. ___!|- Here is your book. // - ___!|___ for coming to my party.
guys|Listen, ___! You are all late.|Hi, ___! Are you both ready?|Thank you, ___! You are a great team.|Where are you, ___? I can't see you all.|Good morning, ___! Please open your books.|___, dinner is ready! Come to the table.|See you on {D}, ___! Have a good weekend.|Excuse me, ___. Is this your ball?
mom|My ___ is my father's wife.|{N}'s ___ makes the best cake for her children.|I love my ___ and my dad.|My ___ and my father live in {C}.
cool|- I have a new bike. // - Wow, that's ___!|I love this song. It's ___!|This movie is ___. You must see it.|{N} has a ___ job. She loves it.
gonna|It's ___ rain. Look at those clouds.|{N} is ___ visit her family on {D}.|We're ___ be late! Run!|I'm ___ study in {C} next year.
wanna|I don't ___ go home. This party is great!|Do you ___ watch a movie on {D}?|They don't ___ buy a house in {C}. It's too expensive.|Why do you ___ learn English?
gotta|I ___ study tonight because the exam is tomorrow.|You ___ see a doctor. You look very sick.|We ___ leave at six, or we'll miss the train.|You ___ stop at a red light.|{N} is waiting outside. I ___ run!|We ___ buy milk. There isn't any at home.|You ___ try this soup. It's very good!|They ___ wear a uniform at that school.
kids|The ___ are playing in the school yard.|{N} has {U} ___, and the baby is one year old.|These toys are for ___ under six.|The ___ don't go to school on {D}.
no problem|- Thanks for your help, {N}. // - ___! Any time.|- Thank you for the ride. // - ___! It's on my way.|- Thanks for lunch! // - ___! I'm happy you liked it.|- Thank you so much for waiting. // - ___! I wasn't busy.
what's up|- Hi, {N}, ___? // - I'm fine, thanks. And you?|- Hey, ___? // - Not much. I'm watching a movie.|Hi, {N}! I haven't seen you since {D}. ___?|You look sad, {N}. ___? Did something happen?
hang out|I like to ___ with my friends after school.|Do you want to ___ with us on {D}?|{N} and I often ___ at the mall.|My cousins ___ at the beach all summer.
dude|Thanks, ___! You're the best.|Hey, ___, what are you doing here?|Relax, ___. It's only a game.|___, you have to see this video!|Sorry, ___, I didn't see you there.|___, where did you park the car?|No way, ___! You won {U} hundred dollars?|Wake up, ___! The bus leaves in ten minutes.
broke|I spent all my money on the trip, and now I'm ___.|{N} can't come to the concert because she's ___.|I'm ___ until Friday, when I get paid.|He lost his job and he's ___ now.
grab a bite|Let's ___ at the new sandwich shop.|I didn't have breakfast. Can we ___?|{N} and I will ___ after the meeting.|We have {U} minutes. Let's ___ at the cafeteria.
bucks|I paid fifty ___ for these shoes.|Can you lend me {U} ___ for the bus?|{N} makes twenty ___ an hour at the store.|The T-shirt was only ten ___, so I bought two.
give me a hand|This table is heavy. {N}, please ___.|Could you ___ with my homework? I don't understand it.|I'm moving on {D}. Can you ___ with the boxes?|My hands are full. Can you ___ and open the door?
take a break|I'm tired of studying. I need to ___.|You have worked since six. Please ___.|Let's ___ and drink some coffee before we continue.|The players ___ for ten minutes after the first half.|You look tired. Go outside and ___.|Drivers should ___ every two hours on a long trip.|The meeting is too long. Can we ___ and get some air?|{N} never stops working. She should ___.
kinda|This movie is ___ boring. Can we watch another one?|{N} is ___ shy, but she's friendly.|It's ___ cold. I'm going to get a jacket.|I'm ___ nervous about the exam on {D}.
hit the road|It's late, and we live far away. We should ___.|Get in the car, everyone! Let's ___.|If we ___ at five, we'll be in {C} by noon.|{N} packed the bags, and now we're ready to ___.
chill out|Hey, ___! It's only a small mistake.|{N} was angry, so I told her to ___.|You're shouting. Please ___ and tell me what happened.|Let's all ___ and stop fighting.
call it a day|We've worked for ten hours. Let's ___.|I'm too tired to go on, so I'm going to ___.|It's getting dark. The builders decided to ___.|{N} finished the last email and decided to ___.
run out of|There is only a little milk left. We'll ___ it by {D}.|These shoes are so popular that we'll ___ them this week.|Buy more gas before we ___ it.|{N} buys coffee every month, so we never ___ it.
touch base|Let's ___ on {D} to see how the project is going.|I'm calling to ___ with you before the meeting.|{N} will ___ with the client this afternoon.|We should ___ once a week while you work in {C}.
a piece of cake|{N} is good at math, so the test was ___.|Fixing this door is ___. It'll take two minutes.|Don't worry about the interview. It'll be ___.|With this app, booking a hotel is ___.
under the weather|{N} isn't coming today. She's feeling ___.|I have a cold and feel ___.|You look ___. You should go home and rest.|He was ___ {T}, but he's fine now.
on the house|The waiter said that the coffee was ___.|It's your birthday, so your drink is ___.|Sorry for the long wait. Your meal is ___.|{N} didn't have to pay, because the dessert was ___.
gimme|___ your number, and I'll call you on {D}.|___ that box. It's too heavy for you.|___ five minutes, and I'll be ready.|I'm hungry. ___ a piece of that pizza, please.|___ a call when you arrive in {C}.|___ the keys. I'll drive tonight.|___ one more minute. I can do it!|Just ___ a second. I'm looking for my phone.
my bad|- You're standing on my foot! // - Oh, ___!|- This isn't the coffee I ordered. // - ___! I'll change it.|I forgot to call you {T}. ___!|___! I thought the meeting was on {D}.
ballpark figure|Can you give me a ___ for painting the house?|The builder said ten thousand dollars, but that's only a ___.|Before we decide, I need a ___ of the cost.|{N} doesn't know the exact number of guests, but she gave me a ___.
cut corners|Don't ___, even if it saves money.|When companies ___, customers get bad products.|{N} never lets the workers ___, because quality matters.|We're behind schedule, but we won't ___.
on the same page|Before we start, let's make sure we're ___.|{N} and I are ___ about the budget: we both want to spend less.|The two managers aren't ___, so nothing gets done.|After the call with {C}, everyone was finally ___.
get the ball rolling|Who wants to ___ and ask the first question?|{N} will ___ with a short presentation.|We've planned enough. Let's ___ on {D}.|To ___, we need money and a good team.
back to square one|The client rejected our design, so we're ___.|The computer lost all our work, and now we're ___.|The buyer changed his mind, so {N} is ___.|If this test fails, we'll be ___.
swamped|{N} can't take a vacation now because she's ___ at work.|The store is always ___ in December.|I have {U} reports to write today. I'm ___.|The nurses were ___ after the accident.
a no-brainer|Free training? Taking it is ___.|The job pays double and is closer to home. It's ___.|For {N}, moving to {C} was ___.|With these low prices, changing suppliers is ___.
ASAP|This is urgent. Call me ___.|{N} needs the signed contract ___.|The machine is broken. Please send someone ___.|We must fix this problem ___, before the customers notice.
think outside the box|To solve this problem, we have to ___.|{N} is creative and can ___.|Our ads look like everyone else's. Let's ___.|The company looks for people who ___.
cut to the chase|I know you're busy, so let me ___.|{N} doesn't like small talk. She prefers to ___.|Please ___ and tell me the price.|Let's ___: do you want the job or not?
up in the air|Our plans for {D} are still ___.|The date of the merger is ___, and no one can confirm it.|{N} hasn't decided yet, so the trip to {C} is ___.|With no signed contract, the deal is still ___.
in the loop|Please keep {N} ___ about any changes.|I wasn't ___, so I didn't know about the meeting.|Send her the emails so that she stays ___.|The manager wants to be ___ while he is in {C}.
a win-win|Working from home saves money and time. It's ___.|You get a discount and we get a new customer. It's ___.|The agreement was ___, so both sides signed it quickly.|{N} wants fewer hours and we want lower costs, so this plan is ___.
pull some strings|My uncle knows the director, so he can ___ for you.|He had to ___ to get tickets for the final.|The event was sold out, but my boss could ___.|Without a friend at the bank to ___, he had to wait like everyone else.|{N} got the job because her father could ___.|I know the owner, so I can ___ and get us in tonight.|Do you know anyone who can ___ at the bank?|The director's friend tried to ___ to get the contract.
bite the bullet|I hate the dentist, but I'll have to ___ and go.|Sales are falling. We need to ___ and close two stores.|{N} decided to ___ and tell the boss the truth.|Nobody wants to work on {D}, but we must ___.
ghosted|We went on two dates, and then he ___ me.|The company ___ {N} after the third interview.|I wrote to her {U} times, but she ___ me.|{N} was sad because her new friend ___ her.`;

const Q = (a) => a[Math.floor(Math.random() * a.length)];
const ELLA = { N: 'Ana|Emma|Sara|Nina|Mia|Julia|Laura|Kate', P: 'My sister|Ms. Kim|My aunt|My boss|Our teacher|My friend' };
const EL = { N: 'Tom|Leo|Omar|Paul|David|Daniel|Mark|Peter', P: 'My brother|Mr. Costa|My uncle|My boss|Our teacher|My friend' };
// Cambia las piezas por palabras de verdad. La misma letra vale lo mismo en toda la
// oración, y si dice "she" o "his", el nombre combina.
export function arma(t) {
  const v = {}, quien = /\b(she|her|hers)\b/i.test(t) ? ELLA : /\b(he|his|him)\b/i.test(t) ? EL : {};
  return t.replace(/\{([A-Z])\}/g, (_, k, i) => {
    const w = (v[k] ||= Q((quien[k] || AZAR[k]).split('|').filter((x) => !t.includes(x))));
    return k === 'P' && /[a-z,]["']? $/.test(t.slice(0, i)) ? w.replace(/^(My|Our) /, (m) => m.toLowerCase()) : w;
  });
}
// Cuatro escenas más por palabra y por expresión.
const MAS = `house|{N} lives in a small ___ near the river.|This ___ is old, but it has a new kitchen.|My father's ___ has a big garden and four bedrooms.|{P} wants to buy a ___ in {C} for the family.
door|Open the ___, please. I want to come in.|{N} closes the ___ when she leaves the room.|The ___ of the store opens at nine.|There is a man behind the ___. He wants to come in.
window|Please close the ___. The wind is cold.|{N} sits near the ___ and looks at the street.|The ball broke the glass of the ___.|There is no ___ in this room, so it is dark.
chair|Please bring a ___ and sit with us.|This ___ is broken. Don't sit on it!|{N} puts her bag on the ___ next to the table.|The baby sits on a high ___ to eat.
bed|{N} makes the ___ every morning after she gets up.|I am tired. I want to go to ___.|There are two pillows on the ___.|{P} reads a book in ___ before sleeping.
key|I can't open the car. Where is the ___?|{N} has the ___ to the office in her bag.|Each room in the hotel has a different ___.|{P} made a second ___ for the front door.
clock|The ___ in the kitchen says it is noon.|{N} has a big ___ with twelve numbers.|There is no ___ here. What time is it?|The old ___ stopped at five and nobody knows the time.
phone|{P} calls me on the ___ every night.|Please turn off your ___ in the movie theater.|I can't call you. My ___ is broken.|{N} takes photos with her ___.
bread|I want two pieces of ___ with cheese.|This ___ is hard because it is from last week.|{N} makes ___ at home and eats it with butter.|We need ___ for the sandwiches.
milk|This glass of ___ is for the cat.|{N} buys two bottles of ___ every week.|Cheese comes from ___.|{P} drinks tea with ___, but no sugar.
egg|There was a warm ___ under the chicken this morning.|{N} cooks an ___ and eats it with bread.|Be careful! That ___ can break.|You can cook an ___ in hot water for six minutes.
apple|This red ___ is very good. Do you want one?|{N} cuts the ___ and gives half to {R}.|There is one ___ on the tree.|The doctor says, "Eat an ___ every day."
coffee|{N} makes ___ for everyone in the office.|Black ___ helps me work in the morning.|This store sells ___ from Brazil.|I can't sleep when I drink ___ at night.
rice|{P} makes ___ with chicken on Sundays.|These farmers grow ___ in fields with a lot of water.|{N} wants white ___ with vegetables.|You need hot water to cook white ___.
fish|{N} is at the river and wants to catch a ___.|There is a small ___ in the water. Look, it is swimming!|{P} doesn't eat meat, but eats ___.|This ___ comes from the sea.
water|This plant needs ___ and sun.|{N} washes her hands with ___.|The ___ in the pool is very cold.|Can I have a bottle of ___, please? It is a hot day.
car|My ___ needs gas.|{P} washes the ___ on {D}.|Four people can sit in this ___, and I can drive.|{N} is learning to drive a ___.
bus|This ___ stops in front of the school.|{N} sits at the back of the ___ with other students.|The last ___ leaves at eleven at night.|A ___ is cheaper than a taxi.
dog|My ___ is happy when I come home and wants to play with a ball.|{N}'s ___ sleeps near the door and protects the family.|The big ___ is running after a cat.|{P} takes the ___ for a walk after dinner.
cat|{N}'s ___ sleeps on the sofa all day.|My ___ doesn't like dogs or water.|The ___ is on top of the house and wants to come down.|{P} has a white ___ that drinks milk.
school|There is no ___ on Sunday, so the children are at home.|{N} studies English at ___ with her teacher.|My ___ has two hundred students and a library.|The new teacher works at our ___.
hospital|The doctors at this ___ work day and night.|{N} visits {R} in the ___. She is sick.|Take him to the ___! His leg is broken.|There are many nurses in the ___.
tree|{P} has an apple ___ in the garden.|The leaves of this ___ are yellow in the fall.|A bird is singing in the ___.|This tall ___ is two hundred years old.
shoe|{N} has one black ___ and one brown one. She is late!|The dog has my ___ in its mouth.|My left ___ is dirty because of the rain.|This ___ is for the right foot.
luggage|{N} put all the ___ in the back of the taxi.|My ___ is heavy because I have too many clothes.|The airline lost {P}'s ___ on the way to {C}.|You can take only one piece of ___ on this flight.
passport|{N} keeps her ___ in a safe place when she travels.|My ___ has stamps from {U} countries.|The photo in your ___ must be new.|Show your ___ to the officer when you enter the country.
map|{N} found the hotel on the ___.|Can you show me {C} on the ___?|The blue line on this ___ is a river.|We don't need a paper ___. My phone knows the way.
airplane|The ___ leaves the airport at {U} o'clock.|{P} looked at the clouds from the ___.|The pilot said that the ___ was ready to fly.|{N} slept on the ___ during the long flight to {C}.
umbrella|Don't forget your ___. It is raining!|{N} and {R} walked under the same ___ in the rain.|The wind broke my ___ during the storm.|{P} always carries an ___ because the weather changes fast.
camera|{P} uses an old ___ to take photos of birds.|This ___ takes very good pictures at night.|{N} left her ___ at the museum, so she has no pictures.|Don't bring your ___. You can't take photos here.
ticket|{N} showed her ___ to the man at the door of the theater.|I need one ___ for the {D} show.|The bus ___ costs two dollars.|{P} bought a train ___ to {C}.
hotel|{N} is looking for a cheap ___ near the beach.|Breakfast is free at this ___.|We slept at a ___ in {C} because our flight was late.|The ___ gave us a room on the tenth floor.
calendar|{N} writes every important day on the ___.|According to the ___, the party is on {D}.|There is a ___ with photos of cats on the kitchen wall. It says "June."|{P} checked the ___ and chose a day for the meeting.
envelope|{N} closed the ___ and took it to the post office.|The letter came in a white ___.|There is no name on this ___. Who is the letter for?|{P} put the check in an ___ and wrote the address on it.
newspaper|{N} found an apartment in the ___.|{P} drinks coffee and reads the ___ in the morning.|The news about the accident was in the ___.|The ___ has a page about the weather.
printer|The ___ in our office can print twenty pages a minute.|{N} turned on the ___ to make copies of the letter.|The ___ needs more paper and black ink.|Something is wrong with the ___. All the pages are white.
briefcase|{N} carries a brown ___ to work every day.|The lawyer opened his ___ and took out some papers.|{P} forgot a ___ with important documents in a taxi.|This leather ___ is big enough for my papers and my lunch.
badge|{N} can't open the office door without her ___.|The police officer showed his ___.|Every visitor gets a ___ with a number.|{P} lost the ___ and couldn't get into the office.
scissors|{N} used ___ to cut the photo.|These ___ don't cut well. Do you have another pair?|The children need ___ and paper for art class.|{P} cut the old shirt with ___.
computer|{N} wrote the report on her ___.|My ___ is slow today, and I can't open my files.|{P} writes emails on the ___ at night.|You need a ___ and the internet to work from home.
medicine|This ___ is for a cold. Take it after lunch.|{N} forgot to take her ___ this morning, and now she feels sick.|Keep the ___ away from children.|{P} needs ___ for a headache.
thermometer|{N} put the ___ under her arm to check her temperature.|The ___ outside says it is five degrees.|My old ___ is broken, so I don't know my temperature.|The doctor looked at the ___ and said, "You have a fever."
bandage|{P} put a ___ on the cut to stop the blood.|The ___ on my leg is dirty. I need a clean one.|{N} took off the ___, and the cut was better.|The nurse covered the cut on my arm with a ___.
glove|{N} lost a ___, and now her left hand is cold.|There is only one ___ here. I need two for my hands.|This leather ___ doesn't fit my hand.|The doctor put a clean ___ on her right hand.
helmet|Put on your ___ before you get on the motorcycle.|{N} hit her head, but the ___ saved her.|He wears a yellow ___ to protect his head at work.|{P} bought a new ___ for riding a bicycle.
ladder|{P} climbed the ___ to paint the wall.|The ___ is too short. I can't reach the roof.|{N} is afraid to go up the ___.|Put the ___ next to the tree and climb up.
toolbox|There are many tools in my father's ___.|{N} put the hammer back in the ___.|Bring your ___. The door is broken and we have to fix it.|{P} carries a red ___ full of tools in the car.
basket|{N} carries eggs in a ___.|The ___ is full of oranges from the garden.|The dog sleeps in a big ___ in the kitchen.|{P} put the clean clothes in a ___.
receipt|{N} threw away the ___, so she can't return the shoes.|Keep the ___ to show how much you paid.|The ___ says that you paid for {U} sandwiches.|{P} checked the prices on the ___ after leaving the supermarket.
wallet|{P} put the credit card back in the ___.|I found a ___ with money and credit cards in the street.|{N}'s ___ is empty. She has no money.|His leather ___ has money and photos inside.
gift|{N} got a watch as a birthday ___ from {R}.|What a nice ___! Did you buy it for me?|I need a ___ for my sister's birthday on {D}.|Every guest brought a ___ to the party.
label|The ___ on this bottle says "Drink cold."|The price is on the ___.|{N} read the ___ to see if the soup had milk in it.|The box has no ___, so we don't know what is inside.
package|{P} sent me a ___ by mail from {C}.|There is a big ___ at your door. What did you order?|{N} took the ___ to the post office and paid to send it.|The ___ got wet in the rain, but the books inside are fine.
coin|{P} collects old money and has a silver ___ from 1900.|You need a ___ to use this machine.|{N} found a ___ in the street, but it was worth only ten cents.|The baby put a ___ in his mouth! Take the money away from him.
necklace|{N} wears a gold ___ around her neck.|{P} gave her a ___ and two gold rings for her birthday.|This ___ has {U} small stones and goes around the neck.|{N} took off the gold ___ around her neck before going to bed.
dress|{N} bought a red ___ for the dance.|The ___ is beautiful, but it doesn't fit me.|{P} is making a wedding ___ for a friend.|You can wear this ___ with black shoes.
truck|The ___ is bringing {U} new refrigerators to the store.|{P} drives a big ___ and carries furniture.|A ___ full of milk stopped on the road.|We need a ___ to move the piano and the beds.
bridge|The ___ over the river is very old and very long.|{N} drives over the ___ to get to the other side.|There is a lot of traffic on the ___ to the island.|We stopped on the ___ and looked at the river under us.
ferry|The last ___ to the island leaves at six.|You can take your car on the ___ and cross the sea.|{N} watched the waves from the ___.|There is no bridge to the island, so everyone takes the ___.
fuel|Our car stopped because it had no ___.|{N} pays for the ___ with a credit card at the gas station.|Big trucks use a lot of ___.|There is enough ___ to drive to {C}.
ambulance|Call an ___! He can't breathe.|The ___ took the sick child to the hospital.|{P} drives an ___ and takes sick people to the hospital.|The street is full of cars, and the ___ can't get to the hospital.
anchor|The captain dropped the ___ because he wanted to stop here.|A ship needs a heavy ___ to stay in one place.|The boat is moving because the ___ is not at the bottom of the sea.|Pull up the ___! The ship is leaving.
helicopter|The ___ landed on the roof of the hospital.|{P} flies a ___ and takes tourists over the mountains.|A ___ can stay in one place in the air.|{N} heard the noise of a ___ above the house.
seat|{N} found an empty ___ at the back of the bus.|Please stay in your ___ until the plane stops.|My ___ in the theater was behind a tall man.|{P} paid more for a bigger ___ on the plane.
battery|The camera doesn't work without a ___.|The ___ in my phone is old and lasts only one hour.|{N} bought a new ___ for her car.|This toy needs a small ___ to move.
flashlight|There is no light on this road, so bring a ___.|{N} turned on the ___ to look for the key in the dark.|The police officer looked into the dark room with a ___.|{P} keeps a ___ in the car to see at night.
lock|{N} can't open the ___ without a key.|The ___ on this door is broken, so anyone can come in.|{P} bought a strong ___ for the garage door.|Put a ___ on your suitcase so nobody opens it.
chart|The ___ shows how many people visited {C} each month.|Look at the numbers on the ___. Sales are going down.|{P} used a ___ with three colors to explain the results.|The red line on the ___ is for July.
folder|Put these papers in the ___ so you don't lose them.|{N} opened the ___ and took out the contract.|Each student has a ___ for homework papers.|I saved the photos in a ___ called "Family."
hammer|{N} used a ___ to put a nail in the wall.|Be careful with that ___! You can hit your finger.|{P} fixed the chair with a ___ and {U} nails.|The nail won't go in. Hit it harder with the ___.
bell|The cat has a small ___ around its neck, so I can hear it.|{N} heard the ___ and went to open the door.|The ___ rings at three and the class ends.|There is a ___ on the door that rings when a customer comes in.
clipboard|The nurse has a ___ with the names of the patients.|{P} put the list on a ___ and checked each box.|Write your name on the paper on this ___, please.|The man with the ___ is counting the boxes and writing the numbers.
agreement|After a long meeting, both companies came to an ___.|{N} read the ___ carefully before she signed it.|We have an ___: you cook and I wash the dishes.|The two countries signed a trade ___ in {C}.
signature|The contract is not valid without the manager's ___.|I can't read this ___. Who signed the letter?|{P} put a ___ at the end of the letter.|The bank called because the ___ on the check was not the same as before.
salary|{N}'s ___ went up when she became a manager.|The new job in {C} has a better ___ and more vacation days.|{P} saves part of the ___ every month.|What ___ would you like to earn?
announcement|The manager made an ___ about the new office hours.|{N} read the ___ about the job on the company's website.|Listen! There is an ___ about our flight.|Everyone was surprised by the ___ that the store was closing.
deadline|The ___ for this project is {D}. We have only {U} days.|{N} finished the report one day before the ___.|If you miss the ___, you can't enter the contest.|The client moved the ___, so we have to work faster.
agenda|The last item on the ___ is the holiday party.|{P} added a new topic to the ___ for the meeting.|We don't have time to discuss that. It isn't on the ___.|Please read the ___ so you know what we will discuss.
award|{P} won the ___ for best actor.|The restaurant received an ___ for its excellent service.|{N} put the ___ she won on her desk.|The hotel won {U} stars and an ___ this year.
suggestion|My ___ is to take the train instead of driving.|{N} had a good ___: "Let's order pizza."|Thank you for your ___. We will think about the idea.|The boss didn't like my ___, so we tried another idea.
factory|The ___ makes {U} thousand bottles a day.|{N} is an engineer at a car ___.|The ___ closed, and many workers lost their jobs.|Trucks leave the ___ every hour with new cars.
shipment|{N} is waiting for a ___ of paper from {C}.|The ___ left the port {T} and should be here soon.|We sent the ___ to the wrong address.|{P} signed for the ___ and counted the boxes.
equipment|The new kitchen ___ includes an oven and a dishwasher.|All the ___ in the laboratory is new.|{N} rented sports ___ for the weekend.|The workers must turn off the ___ before they go home.
warning|There is a ___ on the door that says "Danger."|{N} didn't listen to the ___ and got hurt.|The radio gave a ___ about the snow on the highway.|This is your last ___. Don't be late again.
recycling|Put the glass bottles in the green box for ___.|The office has a ___ box for paper next to the printer.|{N} teaches children about ___ and clean cities.|The ___ truck picks up old paper and plastic on {D}.
crane|A tall ___ is moving metal pipes at the building site.|The ___ at the port loads the containers onto the ship.|{N} watched the ___ lift a car out of the river.|You need special training to lift heavy things with a ___.
brick|{P} is building a ___ wall around the garden.|One more ___ and the wall is finished.|The house is made of wood, not ___.|{N} used a ___ to hold the door open.
prescription|{N} forgot her ___, so the pharmacy didn't give her the pills.|The doctor changed my ___ because the pills were too strong.|You need a ___ from your doctor to buy these pills.|Show the ___ to the pharmacist.
laboratory|The students did an experiment in the school ___.|{P} tests new products in a ___ in {C}.|You must wear a white coat in the ___.|The ___ found bacteria in the food.
emergency|In an ___, use the stairs, not the elevator.|{N} keeps {U} hundred dollars at home for an ___.|This door is only for ___ use.|The doctor left the dinner because of an ___ at the hospital.
audience|The ___ clapped when {N} finished her song.|Someone in the ___ asked a question.|The singer asked the ___ to stand up.|The ___ was quiet during the sad part of the play.
performance|The band's ___ was beautiful, and everyone clapped.|{N} practiced for months before her ___ on stage.|The ___ starts at eight, so don't be late to the theater.|After the ___, the actors met their fans.
exhibition|{P} took some photos for an ___ at the museum.|The ___ shows {U} hundred years of fashion.|{N} visited an ___ of modern paintings in {C}.|The car ___ opens to the public on {D}.
beverage|Each lunch comes with a cold ___.|Water is the cheapest ___ on the menu.|{N} ordered a sandwich and a ___.|You can't take a ___ into the library. Finish your juice first.
reservation|{P} made a ___ for a table near the window.|We have a ___ under the name of {N}.|The hotel couldn't find my ___, so I had no room.|You can cancel your ___ for free until {D}.
refund|{N} took the broken lamp back to the store and got a ___.|There is no ___ for tickets, but you can change the date.|The company sent me a ___ because I paid twice.|{P} wants a ___, not another phone.
decline|The report shows a ___ in the number of tourists.|A ___ in prices is good news for customers.|The ___ in {N}'s health worried her family.|After a ten percent ___ in sales, the company closed two stores.
target|{N} sold more than her monthly ___ and got a bonus.|Our ___ for this year is {U} hundred new customers.|The team missed its ___ by only two sales.|To reach the ___, we have to work faster.
invoice|{N} sent the client an ___ for {U} hours of work.|Please pay this ___ within thirty days.|The number of the ___ is at the top of the page.|The hotel emailed the ___ to our company, and we paid it.
investment|{P} thinks that land is a safe ___.|The city made a large ___ in new trains.|{N} doubled the money from her first ___.|Before you make an ___, ask an expert how much you could lose.
lawsuit|The company lost the ___ and paid {U} million dollars.|{P} started a ___ against the hospital after the mistake.|The judge will hear the ___ on {D}.|To avoid a ___, the store paid for the damage.
savings|{N} keeps her ___ in a bank in {C}.|After {U} years of work, {P} has enough ___ to stop working.|He lost his job and had to live on his ___.|They used their ___ to pay for the wedding.
headquarters|The bank moved its ___ from {C} to another country.|{N} works at the company's ___, not at a local office.|The president's office is on the top floor of the ___.|All the local offices send their reports to ___.
obstacle|Money is not an ___ for {P}, but time is.|The rain was an ___ for the workers, but they finished on time.|{N} doesn't see her lack of experience as an ___.|The main ___ to the agreement was the price.
warehouse|{P} drives the truck between the ___ and the store.|The store ordered more chairs from the ___.|There was a fire at the ___, and {U} hundred boxes were lost.|{N} counted all the boxes in the ___.
component|This small ___ goes inside the computer.|The factory makes only one ___ of the engine.|If one ___ fails, the machine stops.|{P} ordered a new ___ to repair the printer.
procedure|{N} wrote a guide that explains each step of the ___.|The new safety ___ starts on {D}.|If you follow the ___ step by step, nothing will go wrong.|The ___ for returning a product is simple: fill out this form.
inventory|{P} counts the ___ at the end of every month.|The ___ is low, so we have to order more shoes.|{N} made a list of the ___ in the store.|We sold our old ___ at half price to make space.
expiration|Check the ___ date on the milk before you drink it.|{N} threw away the medicine because of its ___ date.|My passport is near its ___ date, so I need a new one.|The ___ date of this credit card is on the front.
certificate|{P} has a ___ in first aid.|The school gave {N} a ___ for her excellent work.|You will receive your ___ when you finish the final exam.|{N} put the ___ from her computer course on the wall.
itinerary|{P} changed the ___ to spend one more day in {C}.|The first stop on our ___ is the old church.|I sent my family a copy of my ___ so they know where I am each day.|{N} has a free afternoon on her ___ and wants to go shopping.
feedback|{N} listened to her teacher's ___ and wrote the essay again.|Please give us your ___ about the course.|The first ___ from users was positive.|{P} didn't like the ___, but it was useful.
brochure|The ___ has photos of the pool and the restaurant.|{N} read about the tour in a ___ at the airport.|We printed {U} hundred copies of the new ___.|The photos in the ___ looked better than the real hotel.
accommodation|The company pays for {P}'s flight and ___ in {C}.|We found ___ in a small house near the beach.|The price of ___ goes up in summer.|{N} needs ___ for {U} nights.
vehicle|This ___ can carry {U} people and their bags.|{N} sold her old ___ and bought an electric one.|Turn off the engine before you leave the ___.|A large ___ stopped in the street, and no one can drive to work.
souvenir|{P} bought a small ___ to remember the trip to {C}.|I don't need a ___. I have my photos.|{N} brought everyone a ___ from her vacation.|This little tower is a ___ from Paris.
passenger|One ___ left a bag on the train.|The pilot talked to every ___ after the difficult flight.|{P} helped an older ___ find her seat.|The ___ next to {N} slept all the way to {C}.
appliance|This ___ uses too much electricity.|{N} bought a new ___ for the kitchen: a dishwasher.|The ___ stopped working, and all our clothes are still dirty.|Turn off every kitchen ___ before you go on vacation.
breakthrough|The new battery is a ___ that will change electric cars.|{P} worked for {U} years before the big ___.|Doctors call the new medicine a ___.|The ___ of the scientists made it possible to treat more people.
milestone|Our app reached a ___ {T}: one million users.|Finishing the first stage on time was an important ___.|The company reached a ___ when it sold one million cars.|For a small company, opening an office abroad is a ___.
scrutiny|The company's spending is under ___ by the government.|{N}'s research passed the ___ of other scientists.|After the accident, the airline was under the ___ of the press.|The contract needs careful ___ before anyone signs it.
leverage|The buyer has other offers, so he has the ___ in this deal.|{N} knew that the company needed her, and that gave her ___.|A small supplier has no ___ with a very large company.|We lost our ___ when they found a cheaper supplier.
turnover|Staff ___ fell when the company offered better hours.|Hotels often have high employee ___.|High ___ is expensive because new people need training.|{P} has worked with {U} different managers because of the ___.
merger|The ___ created a company with ten thousand employees.|{N} lost her job after the ___ of the two firms.|Before the ___, each bank had its own president.|The government stopped the ___ of the two biggest phone companies.
setback|The injury was a ___, but {N} came back stronger.|Every project has at least one ___.|The computer problem was only a small ___, and we fixed it in an hour.|After the ___, the team had to change its plan.
compliance|All products are tested for ___ with international standards.|{P} trains employees on ___ with the new safety law.|The hotel paid a fine because it was not in ___ with the fire rules.|Full ___ with these rules is required.
liability|The hotel accepts no ___ for lost bags.|The insurance covers the doctor's ___ if something goes wrong.|The company accepted ___ and paid for the damage.|The judge will decide if the company has ___ for the accident.
warranty|The store will fix your watch for free because it is under ___.|This washing machine has a five-year ___.|{N} read the ___ to see if it covered the broken screen.|You lose the ___ if you open the phone yourself.
reimbursement|{P} sent the hotel bill to the company to get ___.|You must ask for ___ within {U} weeks of your trip.|{N} is still waiting for ___ of the money she spent on a taxi.|We do not offer ___ for hotels that cost more than two hundred dollars.
tenant|Each ___ pays the rent on the first day of the month.|The last ___ left the apartment very dirty.|{P} is a good ___ and never pays the rent late.|The owner gave the ___ two months to leave the building.
subsidiary|The company opened a ___ in {C} to sell its products in that country.|Our small company is a ___ of a large food group.|{P} works for a ___, so his boss reports to the parent company.|The ___ lost money, but the parent company made a profit.
consensus|The team couldn't reach a ___, so the manager decided.|The ___ is that we should wait until {D}.|{P} listened to both sides and looked for a ___.|There is a growing ___ that the law must change.
expertise|{P} has ___ in old furniture and knows its real price.|We called an engineer because we needed her ___.|{N} shares her ___ in marketing with small companies.|This job requires legal ___ and good writing skills.
resignation|{N}'s ___ surprised everyone, because she loved her job.|The manager accepted his ___ and looked for another person for the job.|{P} wrote a letter of ___ after finding a better job.|The workers asked for the ___ of the director after the scandal.
endorsement|The singer's ___ helped the new phone sell quickly.|{N} signed an ___ deal with a company that makes shoes.|The plan has the ___ of the president, so it will go ahead.|Without the ___ of a famous person, few people would buy this product.
venue|The theater is a perfect ___ for our event.|{P} visited {U} places before choosing the ___ for the party.|The ___ has parking and space for a band.|Please check the address, because the ___ of the meeting has changed.
draft|{P} finished the first ___ of the book {T}.|This is not the final report, only a ___.|{N} read the ___ and found {U} mistakes in it.|Write a quick ___ now and improve it later.
outage|There was an ___, and the whole street was dark.|The website was down for {U} hours because of an ___.|{N} used a flashlight during the ___.|The electric company apologized for the ___ {T}.
hey|___, wait for me!|___, {N}! Where are you going?|___! Look at that big dog!|___, are you in my class?
yeah|- Is this your bag? // - ___, it's my bag.|- Do you want some water? // - ___, please.|- Can you swim? // - ___, I swim very well.|- Is it late? // - ___, it's eleven at night.
nope|- Do you like fish? // - ___, I don't eat it.|- Is this your car? // - ___, my car is red.|- Can {N} drive? // - ___, she is only ten.|- Is the store open? // - ___, it's closed today.
bye|I'm going home. ___, {N}!|- See you tomorrow! // - ___!|{N} says "___" and closes the door.|___, Mom! I'm going to school.
thanks|- You look great today! // - ___!|___ for the water. I was thirsty.|This cake is very good. ___, {N}!|- Here is your coffee. // - ___, I need it!
mom|{N}'s ___ is a nurse, and her father is a teacher.|My ___ calls me every night. She loves her children.|- Who is that woman? // - She is my ___.|My ___ and my father have {U} children.
cool|Your new phone is ___!|Wow, what a ___ car!|- I can speak English and Spanish. // - That's ___!|{N} is a ___ teacher. We love her class.
gonna|{N} is ___ buy a car next month.|What are you ___ do on {D}?|I'm not ___ eat that. It's too old!|They're ___ buy a house in {C}.
wanna|I ___ sleep. I'm so tired.|- Do you ___ go to the beach? // - Yes, let's go!|We ___ learn how to cook rice.|You don't ___ see this movie. It's terrible.
kids|The ___ want to play after school.|My ___ are asleep, so please be quiet.|{N} teaches ___ how to swim.|All the ___ in this class are seven years old.
no problem|- Thank you for the coffee. // - ___! There's more if you want it.|- Thanks for opening the door. // - ___!|- Thank you for calling me back. // - ___. How can I help?|- Thanks for the book, {N}. // - ___! You can keep it.
what's up|- ___, {N}? // - Nothing new. I'm just tired.|Hi! I saw that you called me. ___?|- Good morning! ___? // - I'm great, thanks!|Hey, {N}! ___? Do you want to have lunch?
hang out|We usually ___ at {N}'s house and watch movies.|The students ___ in the park after class.|I can't ___ today. I have to work.|Come and ___ with me this weekend. We can watch a movie.
broke|Don't ask me for money. I'm ___!|Students are often ___ at the end of the month.|{N} was ___ after paying the rent.|I can't go to {C} with you. I'm ___ this month.
grab a bite|I'm so hungry! Do you want to ___?|{N} stopped to ___ on the way to the airport.|Let's ___ before the concert. I know a good pizza place.|There's no time to cook, so we'll ___ downtown.
bucks|This old bike cost me only {U} ___.|Lunch here is about fifteen ___.|{N} won a hundred ___ in a contest.|I gave the driver forty ___ and he gave me five back.
give me a hand|I can't reach that box. Can you ___?|{N}, ___ with these bags, please. They're heavy.|My brother will ___ with the garden on {D}.|Could someone ___? I can't move this sofa alone.
kinda|I'm ___ hungry. Is there any food?|The soup is ___ cold, but I like it.|{N} was ___ sad after the movie.|This box is ___ heavy for a small child.
hit the road|Thanks for dinner, but we have to ___. It's a long drive.|Fill the car with gas and we'll ___.|{N} wants to ___ before the traffic gets bad.|The band will ___ on {D} and play in {U} cities.
chill out|You worry too much. ___!|___, {N}. The plane doesn't leave for three hours.|The children were shouting, so I told them to ___.|He should ___. It's only a game.
call it a day|It's nine at night. Turn off the computer and ___.|We painted {U} rooms today. Let's ___ and finish tomorrow.|The rain didn't stop, so the workers had to ___.|You worked all day. Why don't you ___ and go home?
run out of|Charge your phone before you ___ battery.|If we ___ time, we'll finish the meeting on {D}.|Take some extra money. You don't want to ___ cash on the trip.|The hospital must never ___ medicine.
touch base|I'd like to ___ with {N} before I send the report.|Let's ___ after lunch. It'll take five minutes.|The manager calls every Monday to ___ with the team.|Can we ___ tomorrow about the budget?
a piece of cake|I thought the driving test would be hard, but it was ___.|For {N}, cooking for {U} people is ___.|Putting this table together was ___. I didn't even read the instructions.|- Was the exam difficult? // - No, it was ___!
under the weather|I'm ___ today, so I'll work from home.|{P} has been ___ since {D} and is taking medicine.|If you're ___, drink tea and sleep.|- Why isn't {N} here? // - She's ___.
on the house|- How much is the dessert? // - Nothing. It's ___.|The owner is my friend, so our drinks were ___.|To thank its first customers, the bakery gave everyone a coffee ___.|The soup was cold, so the restaurant gave us a new one ___.
my bad|I took your umbrella by mistake. ___!|- You sent me the wrong file. // - ___! Here is the right one.|Oh, is this your seat? ___! I'll move.|___, I didn't hear you. What did you say?
ballpark figure|I don't need the exact price. A ___ is enough.|- How much will the trip cost? // - The ___ is two thousand dollars.|{N} gave the client a ___, and she will send the exact price on {D}.|Just give me a ___: is it closer to ten or a hundred?
cut corners|The bridge fell because the builders decided to ___ on safety.|If you ___ now, you'll have to do the job again.|A good restaurant doesn't ___ with its food.|{N} lost her job because she liked to ___.
on the same page|Let's have a meeting to get everyone ___.|My wife and I are ___ about where to live.|{N} explained the plan again so that we would all be ___.|If we're not ___, the client will get two different answers.
get the ball rolling|Let's ___ on the new project this week.|I'll ___ with a question about the budget.|{N} made the first call to ___.|We need someone to ___, and then the others will help.
back to square one|The bank said no, so we're ___.|{N}'s first plan failed, and she had to go ___.|They didn't like any of our ideas. It's ___ for us.|We thought we had found a house, but someone else bought it. We're ___.
swamped|I can't talk now. I'm ___ with emails.|The restaurant gets ___ on {D} nights.|{N} is ___, so ask someone else to help you.|Our office was ___ with calls after the announcement.
a no-brainer|The ticket is free and we love the band. Going is ___.|The second offer was much better, so taking it was ___.|Wearing a helmet is ___.|- Should I take the job? // - It's ___! Say yes!
ASAP|Please reply to this email ___. The client is waiting.|We need a doctor here ___!|{N} wants the report ___, not next week.|Send me the new prices ___, because the meeting starts in ten minutes.
think outside the box|The old ideas don't work. We need to ___.|{N} asks her students to ___.|If you ___, you'll find a new use for this empty building.|Great designers always ___.
cut to the chase|We only have five minutes, so let's ___.|I'll ___: we have no money left.|{N} told a long story before she decided to ___.|Stop talking about the weather and ___!
up in the air|The place for the party is ___. We have {U} options.|{N}'s future at the company is ___ until the merger is over.|Everything is ___ until the boss makes a decision.|We don't know who will get the job. It's still ___.
in the loop|{N} calls me every week to keep me ___.|If you want to stay ___, read the weekly email.|The boss was angry because nobody kept her ___.|Add {N} to the group so that he is ___.
a win-win|The store sells its old clothes and people pay less. It's ___.|A good deal is ___ for the store and the customer.|I teach {N} English and she teaches me Spanish. It's ___!|You need a room and I need help with the rent, so it's ___.
bite the bullet|The car is too old to repair. Let's ___ and buy a new one.|{N} doesn't like speaking in public, but she had to ___.|I didn't want to say I was sorry, but I decided to ___.|It's time to ___ and pay the bill.
ghosted|He never answered my messages again. He ___ me.|{N} thought she had a new client, but he ___ her.|My friend moved to {C} and then ___ me.|The buyer ___ us after we sent him the price.`;
const sale = (t) => new Map(t.split('\n').map((x) => { const [w, ...l] = x.split('|'); return [w, l]; }));
const mas = sale(MAS), con = (m) => new Map([...m].map(([w, l]) => [w, [...l, ...(mas.get(w) || [])]]));
export const escenas = { figuras: con([...sale(LISTA), ...sale(RESTO), ...sale(ORACIONES_MAS)]), slang: con(sale(SLANG)) };

// Una oración para la palabra x: primero las escenas que hace más tiempo no salen y
// nunca una oración idéntica a otra ya vista. usa: { clave: turno }, se guarda.
export function oracion(x, slang, usa) {
  const l = [...new Set([x.frase, ...(escenas[slang ? 'slang' : 'figuras'].get(x.w) || [])])], id = (i) => `${slang ? 's' : 'f'}:${x.w}:${i}`;
  const turno = Math.max(0, ...l.map((_, i) => usa[id(i)] || 0)), menos = Math.min(...l.map((_, i) => usa[id(i)] || 0));
  const i = Q(l.map((_, k) => k).filter((k) => (usa[id(k)] || 0) === menos)); usa[id(i)] = turno + 1;
  return arma(l[i]);
}
