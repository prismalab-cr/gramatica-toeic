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
milk|{N} puts ___ in the coffee.|This ___ comes from the cows on my uncle's farm.|{P} drinks a glass of white ___ at night.|The baby is hungry and drinks some warm ___.
egg|{N} has one boiled ___ for breakfast.|To make this cake, you need one ___ and some sugar.|{P} breaks an ___ into the hot pan.|There is a small bird inside that ___.
apple|{N} eats a green ___ after lunch.|An ___ is a fruit that can be red or green.|{P} puts an ___ in the lunch bag. It is good fruit.|This fruit juice comes from one big ___.
coffee|{P} can't wake up without a cup of black ___.|Do you want sugar in your ___?|{N} drinks ___ at work, but tea at home.|This cup of ___ is too hot and too strong.
rice|{N} cooks white ___ with chicken.|In Japan, people often eat a bowl of ___.|{P} buys a big bag of white ___.|Would you like ___ and beans with your chicken?
fish|{P} caught a big ___ in the river.|{N} has one orange ___ in a glass tank.|We ate fresh ___ near the ocean {T}.|A ___ can't live out of the water.
water|{N} is thirsty and drinks a glass of cold ___.|There is a lot of ___ in the ocean.|{P} washes the car with soap and ___.|Drink ___ when you run. It is hot today.
car|{P} drives a small red ___.|{N} parks the ___ in front of the house.|We went to {C} by ___ because my father likes to drive.|There are {U} people in the ___, and {N} is driving.
bus|{N} waits for the ___ at the bus stop.|The number {U} ___ goes to the city center.|{P} takes the ___ to work with forty other people.|The ___ driver asked {N} for a ticket.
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
helmet|{N} always wears a ___ when she rides her bicycle.|The ___ protected {P}'s head in the accident.|You can't ride a motorcycle without a ___ on your head.|All visitors to the building site must put on a hard ___.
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
growth|The company opened {U} new stores and reported strong ___.|The rapid ___ of the city means more houses and more traffic.|Our ___ this year is excellent: sales have doubled.|After a slow start, the business saw a ___ of twenty percent.|{N} showed a report with the ___ in sales this year.|The ___ of our online store was slow last year.|The manager expects ___ of five percent next year.|New products explain most of the company's ___.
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
liability|The company denied ___ for the accident.|Drivers need insurance that covers ___ for damage to other people.|{N} signed a form that frees the gym from ___ if she gets hurt.|The court decided that the builder had ___ for the broken roof.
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
const sale = (t) => new Map(t.split('\n').map((x) => { const [w, ...l] = x.split('|'); return [w, l]; }));
export const escenas = { figuras: new Map([...sale(LISTA), ...sale(RESTO)]), slang: sale(SLANG) };

// Una oración para la palabra x: primero las escenas que hace más tiempo no salen y
// nunca una oración idéntica a otra ya vista. usa: { clave: turno }, se guarda.
export function oracion(x, slang, usa) {
  const l = [x.frase, ...(escenas[slang ? 'slang' : 'figuras'].get(x.w) || [])], id = (i) => `${slang ? 's' : 'f'}:${x.w}:${i}`;
  const turno = Math.max(0, ...l.map((_, i) => usa[id(i)] || 0)), menos = Math.min(...l.map((_, i) => usa[id(i)] || 0));
  const i = Q(l.map((_, k) => k).filter((k) => (usa[id(k)] || 0) === menos)); usa[id(i)] = turno + 1;
  return arma(l[i]);
}
