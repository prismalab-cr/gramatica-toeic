// Conversaciones y lecturas cortas para cada tema de palabras. Se arman al momento:
//   {x:uno/dos/tres} elige una opción y {x} la repite. {x!} es una de las que no salieron
//   (para las respuestas falsas). [palabra] es una palabra del tema: ahí van los espacios.
//   C conversación (A: y B:), T texto con su título, ? pregunta | correcta | tres falsas
const GUION = `#A0-0
C
A: Hi, {b}! Welcome to my new [house].
B: Thank you! It is very nice. How many rooms are there?
A: There are {n:three/four/five/six} rooms. This is the kitchen.
B: I like this big [window]. I can see the {v:garden/street/park/river}.
A: Please sit down. Take this [chair].
B: Thanks. I am a little tired today.
? How many rooms are there? | {n} | {n!} | {n!} | {n!}
? What can you see from the window? | The {v} | The {v!} | The {v!} | The {v!}
C
A: Where is my [key]? I can't open the [door].
B: Is it on the {l:table/desk/sofa/kitchen floor}?
A: No, it isn't. What time is it?
B: The [clock] says it is {h:seven/eight/nine/ten}.
A: Oh no! I am late for {w:work/school/the bus/my class}!
B: Look! Your key is under the [bed].
? Where is the key? | Under the bed | On the {l} | In the car | Behind the door
? What time is it? | It is {h}. | It is {h!}. | It is {h!}. | It is {h!}.
C
A: Hello? Is this {b}?
B: Yes, it is. Hi! I have a new [phone].
A: Great! Where are you now?
B: I am at home, in my {r:bedroom/kitchen/garden/bathroom}. I am {g:reading/cooking/cleaning/writing an email}.
A: Can I come to your [house] at {h:two/three/five/six}?
B: Yes! The [door] is open.
? Where is B? | In the {r} | In the {r!} | In the {r!} | At work
? When does A want to come? | At {h} | At {h!} | At {h!} | At {h!}
T My room
I am {N:Ana/Emma/Sara/Mia}. This is my room. It is {t:small/big/new/old}, but I like it. There is a [bed] next to the [window]. My books are on the {l:desk/table/floor/chair}. At night, I close the [door] and read. My [clock] says it is {h:nine/ten/eleven/eight}, so I go to sleep.
? What is next to the window? | The bed | The door | The clock | The phone
? Where are the books? | On the {l} | On the bed | On the {l!} | On the {l!}
? When does {N} go to sleep? | At {h} | At {h!} | At {h!} | At {h!}
T A note for you
Hi, {N:Tom/Leo/Paul/Mark}! I am at {p:work/school/the store/the hospital} now. The [key] is under the {o:chair/box/plant/table} next to the [door]. Please open the [window] in the kitchen because it is hot. Your lunch is on the table. Call my [phone] at {h:one/two/three/four}. See you tonight!
? Where is the key? | Under the {o} | Under the {o!} | In the kitchen | On the bed
? Why must {N} open the window? | It is hot. | It is cold. | It is late. | It is raining.
? When must {N} call? | At {h} | At {h!} | At {h!} | At {h!}
#A0-1
C
A: Good morning! What do you want for breakfast?
B: I want one [egg] and some [bread], please.
A: Do you want [milk] or {j:juice/tea/water} with that?
B: I want [coffee]. I am very {s:tired/cold/sleepy} today.
A: OK. It is {n:five/six/seven/eight} dollars.
B: Here you are. Thank you!
? What does B want to drink? | Coffee | Milk | {j} | Nothing
? How much is it? | {n} dollars | {n!} dollars | {n!} dollars | {n!} dollars
C
A: I am hungry. What is there for dinner?
B: There is [rice] and [fish].
A: I don't like fish. Is there any [bread]?
B: Yes, there is. It is {l:on the table/in the kitchen/in the bag/next to the milk}.
A: Good. I can make {n:two/three/four} sandwiches.
B: And you can eat an [apple] after dinner.
? What doesn't A like? | Fish | Rice | Bread | Apples
? Where is the bread? | {l} | {l!} | {l!} | {l!}
C
A: I am going to the store. What do we need?
B: We need [milk] and {n:two/three/four/five} [apple:apples].
A: Do we have [coffee]?
B: No, we don't. Please buy some.
A: OK. And do you want {o:cheese/chicken/chocolate/oranges}?
B: Yes, please! And buy [water] too.
? How many apples do they need? | {n} | {n!} | {n!} | {n!}
? Where is A going? | To the store | To work | To school | To the park
T Breakfast at home
In my family, we eat breakfast at {h:six/seven/eight/nine}. My father drinks black [coffee]. My mother eats {n:one/two/three} [egg:eggs] with [bread]. My little brother drinks [milk], and I eat an [apple]. On {d:Sundays/Saturdays/Fridays/Mondays}, we eat {o:pancakes/cheese/chocolate/chicken} too. It is my favorite day!
? What does the father drink? | Coffee | Milk | Water | Juice
? When does the family eat breakfast? | At {h} | At {h!} | At {h!} | At {h!}
? What do they eat on {d}? | {o} | {o!} | {o!} | {o!}
T Dinner with friends
{N:Leo/Tom/Omar/David} is cooking dinner for {n:two/three/four/five} friends. He is making [fish] with white [rice]. One friend, {M:Ana/Nina/Kate/Julia}, doesn't eat fish, so there is {o:chicken/soup/cheese/salad} for her. There is cold [water] on the table, and [coffee] after dinner. The friends come at {h:six/seven/eight}. Everybody is happy.
? What is {N} cooking? | Fish and rice | Eggs and bread | Apples | {o}
? Why is there {o}? | {M} doesn't eat fish. | There is no rice. | The fish is cold. | {N} is tired.
? How many friends are coming? | {n} | {n!} | {n!} | {n!}
#A0-2
C
A: How do you go to [school]?
B: I take the [bus]. It comes at {h:six/seven/eight}.
A: Is the school near your house?
B: No, it is next to the [hospital]. And you?
A: I walk with my {f:brother/sister/mother/friend} and my [dog].
B: Your dog goes to school? That is funny!
? How does B go to school? | By bus | By car | By train | On foot
? What is next to the school? | The hospital | The park | The store | The house
C
A: Oh no! My [cat] is up in the [tree]!
B: Is it a {c:black/white/brown/gray} cat?
A: Yes! It is afraid of that big [dog].
B: Don't worry. I have a chair in my [car].
A: Thank you! Please be careful.
B: Here is your cat. What is its name?
A: Its name is {k:Coco/Luna/Milo/Nala}.
? Where is the cat? | In the tree | In the car | Under the chair | In the house
? What color is the cat? | {c} | {c!} | {c!} | {c!}
C
A: Excuse me. Where is the [hospital]?
B: It is on {s:Green/River/Park/Lake} Street, near the [school].
A: Can I walk there?
B: It is far. You can take the number {n:two/four/six/nine} [bus].
A: Thank you. My {f:mother/father/sister/brother} is there today.
B: I'm sorry. Look, here comes the bus!
? What bus goes to the hospital? | Number {n} | Number {n!} | Number {n!} | Number {n!}
? Who is at the hospital? | A's {f} | A's {f!} | A's {f!} | A's teacher
T My street
I live on {s:Green/River/Park/Lake} Street. There is a [school] and a small [hospital]. Every morning, {n:twenty/thirty/forty/fifty} children take the [bus] in front of my house. My neighbor, {N:Mr. Costa/Mr. Lee/Mr. Brown}, washes his [car] on {d:Mondays/Fridays/Saturdays/Sundays}. His [dog] sleeps under the big [tree]. I like my street because it is {q:quiet/beautiful/clean/safe}.
? Where does the dog sleep? | Under the tree | In the car | In the house | On the bus
? When does {N} wash the car? | On {d} | On {d!} | On {d!} | On {d!}
? Why does the writer like the street? | It is {q}. | It is {q!}. | It is new. | It is near the ocean.
T A lost shoe
{N:Mia/Nina/Laura/Julia} can't find her {c:red/blue/black/white} [shoe]. She looks under the bed and in the [car]. She asks her brother, but he doesn't know. It is {h:seven/eight/nine}, and the [bus] is coming. Then she sees the [dog] in the garden. The shoe is in its mouth! {N} laughs and runs to [school] with one wet shoe.
? What can't {N} find? | A shoe | A dog | A car | A book
? What color is it? | {c} | {c!} | {c!} | {c!}
? Who has the shoe? | The dog | Her brother | The cat | The teacher
#A1-0
C
A: Good morning. May I see your [passport] and your [ticket], please?
B: Here they are. I'm going to {c:Boston/Madrid/Lima/Tokyo}.
A: How many pieces of [luggage] do you have?
B: Just {n:one/two/three}. And this small bag with my [camera].
A: Thank you. Your [airplane] leaves at {h:six/seven/eight/nine} from gate {g:four/ten/twelve/twenty}.
B: Great. Is there a place to eat near the gate?
? Where is B going? | To {c} | To {c!} | To {c!} | To {c!}
? When does the airplane leave? | At {h} | At {h!} | At {h!} | At {h!}
C
A: Excuse me, I'm looking for the {p:Park/Ocean/Garden/Star} [hotel].
B: Do you have a [map]?
A: Yes, but it got wet in the rain.
B: Oh, you need an [umbrella] in this city! The hotel is {l:behind the museum/next to the station/near the bridge/across from the bank}.
A: Is it far? My [luggage] is heavy.
B: No, it's only {n:five/ten/fifteen} minutes on foot.
? Where is the hotel? | {l} | {l!} | {l!} | {l!}
? What happened to the map? | It got wet. | A lost it. | It is old. | B has it.
C
A: How was your trip to {c:Paris/Lima/Tokyo/Dublin}?
B: Wonderful! I took {n:two hundred/three hundred/five hundred} photos with my new [camera].
A: Did you stay in a [hotel]?
B: Yes, near the {p:beach/river/station/museum}. But it rained for {d:two/three/four} days.
A: Did you have an [umbrella]?
B: No! I left it on the [airplane].
? Where did B stay? | In a hotel near the {p} | In a hotel near the {p!} | At a friend's house | In a hotel near the {p!}
? Where is B's umbrella? | On the airplane | At the hotel | At home | In the car
T Travel tips
Are you going to {c:Lima/Madrid/Dublin/Chicago} this {s:summer/winter/month}? Check your [passport] one month before you travel. Don't put your [camera] in your big [luggage]; keep it with you. It often rains in the {t:morning/afternoon/evening}, so take an [umbrella]. You can get a free [map] at the airport. Most [hotel:hotels] open the rooms after {h:two/three/four} o'clock.
? What should you keep with you? | Your camera | Your umbrella | Your luggage | Your map
? When does it often rain? | In the {t} | In the {t!} | In the {t!} | At night
? Where can you get a map? | At the airport | At the hotel | At the museum | At the bank
T An email from a friend
Hi, {N:Emma/Kate/Sara/Laura}! I'm writing from my [hotel] in {c:Boston/Toronto/Paris/Tokyo}. The [airplane] was {n:two/three/four} hours late, and they lost my [luggage]! I bought a [ticket] for a boat trip on {d:Monday/Tuesday/Friday/Sunday}, but I have no warm clothes. At least I still have my [passport] and my [camera]. I'll send you some photos soon. {M:Tom/Leo/David/Paul}
? What is {M}'s problem? | His luggage is lost. | His passport is old. | The hotel is full. | His camera is broken.
? What will {M} do on {d}? | Take a boat trip | Fly home | Buy a camera | Visit {N}
? How late was the airplane? | {n} hours | {n!} hours | {n!} hours | One day
#A1-1
C
A: Good morning! I'm {a}. Today is my first day.
B: Welcome! Here is your [badge]. Please wear it every day.
A: Thank you. Where is my desk?
B: It's next to the {l:window/door/kitchen/elevator}. Your [computer] is ready.
A: And where is the [printer]?
B: In room {n:two/four/six/nine}. We have a meeting at {h:ten/eleven/two/three}. It's on your [calendar].
? Where is A's desk? | Next to the {l} | Next to the {l!} | Next to the {l!} | In room {n}
? What must A wear every day? | A badge | A uniform | A hat | Glasses
C
A: Can you help me? The [printer] isn't working.
B: Did you turn it off and on again?
A: Yes, {n:two/three/four} times. I need this letter for {p:Ms. Kim/Mr. Costa/the bank/the manager}.
B: Send it to my [computer]. I can print it upstairs.
A: Thank you! I also need a big [envelope].
B: There are some in my {o:desk/office/bag/car}, next to the [scissors].
? What is A's problem? | The printer doesn't work. | The computer is slow. | The letter is lost. | A has no paper.
? Who is the letter for? | {p} | {p!} | {p!} | {p!}
C
A: Did you see today's [newspaper]?
B: No, I left it in my [briefcase]. Why?
A: There's a story about our {o:company/school/city/street} on page {n:two/three/five/nine}!
B: Really? Let me look. You're right! There's a photo of you.
A: Can I cut it out? I need the [scissors].
B: Sure. Put it in an [envelope] and send it to your {f:mother/father/sister/brother}.
? Where is the newspaper? | In the briefcase | On the desk | In the car | In an envelope
? What is the story about? | Their {o} | Their {o!} | Their {o!} | A trip
T Office rules
Welcome to our office! Please wear your [badge] at all times. Turn off your [computer] before you go home. If the [printer] has no paper, there is more in {l:the closet/room two/the kitchen/the basement}. Write your vacation days on the [calendar] before {d:Monday/Wednesday/Friday}. Do not leave food on your desk. If you have questions, ask {P:Ms. Kim/Mr. Costa/Ms. Lee} on the {f:first/second/third/fourth} floor.
? Where is the paper for the printer? | In {l} | In {l!} | In {l!} | In {l!}
? What should you write on the calendar? | Your vacation days | Your name | Your questions | Your address
? Where is {P}'s office? | On the {f} floor | On the {f!} floor | On the {f!} floor | On the {f!} floor
T A strange day
{N:Omar/Daniel/Peter/Mark} got to the office at {h:seven/eight/nine} and couldn't find his [badge]. The guard called the manager. Then his [computer] was too slow, and the [printer] ate his report! At lunch, he opened his [briefcase] and found his son's {t:toys/homework/shoes/lunch} inside. "This isn't my briefcase!" he said. He looked at the [calendar] and laughed. It was {d:Saturday/Sunday}, and nobody else was at work.
? Who did the guard call? | The manager | The police | {N}'s son | A doctor
? What was in the briefcase? | {t} | {t!} | {t!} | {t!}
? Why was the office empty? | It was {d}. | It was too early. | There was a party. | It was raining.
#A1-2
C
A: What happened to your hand?
B: I cut it with a {k:knife/glass/piece of metal/broken cup}.
A: That looks bad. Let me put a [bandage] on it.
B: Thank you. It hurts a lot.
A: Take this [medicine] every {n:four/six/eight} hours.
B: Should I wear a [glove] when I wash the dishes?
A: Yes, for {d:three/five/seven} days.
? How did B cut the hand? | With a {k} | With a {k!} | With a {k!} | With a {k!}
? What should B wear to wash the dishes? | A glove | A helmet | A bandage | A ring
C
A: Doctor, my {s:son/daughter/husband/wife} feels very hot.
B: Let's use the [thermometer]. It says thirty-{n:eight/nine}.
A: Is that a fever?
B: Yes. Give this [medicine] {t:two/three/four} times a day, with water.
A: When can we come back?
B: On {d:Monday/Tuesday/Thursday/Friday}. Don't worry.
? What is the problem? | A fever | A cut | A broken arm | A cough
? When should they come back? | On {d} | On {d!} | On {d!} | On {d!}
C
A: The light in the {r:kitchen/bathroom/garage/bedroom} isn't working. Can you help me?
B: Sure. Where is the [ladder]?
A: It's behind the {l:door/car/house/sofa}. Do you need the [toolbox]?
B: Yes, please. And hold the ladder. I don't want to fall!
A: Maybe you should wear a [helmet]!
B: Very funny. Put the old light in that [basket].
? Where is the ladder? | Behind the {l} | Behind the {l!} | Behind the {l!} | In the {r}
? What is broken? | A light | A ladder | A door | A window
T Safety first
Do you want to fix something at home? Get your [toolbox] ready before you start. Never stand on a {c:chair/table/box}; use a [ladder]. Ask {w:a friend/a neighbor/someone in your family} to hold it. If you cut wood, wear a [glove] on each hand. Keep a [bandage] and some [medicine] in the {r:kitchen/bathroom/garage}. If the accident is serious, call {n:the hospital/a doctor/for help} right away.
? What should you stand on? | A ladder | A chair | A table | A basket
? Where should you keep the medicine? | In the {r} | In the {r!} | In the toolbox | In the car
? What should you do first? | Get the toolbox ready | Call a doctor | Wear a helmet | Clean the house
T A picnic accident
Last {d:Saturday/Sunday/Friday}, {N:Nina/Julia/Emma/Mia} rode her bicycle to the {p:park/lake/river/beach}. There was a [basket] of {f:fruit/sandwiches/cookies} on the back. A dog ran in front of her, and she fell. Her [helmet] protected her head, but she hurt her {b:arm/leg/knee}. A woman put a [bandage] on it. "Thank you," said {N}. Then she looked at the basket. The dog was eating all her {f}!
? What protected {N}'s head? | A helmet | A basket | A bandage | A hat
? What did {N} hurt? | Her {b} | Her {b!} | Her {b!} | Her head
? What did the dog do? | It ate the {f}. | It hurt the woman. | It took the helmet. | It ran home.
#A2-0
C
A: Hello. I'd like to return this [dress].
B: Do you have the [receipt]?
A: Yes, it's here in my [wallet]. I bought it on {d:Monday/Tuesday/Friday/Saturday}.
B: Is there a problem with it?
A: It's too {t:long/short/small/big}. And the [label] says it can't be washed.
B: I understand. Would you like another size, or your money back?
? Why does A return the dress? | It's too {t}. | It's too {t!}. | It's the wrong color. | It's too expensive.
? What does A have? | The receipt | The bag | A coupon | Another dress
C
A: What are you going to give {n:Ana/Mia/Laura/Sara} for her birthday?
B: I bought a silver [necklace]. It cost {m:thirty/forty/fifty} dollars.
A: What a nice [gift]! Did you wrap it?
B: Not yet. I'll put it in a small [package] with a {c:red/blue/gold/white} ribbon.
A: Don't forget to take off the price [label]!
B: Good idea. I always forget that.
? What did B buy? | A necklace | A dress | A wallet | A watch
? What will B do next? | Wrap the gift | Buy a cake | Return the gift | Call {n}
C
A: Excuse me, is this your [wallet]?
B: Yes! Thank you! Where did you find it?
A: {l:On the bus/Under a chair/Near the door/In front of the bank}. There was a [receipt] with your name on it.
B: I had {m:sixty/eighty/ninety} dollars and an old [coin] from my grandfather.
A: Everything is still there. Look.
B: You're so kind. Let me buy you a {f:coffee/drink/sandwich} as a [gift]!
? Where was the wallet? | {l} | {l!} | {l!} | {l!}
? Who gave B the coin? | B's grandfather | A friend | A | The bank
T Return policy
Are you unhappy with something you bought? You can return it within {n:ten/fifteen/thirty} days. Please bring your [receipt] and keep the [label] on the product. We cannot accept a [dress] or a [necklace] that you have already worn. If you received a [gift] and don't have a receipt, we will give you a store card. To return a [package] by mail, first {w:call us/write to us/visit our website}.
? How long do you have to return a product? | {n} days | {n!} days | {n!} days | One year
? What can you get without a receipt? | A store card | Your money | A new dress | Nothing
? What should you do before you mail a package? | {w} | {w!} | {w!} | Remove the label
T The old coin
When {N:David/Paul/Omar/Leo} was {n:eight/nine/ten/eleven}, his grandmother gave him an old [coin]. He kept it in his [wallet] for {y:twenty/thirty/forty} years. Last week, he showed it to a woman at a {p:museum/bank/market/jewelry store}. "This is worth more than your car!" she said. {N} didn't sell it. Instead, he put it in a small box, wrote his daughter's name on the [label], and gave it to her as a [gift].
? Who gave {N} the coin? | His grandmother | His daughter | A woman at the {p} | His father
? What did the woman say? | The coin is worth a lot. | The coin is not real. | The coin is new. | The car is old.
? What did {N} do with the coin? | He gave it to his daughter. | He sold it. | He lost it. | He bought a car.
#A2-1
C
A: Excuse me, is this [seat] free?
B: Yes, please sit down. Are you going to the island too?
A: Yes, to visit my {f:parents/sister/cousins/friends}. I love taking the [ferry].
B: Me too. Look! We're passing under the [bridge].
A: It's beautiful. How long is the trip?
B: About {n:thirty/forty/fifty} minutes. Then the ship drops its [anchor] near the {p:beach/market/old town}.
? Where are they? | On a ferry | On a bus | On an airplane | On a bridge
? How long is the trip? | {n} minutes | {n!} minutes | {n!} minutes | Two hours
C
A: Hello, I need help! A [truck] hit a car on the [bridge].
B: Is anyone hurt?
A: Yes, the {w:driver/woman/old man} can't move {p:one leg/one arm/his head/her head}.
B: An [ambulance] is on its way. It'll be there in {n:five/seven/ten} minutes.
A: There's [fuel] on the road too.
B: Please stay away from it. We're also sending the police.
? What happened? | A truck hit a car. | A bridge fell. | A car had no fuel. | An ambulance stopped.
? How soon will help arrive? | In {n} minutes | In {n!} minutes | In {n!} minutes | In one hour
C
A: Why did we stop? Is something wrong?
B: We're out of [fuel]. I forgot to check.
A: Again? The gas station is {n:three/four/six} kilometers away!
B: Maybe that [truck] will stop and help us.
A: Look up! A [helicopter]! Is it looking for someone?
B: Not for us. Stay in your [seat]. I'll walk to the {p:gas station/farm/next town}.
? Why did they stop? | They have no fuel. | They hit a truck. | They are lost. | They want to eat.
? What will B do? | Walk to the {p} | Call a helicopter | Wait in the car | Drive home
T Ferry information
The [ferry] to {i:Green/Bird/Stone/Long} Island leaves every {n:thirty/forty/sixty} minutes from the port. Please arrive early to find a good [seat]. Cars may come on board, but each [truck] needs a special ticket. In {w:winter/bad weather/strong wind}, the ferry doesn't run. In that case, use the [bridge] north of the city. In an accident, an [ambulance] or a [helicopter] can reach the island in ten minutes.
? How often does the ferry leave? | Every {n} minutes | Every {n!} minutes | Every {n!} minutes | Once a day
? Who needs a special ticket? | Truck drivers | Children | People with cars | Doctors
? When does the ferry not run? | In {w} | On Sundays | At night | In summer
T A long night
On {d:Friday/Saturday/Sunday} night, heavy snow closed the [bridge] to our town. My {f:sister/wife/neighbor/cousin} was going to have a baby, but the [ambulance] couldn't cross the river. We called a [truck] driver we know, but he had no [fuel]. Finally, a [helicopter] landed on the {p:school yard/soccer field/hospital road}. A nurse gave my {f} a [seat] and held her hand. The baby was born at {h:two/three/four} in the morning.
? Why couldn't the ambulance come? | The bridge was closed. | It had no fuel. | The driver was sick. | It was lost.
? How did they get to the hospital? | By helicopter | By truck | By ferry | On foot
? When was the baby born? | At {h} in the morning | At {h!} in the morning | At noon | At midnight
#A2-2
C
A: The lights went out! I can't see anything.
B: Wait, I have a [flashlight] in my {l:desk/bag/car}.
A: Does it have a [battery]?
B: Yes, I changed it {t:last week/last month/yesterday}. Here we go.
A: Be careful! There's a [hammer] on the floor.
B: Thanks. Now, where's the [lock] for the {p:front/back/garage} door?
? Where is the flashlight? | In B's {l} | In B's {l!} | On the floor | Behind the door
? What is on the floor? | A hammer | A battery | A lock | A bell
C
A: Is the presentation ready?
B: Almost. I'm finishing the [chart] with the sales for {m:March/April/May/June}.
A: Good. Are sales going up?
B: Yes, by {n:ten/fifteen/twenty} percent. The numbers are in the blue [folder].
A: Great. Please put a copy on my [clipboard].
B: Sure. The meeting starts when the [bell] rings, right?
? What is B making? | A chart | A folder | A clipboard | A video
? What happened to sales? | They went up. | They went down. | They stayed the same. | Nobody knows.
C
A: Somebody broke the [lock] on the office door!
B: Oh no! Did they take anything?
A: They took a {o:laptop/camera/printer} and a [folder] with some contracts.
B: I heard the [bell] at {h:nine/ten/eleven} last night, but I didn't open the door.
A: Look, they left a [hammer] here.
B: Don't touch it! I'll call the police.
? What did they take? | A {o} and a folder | A hammer | A bell | A {o!} and some money
? What will B do? | Call the police | Fix the lock | Open the door | Clean the office
T Memo to all staff
Last night, somebody left the back door open. From now on, the last person to leave must check the [lock]. Write your name and the time on the [clipboard] next to the {p:door/elevator/front desk}. A [flashlight] is in the {r:kitchen/first/top} cabinet, and there is a new [battery] in it. Please return each [folder] to its place. If you see a problem, ring the [bell] or call {P:Ms. Kim/Mr. Costa/Mr. Lee}.
? Why did they write this memo? | A door was open. | A lock was broken. | A folder was lost. | A light was on.
? What should you write on the clipboard? | Your name and the time | The number of folders | Your phone number | The date of the meeting
? What is in the flashlight? | A new battery | A key | A note | Nothing
T The first workshop
{N:Kate/Laura/Nina/Ana} always wanted to build things. For her birthday, her {f:father/uncle/brother} gave her a [hammer] and a box of nails. First, she made a small table, but it had only three legs. She drew a [chart] to plan her time and kept her drawings in a [folder]. After {n:six/eight/ten} months, she sold her first chair for {m:fifty/seventy/ninety} dollars. Now there is a [bell] on the door of her shop, and it rings all day.
? What did {N} get for her birthday? | A hammer | A chair | A bell | A shop
? What was wrong with the first table? | It had only three legs. | It was too big. | It was very heavy. | It cost too much.
? What do we know about the shop now? | It has many customers. | It is closed. | It sells bells. | It is for sale.
#B1-0
C
A: Congratulations! I heard you're going to receive an [award].
B: Thank you! I only found out after the [announcement] on {d:Monday/Tuesday/Thursday}.
A: Will they raise your [salary] too?
B: I hope so. We're going to discuss it next {t:week/month}.
A: Can I make a [suggestion]? Ask for {n:ten/twelve/fifteen} percent more.
B: That's a lot, but I'll try. I'll need the director's [signature].
? How did B learn about the award? | From an announcement | From a letter | From A | From the newspaper
? What does A suggest? | Asking for more money | Changing jobs | Refusing the award | Waiting a year
C
A: Have you seen the [agenda] for tomorrow's meeting?
B: Yes, but the time is wrong. We start at {h:nine/ten/two}, not at noon.
A: Oh, I'll fix it. Is the {c:hotel/bank/airline/museum} contract ready?
B: Almost. We've reached an [agreement] on the price, but we need one more [signature].
A: The [deadline] is {d:Wednesday/Thursday/Friday}. Will we make it?
B: If you call the client this afternoon, yes.
? What is wrong with the agenda? | The time | The place | The names | The price
? What is missing from the contract? | A signature | A price | A date | A page
C
A: I have a [suggestion] for the {o:website/app/newsletter}.
B: Great, but we only have {n:two/three/four} days until the [deadline].
A: It's small. We could show the best employee, the one who won the [award].
B: I like it. Let's add it to the [agenda] for the next meeting.
A: And who'll write the [announcement]?
B: You will! It was your idea, after all.
? What does A suggest? | Showing the best employee | Changing the deadline | Closing the {o} | Raising salaries
? Who will write the announcement? | A | B | The manager | The best employee
T A new agreement
After {n:three/five/six} weeks of talks, the workers of {c:Star/Delta/River/North} Airlines reached an [agreement] with the company yesterday. Under the new contract, each [salary] will rise by {p:four/six/eight} percent in {m:January/March/July}. The company will also give an [award] to teams that arrive on time. The [announcement] surprised many travelers, who expected a strike before the [deadline] on Friday. The contract still needs the [signature] of the president.
? What will happen in {m}? | Salaries will rise. | A strike will begin. | The company will close. | Tickets will cost less.
? Why were travelers surprised? | They expected a strike. | They lost their tickets. | The planes were late. | The president resigned.
? What does the contract still need? | A signature | A date | A lawyer | A translation
T Message from the director
Dear team, thank you for every [suggestion] you sent us this month. We read all {n:sixty/eighty/ninety} of them. The best one came from {N:Ana Costa/Emma Lee/Kate Brown}, who asked us to end meetings after {m:thirty/forty} minutes. From {d:Monday/Tuesday/Wednesday}, every meeting must have a written [agenda], and nobody may add new topics. {N} will receive an [award] and a free day. The [deadline] for next month's ideas is the {t:tenth/twentieth/fifteenth}.
? What did {N} suggest? | Shorter meetings | Fewer meetings | Higher salaries | A free day
? What must every meeting have? | An agenda | A director | A guest | An award
? What will {N} receive? | An award and a free day | A higher salary | A new office | {n} dollars
#B1-1
C
A: The [shipment] from {c:Lima/Boston/Toronto} hasn't arrived yet.
B: I know. The [crane] at the port broke down on {d:Monday/Tuesday/Sunday}.
A: But the [factory] needs those parts today!
B: I've already asked for a truck. It should be here by {h:three/four/five}.
A: And the safety [equipment]? Was it in the same shipment?
B: No, it came last week. It's in the storage room.
? Why is the shipment late? | The crane broke down. | The truck had an accident. | The factory closed. | Nobody ordered it.
? What arrived last week? | The safety equipment | The parts | The crane | A truck
C
A: Welcome to our [factory]. Please put on this safety [equipment].
B: Thanks. What does that yellow [warning] mean?
A: It means that the floor is {w:wet/hot/dangerous}. Be careful.
B: How many people work here?
A: About {n:two hundred/three hundred/five hundred}. And we use only paper from our [recycling] program.
B: That's impressive. And who operates that [crane]?
? What is the warning about? | The floor | The crane | The paper | The noise
? What is special about the paper? | It is recycled. | It is expensive. | It is yellow. | It is imported.
C
A: How is this year's [crop]?
B: Better than last year. We've had enough {w:rain/sun/water}.
A: Good! And the new building?
B: They delivered {n:two/three/five} thousand [brick:bricks] yesterday. We're building a place for the [equipment].
A: Aren't you worried about the storm [warning]?
B: A little. We're going to collect the [crop] before {d:Friday/Saturday/Thursday}.
? What was delivered yesterday? | Bricks | Equipment | Rain | Food
? What will they do before {d}? | Collect the crop | Finish the building | Buy equipment | Sell the farm
T Jobs in the new factory
A new [factory] will open near {c:Boston/Madrid/Dublin/Lima} next {m:spring/summer/fall}. It will turn old plastic into [brick:bricks] for houses. "We'll use materials from the city's [recycling] centers," said the owner. The first [shipment] of machines is already on its way, and a [crane] is lifting the roof into place. The company will hire {n:eighty/ninety/two hundred} people. Workers will receive training and all the safety [equipment] they need.
? What will the factory make? | Bricks | Plastic bottles | Machines | Roofs
? Where will the materials come from? | Recycling centers | Other countries | Farms | The port
? What will new workers receive? | Training | A house | A car | A machine
T Storm in the north
Farmers in the north lost {p:half/a third/most} of their [crop] in last {d:Sunday/Tuesday/Friday}'s storm. Radio stations gave a [warning] {n:two/three/five} hours before, but it was too late to protect the fields. Strong winds also threw a [crane] onto a [factory] roof. Luckily, nobody was inside. Some farm [equipment] was found a kilometer away. The government has promised to send a [shipment] of food and water this week.
? What happened to the farmers? | They lost part of their crop. | They lost their homes. | They sold their equipment. | They closed the factory.
? Why was nobody hurt in the factory? | It was empty. | It had a strong roof. | There was no wind. | The crane was small.
? What will the government send? | Food and water | Money | New cranes | Soldiers
#B1-2
C
A: Good evening. I have a [reservation] under the name {n:Kim/Costa/Brown/Lee}.
B: Let me see. A table for {p:two/three/four/six}?
A: That's right. We're going to a [performance] at {h:eight/nine}, so we don't have much time.
B: No problem. Would you like a [beverage] while you look at the menu?
A: Just water, please. Is there a pharmacy nearby? I have a [prescription] to pick up.
B: Yes, there's one across the street.
? Why are they in a hurry? | They're going to a performance. | They have a flight. | The restaurant is closing. | A feels sick.
? What does A need from the pharmacy? | Medicine | Water | A ticket | A map
C
A: What did the doctor say about the tests from the [laboratory]?
B: Everything is fine. She gave me a [prescription] for some {p:pills/vitamins/cream}.
A: I was worried when you went to the [emergency] room!
B: It was only {w:the heat/bad food/stress}. Are we still going to the [exhibition]?
A: Of course. I've got tickets for {d:Saturday/Sunday/Friday}.
B: Great. I'll make a [reservation] for dinner too.
? What was wrong with B? | It was only {w}. | A broken leg | An allergy | A serious illness
? What will they do on {d}? | Visit an exhibition | See the doctor | Go to the laboratory | Cook dinner
C
A: How was the [performance] last night?
B: The actors were great, but there was an [emergency] during the second part.
A: What happened?
B: A man in the [audience] fainted. {w:A nurse/A doctor/An actor} helped him.
A: Is he all right?
B: Yes. They gave him a cold [beverage], and the show continued after {n:ten/fifteen/twenty} minutes.
? Who had a problem? | A man in the audience | An actor | The director | B
? What happened after {n} minutes? | The show continued. | The theater closed. | The police came. | Everybody left.
T A night at the museum
The City Museum invites you to its new [exhibition], "{t:Life Under the Sea/The First Cities/Faces of the World}." It opens on {d:Friday/Saturday/Thursday} at {h:six/seven/eight} with a live [performance] by local musicians. Every guest will receive a free [beverage]. The [audience] will also be able to meet the artists. Places are limited, so please make a [reservation] on our website. In an [emergency], follow the green signs to the exit.
? What will musicians do on {d}? | Play live | Sell drinks | Draw pictures | Close the museum
? Why should you make a reservation? | There are few places. | It's free. | It's far away. | The website is new.
? What is free? | A beverage | A painting | A meal | A book
T From the laboratory
For {n:two/three/five} years, {N:Dr. Kim/Dr. Costa/Dr. Lee} studied sleep in a small [laboratory]. The results surprised everyone. People who drank a warm [beverage] and turned off their phones slept {m:forty/fifty/sixty} minutes more than the others. "Many patients ask me for a [prescription]," said {N}, "but good habits often work better than pills." The doctor will present the results to an [audience] of nurses in {c:Chicago/Madrid/Toronto}. After a serious [emergency], of course, medicine may still be necessary.
? What helped people sleep more? | A warm drink and no phone | A new pill | A bigger bed | Exercise
? What does {N} say about pills? | Good habits often work better. | Everyone needs them. | They are too cheap. | They are dangerous.
? Who will listen to {N} in {c}? | Nurses | Patients | Students | Actors
#B2-0
C
A: I'm calling about an [invoice] we received on {d:Monday/Tuesday/Thursday}. The total is wrong.
B: I'm sorry to hear that. Could you tell me what the problem is?
A: You charged us for {n:twenty/thirty/forty} chairs, but we only ordered ten.
B: You're right. I'll send you a [refund] by the end of the week.
A: Thank you. We're trying to reach our [savings] [target] this year.
B: I understand. I'll correct the invoice immediately.
? What is wrong with the invoice? | It charges for too many chairs. | It has the wrong address. | It arrived late. | It isn't signed.
? What will B send? | A refund | Ten chairs | A new catalog | A contract
C
A: Have you looked at the results? There's been a [decline] in sales.
B: Yes, but only in {r:Europe/Asia/the south}. In other regions we've seen strong [growth].
A: Will we still reach our [target]?
B: If we do, it'll be thanks to our [investment] in {o:online sales/training/advertising}.
A: The directors are also worried about the [lawsuit].
B: The lawyers expect to settle it before {m:March/June/October}.
? Where did sales fall? | In {r} | In {r!} | Everywhere | In {r!}
? What do the lawyers expect? | To settle the lawsuit soon | To lose the lawsuit | To raise prices | To close an office
C
A: I'd like to use my [savings] to buy {o:an apartment/a small café/some land}.
B: That could be a good [investment], but don't spend everything.
A: Prices have gone up {n:eight/ten/twelve} percent this year. That [growth] won't stop.
B: Be careful. After every boom, there's a [decline].
A: So what's your advice?
B: Set a [target], wait {m:six/nine} months, and keep some money for emergencies.
? What does A want to buy? | {o} | {o!} | {o!} | A car
? What is B's opinion? | A should be careful. | A should buy now. | Prices will never fall. | Savings are useless.
T Quarterly report
The company reported [growth] of {n:nine/twelve/fifteen} percent this quarter, above its [target] for the third time. Much of the increase came from an earlier [investment] in {o:solar energy/mobile apps/home delivery}. However, there was a [decline] in store sales, and {s:four/six/seven} shops will close by the end of the year. The company also paid two million dollars to end a [lawsuit] with a former supplier who had never received payment for an [invoice].
? Why did the company grow? | Because of an earlier investment | Because it opened new shops | Because prices fell | Because it won a lawsuit
? What will happen to some shops? | They will close. | They will move. | They will get bigger. | They will sell energy.
? Why did the supplier go to court? | He wasn't paid. | He lost his job. | He sold bad products. | He wanted a shop.
T A letter to a customer
Dear {N:Ms. Kim/Ms. Brown/Ms. Costa}, thank you for writing to us about [invoice] number {n:forty/fifty/seventy}. You were charged twice for the same {o:printer/desk/lamp}, and we apologize for the mistake. Your [refund] will appear in your account within {d:three/five/seven} days. To thank you for your patience, we're also giving you a ten percent discount, so you can add something to your [savings]. We hope this won't become a [lawsuit]! If you have any questions, please call me directly.
? What was the mistake? | She was charged twice. | She got the wrong {o}. | The {o} was broken. | The invoice was lost.
? When will she get the money? | Within {d} days | Within {d!} days | Next month | Today
? What else will she receive? | A discount | A free {o} | A visit | A new account
#B2-1
C
A: Why hasn't the order left the [warehouse]?
B: We're missing one [component] for the {o:engines/pumps/elevators}.
A: But the [inventory] says we have {n:forty/sixty/ninety}.
B: That's wrong. Someone didn't follow the [procedure] and never updated the system.
A: [headquarters:Headquarters] won't be happy about this.
B: I know. I'll count everything again before {h:noon/four/five}.
? Why is the order delayed? | A part is missing. | The truck is late. | The customer canceled it. | The warehouse is closed.
? What will B do? | Count everything again | Call the customer | Order a truck | Visit headquarters
C
A: This medicine is past its [expiration] date.
B: Are you sure? It came from the [warehouse] {t:last week/on Monday/yesterday}.
A: Look at the box. We need a better [procedure] to check these things.
B: You're right. The biggest [obstacle] is that we do it all by hand.
A: A scanner could update the [inventory] automatically.
B: Good idea. I'll ask [headquarters] for {n:two/three/four} of them.
? What is wrong with the medicine? | It's too old. | It's too expensive. | The box is open. | It's the wrong one.
? What will B ask for? | Scanners | More medicine | A new warehouse | More workers
C
A: Congratulations! Here's your safety [certificate].
B: Thank you. The exam was harder than I expected.
A: What was the main [obstacle]?
B: The part about the emergency [procedure]. It has {n:nine/twelve/fifteen} steps!
A: Well, now you can work at our [headquarters] in {c:Chicago/Dublin/Toronto}.
B: Great. When does the certificate reach its [expiration] date?
A: In {y:two/three/five} years.
? What did B receive? | A certificate | An award | A job offer | A refund
? What was difficult for B? | The emergency procedure | Finding the office | Writing the exam in English | The trip
T Moving day
Our company is moving its [headquarters] to {c:Boston/Madrid/Toronto} on {d:March/May/October} first. The old building will become a [warehouse]. Before the move, each department must make an [inventory] of its furniture. Please follow the packing [procedure] on our website and label every box. The main [obstacle] will be time: we have only {n:three/four/five} days. The team that finishes first will receive a [certificate] and a free lunch.
? What will happen to the old building? | It will become a warehouse. | It will be sold. | It will be painted. | It will become a school.
? What must each department do? | List its furniture | Find a new office | Buy boxes | Hire a driver
? What could be a problem? | There is little time. | There are no boxes. | The building is small. | Nobody wants to move.
T Product recall
{b:Delta/Nova/Prime} is asking customers to return its {o:heaters/fans/toasters} made before {m:April/June/August}. Tests at the company's [headquarters] showed that one [component] can get too hot. No one has been hurt so far. To return the product, follow the [procedure] on the box; you don't need a [certificate] or a receipt. Stores have already removed it from their [inventory]. The offer has no [expiration] date, and the company will pay for the shipping.
? Why should customers return the product? | A part can get too hot. | It's too noisy. | It's too old to use. | It was sold without a box.
? What do customers need to show? | Nothing | A receipt | A certificate | A photo
? Who pays for the shipping? | The company | The customer | The store | Nobody
#B2-2
C
A: Here is your [itinerary]. You'll spend {n:two/three/four} nights in {c:Lima/Paris/Tokyo}.
B: Is the [accommodation] near the center?
A: Yes, it's a five-minute walk. There are photos in this [brochure].
B: It looks lovely. Do we need to rent a [vehicle]?
A: No, a bus takes every [passenger] from the airport to the hotel.
B: Perfect. I'll have more time to look for a [souvenir].
? Where is the hotel? | Near the center | Near the airport | Outside the city | On the beach
? How will B get to the hotel? | By bus | By taxi | In a rented car | On foot
C
A: We've received some [feedback] from the guests in room {n:twelve/twenty/thirty}.
B: Is it good or bad?
A: Mixed. They loved the [accommodation], but one [appliance] in the kitchen didn't work.
B: Which one? The {o:dishwasher/oven/refrigerator}?
A: That's right. They also said that the [brochure] shows an old photo of the pool.
B: OK. I'll have the {o} repaired, and we'll print new brochures.
? What didn't work? | The {o} | The {o!} | The {o!} | The pool
? What is wrong with the brochure? | A photo is old. | The price is wrong. | It has no map. | It's too long.
C
A: Excuse me, a [passenger] left this on the bus.
B: Let me see. It looks like a [souvenir] from {c:Madrid/Dublin/Boston}.
A: There's an [itinerary] in the bag too. The next stop is the {p:Grand Hotel/airport/museum}.
B: Then we can still catch them! Is there a [vehicle] outside?
A: Yes, my van. Let's go.
B: I'm sure we'll get excellent [feedback] for this!
? What did the passenger leave? | A bag with a souvenir | A passport | A phone | A van
? How do they know where to go? | From the itinerary | From the driver | From a phone call | From the souvenir
T Green Valley Tours
Our new [itinerary] takes you through {n:three/four/six} villages in {d:five/seven/eight} days. You'll travel in a comfortable electric [vehicle], with no more than {p:ten/twelve/fourteen} people in each group. The price includes breakfast and [accommodation] with local families. Each [passenger] may bring one suitcase. According to the [feedback] of last year's visitors, the best part was cooking with the families. Ask for our free [brochure], or book online before {m:May/June/July} to save ten percent.
? Where will travelers sleep? | With local families | In hotels | In the vehicle | In tents
? What did last year's visitors like most? | Cooking with the families | The electric vehicle | The low price | The brochure
? How can you save money? | By booking early | By bringing one suitcase | By traveling alone | By cooking
T The broken appliance
When I rented an apartment in {c:Lima/Dublin/Toronto} last {m:May/July/October}, the [accommodation] looked perfect in the [brochure]. In reality, every [appliance] was at least {n:twenty/thirty} years old. The oven made more noise than a [vehicle] on the highway! I sent the owner my [feedback], expecting an angry answer. Instead, she arrived with a new oven and a small [souvenir] of the city. I've gone back every year since then.
? What was wrong with the apartment? | The appliances were old. | It was far away. | It was too expensive. | It was very small.
? How did the owner react? | She solved the problem. | She got angry. | She never answered. | She raised the rent.
? How does the writer feel now? | Happy with the owner | Afraid to travel | Angry about the oven | Sorry for the city
#C1-0
C
A: The board has approved the [merger] with {c:Nova/Delta/Prime}.
B: Finally! After last year's [setback], I thought it would never happen.
A: Our patents gave us a lot of [leverage] in the talks.
B: And what about the staff? [turnover:Turnover] is already high.
A: We're offering an [incentive]: a bonus for everyone who stays {n:two/three} years.
B: Good. This deal is going to be under close [scrutiny] from the press.
? What helped the company in the talks? | Its patents | Its size | The press | The bonus
? How will they keep employees? | With a bonus | With shorter hours | With new offices | With training
C
A: I've got news from the lab. We've had a [breakthrough]!
B: Really? After {n:six/eight/nine} years of tests?
A: Yes. The battery lasts {m:three/four/five} times longer than before.
B: This is a huge [milestone]. When can we announce it?
A: Not yet. The results must survive the [scrutiny] of other scientists.
B: True. Another [setback] now would cost us our investors.
? What is the breakthrough about? | A battery | A medicine | A car | A telephone
? Why can't they announce it yet? | Others must check the results. | The investors said no. | The tests failed. | The lab is closed.
C
A: Why do you think [turnover] is so high in the {d:sales/design/support} department?
B: People work late and see no [incentive] to stay.
A: Couldn't we raise salaries?
B: Not before the [merger]. But we could celebrate each [milestone] with extra days off.
A: That might work. And it would give us some [leverage] with the union.
B: Exactly. I'll prepare a proposal by {w:Monday/Thursday/the tenth}.
? Why do people leave? | They work late without reward. | The office is far away. | They dislike the manager. | Their contracts end.
? What does B propose? | Extra days off | Higher salaries | A new union | Fewer employees
T A merger under the microscope
When {a:Nova/Orion/Atlas} and {b:Delta/Prime/Vertex} announced their [merger] last {m:March/June/October}, analysts called it a [milestone] for the industry. {n:Six/Eight/Nine} months later, the picture is less clear. Staff [turnover] has doubled, and a computer failure proved to be an expensive [setback]. Regulators have also placed the new company under [scrutiny]. Nevertheless, its size gives it considerable [leverage] over suppliers, and most investors remain patient.
? How did analysts first react? | They praised the merger. | They ignored it. | They predicted failure. | They asked for an investigation.
? What advantage does the new company have? | Power over its suppliers | Loyal employees | Better computers | Lower taxes
? What does the text suggest about investors? | They are willing to wait. | They have sold their shares. | They want new managers. | They are angry.
T The accidental discovery
Many a scientific [breakthrough] begins with a mistake. In {y:the nineties/the seventies/the eighties}, {N:Dr. Lee/Dr. Brown/Dr. Costa} left a sample out of the refrigerator for {n:nine/twelve/twenty} days. What looked like a [setback] turned out to be a new material, stronger than steel. The university offered every researcher a financial [incentive] to continue the work, and the patent later gave it [leverage] with large manufacturers. The first product, sold two years later, was a [milestone] that nobody had planned.
? What was {N}'s mistake? | Leaving a sample out | Breaking a machine | Losing the patent | Leaving the university
? What was special about the material? | Its strength | Its color | Its low price | Its smell
? What is the main idea of the text? | Mistakes can lead to discoveries. | Scientists should be careful. | Patents are too expensive. | Steel is a strong material.
#C1-1
C
A: The roof of my apartment is leaking again. I'm the [tenant] in number {n:nine/twelve/thirty}.
B: I'm sorry. The repair is covered by the [warranty], so I'll call the builder.
A: Water has already ruined my {o:sofa/computer/carpet}. Who accepts [liability] for that?
B: The owner's insurance should. Send me the receipt for your [reimbursement].
A: How long will it take?
B: To stay in [compliance] with the law, we must answer within {d:ten/fifteen/twenty} days.
? What was damaged? | A's {o} | A's {o!} | The warranty | The kitchen
? What does A need to send? | A receipt | A photo of the roof | A new contract | The rent
C
A: Is it true that our [subsidiary] in {c:Lima/Madrid/Dublin} may face [bankruptcy]?
B: I'm afraid so. It produced a huge [surplus] and couldn't sell it.
A: Could the parent company be held responsible?
B: Our [liability] is limited, but we'd lose about {n:six/eight/nine} million dollars.
A: What are the options?
B: We could sell the building to the current [tenant] and pay the debts.
? Why is the subsidiary in trouble? | It produced too much. | It lost a lawsuit. | It moved its office. | Its manager resigned.
? What could they sell? | The building | The surplus | The parent company | The debts
C
A: I'd like [reimbursement] for this {o:printer/projector/scanner}. It broke after a month.
B: It's still under [warranty], so we can repair it for free.
A: I've already had it repaired {n:two/three} times.
B: In that case, the law requires us to replace it. We take [compliance] seriously.
A: Do you have the same model?
B: Actually, we have a [surplus] of a newer one. You can take it today.
? What does A want at first? | Money back | A repair | A newer model | A discount
? What does B finally offer? | A newer model | A third repair | A longer warranty | A partial refund
T Notice to tenants
Following the [bankruptcy] of the previous owner, {c:Star/River/Stone} Properties is now responsible for this building. Every [tenant] must sign a new contract before {m:March/June/September} first. Rents will not change for {n:six/nine/twelve} months. The elevator, whose [warranty] had expired, will be replaced to ensure [compliance] with safety rules. If you paid for urgent repairs yourself, you may request [reimbursement] by sending the original receipts. The company accepts no [liability] for objects left in the hallways.
? Why is there a new owner? | The previous one went bankrupt. | The building was too old. | The tenants complained. | The elevator broke.
? Who can request reimbursement? | People who paid for repairs | Everyone who signs | New tenants only | The previous owner
? What should tenants avoid? | Leaving things in the hallways | Using the elevator | Paying rent early | Calling the company
T Too much of a good thing
A [surplus] is not always good news. When {c:Nova/Orion/Prime} opened a [subsidiary] in {p:Asia/Europe/South America}, it planned to sell {n:ninety/sixty/eighty} thousand heaters a year. Then came the warmest winter in history. To avoid [bankruptcy], the managers rented half of their warehouse to a [tenant] and extended the [warranty] on every heater to ten years. Customers noticed. Sales recovered, and what had seemed a disaster became an example taught in business schools.
? What caused the surplus? | A warm winter | A bad product | A lawsuit | High prices
? How did the managers attract customers? | With a longer warranty | With lower prices | With free heaters | With a new factory
? What does the text show? | Good decisions can save a company. | Heaters are a bad business. | Winters are getting colder. | Warehouses are cheap.
#C1-2
C
A: Have you finished the [draft] of the contract for the [venue]?
B: Yes, but there's no [consensus] about the date.
A: The {p:singer/speaker/director} can only come on {d:Friday/Saturday/the ninth}.
B: Then let's ask someone with legal [expertise] to check the cancellation clause.
A: Good point. The power [outage] last year cost us {n:thirty/sixty/ninety} thousand dollars.
B: And it nearly led to the manager's [resignation].
? What hasn't been decided? | The date | The price | The venue | The speaker
? What happened last year? | The power failed. | The speaker resigned. | The contract was lost. | The venue closed.
C
A: I've just read the president's letter of [resignation].
B: So it's official. Who has the [expertise] to replace her?
A: The board hasn't reached a [consensus], but {N:Emma Lee/Laura Costa/Kate Brown} has the [endorsement] of the founders.
B: How will the [workforce] react?
A: They like her. She worked in the factory for {n:nine/eleven/twelve} years.
B: Then please prepare a [draft] of the announcement.
? Who supports {N}? | The founders | The former president | The press | The competitors
? Why do employees like {N}? | She worked in the factory. | She raised salaries. | She founded the company. | She is a lawyer.
C
A: The [outage] lasted {n:three/five/six} hours. Half of the [workforce] had to go home.
B: What caused it?
A: Nobody knows yet. The engineers with the most [expertise] are checking the system.
B: Customers are complaining online. We could lose the [endorsement] of {c:the city/our main partner/the sports federation}.
A: I've written a [draft] of an apology. Could you read it?
B: Of course. Let's find a [consensus] with the legal team first.
? What was the effect of the outage? | Many employees went home. | The engineers resigned. | The office moved. | Customers got a refund.
? What has A written? | An apology | A contract | A resignation | A complaint
T The right place
Choosing the [venue] for an international conference is rarely simple. For this year's event, the committee needed {n:four/five/seven} meetings to reach a [consensus]. {c:Lima/Dublin/Toronto} had the [endorsement] of the main sponsor, while others preferred {k:Madrid/Chicago/Tokyo}. An early [draft] of the budget settled the matter: {c} was {p:twenty/thirty/forty} percent cheaper. The only risk was a possible power [outage], so the organizers hired a local company with [expertise] in emergency generators.
? What finally decided the question? | The cost | The weather | The sponsor | The number of guests
? Why did they hire a local company? | To be ready for a power failure | To write the budget | To choose the venue | To advertise the event
? What does the text say about the decision? | It took several meetings. | It was made by one person. | It surprised nobody. | It was changed later.
T An aging workforce
In many countries, a third of the [workforce] will retire within {n:ten/fifteen} years. Each [resignation] takes with it decades of [expertise] that no manual can replace. Some companies now pair every new employee with an older one for {m:six/nine/twelve} months. {N:Mr. Costa/Mr. Lee/Mr. Brown}, who spent {y:thirty/forty} years repairing trains, writes each lesson as a [draft] and lets his students correct it. The idea has won the [endorsement] of unions, and there is growing [consensus] that it should be required by law.
? What problem does the text describe? | Knowledge is lost when people retire. | Young people don't want to work. | Manuals are too expensive. | Trains are getting old.
? What do some companies do? | Pair new and older employees | Close their training centers | Hire only young workers | Write longer manuals
? What do unions think of the idea? | They support it. | They reject it. | They have not decided. | They want to change it.`;

