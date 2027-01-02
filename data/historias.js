import { GUION_MAS } from './historias-mas.js';

// Conversaciones y lecturas cortas para cada tema de palabras. Se arman al momento:
//   {x:uno/dos/tres} elige una opción y {x} la repite. {x!} es una de las que no salieron
//   (para las respuestas falsas). {y~x:a/b/c} va con {x}: si salió el segundo de {x}, sale el
//   segundo de {y}, para que dos datos que dependen uno del otro cuadren siempre. [palabra] es una palabra del tema: ahí van los espacios.
//   C conversación (A: y B:), T texto con su título, ? pregunta | correcta | tres falsas
// Cada guion cuenta una sola cosa de principio a fin: qué pasa, por qué y cómo termina. Lleva 3
// preguntas en el orden del texto y 4 respuestas, como las partes 3 y 7 del TOEIC.
const GUION = `#A0-0
C
A: Hi, {b}! Welcome to my new [house].
B: Thank you! It is very nice. How many rooms are there?
A: There are {n:three/four/five/six} rooms. This is the kitchen.
B: I like this big [window]. I can see the {v:garden/street/park/river}.
A: Please sit down. Take this [chair].
B: Thanks. I am a little tired today.
? How many rooms are there? | {n} | {n!} | {n!} | {n!}
? What can B see from the window? | The {v} | The {v!} | The {v!} | The {v!}
? Why does A give B a chair? | B is tired. | B is cold. | B is hungry. | B is late.
C
A: Where is my [key]? I can't open the [door].
B: Is it on the {l:table/desk/sofa/kitchen floor}?
A: No, it isn't. What time is it?
B: The [clock] says it is {h:seven/eight/nine/ten}.
A: Oh no! I am late for {w:work/school/the bus/my class}!
B: Look! Your key is under the [bed].
? What is A's problem? | The key is lost. | The clock is old. | The door is open. | The bed is small.
? What time is it? | It is {h}. | It is {h!}. | It is {h!}. | It is {h!}.
? Where is the key? | Under the bed | On the {l} | In the car | Behind the door
C
A: Hello, {b}? Are you at home?
B: Yes, I am. I am in the {r:bedroom/kitchen/garden/bathroom}. I am {g~r:cleaning the window/making lunch/reading in my chair/washing my hands}.
A: I am in front of your [house], but nobody opens the [door].
B: I'm sorry! I can't hear the door from here.
A: It is {t:cold/hot/late} out here, but that's OK. I have my [phone], so I can call you.
B: Wait there, please. The [key] is on the {m:table/desk/chair}. I am coming!
? Where is B? | In the {r} | In the {r!} | In the {r!} | In the {r!}
? Why does A call? | Nobody opens the door. | The phone is new. | The house is far. | Lunch is ready.
? What is B going to do? | Open the door | Call a friend | Go to work | Close the window
T My new room
I am {N:Ana/Emma/Sara/Mia}. My family has a new [house], and now I have my own room! It is {t:small/old/white/green}, and it has a big [window]. My [bed] is next to the window because I like the sun. But there is one problem. There is no [clock] in my room. So I use my [phone]. It wakes me up at {h:six/seven/eight/nine}.
? Why is the bed next to the window? | {N} likes the sun. | The room is cold. | The door is open. | The bed is new.
? What is the problem with the room? | It has no clock. | It has no window. | It has no bed. | It has no door.
? When does {N} wake up? | At {h} | At {h!} | At {h!} | At {h!}
T A note for you
Hi, {N:Tom/Leo/Paul/Mark}! I am at {p:work/school/the store/the hospital} now. You don't have a [key], so look under the {o:chair/box/plant/table} next to the [door]. My key is there. The [house] is very hot, so please open the [window] in the kitchen. Your lunch is on the table. I come home at {h:three/four/five/six}. Do you need help? Call my [phone].
? Where is the key? | Under the {o} | Under the {o!} | In the kitchen | On the bed
? Why must {N} open the window? | The house is hot. | The house is cold. | It is late. | Lunch is ready.
? When does the writer come home? | At {h} | At {h!} | At {h!} | At {h!}
T A noise at night
It is {h:one/two/three/four} at night. {N:Nina/Laura/Julia/Kate} is in [bed], but she can't sleep. There is a noise! She looks at the [door]. It is closed. She looks behind the [chair]. Nothing is there. Then she opens the [window]. There is a {c:black/white/gray/brown} cat in the garden, and it is hungry. {N} gives it some milk. Now the [house] is quiet, and she can sleep.
? Why can't {N} sleep? | There is a noise. | It is hot. | The bed is small. | The window is open.
? What is in the garden? | A {c} cat | A {c!} cat | A big dog | A little boy
? What does {N} give the cat? | Milk | Water | Fish | Bread
#A0-1
C
A: Good morning! What do you want for breakfast?
B: I want one [egg] and some [bread], please.
A: And to drink? We have [milk], {j:juice/tea/water}, and [coffee].
B: Coffee, please. I am very {s:tired/cold/sleepy} today, and I work until {h:six/seven/eight}.
A: OK. A big coffee for you! It is {n:five/six/seven/eight} dollars.
B: Here you are. Thank you!
? What does B want to eat? | An egg and bread | Rice and fish | An apple | Chicken
? Why does B want coffee? | B is {s}. | The coffee is free. | There is no milk. | B doesn't like {j}.
? How much is breakfast? | {n} dollars | {n!} dollars | {n!} dollars | {n!} dollars
C
A: I am hungry. What is there for dinner?
B: There is [rice] and [fish].
A: I don't like fish. Is there any [bread]?
B: Yes, there is. It is {l:on the table/in the kitchen/in the bag/next to the milk}.
A: Good. I can make {n:two/three/four} sandwiches with [egg].
B: Can you make one for me too? Now I want a sandwich!
? What doesn't A like? | Fish | Rice | Bread | Eggs
? Where is the bread? | {l} | {l!} | {l!} | {l!}
? What does B want? | A sandwich | Some fish | A cup of tea | More rice
C
A: I am going to the store. What do we need?
B: We need [milk] and {n:two/three/four/five} [apple:apples].
A: Do we have [coffee]?
B: No, we don't. Please buy some.
A: OK. And do you want {o:cheese/chicken/chocolate/oranges}?
B: Yes, please! And buy [water] too.
? Where is A going? | To the store | To work | To school | To the park
? How many apples do they need? | {n} | {n!} | {n!} | {n!}
? What don't they have at home? | Coffee | Bread | Rice | Eggs
T Breakfast at home
In my family, everybody eats a different breakfast. My father gets up at {h:four/five/six}, so he drinks a big cup of [coffee]. My mother eats {n:one/two/three} [egg:eggs] with [bread]. My little brother drinks [milk], and I eat an [apple]. But {d:Sunday/Saturday} is different. Nobody works, and we all eat {o:pancakes/cheese/chocolate/chicken} together. It is my favorite day!
? Why does the father drink coffee? | He gets up early. | He is cold. | There is no milk. | He doesn't like eggs.
? What does the little brother drink? | Milk | Coffee | Water | Juice
? What do they all eat on {d}? | {o} | {o!} | {o!} | {o!}
T Dinner with friends
{N:Leo/Tom/Omar/David} is cooking dinner for {n:three/four/five} friends. They come at {h:six/seven/eight}. He is making [fish] with [rice]. But {M:Ana/Nina/Kate/Julia} calls him. "I'm sorry, I don't eat fish," she says. So {N} looks in the kitchen. There is some [bread] and an [egg]. He makes a sandwich for her. At dinner, everybody looks at {M}'s sandwich. Now they all want a sandwich!
? What is {N} cooking? | Fish with rice | Chicken with rice | Apples | Soup
? Why does {M} call? | She doesn't eat fish. | She is late. | She is sick. | She can't find the house.
? What do the friends want at the end? | A sandwich | More fish | Some coffee | Cold water
T No milk today
{N:Mia/Sara/Emma/Laura} works in a small {p:café/restaurant/hotel}. Today there is a problem. There is no [milk]! The first customer wants [coffee] with milk. {N} gives him black coffee and an [apple]. "The apple is free," she says. The man is happy. The next customer wants only [bread] and [water]. At {h:nine/ten/eleven}, the milk is here. But now everybody wants a free apple!
? What is the problem? | There is no milk. | There is no coffee. | The bread is old. | The water is cold.
? What is free? | The apple | The coffee | The bread | The milk
? When does the milk come? | At {h} | At {h!} | At {h!} | At one
#A0-2
C
A: How do you go to [school]?
B: I take the [bus]. It comes at {h:six/seven/eight}.
A: Why? Is the school far from your house?
B: Yes, it is. It is next to the [hospital]. And you?
A: My house is near the school. I walk with my {f:brother/sister/mother/friend} and my [dog].
B: Your dog goes to school? That is funny!
? How does B go to school? | By bus | By car | By train | On foot
? What is next to the school? | The hospital | The park | The store | The bank
? Why does A walk to school? | The house is near. | The bus is late. | The car is old. | The dog is tired.
C
A: Oh no! My [cat] is up in the [tree]!
B: Is it the {c:black/white/brown/gray} cat?
A: Yes! It is afraid of that big [dog].
B: Don't worry. I have a chair in my [car].
A: Thank you! Please be careful. It is {h:five/six/seven} years old, and it is my best friend.
B: Here is your cat. And look, the dog is going home.
? Where is the cat at first? | In the tree | In the car | Under the chair | In the house
? Why is the cat there? | It is afraid of a dog. | It is hungry. | It is sleeping. | It is playing.
? What does B use? | A chair | A bus | A table | A bed
C
A: Excuse me. Where is the [hospital]?
B: It is on {s:Green/River/Park/Lake} Street, near the [school].
A: Can I walk there?
B: No, it is far. You can take the number {n:two/four/six/nine} [bus].
A: Thank you. My {f:mother/father/sister/brother} is there today.
B: I'm sorry. Look, here comes the bus!
? Where does A want to go? | To the hospital | To the school | To the park | To the store
? Why can't A walk? | It is far. | It is late. | It is cold. | It is raining.
? What bus goes there? | Number {n} | Number {n!} | Number {n!} | Number {n!}
T My street
I live on {s:Green/River/Park/Lake} Street. There is a [school] in front of my house. Every morning, {n:twenty/thirty/forty/fifty} children get off the [bus] there, and it is very noisy. At night, the street is quiet. My neighbor washes his [car], and his [dog] sleeps under the big [tree]. That is when I sit at my window and read. I like my street best at night.
? What is in front of the house? | A school | A hospital | A store | A park
? Why is the street noisy in the morning? | Many children come. | The dog is angry. | The neighbor sings. | A car is broken.
? When does the writer read? | At night | In the morning | On the bus | At school
T The lost shoe
{N:Mia/Nina/Laura/Julia} can't find her {c:red/blue/black/white} [shoe]. She looks under the bed. It isn't there. She looks in the [car]. It isn't there. It is {h:seven/eight/nine}, and the [bus] is coming. Then she sees the [dog] in the garden. The shoe is in its mouth! {N} takes the shoe and runs to the bus. Now she is at [school], and one foot is wet.
? What can't {N} find? | A {c} shoe | A {c!} shoe | Her dog | Her bag
? Who has the shoe? | The dog | The cat | Her mother | The teacher
? Why is one foot wet? | The dog had the shoe in its mouth. | It is raining. | She runs in the river. | She washes the car.
T A new friend
Every day, {N:Omar/Leo/Mark/David} walks to [school] and sees the same [cat]. It sleeps on a {c:black/white/red/blue} [car]. Today it is raining, and the car is not there. The cat is under a [tree], and it is very cold. {N} opens his bag and gives it his lunch. After school, the cat walks home with him. Now {N} has a cat. And at {h:five/six/seven}, his [dog] has a new friend!
? Where does the cat sleep every day? | On a car | On a bus | In a house | In a school
? What is the problem today? | The cat is cold. | The cat is lost. | The dog is sick. | The school is closed.
? What does {N} give the cat? | His lunch | His shoe | Some water | A bed
#A1-0
C
A: Good morning. May I see your [passport] and your [ticket], please?
B: Here they are. I'm going to {c:Boston/Madrid/Lima/Tokyo}.
A: How many pieces of [luggage] do you have?
B: Just {n:one/two/three}. And this small bag with my [camera].
A: Thank you. Your [airplane] leaves at {h:six/seven/eight/nine} from gate {g:four/ten/twelve/twenty}.
B: Great. Is there a place to eat near the gate?
? Where are the speakers? | At an airport | At a hotel | At a museum | At a bank
? When does the airplane leave? | At {h} | At {h!} | At {h!} | At {h!}
? What does B want to do next? | Eat something | Buy a camera | Call a taxi | Change the ticket
C
A: Excuse me, I'm looking for the {p:Park/Ocean/Garden/Star} [hotel].
B: Do you have a [map]?
A: Yes, but it got wet in the rain. I can't read it now.
B: Oh, you need an [umbrella] in this city! The hotel is {l:behind the museum/next to the station/near the bridge/across from the bank}.
A: Is it far? My [luggage] is heavy.
B: No, it's only {n:five/ten/fifteen} minutes on foot. Come with me. I'm going that way.
? Why can't A use the map? | It got wet. | It is old. | It is lost. | It is too small.
? Where is the hotel? | {l} | {l!} | {l!} | {l!}
? What will B do? | Walk with {a} | Call a taxi | Buy a map | Carry an umbrella
C
A: How was your trip to {c:Paris/Lima/Tokyo/Dublin}?
B: Wonderful, but it rained for {d:two/three/four} days.
A: Did you have an [umbrella]?
B: No! I left it on the [airplane]. So I stayed in the [hotel] and looked out of the window.
A: I'm sorry! And your new [camera]?
B: I used it a lot! I took {n:fifty/eighty/ninety} photos of the rain. Do you want to see them?
? Where is B's umbrella? | On the airplane | At the hotel | At home | In the car
? Why did B stay in the hotel? | Because of the rain | Because of a cold | Because of the price | Because of a party
? What will A most likely do next? | Look at some photos | Buy an umbrella | Call the hotel | Take a trip
T Before you travel
Are you going to {c:Lima/Madrid/Dublin/Chicago} this {s:summer/winter/month}? Check your [passport] today. A new one can take {n:three/four/six} weeks! At the airport, keep your [camera] and your [ticket] with you, because big bags sometimes get lost. It often rains in the {t:morning/afternoon/evening}, so put an [umbrella] in your [luggage]. And don't buy a [map]. You can get one for free at your hotel.
? Why should travelers check their passport today? | A new one takes time. | It costs a lot. | The office is closed. | The hotel needs it.
? What should travelers keep with them? | Their camera | Their umbrella | Their shoes | Their map
? Where can travelers get a free map? | At the hotel | At the airport | At the museum | At the bank
T An email from a friend
Hi, {N:Emma/Kate/Sara/Laura}! I'm writing from my [hotel] in {c:Boston/Toronto/Paris/Tokyo}. My [airplane] was {n:two/three/four} hours late, and then I couldn't find my [luggage]. It went to another city! I only had my [passport], my [camera], and the clothes I was wearing. But the people here are very kind. The hotel gave me a warm coat, and my bags will arrive on {d:Monday/Tuesday/Friday/Sunday}. I'll send you some photos soon. {M:Tom/Leo/David/Paul}
? What was {M}'s problem? | His luggage was lost. | His passport was old. | The hotel was full. | His camera was broken.
? What did the hotel give {M}? | A coat | A map | A camera | A ticket
? What will happen on {d}? | The bags will arrive. | {M} will fly home. | {N} will visit {M}. | The hotel will close.
T The wrong bag
At the airport in {c:Lima/Madrid/Dublin/Chicago}, {N:Nina/Julia/Ana/Mia} took a {k:black/blue/gray/green} bag and went to her [hotel]. She opened it and found some old shoes, an [umbrella], and a [camera]. It wasn't her [luggage]! Inside, there was also a [map] with a phone number on it. She called the number. "I have your bag," she said. The man laughed. "And I have your bag," he answered. They met at the hotel at {h:five/six/seven}, and everybody was happy.
? What did {N} do at the airport? | She took the wrong bag. | She lost her ticket. | She bought a camera. | She missed her airplane.
? How did she find the man? | She called a number on a map. | She went to the police. | She wrote an email. | She asked at the airport.
? Why did they meet? | To exchange bags | To buy an umbrella | To have dinner | To take photos
#A1-1
C
A: Good morning! I'm {a}. Today is my first day.
B: Welcome! Here is your [badge]. Please wear it every day, because it opens the front door.
A: Thank you. Where is my desk?
B: It's next to the {l:window/door/kitchen/elevator}. Your [computer] is ready.
A: Is there anything I need to do this morning?
B: Yes. We have a meeting at {h:ten/eleven}. It's on your [calendar]. You can use the [printer] before that.
? Why does A need the badge? | To open the door | To use the computer | To buy lunch | To park the car
? Where is A's desk? | Next to the {l} | Next to the {l!} | Next to the {l!} | Next to the {l!}
? What will happen at {h}? | A meeting | A lunch | A phone call | A party
C
A: Can you help me? The [printer] isn't working.
B: Did you turn it off and on again?
A: Yes, {n:two/three/four} times. I need this letter for {p:Ms. Kim/Mr. Costa/the bank/the manager}.
B: Send it to my [computer]. I can print it upstairs.
A: Thank you! I also need a big [envelope] for it.
B: There are some in my {o:desk/office/bag/car}. I'll bring you one with the letter.
? What is A's problem? | The printer doesn't work. | The computer is slow. | The letter is lost. | There is no paper.
? Who is the letter for? | {p} | {p!} | {p!} | {p!}
? What will B do next? | Print the letter | Fix the printer | Write a letter | Buy envelopes
C
A: Did you see today's [newspaper]?
B: No, I left it in my [briefcase]. Why?
A: There's a story about our {o:company/school/team/street} on page {n:two/three/five/nine}!
B: Really? Let me look. You're right! There's a photo of you.
A: Can I cut it out? I want to send it to my {f:mother/father/sister/brother}.
B: Sure. Here are the [scissors] and an [envelope].
? Where is the newspaper? | In the briefcase | On the desk | In the car | In an envelope
? What is the story about? | Their {o} | Their {o!} | Their {o!} | Their {o!}
? What will A do with the photo? | Send it to the family | Put it on the wall | Give it to B | Print it again
T A note about the printer
To all {s:staff/workers}: The [printer] on the {f:first/second/third/fourth} floor is broken. A man will come to fix it on {d:Monday/Wednesday/Friday}. Until then, please send your documents to the printer in the {k:kitchen/basement/garage}. You don't need to change anything on your [computer]. But you need your [badge] to open the {k} door, so don't leave it on your desk. The date is also on the office [calendar]. Thank you for waiting!
? Why did someone write this note? | A printer is broken. | A computer is lost. | The {k} is closed. | A badge is missing.
? What do workers need to open the {k}? | A badge | A key | A note | A calendar
? What will happen on {d}? | A man will fix the printer. | The office will close. | A new printer will arrive. | Workers will clean the {k}.
T A strange day
{N:Omar/Daniel/Peter/Mark} got to the office at {h:seven/eight/nine} and couldn't find his [badge]. It wasn't in his [briefcase], so the guard opened the door for him. Upstairs, the whole office was empty. {N} turned on his [computer] and waited. Nobody came, and nobody called. At ten, he looked at the [calendar] on the wall and laughed. It was {d:Saturday/Sunday}! He closed his briefcase, said goodbye to the guard, and went home to his family.
? Why did the guard open the door? | {N} didn't have his badge. | {N} had a heavy box. | The door was broken. | It was raining.
? Why was nobody in the office? | It was {d}. | There was a party. | The workers were at lunch. | The office was new.
? What did {N} do after he looked at the calendar? | He went home. | He called his boss. | He wrote a letter. | He fixed his computer.
T The wrong envelope
On {d:Monday/Tuesday/Thursday}, {N:Sara/Kate/Laura/Emma} wrote two letters on her [computer]. One was for the bank, and one was for her {f:sister/mother/brother}. She printed them on the office [printer] and put each one in an [envelope]. Then she put them in her [briefcase] and went to the post office. Two days later, the bank called. "Thank you for the invitation," said a man. "What time is your birthday party?" {N} put the letters in the wrong envelopes!
? Who were the letters for? | The bank and the family | Two friends | The post office and a store | Her boss and a teacher
? What was {N}'s mistake? | She used the wrong envelopes. | She lost a letter. | She forgot the post office. | She wrote the wrong date.
? What did the bank receive? | An invitation | A photo | A newspaper | Some money
#A1-2
C
A: What happened to your hand?
B: I cut it with a {k:knife/glass/piece of metal/broken cup} when I was washing the dishes.
A: That looks bad. Let me put a [bandage] on it.
B: Thank you. It hurts a lot.
A: Take this [medicine] every {n:four/six/eight} hours. And keep your hand dry.
B: Then I'll wear a [glove] when I wash the dishes.
? How did B cut the hand? | With a {k} | With a {k!} | With a {k!} | With a {k!}
? How often should B take the medicine? | Every {n} hours | Every {n!} hours | Every {n!} hours | Once a week
? Why will B wear a glove? | To keep the hand dry | To stay warm | To ride a bicycle | To carry a box
C
A: Doctor, my {s:son/daughter/husband/wife} feels very hot.
B: Let's use the [thermometer]. It says thirty-{n:eight/nine}.
A: Is that a fever?
B: Yes. Give this [medicine] {t:two/three/four} times a day, with water.
A: And if the fever doesn't go down?
B: Then come back on {d:Monday/Tuesday/Thursday/Friday}. But don't worry. It will.
? Why is A talking to the doctor? | Someone in the family is sick. | The medicine is lost. | A has a broken arm. | The thermometer is broken.
? How often should the patient take the medicine? | {t} times a day | {t!} times a day | {t!} times a day | Once a week
? What should they do if the fever doesn't go down? | Come back on {d} | Come back on {d!} | Call the hospital | Buy a thermometer
C
A: The light in the {r:kitchen/bathroom/garage/bedroom} isn't working. Can you help me?
B: Sure. Where is the [ladder]?
A: It's behind the {l:door/car/house/sofa}. Do you need the [toolbox]?
B: No, I only need a new light. But please hold the ladder. I don't want to fall!
A: Maybe you should wear a [helmet]!
B: Very funny. Put the old light in that [basket], please. There! Now it works.
? What is broken? | A light | A ladder | A door | A window
? Where is the ladder? | Behind the {l} | Behind the {l!} | Behind the {l!} | Behind the {l!}
? What does B ask {a} to do? | Hold the ladder | Buy a helmet | Call a neighbor | Open the toolbox
T Safety first
Do you want to fix something at home? Many people hurry and have an accident, so get your [toolbox] ready before you start. Never stand on a {c:chair/table/box}. Use a [ladder], and ask {w:a friend/a neighbor/someone in your family} to hold it. If you cut {m:wood/glass/metal}, wear a [glove] on each hand. Did you have a small accident? Clean the cut and put a [bandage] on it. If it is serious, don't wait. Call a doctor.
? What should you do first? | Get the toolbox ready | Call a doctor | Wear a helmet | Clean the house
? What should you stand on? | A ladder | A chair | A table | A basket
? When should you call a doctor? | When the accident is serious | When you cut {m} | When you need a tool | Before you start
T A picnic accident
Last {d:Saturday/Sunday/Friday}, {N:Nina/Julia/Emma/Mia} rode her bicycle to the {p:park/lake/river/beach}. There was a [basket] of {f:fruit/sandwiches/cookies} on the back. A dog ran in front of her, and she fell. Her [helmet] protected her head, but she hurt her {b:arm/leg/knee}. A woman stopped and put a [bandage] on it. "Thank you," said {N}. Then she looked at the basket. It was empty, and the dog was very happy.
? Why did {N} fall? | A dog ran in front of her. | It was raining. | The basket was heavy. | A woman stopped her.
? What did {N} hurt? | Her {b} | Her {b!} | Her {b!} | Her head
? What most likely happened to the food? | The dog ate it. | The woman took it. | {N} ate it. | It fell in the water.
T The cold that wasn't a cold
{N:Tom/Paul/Peter/Daniel} felt hot all morning. He took some [medicine], but it didn't help. His wife brought the [thermometer]. "You don't have a fever," she said. {N} got his [toolbox] because he wanted to fix the {r:kitchen/garage/bathroom} door. Then his wife looked at him and laughed. He was wearing a sweater, a coat, and a [glove] on each hand! "Take off your coat," she said. {n:Five/Ten/Fifteen} minutes later, {N} felt much better.
? How did {N} feel in the morning? | Hot | Cold | Hungry | Sad
? What did the thermometer show? | He had no fever. | He had a fever. | It was broken. | The room was cold.
? What was the real problem? | He was wearing too many clothes. | He took the wrong medicine. | He ate too much. | He fell from a ladder.
#A2-0
C
A: Hello. I'd like to return this [dress].
B: Do you have the [receipt]?
A: Yes, it's here in my [wallet]. I bought it on {d:Monday/Tuesday/Friday/Saturday}.
B: Is there a problem with it?
A: It's too {t:long/short/small/big}. The [label] shows the wrong size.
B: I'm sorry about that. Would you like another size, or your money back?
? Why does A return the dress? | It's too {t}. | It's too {t!}. | It's too {t!}. | It's too {t!}.
? What does B ask for? | The receipt | The bag | A credit card | A phone number
? What will A most likely do next? | Choose a new size or the money | Buy a wallet | Wash the dress | Call the store
C
A: What are you going to give {n:Ana/Mia/Laura/Sara} for her birthday?
B: I bought a silver [necklace]. It cost {m:thirty/forty/fifty} dollars.
A: What a nice [gift]! Did you wrap it?
B: Not yet. I'll put it in a small [package] with a {c:red/blue/gold/white} ribbon.
A: Don't forget to take off the price [label]!
B: Good idea. I always forget that. I'll do it right now.
? What did B buy? | A necklace | A dress | A wallet | A watch
? How much did B pay? | {m} dollars | {m!} dollars | {m!} dollars | Ninety dollars
? What will B do next? | Take off the label | Buy a cake | Return the gift | Call {n}
C
A: Excuse me, is this your [wallet]?
B: Yes! Thank you! Where did you find it?
A: {l:On the bus/Under a chair/Near the door/In front of the bank}. There was a [receipt] with your name on it.
B: I had {m:sixty/eighty/ninety} dollars and an old [coin] from my grandfather.
A: Everything is still there. Look.
B: You're so kind. That coin is very important to me. Let me buy you a {f:coffee/drink/sandwich}!
? Where was the wallet? | {l} | {l!} | {l!} | {l!}
? How did A know whose wallet it was? | There was a name on a receipt. | There was a photo inside. | B called the bank. | The police said it.
? Why is the coin important to B? | It was from B's grandfather. | It is made of gold. | It is new. | It is very big.
T Return policy
Are you unhappy with something you bought? You can return it within {n:ten/fifteen/thirty} days. Bring your [receipt], and don't remove the [label]. Was it a [gift], and you don't have the receipt? Don't worry. We can't give you money, but we will give you a store card for the same price. To keep everyone safe, we can't accept a [necklace] or other jewelry. Do you live {k:far away/in another city/in another country}? Send us the [package] by mail, but {w:call us/write to us/visit our website} first.
? How long do customers have to return a product? | {n} days | {n!} days | {n!} days | One year
? What can customers get without a receipt? | A store card | Their money | A new dress | Nothing
? What can't customers return? | Jewelry | Gifts | Clothes | Shoes
T The old coin
When {N:David/Paul/Omar/Leo} was {n:eight/nine/ten/eleven}, his grandmother gave him an old [coin]. He kept it in his [wallet] for {y:twenty/thirty/forty} years. Last week, he showed it to a woman at a {p:museum/bank/market/jewelry store}. "This is worth more than your car!" she said. {N} thought about it all night, but he didn't sell it. Instead, he put it in a small box and wrote his daughter's name on the [label]. It was the best [gift] he could give her.
? Who gave {N} the coin? | His grandmother | His daughter | A woman at the {p} | His father
? What did the woman say about the coin? | It is worth a lot. | It is not real. | It is new. | It is dirty.
? What did {N} do with the coin? | He gave it to his daughter. | He sold it. | He lost it. | He bought a car with it.
T A package for the neighbor
On {d:Monday/Wednesday/Friday}, a [package] came to {N:Kate/Julia/Nina/Ana}'s door. She thought it was the [dress] she ordered, so she opened it. Inside there was a beautiful [necklace]. Then she read the [label]. The package was for her neighbor, {M:Mr. Lee/Mr. Brown/Mr. Costa}! It was a [gift] for his wife. {N} closed the box, went to his house, and said she was sorry. He wasn't angry. "I have your dress," he said, "and it's very {c:red/blue/green/white}!"
? Why did {N} open the package? | She thought it was hers. | Her neighbor asked her. | It had no label. | It was broken.
? What was in the package? | A necklace | A dress | A wallet | A coin
? What can we understand about the neighbor? | He received {N}'s package. | He was angry with {N}. | He bought a dress for his wife. | He works at a store.
#A2-1
C
A: Excuse me, is this [seat] free?
B: Yes, please sit down. Are you going to the island too?
A: Yes, to visit my {f:parents/sister/cousins/friends}. I always take the [ferry].
B: Really? This is my first time. How long is the trip?
A: About {n:thirty/forty/fifty} minutes. First we go under that [bridge], and then you can see the island.
B: Great! And when the ship drops its [anchor], we can get off.
? Where are the speakers? | On a ferry | On a bus | On an airplane | On a bridge
? Why is A going to the island? | To visit people | To work | To buy a house | To see a doctor
? How long is the trip? | {n} minutes | {n!} minutes | {n!} minutes | Two hours
C
A: Hello, I need help! A [truck] hit a car on the [bridge].
B: Is anyone hurt?
A: Yes, the {w:driver/woman/old man} in the car can't move {p:one leg/one arm}.
B: An [ambulance] is on its way. It'll be there in {n:five/seven/ten} minutes.
A: There's [fuel] on the road too.
B: Then please stay away from it. We're also sending the police to close the bridge.
? Why is A calling? | To report an accident | To ask for directions | To buy fuel | To rent a truck
? How soon will the ambulance arrive? | In {n} minutes | In {n!} minutes | In {n!} minutes | In one hour
? What will the police do? | Close the bridge | Move the truck | Drive the car | Call a doctor
C
A: Why did we stop? Is something wrong?
B: We're out of [fuel]. I forgot to check.
A: Again? The gas station is {n:three/four/six} kilometers away, and it's {h:seven/eight/nine} at night!
B: Maybe that [truck] will stop and help us.
A: Look, here it is! The driver says he has one free [seat].
B: You stay with the car. I'll go with him and come back with the fuel.
? Why did they stop? | They have no fuel. | They hit a truck. | They are lost. | They want to eat.
? How far is the gas station? | {n} kilometers | {n!} kilometers | {n!} kilometers | One kilometer
? What will B do? | Go with the truck driver | Walk home | Call an ambulance | Wait in the car
T Ferry information
The [ferry] to {i:Green/Bird/Stone/Long} Island leaves every {n:thirty/forty/sixty} minutes from the port. It is often full in summer, so come early to get a good [seat]. You can bring your car, but a [truck] needs a special ticket because it is heavy. In {w:bad weather/strong wind}, the ferry doesn't run. In that case, drive across the [bridge] north of the city. It is longer, but it is always open. Please buy [fuel] before you go, because there is no gas station on the island.
? How often does the ferry leave? | Every {n} minutes | Every {n!} minutes | Every {n!} minutes | Once a day
? What should people do in {w}? | Use the bridge | Wait at the port | Buy a special ticket | Take a helicopter
? Why should drivers buy fuel first? | The island has no gas station. | Fuel is cheaper in summer. | The ferry needs it. | The bridge is closed.
T A long night
On {d:Friday/Saturday/Sunday} night, heavy snow closed the [bridge] to our town. My {f:sister/wife/neighbor/cousin} was going to have a baby, but the [ambulance] couldn't cross the river. We asked a [truck] driver for help, but his truck couldn't move in the snow. Finally, a [helicopter] landed on the {p:school yard/soccer field}. A nurse gave her a [seat] and held her hand. They reached the hospital just in time. The baby was born at {h:two/three/four} in the morning.
? Why couldn't the ambulance come? | The bridge was closed. | It had no fuel. | The driver was sick. | It was lost.
? How did they get to the hospital? | By helicopter | By truck | By ferry | On foot
? When was the baby born? | At {h} in the morning | At {h!} in the morning | At {h!} in the morning | At noon
T The last ferry
{N:Peter/Mark/Daniel/Omar} drives a [truck]. Yesterday, he had to take {n:fifty/sixty/eighty} boxes of {o:fruit/fish/flowers} to an island. He stopped to buy [fuel], and there was a long line. When he got to the port, the last [ferry] was leaving. He was very sad. But then he heard the captain. "We have a problem!" she said. "The [anchor] won't come up!" Workers needed {m:ten/fifteen/twenty} minutes to fix it. That was enough time for {N} to drive his truck onto the ship.
? Why was {N} late? | There was a line for fuel. | His truck was broken. | The bridge was closed. | He lost his ticket.
? What was wrong with the ferry? | Its anchor didn't come up. | It was full. | It had no fuel. | Its driver was sick.
? What happened at the end? | {N} got on the ferry. | {N} went home. | The boxes fell in the water. | The ferry left without {N}.
#A2-2
C
A: The lights went out! I can't see anything.
B: Wait, I have a [flashlight] in my {l:desk/bag/car}.
A: It isn't working. Did you change the [battery]?
B: No, I forgot. There's a new one in the {p:kitchen/garage/office}. Oh!
A: Are you OK? What happened?
B: I hit my foot on a [hammer]. Somebody left it on the floor!
? What is the problem at first? | There is no light. | The door is closed. | The office is cold. | The phone is ringing.
? Why doesn't the flashlight work? | It needs a new battery. | It fell on the floor. | It is wet. | It is a toy.
? What did B hit? | A hammer | A lock | A bell | A table
C
A: Is the presentation ready?
B: Almost. I'm finishing the [chart] with the sales for {m:March/April/May/June}.
A: Good. Are sales going up?
B: Yes, by {n:ten/fifteen/twenty} percent. All the numbers are in the blue [folder].
A: Great. The director wants to see them before the meeting. Please put a copy on my [clipboard].
B: Sure. I'll print the chart now.
? What is B making? | A chart | A folder | A clipboard | A video
? What happened to sales? | They went up. | They went down. | They stayed the same. | They stopped.
? What will B do next? | Print the chart | Call the director | Go home | Buy a folder
C
A: Somebody broke the [lock] on the office door!
B: Oh no! Did they take anything?
A: They took a {o:laptop/camera/printer} and a [folder] with some contracts.
B: I heard a noise at {h:nine/ten/eleven} last night, but I thought it was the wind.
A: Look, they left a [hammer] here.
B: Don't touch it! The police will want to see it. I'll call them now.
? What is the problem? | Somebody broke into the office. | The lights went out. | A worker is late. | The wind broke a window.
? What did B hear last night? | A noise | A bell | A song | A car
? What will B do next? | Call the police | Fix the lock | Open the door | Clean the office
T Memo to all staff
Last {d:Monday/Tuesday/Thursday} night, somebody left the back door open, and the rain came in. {n:Two/Three/Four} computers are broken. From now on, the last person to leave must check the [lock]. Then write your name and the time on the [clipboard] next to the {p:door/elevator/front desk}. If the lights are off, use the [flashlight] in the {r:kitchen/first/top} cabinet. It has a new [battery]. If the lock doesn't close, don't go home. Ring the [bell] at the front desk, and the guard will help you.
? Why did they write this memo? | A door was open all night. | A folder was lost. | A worker was hurt. | The guard is new.
? What must the last person write? | A name and the time | A phone number | A letter to the guard | The date of a meeting
? What should workers do if the lock doesn't close? | Ring the bell | Go home | Call the police | Use a hammer
T The first workshop
{N:Kate/Laura/Nina/Ana} always wanted to build things. For her birthday, her {f:father/uncle/brother} gave her a [hammer]. First, she made a small table, but it fell down because it had only three legs. She didn't stop. She made a [chart] with her plans and kept her drawings in a [folder]. Every night, she practiced. After {n:six/eight/ten} months, she sold her first chair for {m:fifty/seventy/ninety} dollars. Now she has her own shop, and the [bell] on the door rings all day.
? What did {N} get for her birthday? | A hammer | A chair | A bell | A shop
? Why did the first table fall down? | It had only three legs. | It was too big. | It was very old. | Somebody hit it.
? What can we understand about the shop? | It has many customers. | It is closed. | It sells bells. | It is for sale.
T The bell at night
For {n:two/three/four} nights, the [bell] at the {p:school/museum/hotel} rang at midnight. Every night, the guard took his [flashlight] and ran to the door, but nobody was there. He checked the [lock]. It was fine. On {d:Friday/Saturday/Sunday}, he sat next to the door and waited. At midnight, a small bird landed on the bell. Ring, ring! The guard laughed. He got a [hammer] and made the bird a little house in a tree. After that, he wrote on his [clipboard]: "No more problems."
? What was the problem? | A bell rang every night. | He lost his flashlight. | The lock was broken. | He slept too much.
? Who was ringing the bell? | A bird | A child | A visitor | The wind
? How did the guard solve the problem? | He made a house for the bird. | He broke the bell. | He changed the lock. | He called the police.
#B1-0
C
A: Congratulations! I heard you're going to receive an [award].
B: Thank you! I only found out after the [announcement] on {d:Monday/Tuesday/Thursday}.
A: Will they raise your [salary] too?
B: I hope so. I'm going to discuss it with the director next {t:week/month}.
A: Can I make a [suggestion]? Take a list of your {n:three/five/ten} best results to the meeting.
B: That's a great idea. I'll start writing it this afternoon.
? How did B learn about the award? | From an announcement | From a letter | From A | From the newspaper
? What will B discuss with the director? | A salary | A vacation | A new office | A complaint
? What will B do this afternoon? | Write a list | Meet the director | Receive the award | Look for a job
C
A: Have you seen the [agenda] for tomorrow's meeting?
B: Yes, but the time is wrong. We start at {h:nine/ten/two}, not at noon.
A: Oh, I'll fix it. Is the {c:hotel/bank/airline/museum} contract ready? It's the first topic.
B: Almost. We've reached an [agreement] on the price, but the client needs to add a [signature].
A: And the [deadline] is tomorrow! I can't present a contract that isn't signed.
B: Don't worry. I'll call the client right now.
? What is wrong with the agenda? | The time | The place | The names | The price
? What is missing from the contract? | A signature | A price | A date | A page
? What will B do next? | Call the client | Change the price | Cancel the meeting | Print the agenda
C
A: I have a [suggestion] for the {o:website/newsletter}. Let's write about our best employee every month.
B: I like it. We could start with {n:Emma/Laura/Julia/Nina}. She's just won an [award].
A: Perfect. Can we put it on the [agenda] for the next meeting?
B: There's no time. The [deadline] for this month is {d:Wednesday/Thursday/Friday}.
A: Then who'll write the text?
B: You will! It was your idea, after all. I'll take the photos.
? What does A suggest? | Writing about employees | Changing the deadline | Closing the {o} | Raising salaries
? Why do they choose {n}? | She won an award. | She is the director. | She takes good photos. | She is new.
? What will B do? | Take the photos | Write the text | Call {n} | Plan a meeting
T A new agreement
After {n:three/five/six} weeks of talks, {c:Star/Delta/River/North} Airlines and its workers reached an [agreement] yesterday, only hours before the [deadline]. Many travelers were worried because the workers were planning to stop all flights on Friday. Under the new contract, every [salary] will rise by {p:four/six/eight} percent in {m:January/March/July}. In return, the workers will accept longer hours in summer. The contract is almost ready. It only needs the [signature] of the president, who will sign it today. After the [announcement], the company said that all flights will leave on time.
? What is the article about? | A contract between a company and its workers | A new airline | A change in ticket prices | An accident at an airport
? Why were travelers worried? | Flights could stop on Friday. | Tickets were expensive. | The planes were old. | The president resigned.
? What will workers do in return for more money? | Work longer hours in summer | Move to another city | Take a shorter vacation | Sign a new contract every month
T Message from the director
Dear team, last month I asked you how we could save time, and {n:sixty/eighty/ninety} of you answered. Thank you! The best [suggestion] came from {N:Ana Costa/Emma Lee/Kate Brown}. She noticed that our meetings are long because nobody prepares them. So, from {d:Monday/Tuesday/Wednesday}, every meeting must have a written [agenda] and end after {m:thirty/forty} minutes. {N} will receive an [award] and a free day. Do you have another idea? Send it before the [deadline], the {t:tenth/twentieth/fifteenth} of next month. You could win the next prize!
? Why are the meetings long, according to {N}? | Nobody prepares them. | Too many people come. | The room is small. | They start late.
? What must every meeting have from {d}? | A written agenda | A new director | A guest | A longer break
? What does the director ask the team to do? | Send more ideas | Work on Sundays | Choose a winner | Cancel all meetings
T A question of money
{N:Paul/Daniel/Mark/Peter} had worked at the same company for {y:five/six/eight} years, but his [salary] had never changed. One day, he read an [announcement] about a job at another company. It paid {p:ten/fifteen/twenty} percent more. He applied, and they offered him the job. When he told his boss, she was surprised. "Why didn't you ever ask?" she said. The next morning, there was a new contract on his desk, with more money and her [signature]. {N} stayed. His [suggestion] to younger workers is simple: if you want something, ask for it.
? Why did {N} look for another job? | He wanted more money. | He didn't like his boss. | He wanted to move. | He lost his job.
? What did the boss do? | She offered him a new contract. | She told him to leave. | She gave him an award. | She applied for the same job.
? What is the main idea of the text? | You should ask for what you want. | You should change jobs often. | A boss is always fair. | Young workers earn too much.
#B1-1
C
A: The [shipment] from {c:Lima/Boston/Toronto} hasn't arrived yet.
B: I know. The [crane] at the port broke down on {d:Monday/Tuesday/Sunday}, so nothing can leave the ship.
A: But the [factory] needs those parts today! Without them, the machines will stop.
B: I've found the same parts at a local store. A truck should bring them by {h:three/four/five}.
A: Great. Is there enough for the whole week?
B: Only for two days. I'll call the port again this afternoon.
? Why is the shipment late? | A crane broke down. | A truck had an accident. | The factory closed. | Nobody ordered it.
? What did B do to solve the problem? | Found the parts at a store | Repaired the crane | Stopped the machines | Sent a ship
? What will B do this afternoon? | Call the port | Drive a truck | Visit the store | Close the factory
C
A: Welcome to our [factory]. Before we go in, please put on this safety [equipment].
B: Thanks. What does that yellow [warning] mean?
A: It means that the floor is {w:wet/hot}. Please walk behind me.
B: What do you make here?
A: We make {k:boxes/bags/envelopes}. They all come from the city's [recycling] program.
B: That's impressive! How many do you make?
A: About {n:two hundred/three hundred/five hundred} an hour. Come, I'll show you the machines.
? Why does A give B the equipment? | To keep B safe | To test it | To sell it | To clean it
? What is the warning about? | The floor | The machines | The {k} | The noise
? What is special about the {k}? | They are recycled. | They are expensive. | They are yellow. | They are imported.
C
A: How is this year's [crop]?
B: Better than last year. We've had enough {w:rain/sun/water}. But have you heard the storm [warning]?
A: Yes, they say it'll arrive on {d:Friday/Saturday/Thursday}. What are you going to do?
B: We have to collect everything before then. But our [equipment] is slow.
A: You can use our machines. We finished {n:two/three/four} days ago.
B: Thank you! Then we can save it all.
? What is B worried about? | A storm | The prices | A lack of water | An old building
? What must B do before {d}? | Collect the crop | Sell the farm | Repair the equipment | Buy more land
? How will A help? | With equipment | With money | With more workers | With a new building
T Jobs in the new factory
Every year, {c:Boston/Madrid/Dublin/Lima} must throw away many tons of plastic. A new [factory] wants to change that. Next {m:spring/summer/fall}, it will start to turn old plastic into [brick:bricks] for houses. The material will come from the city's [recycling] centers, so the company will spend very little on it. The first [shipment] of machines arrived this week. The company plans to hire {n:eighty/ninety/two hundred} people. No experience is necessary, because every worker will receive training and safety [equipment].
? What will the factory make? | Bricks | Plastic bottles | Machines | Paper
? Where will the materials come from? | Recycling centers | Other countries | Farms | The port
? Why is experience not necessary? | Workers will receive training. | The machines are old. | The work is only for summer. | The owner does everything.
T Storm in the north
Farmers in the north lost {p:half/a third/most} of their [crop] in last {d:Sunday/Tuesday/Friday}'s storm. The radio gave a [warning], but only {n:two/three/five} hours before, and there was no time to protect the fields. The wind was very strong. It threw a [crane] onto the roof of a [factory]. Luckily, nobody was inside. It was night. Now many families have no food to sell and no money to buy new [equipment]. This week, the government will send a [shipment] of food and water, and it has promised to help them plant again.
? Why couldn't farmers protect their fields? | The warning came too late. | They had no radio. | They were on vacation. | They didn't hear it.
? Why was nobody hurt in the factory? | It was empty. | It had a strong roof. | There was no wind. | The crane was small.
? What will the government send this week? | Food and water | Money | New cranes | Soldiers
T A house of old things
When {N:Omar/Leo/David/Tom} decided to build a house, he only had {m:two/three/four} thousand dollars. New materials were too expensive, so he visited the [recycling] center every weekend. He found windows, chairs, and wood. Then an old [factory] in his town closed, and the owner gave him every [brick] for free. {N} had to move them before a new owner came, so he asked his friends for help. One of them brought a [crane]. The house took {y:two/three} years to finish. Today, people come to take photos of it, and he teaches others how to use old [equipment] and materials.
? Why did {N} go to the recycling center? | New materials cost too much. | He worked there. | He wanted to sell his car. | His friends told him to.
? What did the factory owner give {N}? | Bricks | Money | Machines | Windows
? What does {N} do today? | He teaches other people. | He works in a factory. | He sells cranes. | He is building a second house.
#B1-2
C
A: Good evening. I have a [reservation] under the name {n:Kim/Costa/Brown/Lee}.
B: Let me see. A table for {p:two/three/four/six}?
A: That's right. We're going to a [performance] at {h:eight/nine}, so we don't have much time.
B: No problem. I'll tell the kitchen. Would you like a [beverage] while you look at the menu?
A: Just water, please. What can you prepare quickly?
B: The fish takes only ten minutes. Some of the actors eat it here before they meet their [audience]!
? Where are the speakers? | In a restaurant | In a theater | In a hospital | In a hotel room
? Why are they in a hurry? | They're going to a performance. | They have a flight. | The restaurant is closing. | One of them feels sick.
? What does B recommend? | The fish | The soup | The water | The dessert
C
A: What did the doctor say about the tests from the [laboratory]?
B: Everything is fine. She gave me a [prescription] for some {p:pills/vitamins}.
A: I was so worried when you went to the [emergency] room!
B: It was only {w:the heat/bad food/stress}. I just need to rest until {d:Saturday/Sunday/Friday}.
A: Then we can't go to the [exhibition] tomorrow.
B: No, but the tickets are good for the whole month. Let's go next week.
? What was wrong with B? | It was only {w}. | It was a broken leg. | It was an allergy. | It was a serious illness.
? What does B need to do? | Rest | Have more tests | Buy new tickets | Change doctors
? When will they visit the exhibition? | Next week | Tomorrow | Next month | Tonight
C
A: How was the [performance] last night?
B: The actors were great, but there was an [emergency] during the second part.
A: What happened?
B: A man in the [audience] fainted. {w:A nurse/A doctor/An actor} helped him.
A: Is he all right?
B: Yes. It was very hot, and he drank nothing all day. They gave him a cold [beverage], and the show continued after {n:ten/fifteen/twenty} minutes.
? Who had a problem? | A man in the audience | An actor | The director | B
? Why did the man have a problem? | It was hot. | He was afraid. | He was hungry. | He fell down.
? What happened after {n} minutes? | The show continued. | The theater closed. | The police came. | Everybody left.
T A night at the museum
Do you think museums are boring? Spend one night with us and change your mind! On {d:Friday/Saturday/Thursday}, the City Museum opens its new [exhibition], "{t:Life Under the Sea/The First Cities/Faces of the World}." It starts at {h:six/seven/eight}, when the building is usually closed. You will see every room by the light of a small lamp, and then enjoy a [performance] by local musicians. The ticket includes one [beverage]. The rooms are small, so the [audience] can't be larger than {n:fifty/sixty/eighty} people. Please make your [reservation] on our website today.
? What is being advertised? | A special night at a museum | A concert in a park | A new restaurant | A course for musicians
? What is included in the ticket? | A drink | A meal | A lamp | A book
? Why should people make a reservation? | There are few places. | The price will go up. | The museum is far away. | The website is new.
T A better way to sleep
For {n:two/three/five} years, {N:Dr. Kim/Dr. Costa/Dr. Lee} has studied sleep in a small [laboratory]. It began with a problem: too many patients were asking for a [prescription] because they couldn't sleep. {N} wanted to find another solution. In the study, half of the people drank a warm [beverage] and turned off their phones one hour before bed. They slept {m:forty/fifty/sixty} minutes more than the others. "Pills are for an [emergency]," the doctor told an [audience] of nurses in {c:Chicago/Madrid/Toronto}. "For most people, good habits work better."
? Why did {N} begin the study? | Many patients couldn't sleep. | The laboratory was new. | A company paid for it. | Nurses asked for it.
? What helped people sleep more? | A warm drink and no phone | A new pill | A bigger bed | Exercise
? What does {N} think about pills? | Most people don't need them. | Everyone should take them. | They are too cheap. | Nurses should sell them.
T One night on stage
{N:Mia/Julia/Nina/Sara} sold drinks at the City Theater. Every night, after she served the last [beverage], she watched the [performance] from the door. After {n:two/three/four} months, she knew every word. One {d:Friday/Saturday/Sunday}, the main actor became ill and was taken to the [emergency] room. The [audience] was already in the theater, and the director didn't know what to do. "I can do it," said {N}. She was nervous, but she didn't make one mistake. Today, if you want to see her on stage, you need a [reservation] {m:two/three/six} weeks before.
? What was {N}'s first job at the theater? | Selling drinks | Singing | Cleaning the stage | Selling tickets
? Why did the director need help? | An actor was ill. | The theater was empty. | The music stopped. | The tickets were lost.
? What can we understand about {N} today? | She is a popular actor. | She is a director. | She sells drinks. | She works in a hospital.
#B2-0
C
A: I'm calling about an [invoice] we received on {d:Monday/Tuesday/Thursday}. The total is wrong.
B: I'm sorry to hear that. Could you tell me what the problem is?
A: You charged us for {n:twenty/thirty/forty} chairs, but we only ordered ten. We've already paid it.
B: You're right. I'll send you a [refund] by the end of the week.
A: Thank you. We're trying to reach our [savings] [target] this year, so this is important to us.
B: I understand. I'll email you the correct invoice in a few minutes.
? Why is A calling? | To report a mistake | To order chairs | To ask for a discount | To cancel a contract
? How many chairs did A order? | Ten | {n} | {n!} | {n!}
? What will B do in a few minutes? | Send an email | Send ten chairs | Visit A's office | Call the bank
C
A: Have you looked at the results? There's been a [decline] in sales in {r:Europe/Asia/the south}.
B: I saw that. We closed two stores there, so I'm not surprised.
A: Will we still reach our [target]?
B: I think so. Online sales have had strong [growth], about {n:ten/twelve/fifteen} percent.
A: So the [investment] in the new website is finally working.
B: Exactly. I'm going to suggest that we do the same in other regions.
? Why did sales fall in {r}? | Stores were closed. | Prices went up. | The website failed. | Products arrived late.
? What is helping the company? | Online sales | New stores | Lower costs | A lawsuit
? What does B plan to suggest? | An investment in more regions | Closing the website | Changing the target | Opening two stores
C
A: I'd like to use my [savings] to buy {o:an apartment/a small café/some land}.
B: That could be a good [investment], but why now?
A: Prices have gone up {n:eight/ten/twelve} percent this year. I don't want to miss that [growth].
B: Be careful. After a year like this, there's often a [decline].
A: So what's your advice?
B: Wait {m:six/nine} months. If prices fall, you'll pay less. If they don't, you'll have more money saved.
? What does A want to buy? | {o} | {o!} | {o!} | A car
? Why does A want to buy now? | Prices are going up. | Prices are going down. | A is moving. | B is selling.
? What does B recommend? | Waiting | Buying immediately | Borrowing money | Spending everything
T Quarterly report
For the third time this year, the company has passed its [target]. [growth:Growth] reached {n:nine/twelve/fifteen} percent, in large part because of an early [investment] in {o:solar energy/mobile apps/home delivery}. Our stores, however, tell a different story. Customers now buy from home, and the [decline] in store sales has continued. For this reason, {s:four/six/seven} shops will close by the end of the year. Their employees will not lose their jobs: they will be trained to work in our online service. The [savings] from this change will pay for the training.
? What is the main reason for the company's growth? | An early investment | New shops | Lower prices | A new director
? Why will some shops close? | Customers are buying from home. | The rent has increased. | The employees have left. | The buildings are old.
? What will happen to the shop employees? | They will be trained for other work. | They will lose their jobs. | They will work fewer hours. | They will move abroad.
T A letter to a customer
Dear {N:Ms. Kim/Ms. Brown/Ms. Costa}, thank you for writing to us about your [invoice]. We have checked it, and you are right: you were charged twice for the same {o:printer/desk/lamp}. We changed our computer system last month, and it sent the same [invoice] two times. We apologize for the mistake. Your [refund] will appear in your account within {d:three/five/seven} days. To thank you for your patience, we are also giving you {n:twenty/thirty/fifty} dollars, which you can use with your next order. If the money does not arrive, please call me directly.
? Why did the company write this letter? | To apologize for an error | To sell a {o} | To ask for a payment | To announce a new system
? What caused the problem? | A new computer system | A lost package | A new employee | A wrong address
? What should {N} do if the money does not arrive? | Call the writer | Visit the store | Write to the bank | Return the {o}
T An expensive mistake
In {m:March/June/October}, a small supplier sent an [invoice] for {n:forty/sixty/ninety} thousand dollars to a large {k:furniture/clothing/food} company. Nobody answered. The supplier wrote again and again, without success. Finally, it started a [lawsuit]. Then the company found the reason: the invoice had gone to an employee who had left the company, and nobody was reading his mail. The company had to pay the full amount and the cost of the lawyers. It lost all its [savings] for the year, and it missed its [target]. Today, two people check every message. It was a cheap solution to an expensive problem.
? Why did the supplier go to court? | It wasn't paid. | It lost its license. | It sold bad products. | It wanted a new contract.
? Why did nobody answer the supplier? | The messages went to a former employee. | The company had closed. | The amount was wrong. | The mail was late.
? How did the company solve the problem? | Two people check the messages. | It changed its supplier. | It hired new lawyers. | It stopped using mail.
#B2-1
C
A: Why hasn't the order left the [warehouse]?
B: We're missing one [component] for the {o:engines/pumps/elevators}.
A: But the [inventory] says we have {n:forty/sixty/ninety}.
B: That's wrong. Someone took them and didn't update the system. That's against the [procedure].
A: The customer is waiting. Is there another way to get them?
B: Yes, [headquarters] has some. I'll ask them to send a box tonight.
? Why is the order delayed? | A part is missing. | The truck is late. | The customer canceled it. | The warehouse is closed.
? Why is the inventory wrong? | Someone didn't update it. | The computer broke. | The boxes were lost. | It is from last year.
? What will B do? | Contact headquarters | Call the customer | Repair the engines | Count the boxes
C
A: This medicine is past its [expiration] date. Where did it come from?
B: From the [warehouse]. It arrived {t:last week/on Monday/yesterday}.
A: Then nobody checked the boxes before sending them.
B: We can't check everything. The [obstacle] is that our [procedure] is done by hand.
A: A scanner could read every date and update the [inventory] automatically.
B: Good idea. I'll ask for {n:two/three/four} of them in tomorrow's meeting.
? What is wrong with the medicine? | It's too old. | It's too expensive. | The box is open. | It's the wrong kind.
? What does A suggest? | Using scanners | Hiring more workers | Returning the medicine | Changing the warehouse
? What will B do tomorrow? | Ask for new equipment | Visit the warehouse | Throw away the boxes | Learn a new procedure
C
A: Congratulations! Here's your safety [certificate].
B: Thank you. The exam was harder than I expected.
A: What was the main [obstacle]?
B: The emergency [procedure]. It has {n:nine/twelve/fifteen} steps, and I had to write them in order!
A: Well, now you can work in the [warehouse]. You'll start on {d:Monday/Tuesday/Thursday}.
B: Great. Do I have to take the exam again one day?
A: Yes, before the [expiration] date. That's in {y:two/three/five} years.
? What did B receive? | A certificate | A medal | A refund | A uniform
? What was difficult for B? | The order of the steps | The time of the exam | The office door | The computer system
? What must B do within {y} years? | Take the exam again | Change jobs | Move to another city | Write a procedure
T Moving day
To all departments: Our company is bigger now, and there is no more space in this building. On {d:March/May/October} first, we will move our [headquarters] to {c:Boston/Madrid/Toronto}. This building will become a [warehouse]. Before the move, each department must make an [inventory] of its furniture, so that we know how many trucks we need. Please follow the packing [procedure] on our website and label every box. Our main [obstacle] is time: we have only {n:three/four/five} days to move everything. Please send your list to the office manager by Friday.
? Why is the company moving? | It needs more space. | The building was sold. | The rent is too high. | The building is unsafe.
? Why must departments make an inventory? | To know how many trucks are needed | To sell the furniture | To find lost boxes | To buy new furniture
? What should employees do by Friday? | Send a list | Pack every box | Visit the new building | Rent a truck
T Product recall
{b:Delta/Nova/Prime} is asking customers to return all {o:heaters/fans/toasters} made before {m:April/June/August}. Last month, a customer reported that her machine had become too hot. Engineers at the company's [headquarters] tested {n:fifty/eighty/ninety} machines and found that one [component] was the wrong size. Luckily, no one has been hurt. The company has stopped selling the product and removed it from its [inventory]. To get a new machine, customers should follow the return [procedure] on the website. There is no [expiration] date, and the company will pay for the shipping.
? How did the company learn about the problem? | A customer reported it. | A store called. | A machine broke. | A newspaper wrote about it.
? What was wrong with the machines? | One part was the wrong size. | They were too noisy. | They had no labels. | They were too old.
? What will customers receive? | A new machine | Their money back | A discount | A certificate
T The missing boxes
Every Monday, {N:Laura/Kate/Emma/Ana} counted the boxes in the [warehouse], and every Monday, {n:two/three/four} were missing. The [inventory] on the computer was correct, and nobody could get in at night. Her boss thought someone was taking them. {N} had another idea. She followed the [procedure] step by step and watched the trucks leave. Then she found the answer. One driver received {m:twenty/thirty/forty} boxes, but his list was old and showed a smaller number. Nobody was taking them: the extra boxes were going to a customer who never complained! {N} changed the list and received a [certificate] from [headquarters] for her work.
? What was the problem? | Boxes were missing. | The warehouse was open. | The trucks were late. | The computer was slow.
? What did the boss think? | Someone was taking them. | {N} was tired. | The customer was angry. | The boxes were empty.
? Where were the missing boxes? | With a customer | In another warehouse | At headquarters | In {N}'s office
#B2-2
C
A: Here is your [itinerary]. You'll spend {n:two/three/four} nights in {c:Lima/Paris/Tokyo}.
B: Is the [accommodation] near the center?
A: Yes, it's a five-minute walk. There are photos in this [brochure].
B: It looks lovely. Do we need to rent a [vehicle]?
A: No. A bus takes every [passenger] from the airport to the hotel, and you can walk everywhere.
B: Perfect. Then I'd like to book it today.
? Who most likely is A? | A travel agent | A bus driver | A hotel guest | A pilot
? Where is the hotel? | Near the center | Near the airport | Outside the city | On the beach
? What does B want to do? | Book the trip | Rent a car | See more photos | Change the dates
C
A: We've received some [feedback] from the guests in room {n:twelve/twenty/thirty}.
B: Is it good or bad?
A: Mixed. They loved the [accommodation], but one [appliance] in the kitchen didn't work.
B: Which one? The {o:dishwasher/oven/refrigerator}?
A: That's right. They had to eat out every night, and they want some of their money back.
B: That's fair. I'll return the cost of one night, and I'll have the {o} repaired today.
? What didn't work? | The {o} | The {o!} | The {o!} | The elevator
? Why did the guests eat out? | They couldn't use the kitchen well. | They didn't like the food. | The hotel restaurant was closed. | They had free tickets.
? What will B do for the guests? | Return some money | Change their room | Cook dinner | Offer a free trip
C
A: Excuse me, a [passenger] left this bag on the bus.
B: Let me see. There's a [souvenir] from {c:Madrid/Dublin/Boston} and some papers.
A: Is there a name or a phone number?
B: No, but there's an [itinerary]. The next stop is the {p:Grand Hotel/airport/museum}, at {h:three/four/five}.
A: That's in twenty minutes! We can still catch them.
B: Let's take my [vehicle]. It's right outside.
? What did the passenger leave? | A bag | A passport | A phone | A coat
? How do they know where to go? | From the itinerary | From the driver | From a phone call | From the souvenir
? What will the speakers do next? | Drive to the {p} | Call the police | Wait for the bus | Open a shop
T Green Valley Tours
Are you tired of hotels full of people? Our new [itinerary] takes you through {n:three/four/six} quiet villages in {d:five/seven/eight} days. You'll travel in a comfortable electric [vehicle], and your [accommodation] will be with local families. Last year, there were too many people on each trip, and the [feedback] was clear: people wanted more time with the families. So this year, we take no more than {p:ten/twelve/fourteen} people. The vehicle is small too, so each [passenger] may bring only one suitcase. Ask for our free [brochure], or book online before {m:May/June/July} to save ten percent.
? Where will travelers sleep? | With local families | In large hotels | In the vehicle | In tents
? Why do fewer people travel together this year? | Because of last year's feedback | Because of the weather | Because of higher prices | Because of a new law
? How can travelers save money? | By booking early | By bringing one suitcase | By traveling alone | By cooking
T The old oven
Last {m:May/July/October}, I rented an apartment in {c:Lima/Dublin/Toronto}. In the [brochure], the [accommodation] looked perfect. In reality, every [appliance] was at least {n:twenty/thirty} years old, and the oven didn't work at all. I sent the owner my [feedback], and I expected an angry answer. Instead, she arrived the next morning with a new oven. "Nobody ever told me," she said. She also brought me a small [souvenir] of the city as an apology. I've gone back every year since then.
? What was wrong with the apartment? | The machines were old. | It was far away. | It was too expensive. | It was very small.
? Why didn't the owner replace the oven before? | She didn't know about the problem. | She had no money. | She was traveling. | She liked the old one.
? How does the writer feel about the owner? | Satisfied | Angry | Afraid | Worried
T The wrong ticket
{N:Mr. Lee/Mr. Brown/Mr. Costa} wanted to visit his daughter, who was studying in Boston. He found a cheap flight, packed a [souvenir] for her, and got on the plane. After {n:three/five/six} hours, another [passenger] asked him about his [itinerary]. "I'm going to Boston, to see my daughter," he said. She looked worried. "This plane is going to a small town with the same name!" He had chosen the wrong city on the website. The airline was kind. It found him [accommodation] for one night and a flight to his daughter's city on {d:Monday/Tuesday/Friday}. He left excellent [feedback], and his daughter still laughs at the story.
? Why was {N} traveling? | To see his daughter | To study English | To start a job | To buy a souvenir
? What mistake did {N} make? | He chose the wrong city. | He lost his passport. | He missed his flight. | He forgot his suitcase.
? How did the airline help? | It found him a room and a flight. | It called his daughter. | It gave him a job. | It sent him a brochure.
#C1-0
C
A: The board has approved the [merger] with {c:Nova/Delta/Prime}.
B: Finally! After last year's [setback], I thought it would never happen.
A: Our patents gave us a lot of [leverage] in the talks. They needed our products.
B: And what about the staff? People are nervous, and [turnover] is already high.
A: That's why we're offering an [incentive]: a bonus for everyone who stays {n:two/three} years.
B: Good. I'd announce that {d:today/tomorrow/this week}, before people start looking for other jobs.
? What helped the company in the talks? | Its patents | Its size | The press | The bonus
? Why is the company offering a bonus? | To keep its employees | To attract customers | To buy patents | To celebrate a holiday
? What does B recommend? | Announcing the bonus soon | Canceling the merger | Hiring new staff | Waiting three years
C
A: I've got news from the lab. We've had a [breakthrough]!
B: Really? After {n:six/eight/nine} years of tests?
A: Yes. The new battery lasts {m:three/four/five} times longer than the old one.
B: This is a huge [milestone]. When can we announce it?
A: Not yet. Other scientists have to repeat the tests. The results must survive their [scrutiny].
B: You're right. If we're wrong, the [setback] could cost us our investors. I'll keep it quiet.
? What is the breakthrough about? | A battery | A medicine | A car | A telephone
? Why can't they announce it yet? | Others must check the results. | The investors said no. | The tests failed. | The lab is closed.
? What will B do? | Say nothing for now | Call the press | Repeat the tests | Look for investors
C
A: Why do you think [turnover] is so high in the {d:sales/design/support} department?
B: I spoke to the people who left. They worked late and saw no [incentive] to stay.
A: Couldn't we raise salaries?
B: Not this year. The [merger] has used the whole budget.
A: Then what about time? Each team could get a free day after every [milestone].
B: That costs very little, and it's what they asked for. I'll prepare a proposal by {w:Monday/Thursday/the tenth}.
? How did B learn why people leave? | By talking to them | By reading a report | By asking the director | By doing their job
? Why can't the company raise salaries? | The budget has been spent. | The contract says no. | The staff refused. | The director is away.
? What does A suggest? | Giving extra days off | Canceling the merger | Hiring more managers | Closing the department
T A merger under the microscope
When {a:Nova/Orion/Atlas} and {b:Delta/Prime/Vertex} announced their [merger], analysts called it a [milestone] for the industry. {n:Six/Eight/Nine} months later, the picture is less clear. Each company had its own computer system, and using both together proved harder than expected. In {m:March/June/October}, a failure left customers without service for two days. The [setback] had a cost: angry employees began to leave, and [turnover] doubled. Regulators have since placed the company under [scrutiny]. Nevertheless, its size gives it considerable [leverage] over suppliers, and costs are falling. Most investors, therefore, have decided to wait.
? How did analysts first react? | They praised the merger. | They ignored it. | They predicted failure. | They asked for an investigation.
? What most likely caused the failure? | The computers of the two companies | A lack of customers | A new law | A mistake by a supplier
? Why are investors willing to wait? | Costs are going down. | Turnover is low. | The regulators are satisfied. | The company has new managers.
T The accidental discovery
A scientific [breakthrough] often begins with a mistake. In {y:the nineties/the seventies/the eighties}, {N:Dr. Lee/Dr. Brown/Dr. Costa} was looking for a better paint. One Friday, the doctor left a sample out of the refrigerator and went on vacation. {n:Nine/Twelve/Twenty} days later, it was as hard as steel. As a paint, it was useless, and the team saw it as another [setback]. {N}, however, saw a new building material. The patent gave the small laboratory [leverage] with large manufacturers, and the first product was sold two years later. It was a [milestone] that nobody had planned.
? What was {N} trying to make? | A paint | A kind of steel | A refrigerator | A medicine
? What was {N}'s mistake? | Leaving a sample out | Breaking a machine | Losing the patent | Working on vacation
? What is the main idea of the text? | Mistakes can lead to discoveries. | Scientists should rest more. | Patents are too expensive. | Steel is a useful material.
T Why people stay
For years, {c:Orion/Atlas/Vertex} tried to reduce [turnover] with money. Every new bonus worked for a few months, and then people began to leave again. Two years ago, the new director, {N:Laura Costa/Emma Lee/Kate Brown}, tried something different. She interviewed {n:sixty/eighty/ninety} employees who had resigned. Almost nobody mentioned their salary. They had left because nobody listened to them. She therefore gave each team the right to choose its own work. The board placed the plan under close [scrutiny], but the results were a [breakthrough]: last year, only {p:three/four/six} people left. The best [incentive] is respect, and each [milestone] is now celebrated by the team that reached it.
? What was the problem with every bonus? | Its effect didn't last. | It was illegal. | It was too small. | Nobody received it.
? Why had most employees left? | They felt ignored. | They earned too little. | They had to move. | They had problems with the building.
? What did {N} change? | Teams choose their own work. | Salaries are higher. | Employees work from home. | The board meets every week.
#C1-1
C
A: The roof of my apartment is leaking again. I'm the [tenant] in number {n:nine/twelve/thirty}.
B: I'm sorry. The repair is covered by a [warranty], so I'll send a builder today.
A: Water has already ruined my {o:sofa/computer/carpet}. Who accepts [liability] for that?
B: We do. We knew about the roof, and we should have fixed it properly.
A: So I can ask for a [reimbursement]?
B: Yes. Send me the receipt, and you'll have the money within {d:ten/fifteen/twenty} days.
? Why is A calling? | A roof is leaking. | The rent is too high. | A key is lost. | The neighbors are noisy.
? Why does B accept liability? | The problem was already known. | The builder refused to pay. | The law has changed. | The contract has ended.
? What does A need to send? | A receipt | A photo of the roof | A new contract | The rent
C
A: Is it true that our [subsidiary] in {c:Lima/Madrid/Dublin} may face [bankruptcy]?
B: I'm afraid so. It produced too much, and it can't sell the [surplus].
A: Would the parent company have to pay its debts?
B: No, our [liability] is limited. But we'd lose the {n:six/eight/nine} million dollars we put into it.
A: Is there any way to save it?
B: It owns the building, and the [tenant] on the first floor wants to buy it. That money would pay the debts.
? Why is the subsidiary in trouble? | It produced too much. | It lost a lawsuit. | It moved its office. | Its manager resigned.
? What could the company lose? | Its investment | Its name | Its employees | Its license
? What could the subsidiary do? | Sell a building | Change its prices | Ask for more money | Close the parent company
C
A: I'd like [reimbursement] for this {o:printer/projector/scanner}. It broke after {m:one month/two months/six weeks}.
B: It's still under [warranty], so we can repair it for free.
A: You have already repaired it {n:two/three} times, and it keeps breaking.
B: I see. In that case, the law says we must return your money or replace it, and we take [compliance] seriously.
A: What could you replace it with?
B: We have a [surplus] of a newer model. It's better, and you can take one today.
? What does A want at first? | Money back | A repair | A newer model | A discount
? Why isn't another repair a good solution? | The machine keeps breaking. | It is too expensive. | The warranty has ended. | The parts are missing.
? What does B finally offer? | A newer model | A longer warranty | A partial refund | A free repair
T Notice to tenants
Following the [bankruptcy] of the previous owner, {c:Star/River/Stone} Properties is now responsible for this building. What does this mean for you? Every [tenant] must sign a new contract before {m:March/June/September} first. Don't worry: rents will not change for {n:six/nine/twelve} months. We will begin with the elevator. It is very old, and its [warranty] has expired. We will replace it to ensure [compliance] with safety rules. We also know that the previous owner ignored many requests, and that some of you paid for urgent repairs. If so, send us the original receipts, and you will receive a [reimbursement].
? Why is there a new owner? | The previous one went bankrupt. | The building was too old. | The tenants complained. | The elevator broke.
? What must tenants do before {m} first? | Sign a contract | Pay more rent | Leave the building | Repair the elevator
? Who can request money? | People who paid for repairs | Everyone who signs | New tenants only | The previous owner
T Too much of a good thing
A [surplus] is not always good news. When {c:Nova/Orion/Prime} opened a [subsidiary] in {p:Asia/Europe/South America}, it produced {n:ninety/sixty/eighty} thousand heaters for the first winter. That winter was the warmest in history. With the warehouse full and [bankruptcy] close, the managers had to do something. First, they rented half of the building to a [tenant], which gave them some money. Then they extended the [warranty] on every heater to ten years. It was a risk, but it told customers that the product was good. The next winter was cold, and every heater was sold. Business schools still teach the case today.
? What caused the surplus? | A warm winter | A bad product | A lawsuit | High prices
? Why did the managers rent part of the building? | To get money | To hire more people | To store more heaters | To open a school
? What did the longer warranty tell customers? | The product was good. | The company was closing. | The price was lower. | The winter would be cold.
T The smallest word
When {N:Ms. Kim/Ms. Costa/Ms. Brown} became a [tenant] in an old building, she read all {n:twenty/thirty/forty} pages of the contract. Her neighbors laughed. Two years later, an old water heater broke and damaged every apartment on the floor. The owner denied any [liability] and refused to pay. {N} opened her contract at page {p:nine/twelve/fifteen}. It said that the owner must keep the building safe. That small word, must, changed everything. A judge agreed. The owner was ordered to make every repair in [compliance] with the contract, and all the neighbors received a [reimbursement]. Nobody laughed this time. Since then, they never sign a contract, or even a [warranty], without asking her first.
? Why did the neighbors think {N} was funny at first? | She read the whole contract. | She paid too much rent. | She called a judge. | She broke a heater.
? What did the owner not want to do? | Pay for the damage | Sign the contract | Sell the building | Meet the neighbors
? Why did the judge support {N}? | The contract made the owner responsible. | The building was very old. | The neighbors broke the heater. | The owner didn't come.
#C1-2
C
A: Have you finished the [draft] of the contract for the [venue]?
B: Yes, but I left the date open. The team hasn't reached a [consensus] on it.
A: We have to decide today. The {p:singer/speaker/director} can only come on {d:Friday/Saturday/the ninth}.
B: Then that's our date. What else should I add?
A: Something about a power failure. Last year's [outage] cost us {n:thirty/sixty/ninety} thousand dollars.
B: I'll ask someone with legal [expertise] to help me write that part.
? What was missing from the contract? | The date | The price | The address | The signature
? What happened last year? | The power failed. | The speaker resigned. | The contract was lost. | The venue closed.
? Why will B ask for help? | To write a legal text | To find a speaker | To repair the power | To choose a venue
C
A: I've just read the president's letter of [resignation].
B: So it's official. Who will replace her?
A: The board hasn't reached a [consensus], but {N:Emma Lee/Laura Costa/Kate Brown} has the [endorsement] of the founders.
B: How will the [workforce] react?
A: They will be pleased. She worked in the factory for {n:nine/eleven/twelve} years before she became a manager.
B: Then I'll prepare a [draft] of the announcement, and we'll add the name when the board has made its decision.
? What are the speakers discussing? | A change of president | A new factory | A company party | A salary increase
? Why will employees be pleased with {N}? | She has worked in the factory. | She raised salaries. | She founded the company. | She is a lawyer.
? What will B do? | Write an announcement | Talk to the founders | Choose the president | Visit the factory
C
A: The [outage] on {d:Monday/Tuesday/Thursday} lasted {n:three/five/six} hours. {p:Half/A third/Most} of the [workforce] had to go home.
B: Do we know what caused it?
A: The engineers with the most [expertise] think it was an old battery. They're replacing it now.
B: Good. But customers are complaining online. They couldn't place any orders.
A: I've written a [draft] of an apology. Could you read it?
B: Of course. Say what caused the problem and that it's been fixed. People want to know it won't happen again.
? What was the effect of the outage? | Many employees went home. | The engineers resigned. | The office moved. | Customers got a refund.
? What most likely caused the problem? | An old battery | A storm | A new machine | A mistake by an employee
? What does B suggest about the apology? | It should explain the problem. | It should be shorter. | It should offer money. | It should be sent next month.
T The right place
Choosing the [venue] for an international conference is rarely simple. This year, the committee met {n:four/five/seven} times without reaching a [consensus]. The main sponsor gave its [endorsement] to {c:Lima/Dublin/Toronto}, while most members preferred {k:Madrid/Chicago/Tokyo}. Then someone prepared a [draft] of the budget for each city, and the discussion ended: {c} was {p:twenty/thirty/forty} percent cheaper. There was only one worry. The city had suffered a power [outage] in the spring. The organizers therefore hired a local company with [expertise] in emergency generators, and they still spent less than they had planned.
? What finally decided the question? | The cost | The weather | The sponsor | The number of guests
? Why did the organizers hire a local company? | To be ready for a power failure | To write the budget | To choose the city | To advertise the event
? What does the text suggest about the decision? | It took a long time. | It was made by one person. | It surprised the sponsor. | It was changed later.
T An aging workforce
In many countries, a third of the [workforce] will retire within {n:ten/fifteen} years. The problem is not only the number of workers. Each retirement takes away decades of [expertise] that no manual can replace. A train company in {c:Chicago/Madrid/Toronto} has found an answer: every new employee works with an older one for {m:six/nine/twelve} months. {N:Mr. Costa/Mr. Lee/Mr. Brown}, who has repaired trains for {y:thirty/forty} years, writes each lesson as a [draft], and his students correct it. In this way, they learn, and his knowledge stays in the company. The idea has won the [endorsement] of the unions, and there is a growing [consensus] that other companies should copy it.
? What problem does the text describe? | Knowledge is lost when people retire. | Young people don't want to work. | Manuals are too expensive. | Trains are getting old.
? What does the train company do? | It puts new and older employees together. | It hires only young workers. | It closes training centers. | It pays for longer manuals.
? What do the unions think of the idea? | They support it. | They reject it. | They have not decided. | They want to change it.
T The letter that was never sent
After a difficult year, {N:Daniel/Peter/Omar/Mark} decided to leave his job. He wrote a letter of [resignation] and left the [draft] on his desk. That same afternoon, a power [outage] stopped the whole building. The backup system failed, and nobody had the [expertise] to repair it, except {N}. He worked for {n:six/eight/nine} hours. The next morning, the director thanked him in front of the whole [workforce]. "I had no idea how much we depend on you," she said, and she offered him {m:his own team/a better schedule/a new position}. When he finally got back to his desk, the letter was still there. {N} read it once more and threw it away.
? What did {N} plan to do? | Leave his job | Repair a computer | Ask for a vacation | Write a book
? Why was {N} important during the outage? | Only he could fix the system. | He called the director. | He had a flashlight. | He sent everyone home.
? Why didn't {N} send the letter? | He decided to stay. | It had mistakes. | The director read it. | It was too long.`;