const Q = (a) => a[Math.floor(Math.random() * a.length)];
const may = (t) => t.replace(/^\W*\w/, (c) => c.toUpperCase());
export const guiones = {}; // { 'A0-0': { C: [...], T: [...] } }: cada uno con sus líneas sin armar
let suyo, g;
for (const l of GUION.split('\n')) {
  if (l[0] === '#') { suyo = guiones[l.slice(1)] = { C: [], T: [] }; continue; }
  if (l === 'C') { g = { id: `C${suyo.C.length}`, lineas: [], pide: [] }; suyo.C.push(g); continue; }
  if (/^T /.test(l)) { g = { id: `T${suyo.T.length}`, titulo: l.slice(2), lineas: [], pide: [] }; suyo.T.push(g); continue; }
  if (l[0] === '?') g.pide.push(l.slice(2).split(' | ')); else g.lineas.push(l);
}
// Arma un guion: elige las piezas y devuelve { titulo, lineas: [[quién, texto con [palabra]]], pide }.
//  nombres: los de A y B. En las lecturas, quién es ''.
export function armaGuion(x, nombres = []) {
  // En las preguntas, A y B son quienes hablan. Al inicio de una opción, "A badge" es el artículo.
  const [a, b] = nombres, conNombre = (t, todas) => (!a || x.titulo ? t : t.replace(/\bB\b/g, b).replace(todas ? /\bA\b/g : /\bA(?='s\b|$| (?:lost|has|should)\b)/g, a));
  const v = { a: nombres[0], b: nombres[1] }, l = {};
  const llena = (t) => t.replace(/\{(\w)(?::([^}]*))?\}/g, (_, k, ops) => { if (ops) { l[k] = ops.split('/'); v[k] = Q(l[k]); } return v[k]; });
  const lineas = x.lineas.map((t) => { const m = t.match(/^([AB]): (.*)$/); return m ? [m[1], llena(m[2])] : ['', llena(t)]; });
  const pide = x.pide.map(([p, ...ops]) => {
    const sobran = {}, listas = ops.map((o) => may(llena(o.replace(/\{(\w)!\}/g, (_, k) => { sobran[k] ||= l[k].filter((y) => y !== v[k]).sort(() => Math.random() - 0.5); return sobran[k].pop() || '\0'; }))));
    return { pide: conNombre(llena(p), true), buena: conNombre(listas[0]), malas: [...new Set(listas.slice(1))].filter((o) => !o.includes('\0') && o !== listas[0]).map((o) => conNombre(o)) };
  });
  return { id: x.id, titulo: x.titulo && llena(x.titulo), lineas, pide };
}