const may = (t) => t.replace(/^\W*\w/, (c) => c.toUpperCase());
export const guiones = {}; // { 'A0-0': { C: [...], T: [...] } }: cada uno con sus líneas sin armar
let suyo, g;
for (const l of `${GUION}\n${GUION_MAS}`.split('\n')) { // los temas 4, 5 y 6 están en historias-mas.js
  if (l[0] === '#') { suyo = guiones[l.slice(1)] = { C: [], T: [] }; continue; }
  if (l === 'C') { g = { id: `C${suyo.C.length}`, lineas: [], pide: [] }; suyo.C.push(g); continue; }
  if (/^T /.test(l)) { g = { id: `T${suyo.T.length}`, titulo: l.slice(2), lineas: [], pide: [] }; suyo.T.push(g); continue; }
  if (l[0] === '?') g.pide.push(l.slice(2).split(' | ')); else g.lineas.push(l);
}
// Arma un guion: elige las piezas y devuelve { titulo, lineas: [[quién, texto con [palabra]]], pide }.
//  nombres: los de A y B. En las lecturas, quién es ''.
export function armaGuion(x, nombres = []) {
  // En las preguntas, A y B son quienes hablan. Al inicio de una opción, "A badge" es el artículo.
  const [a, b] = nombres, conNombre = (t, todas) => (!a || x.titulo ? t : t.replace(/\bB\b/g, b).replace(todas ? /\bA\b/g : /\bA(?='s\b|$| (?:lost|has|should|is|was|had|will|would|might|doesn't|forgot|works|changed|became|called|checked|refunded|ignored|found|wrote)\b)/g, a));
  const v = { a: nombres[0], b: nombres[1] }, l = {}, i = {};
  const llena = (t) => t.replace(/\{(\w)(?:~(\w))?(?::([^}]*))?\}/g, (_, k, con, ops) => { if (ops) { l[k] = ops.split('/'); i[k] = con ? i[con] : Math.floor(Math.random() * l[k].length); v[k] = l[k][i[k]]; } return v[k]; });
  const lineas = x.lineas.map((t) => { const m = t.match(/^([AB]): (.*)$/); return m ? [m[1], llena(m[2])] : ['', llena(t)]; });
  const pide = x.pide.map(([p, ...ops]) => {
    const sobran = {}, listas = ops.map((o) => may(llena(o.replace(/\{(\w)!\}/g, (_, k) => { sobran[k] ||= l[k].filter((y) => y !== v[k]).sort(() => Math.random() - 0.5); return sobran[k].pop() || '\0'; }))));
    return { pide: conNombre(llena(p), true), buena: conNombre(listas[0]), malas: [...new Set(listas.slice(1))].filter((o) => !o.includes('\0') && o !== listas[0]).map((o) => conNombre(o)) };
  });
  return { id: x.id, titulo: x.titulo && llena(x.titulo), lineas, pide };
}
