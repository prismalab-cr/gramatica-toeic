// Partes 3 y 4 del examen: 13 conversaciones y 10 charlas originales, con 3 preguntas cada una.
// Conversación o charla: [tipo, voces, [[quién, qué dice]], preguntas, tabla?]
// Pregunta: [habilidad, pregunta, [respuestas, la correcta primero], prueba, por qué, [por qué no las otras]]
// La prueba es el pedazo exacto de lo que se oye que da la respuesta. Habilidades: idea (tema o propósito),
// dato, infiere, intencion (qué quiso decir), sigue (qué hará) y grafico (cruzar con la tabla).
export const parte3 = [
  ['conversation', { M: 'M1', W: 'W3' }, [
    ['W', 'Hello, this is Hannah Cole. I bought a pair of running shoes from your Web site last week, but the box that arrived today has two left shoes in it.'],
    ['M', 'Oh, I\'m so sorry about that. I can send you a new pair right away. Could you give me your order number?'],
    ['W', 'It\'s four seven one nine. The thing is, I\'m running in a race on Sunday, so I really need them by then.'],
    ['M', 'I understand. In that case, I\'ll upgrade you to overnight shipping at no charge. You\'ll have them tomorrow, and you can use the same box to return the others.']],
  [
    ['idea', 'Why is the woman calling?', ['To report a mistake with an order', 'To ask about a store\'s location', 'To cancel a delivery', 'To sign up for a race'], 'the box that arrived today has two left shoes in it', 'Le llegaron dos zapatos izquierdos: hubo un error con su pedido.', ['Nadie pregunta por una tienda: compró en la página web.', 'No cancela nada. Quiere el par correcto.', 'La carrera se menciona, pero ya está inscrita. Es solo la razón de la prisa.']],
    ['dato', 'What information does the man request?', ['An order number', 'A shoe size', 'A credit card number', 'A mailing address'], 'Could you give me your order number?', 'Lo pide directamente: <b lang="en">Could you give me your order number?</b>', ['Parece lógico al hablar de zapatos, pero no lo pide.', 'No se habla de pagar.', 'Habla de enviar, pero no pide la dirección.']],
    ['dato', 'What does the man offer to do?', ['Provide faster shipping for free', 'Refund the full price', 'Send a discount coupon', 'Hold an item at a store'], 'I\'ll upgrade you to overnight shipping at no charge', '<b lang="en">Overnight shipping at no charge</b> se dice con otras palabras: envío más rápido y gratis.', ['No devuelve el dinero: manda otro par.', 'No se menciona ningún descuento.', 'El par llega a su casa, no a una tienda.']],
  ]],
  ['conversation', { M: 'M4', W: 'W1' }, [
    ['M', 'Lena, do you have a minute? The caterer just called. They can\'t serve the grilled fish at Thursday\'s client dinner because their supplier is out of stock.'],
    ['W', 'That\'s a shame. Can they replace it with something else? Two of our guests don\'t eat meat.'],
    ['M', 'They suggested a mushroom pasta. It\'s actually a bit cheaper, too.'],
    ['W', 'That sounds fine. I\'ll e-mail the guests now to make sure nobody has a problem with the new menu.']],
  [
    ['idea', 'What are the speakers discussing?', ['A change to a menu', 'A restaurant review', 'A delayed flight', 'A new client\'s contract'], 'They can\'t serve the grilled fish at Thursday\'s client dinner', 'No habrá pescado y buscan otro plato: cambia el menú de la cena.', ['Se habla de comida, pero nadie opina de un restaurante.', 'No se habla de vuelos.', 'La cena es con clientes, pero no se habla de un contrato.']],
    ['dato', 'What does the woman say about some guests?', ['They do not eat meat.', 'They will arrive late.', 'They requested fish.', 'They have canceled.'], 'Two of our guests don\'t eat meat', 'Lo dice así: dos de los invitados no comen carne.', ['No se habla de la hora de llegada.', 'El pescado estaba en el menú, pero no se dice que lo pidieran ellos.', 'Nadie ha cancelado.']],
    ['sigue', 'What will the woman do next?', ['Contact the guests', 'Call the caterer', 'Visit a supplier', 'Print new menus'], 'I\'ll e-mail the guests now', '<b lang="en">I\'ll e-mail the guests now</b>. <b lang="en">Contact</b> resume "escribir un correo".', ['El <b lang="en">caterer</b> ya llamó, y habló con el hombre.', 'El proveedor es del servicio de comida, no de ella.', 'Habla del menú nuevo, pero no de imprimirlo.']],
  ]],
  ['conversation', { M: 'M2', W: 'W4' }, [
    ['W', 'Good morning. I have an interview with Mr. Barros at nine thirty, but I couldn\'t find anywhere to park, so I left my car in front of the building.'],
    ['M', 'Oh, that area is only for deliveries. You\'ll have to move it, I\'m afraid. There\'s a visitors\' garage behind the building, on Pine Street.'],
    ['W', 'Is it expensive? I only have a few coins with me.'],
    ['M', 'It\'s free if I stamp your ticket. Just bring it to me here at the front desk. And don\'t worry, I\'ll let Mr. Barros know you\'re on your way.']],
  [
    ['infiere', 'Who most likely is the man?', ['A receptionist', 'A delivery driver', 'A parking attendant', 'A job applicant'], 'Just bring it to me here at the front desk', 'Está en el <b lang="en">front desk</b> y avisa a Mr. Barros: es recepcionista.', ['Las entregas se mencionan solo por la zona donde se estacionó.', 'Explica dónde estacionar, pero trabaja en la recepción.', 'La que viene a una entrevista es ella.']],
    ['dato', 'What problem does the man mention?', ['A car is parked in the wrong place.', 'An interview has been canceled.', 'A garage is full.', 'A package is missing.'], 'that area is only for deliveries', 'Esa zona es solo para entregas, así que el carro está mal estacionado.', ['La entrevista sigue en pie: avisará que ya viene.', 'Hay un garaje para visitantes y no dice que esté lleno.', 'Se dice <b lang="en">deliveries</b>, pero no falta ningún paquete.']],
    ['dato', 'What should the woman bring to the man?', ['A parking ticket', 'Some coins', 'A copy of her résumé', 'An identification card'], 'It\'s free if I stamp your ticket. Just bring it to me', '<b lang="en">It</b> es el tiquete del garaje: si él lo sella, no paga.', ['Ella habla de monedas, pero él dice que es gratis.', 'Iría bien con una entrevista, pero no se menciona.', 'Es común en una recepción, pero nadie la pide.']],
  ]],
  ['conversation with three speakers', { M: 'M3', W: 'W1', X: 'W4' }, [
    ['M', 'Thanks for coming in. As I said on the phone, my wife and I want to redo our kitchen before the end of summer.'],
    ['W', 'We\'d be happy to help. This is Fiona, our designer. She\'ll be drawing up the plans.'],
    ['X', 'Nice to meet you. I looked at the photos you sent. My main concern is storage. There are hardly any cabinets.'],
    ['M', 'Exactly! We keep half of our dishes in the garage.'],
    ['X', 'Then I\'d suggest cabinets that go all the way up to the ceiling. I can stop by and take measurements on Friday, if you\'re free.'],
    ['M', 'Friday afternoon works. I finish work at two.']],
  [
    ['idea', 'What does the man want to do?', ['Renovate a kitchen', 'Sell a house', 'Rent a garage', 'Buy some dishes'], 'my wife and I want to redo our kitchen', '<b lang="en">Redo</b> es rehacer. <b lang="en">Renovate</b> dice lo mismo con otra palabra.', ['Quiere arreglar su casa, no venderla.', 'Ya tiene garaje: ahí guarda platos.', 'Los platos se mencionan porque no le caben.']],
    ['dato', 'What is Fiona concerned about?', ['A lack of storage space', 'The cost of materials', 'The size of a window', 'A deadline'], 'My main concern is storage. There are hardly any cabinets', '<b lang="en">Hardly any</b> es casi ninguno: falta espacio para guardar.', ['No se habla de precios.', 'No se menciona ninguna ventana.', 'El plazo (fin del verano) lo dice el hombre, no es la preocupación de Fiona.']],
    ['sigue', 'What will most likely happen on Friday?', ['Fiona will take some measurements.', 'The man will choose some paint.', 'Some cabinets will be delivered.', 'A contract will be signed.'], 'I can stop by and take measurements on Friday', 'Fiona ofrece ir el viernes a medir, y el hombre acepta.', ['No se habla de pintura.', 'Los gabinetes son solo una idea todavía.', 'Nadie habla de firmar.']],
  ]],
  ['conversation', { M: 'M1', W: 'W2' }, [
    ['W', 'Hi, Greg. Did you see that the museum is looking for tour guides for its evening program?'],
    ['M', 'I did, and I\'m thinking about applying. I studied art history, and I\'ve always enjoyed talking to visitors.'],
    ['W', 'You\'d be perfect. Just be careful, applications are due this Friday, and they want two letters of recommendation.'],
    ['M', 'Two? I only have one. My old supervisor is on vacation, and I doubt she\'s checking her e-mail.'],
    ['W', 'Well, I supervised you on the summer festival project. I could write something tonight.']],
  [
    ['idea', 'What are the speakers mainly discussing?', ['A job opening', 'A museum exhibit', 'A vacation plan', 'An art class'], 'the museum is looking for tour guides', 'El museo busca guías: es una vacante de trabajo.', ['Es en un museo, pero no hablan de una exposición.', 'Las vacaciones son de la antigua supervisora.', 'Greg estudió historia del arte, pero ya terminó.']],
    ['dato', 'What does the man say he needs?', ['Another recommendation letter', 'More work experience', 'A new e-mail address', 'A museum ticket'], 'Two? I only have one', 'Piden dos cartas y tiene una: le falta otra.', ['No dice que le falte experiencia.', 'El correo se menciona porque su supervisora no lo revisa.', 'No quiere visitar el museo, quiere trabajar ahí.']],
    ['intencion', 'Why does the woman say, "I supervised you on the summer festival project"?', ['To show that she can help', 'To correct a mistake', 'To ask for a favor', 'To complain about some work'], 'I could write something tonight', 'Como fue su jefa, puede escribir la carta. La frase que sigue lo aclara.', ['Nadie se equivocó.', 'Ella ofrece el favor, no lo pide.', 'No se queja: antes dijo que él sería perfecto.']],
  ]],
  ['conversation', { M: 'M4', W: 'W2' }, [
    ['M', 'Hi, I\'d like to check out, please. Room five twelve. The name\'s Whitfield.'],
    ['W', 'Certainly, Mr. Whitfield. How was your stay?'],
    ['M', 'Very comfortable, but there\'s a charge here for the minibar, and I never opened it.'],
    ['W', 'I apologize. That must be from the previous guest. I\'ll take it off right now. Will you be needing a taxi?'],
    ['M', 'No, thanks. My flight isn\'t until six, so I\'d like to walk around the old town. Could I leave my suitcase here?'],
    ['W', 'Of course. Here\'s a tag for it. Just show it to the porter when you come back.']],
  [
    ['infiere', 'Where is the conversation taking place?', ['At a hotel', 'At an airport', 'At a restaurant', 'At a car rental agency'], 'I\'d like to check out, please. Room five twelve', '<b lang="en">Check out</b>, el número de cuarto y <b lang="en">your stay</b> son de un hotel.', ['El vuelo es más tarde.', 'El minibar está en el cuarto.', 'Se menciona un taxi, no alquilar un carro.']],
    ['dato', 'What does the man say about a bill?', ['It includes an incorrect charge.', 'It has already been paid.', 'It is missing a discount.', 'It has the wrong name on it.'], 'there\'s a charge here for the minibar, and I never opened it', 'Le cobran un minibar que no usó: es un cobro equivocado.', ['Está saliendo y revisa la cuenta. No dice que ya pagó.', 'No se habla de descuentos.', 'Da su nombre, pero no está mal escrito.']],
    ['sigue', 'What will the man most likely do next?', ['Explore the area', 'Take a taxi', 'Board a plane', 'Have a meal'], 'I\'d like to walk around the old town', 'Quiere caminar por la parte antigua de la ciudad: <b lang="en">explore the area</b>.', ['Se lo ofrecen y dice que no.', 'El vuelo sale a las seis: falta mucho.', 'No se menciona comer.']],
  ]],
  ['conversation', { M: 'M2', W: 'W3' }, [
    ['M', 'Ingrid, how are the numbers for the new lunch delivery service?'],
    ['W', 'Better than I hoped. Orders went up thirty percent this month, mostly from offices downtown.'],
    ['M', 'Great! So the drivers must be busy.'],
    ['W', 'That\'s the problem. We only have four, and some customers waited over an hour last week. A few of them left bad reviews.'],
    ['M', 'Then let\'s bring in two more drivers before we advertise again. Could you put together the job posting today?'],
    ['W', 'Sure. I\'ll send you a draft after lunch.']],
  [
    ['dato', 'What does the woman say about the delivery service?', ['Its orders have increased.', 'It will end next month.', 'It is available only on weekends.', 'It has raised its prices.'], 'Orders went up thirty percent this month', '<b lang="en">Went up</b> es subir: <b lang="en">increased</b>.', ['Va creciendo, no va a terminar.', 'No se habla de días.', 'Lo que subió son los pedidos, no los precios.']],
    ['dato', 'What problem does the woman mention?', ['Some deliveries were slow.', 'Some food was cold.', 'A vehicle broke down.', 'A driver quit.'], 'some customers waited over an hour last week', 'Hubo clientes que esperaron más de una hora: entregas lentas.', ['Sería fácil suponerlo, pero no lo dice.', 'No se habla de vehículos dañados.', 'Son pocos conductores, pero ninguno renunció.']],
    ['dato', 'What does the man ask the woman to do?', ['Write a job advertisement', 'Reply to some reviews', 'Design a new menu', 'Interview some drivers'], 'Could you put together the job posting today?', '<b lang="en">Put together the job posting</b> es preparar el anuncio de empleo.', ['Las reseñas malas existen, pero no pide contestarlas.', 'No se habla del menú.', 'Primero hay que publicar el anuncio. Las entrevistas vendrían después.']],
  ]],
  ['conversation', { M: 'M3', W: 'W2' }, [
    ['W', 'Hi, Oliver. Are you ready for the software training this afternoon?'],
    ['M', 'Almost. I\'ve finished the slides, but I just heard that thirty people signed up. Room B only has twenty chairs.'],
    ['W', 'Oh. Well, the cafeteria is empty after two o\'clock.'],
    ['M', 'That could work. Is there a screen in there?'],
    ['W', 'There is. It\'s the one they use for the company movie nights. I\'ll let everybody know about the new location.']],
  [
    ['dato', 'What is the man preparing for?', ['A training session', 'A movie night', 'A job interview', 'A company lunch'], 'Are you ready for the software training this afternoon?', 'Da la capacitación de software esta tarde y ya terminó las diapositivas.', ['Las noches de cine explican por qué hay pantalla.', 'Nadie habla de entrevistas.', 'La cafetería sería solo el lugar.']],
    ['intencion', 'What does the woman imply when she says, "the cafeteria is empty after two o\'clock"?', ['An event could be held there.', 'It is too late to eat lunch.', 'The staff has gone home.', 'Some chairs have been removed.'], 'Room B only has twenty chairs', 'El cuarto B es pequeño. Ella propone la cafetería, y él contesta <b lang="en">that could work</b>.', ['Están buscando un lugar, no comida.', 'Vacía quiere decir disponible, no que se fueron.', 'Faltan sillas en el cuarto B, no en la cafetería.']],
    ['sigue', 'What does the woman say she will do?', ['Inform the participants', 'Set up some chairs', 'Print some slides', 'Reserve a hotel'], 'I\'ll let everybody know about the new location', '<b lang="en">Let everybody know</b> es avisar a todos: <b lang="en">inform</b>.', ['Las sillas eran el problema, pero no dice que las pondrá.', 'Las diapositivas son de él y ya están listas.', 'No se habla de hoteles.']],
  ]],
  ['conversation with three speakers', { W: 'W1', M: 'M1', N: 'M3' }, [
    ['W', 'Thanks for meeting with me. As you both know, our bakery on Mill Road has been so successful that I\'d like to open a second one.'],
    ['M', 'I think it\'s the right time. The question is where.'],
    ['N', 'I visited a space near the university yesterday. It\'s the right size, and the rent is reasonable.'],
    ['W', 'What about parking?'],
    ['N', 'There isn\'t any, but most students walk or take the bus.'],
    ['M', 'That\'s true. My worry is the summer, though. The students all go home for three months.'],
    ['W', 'Good point. Let\'s look at the sales of other shops in that area before we decide.']],
  [
    ['idea', 'What is the conversation mainly about?', ['Expanding a business', 'Hiring university students', 'Repairing a building', 'Changing a bus route'], 'I\'d like to open a second one', 'Quieren abrir una segunda panadería: ampliar el negocio.', ['Los estudiantes serían clientes, no empleados.', 'Buscan un local, no reparar uno.', 'El bus es solo cómo llegan los estudiantes.']],
    ['dato', 'What do the men say about the students?', ['Many of them do not drive to campus.', 'They prefer cheaper food.', 'They often work in shops.', 'They live near Mill Road.'], 'most students walk or take the bus', 'Caminan o van en bus, y el otro hombre lo confirma: <b lang="en">That\'s true</b>.', ['Se habla del precio del alquiler, no de la comida.', 'Se mencionan tiendas, pero no que trabajen ahí.', 'En Mill Road está la panadería actual.']],
    ['sigue', 'What does the woman suggest doing?', ['Reviewing some sales information', 'Visiting a university', 'Negotiating the rent', 'Surveying customers'], 'Let\'s look at the sales of other shops in that area', '<b lang="en">Look at the sales</b> es revisar datos de ventas.', ['Uno de los hombres ya visitó el local.', 'El alquiler ya les parece razonable.', 'No propone preguntarles a los clientes.']],
  ]],
  ['conversation', { M: 'M1', W: 'W4' }, [
    ['M', 'Doctor Lindqvist\'s office. This is Marcus.'],
    ['W', 'Hi, Marcus. This is Paula Reyes. I have a checkup tomorrow at eleven, but something has come up at work. Is there anything later in the day?'],
    ['M', 'Let me see. I\'m afraid tomorrow\'s fully booked. The next opening is Monday at eight fifteen in the morning.'],
    ['W', 'That\'s early, but I\'ll take it. Do I still need to skip breakfast?'],
    ['M', 'Yes, please don\'t eat anything for eight hours before the blood test. And please arrive ten minutes early, because we have a new patient form for you to fill out.']],
  [
    ['idea', 'Why is the woman calling?', ['To reschedule an appointment', 'To ask for test results', 'To update her address', 'To pay a bill'], 'Is there anything later in the day?', 'No puede ir mañana a las once y pide otra hora: cambiar la cita.', ['El examen de sangre todavía no se hace.', 'Hay un formulario, pero ella no llama por eso.', 'No se habla de pagos.']],
    ['dato', 'What is the woman told to do before her visit?', ['Avoid eating', 'Drink some water', 'Call her insurance company', 'Get some exercise'], 'please don\'t eat anything for eight hours', '<b lang="en">Don\'t eat anything</b> dicho de otra forma: <b lang="en">avoid eating</b>.', ['Es un consejo común, pero no se dice.', 'No se menciona el seguro.', 'No se menciona ejercicio.']],
    ['dato', 'Why should the woman arrive early?', ['To complete some paperwork', 'To find a parking space', 'To meet a new doctor', 'To have breakfast'], 'we have a new patient form for you to fill out', '<b lang="en">Fill out a form</b> es <b lang="en">complete some paperwork</b>.', ['Sería lógico, pero no se dice.', 'Lo nuevo es el formulario, no el médico.', 'Al contrario: no debe desayunar.']],
  ]],
  ['conversation', { M: 'M3', W: 'W1' }, [
    ['W', 'Hi, I\'m calling about the Garden Room. I\'d like to reserve it for my company\'s anniversary party in June.'],
    ['M', 'Lovely. How many guests are you expecting?'],
    ['W', 'Sixty at first, but we\'ve just invited the staff from our Dover branch too, so now it\'s about eighty-five.'],
    ['M', 'Then the Garden Room will be too small. Let me check our other rooms. Yes, there\'s one that holds up to a hundred, and it\'s available all month.'],
    ['W', 'Perfect. Could we decorate it the night before?'],
    ['M', 'That\'s fine, as long as you\'re finished by ten. I\'ll e-mail you the agreement this afternoon.']],
  [
    ['idea', 'What type of event is the woman planning?', ['An anniversary celebration', 'A wedding', 'A retirement dinner', 'A product launch'], 'my company\'s anniversary party in June', 'Es la fiesta de aniversario de su empresa.', ['Es una fiesta en un salón, pero de una empresa.', 'Nadie se jubila.', 'No se presenta ningún producto.']],
    ['grafico', 'Look at the graphic. Which room will the woman most likely reserve?', ['The Terrace Room', 'The Garden Room', 'The Library', 'The Grand Hall'], 'there\'s one that holds up to a hundred', 'Lo que se oye es "hasta cien". En la tabla, 100 personas es el Terrace Room.', ['Es el que pidió primero, pero es pequeño: 60 personas.', 'La tabla dice 40 personas.', 'Tiene espacio de sobra, pero son 250, y él dijo cien.']],
    ['dato', 'What will the man send the woman?', ['A contract', 'A guest list', 'Some photographs', 'A menu'], 'I\'ll e-mail you the agreement this afternoon', '<b lang="en">Agreement</b> aquí es el contrato.', ['La lista la tendría ella.', 'No se mencionan fotos.', 'No se habla de comida.']],
  ], { t: 'Harbor House Event Rooms', filas: [['Room', 'Capacity'], ['The Library', '40'], ['The Garden Room', '60'], ['The Terrace Room', '100'], ['The Grand Hall', '250']] }],
  ['conversation', { M: 'M2', W: 'W3' }, [
    ['M', 'Excuse me. I\'m trying to get to Brighton for a trade show, but the board says my train\'s been canceled.'],
    ['W', 'Yes, I\'m sorry. There\'s a problem with the signals. When do you need to be there?'],
    ['M', 'My presentation\'s at one o\'clock, so I have to arrive by noon at the latest.'],
    ['W', 'Then you should take the express. It costs a little more, but since your train was canceled, you won\'t have to pay the difference.'],
    ['M', 'Oh, that\'s great. Which way is it?'],
    ['W', 'Platform nine, just past the coffee shop. You\'d better hurry. It leaves in six minutes.']],
  [
    ['dato', 'Why is the man traveling to Brighton?', ['To give a presentation', 'To visit relatives', 'To repair some equipment', 'To interview for a job'], 'My presentation\'s at one o\'clock', 'Tiene una presentación en una feria comercial.', ['Es un viaje de trabajo.', 'El problema de señales es del tren, no su trabajo.', 'No habla de una entrevista.']],
    ['grafico', 'Look at the graphic. What time will the man most likely arrive in Brighton?', ['At 11:40', 'At 11:55', 'At 12:20', 'At 1:05'], 'you should take the express', 'Ella dice que tome el <b lang="en">express</b>. En la tabla, el express llega a las 11:40.', ['Es la hora del tren regional, que no le recomiendan.', 'Es el tren local, y llega después de mediodía.', 'Llegaría tarde a su presentación de la una.']],
    ['dato', 'What does the woman say about the cost?', ['The man will not pay extra.', 'The man must pay in cash.', 'The price went up recently.', 'Refunds take a few days.'], 'you won\'t have to pay the difference', 'No paga la diferencia: nada adicional.', ['No se dice cómo pagar.', 'El express cuesta más, pero no porque subiera hace poco.', 'No se habla de devolver dinero.']],
  ], { t: 'Trains to Brighton', filas: [['Service', 'Arrives'], ['Express', '11:40'], ['Regional', '11:55'], ['Local', '12:20'], ['Coastal', '1:05']] }],
  ['conversation', { M: 'M4', W: 'W2' }, [
    ['W', 'Hi, Colin. I\'m looking at the draft of our spring catalog, and I think there\'s a mistake on the page with the desk lamps.'],
    ['M', 'Really? I checked it twice. What\'s wrong?'],
    ['W', 'The Aurora is listed at forty-five dollars, but we agreed to lower it to thirty-nine.'],
    ['M', 'You\'re right. We changed it at last week\'s meeting. I\'ll correct it before I send the file to the printer.'],
    ['W', 'Thanks. And could you use a brighter photo on the cover? This one looks more like winter.'],
    ['M', 'Sure. I took some in the park on Sunday. Let me show you.']],
  [
    ['idea', 'What are the speakers reviewing?', ['A catalog', 'A budget', 'A floor plan', 'A magazine article'], 'I\'m looking at the draft of our spring catalog', 'Revisan el borrador del catálogo de primavera.', ['Hay precios, pero son de productos.', 'No se habla de planos.', 'Hay portada y fotos, pero es un catálogo.']],
    ['grafico', 'Look at the graphic. Which item number has an incorrect price?', ['L-20', 'L-10', 'L-30', 'L-40'], 'The Aurora is listed at forty-five dollars, but we agreed to lower it', 'El error es de la lámpara Aurora. En la tabla, Aurora es la L-20.', ['Es la Breeze.', 'Es la Comet. Cuesta 39 dólares, que es el precio nuevo de la Aurora: esa es la trampa.', 'Es la Delta.']],
    ['sigue', 'What will the man do next?', ['Show the woman some photos', 'Go to a park', 'Call a printing company', 'Attend a meeting'], 'I took some in the park on Sunday. Let me show you', '<b lang="en">Let me show you</b>: va a enseñarle las fotos que tomó.', ['Fue al parque el domingo pasado.', 'Enviará el archivo a la imprenta, pero después de corregirlo.', 'La reunión fue la semana pasada.']],
  ], { t: 'Desk Lamps', filas: [['Item', 'Name', 'Price'], ['L-10', 'Breeze', '$28'], ['L-20', 'Aurora', '$45'], ['L-30', 'Comet', '$39'], ['L-40', 'Delta', '$52']] }],
];

export const parte4 = [
  ['telephone message', { W: 'W3' }, [
    ['W', 'Hello, this message is for Mr. Adeyemi. This is Claire from Northgate Dry Cleaning. Your suit is ready, but while we were cleaning it, we noticed that a button is missing from the jacket.'],
    ['W', 'We have one that\'s almost the same, and we can sew it on for three dollars. If you\'d like us to do that, please call me back before five today. My number is five five five, oh one eight two.'],
    ['W', 'Also, please remember that we\'ll be closed on Monday for the holiday.']],
  [
    ['idea', 'What kind of business does the speaker work for?', ['A dry cleaner', 'A clothing store', 'A jewelry shop', 'A hotel'], 'This is Claire from Northgate Dry Cleaning', 'Lo dice al presentarse: <b lang="en">Dry Cleaning</b> es una tintorería.', ['Habla de un traje, pero no lo vende: lo limpió.', 'No se habla de joyas.', 'Algunos hoteles lavan ropa, pero ella dice otra cosa.']],
    ['dato', 'What problem does the speaker mention?', ['A button is missing.', 'A stain cannot be removed.', 'A jacket was lost.', 'A bill was not paid.'], 'we noticed that a button is missing from the jacket', 'A la chaqueta le falta un botón.', ['No se habla de manchas.', 'La chaqueta está ahí. Lo que falta es el botón.', 'Dice un precio, pero es por coser el botón.']],
    ['dato', 'Why should the listener return the call?', ['To approve a repair', 'To make a complaint', 'To give an address', 'To confirm a holiday schedule'], 'If you\'d like us to do that, please call me back', '<b lang="en">That</b> es coser un botón nuevo. Debe llamar para decir que sí.', ['Nadie se está quejando.', 'No piden la dirección.', 'El feriado es solo un aviso.']],
  ]],
  ['announcement', { M: 'M2' }, [
    ['M', 'Attention, shoppers. Thank you for visiting Fairfield Market. For the next hour only, all bread and pastries from our bakery are half price.'],
    ['M', 'You\'ll find them at the back of the store, next to the dairy section. And don\'t forget to pick up a free reusable bag at the checkout when you spend thirty dollars or more.'],
    ['M', 'Please note that the store will close at eight tonight, one hour earlier than usual, so that we can install new freezers.']],
  [
    ['dato', 'What is being offered at a discount?', ['Baked goods', 'Dairy products', 'Frozen food', 'Reusable bags'], 'all bread and pastries from our bakery are half price', '<b lang="en">Bread and pastries</b> en dos palabras es <b lang="en">baked goods</b>. <b lang="en">Half price</b> es mitad de precio.', ['Los lácteos solo indican dónde está el pan.', 'Los congeladores son la razón del cierre.', 'Las bolsas son gratis, no con descuento.']],
    ['dato', 'How can customers receive a free item?', ['By spending a certain amount', 'By joining a club', 'By arriving early', 'By completing a survey'], 'when you spend thirty dollars or more', 'Hay que gastar treinta dólares o más.', ['No se menciona ningún club.', 'La oferta dura una hora, pero la bolsa no depende de eso.', 'No hay encuesta.']],
    ['dato', 'Why will the store close early?', ['Some equipment will be installed.', 'It is a national holiday.', 'A staff meeting will be held.', 'Bad weather is expected.'], 'so that we can install new freezers', '<b lang="en">New freezers</b> son equipo: <b lang="en">some equipment</b>.', ['No se habla de un feriado.', 'No se menciona reunión.', 'No se menciona el clima.']],
  ]],
  ['excerpt from a meeting', { W: 'W1' }, [
    ['W', 'Before we finish, I want to talk about our customer calls. Last month, we answered ninety percent of them within two minutes, which is our best result ever. So, well done, everyone.'],
    ['W', 'However, many callers still have to repeat their information when they\'re transferred. That\'s frustrating for them. Starting next week, you\'ll be able to add notes that the next person can see on the screen.'],
    ['W', 'Daniel will show each team how it works. Please check the schedule by the door to find out when your team is meeting with him.']],
  [
    ['infiere', 'Who most likely are the listeners?', ['Customer service employees', 'Computer engineers', 'Sales clerks at a store', 'New customers'], 'I want to talk about our customer calls', 'Contestan llamadas de clientes: son de servicio al cliente.', ['Usarán un sistema nuevo, pero no lo programan.', 'Atienden por teléfono, no en una tienda.', 'Hablan de los clientes, no con ellos.']],
    ['dato', 'What problem does the speaker mention?', ['Callers must give information more than once.', 'Calls are not answered quickly.', 'Some notes were deleted.', 'A screen is broken.'], 'many callers still have to repeat their information', '<b lang="en">Repeat</b> es <b lang="en">more than once</b>: más de una vez.', ['Al contrario: fue el mejor resultado.', 'Las notas son la solución y empiezan la otra semana.', 'La pantalla solo es donde se verán las notas.']],
    ['dato', 'What are the listeners asked to do?', ['Look at a schedule', 'Write a report', 'Call Daniel', 'Close the door'], 'Please check the schedule by the door', '<b lang="en">Check the schedule</b> es <b lang="en">look at a schedule</b>.', ['No se pide ningún informe.', 'Daniel se reunirá con cada equipo: no hay que llamarlo.', 'El horario está junto a la puerta. Esa es la trampa.']],
  ]],
  ['radio broadcast', { M: 'M3' }, [
    ['M', 'Good evening, and welcome to Local Matters. After two years of construction, the Elm Street Library will finally reopen this Saturday.'],
    ['M', 'The building now has a children\'s area, a small café, and, thanks to a gift from the Porter family, a recording studio that anyone with a library card can use for free.'],
    ['M', 'Joining me now is the library\'s director, Susan Okoye. She\'ll tell us about the opening day activities. Then we\'ll take your questions, so have your phones ready.']],
  [
    ['idea', 'What is the broadcast mainly about?', ['The reopening of a library', 'The history of a street', 'A children\'s book', 'A music festival'], 'the Elm Street Library will finally reopen this Saturday', 'La biblioteca vuelve a abrir el sábado.', ['Elm Street es solo el nombre.', 'Hay un área para niños, no un libro.', 'El estudio de grabación es parte de la biblioteca.']],
    ['dato', 'What is mentioned about the recording studio?', ['It was paid for by a donation.', 'It is only for children.', 'It must be reserved online.', 'It will open next year.'], 'thanks to a gift from the Porter family', '<b lang="en">A gift</b> de una familia es una donación: <b lang="en">donation</b>.', ['Es para cualquiera con tarjeta. Lo de niños es otra área.', 'No se habla de reservar.', 'Abre con la biblioteca, este sábado.']],
    ['sigue', 'What will listeners hear next?', ['An interview', 'A weather report', 'Some music', 'An advertisement'], 'Joining me now is the library\'s director', 'La directora está con él y va a hablar: una entrevista.', ['No se menciona el clima.', 'Hay un estudio de grabación, pero no anuncia música.', 'No anuncia una pausa comercial.']],
  ]],
  ['talk', { W: 'W4' }, [
    ['W', 'Welcome to the Silver Lake Chocolate Factory. I\'m Imogen, and I\'ll be showing you around today. The tour takes about forty-five minutes.'],
    ['W', 'We\'ll start in the roasting room, which can get quite hot, so you may want to leave your coats in the lockers behind you. You\'re welcome to take pictures anywhere except in the design kitchen, where we test our new recipes.'],
    ['W', 'At the end, everyone gets to make a chocolate bar to take home. All right, please put on these hats, and we\'ll begin.']],
  [
    ['infiere', 'Who most likely is the speaker?', ['A tour guide', 'A cooking teacher', 'A factory inspector', 'A photographer'], 'I\'ll be showing you around today', '<b lang="en">Show you around</b> es mostrar el lugar: es la guía.', ['Harán una barra de chocolate, pero es parte de la visita.', 'Trabaja con visitantes, no revisa la fábrica.', 'Habla de fotos porque los visitantes pueden tomarlas.']],
    ['dato', 'What does the speaker say about the design kitchen?', ['Photography is not allowed there.', 'It is very hot.', 'It is closed today.', 'Visitors can cook there.'], 'take pictures anywhere except in the design kitchen', '<b lang="en">Except</b> es excepto: en todos lados menos ahí.', ['El que se calienta es el <b lang="en">roasting room</b>.', 'No dice que esté cerrada.', 'Ahí prueban recetas los de la fábrica.']],
    ['sigue', 'What will the listeners do next?', ['Put on some hats', 'Taste some chocolate', 'Take a group photo', 'Buy souvenirs'], 'please put on these hats, and we\'ll begin', 'Lo pide justo antes de empezar.', ['El chocolate viene al final.', 'Pueden tomar fotos, pero no es lo que sigue.', 'Se llevan una barra, pero no se habla de comprar.']],
  ]],
  ['telephone message', { M: 'M4' }, [
    ['M', 'Hi, Beth. It\'s Simon. I\'m at the convention center, setting up our booth for tomorrow. The tables and the lights are here, but the box with the product samples hasn\'t arrived.'],
    ['M', 'I called the shipping company, and they say it won\'t be here until tomorrow night. That\'s after the show ends! I know you\'re driving here in the morning, and there\'s still a box of samples in my office.'],
    ['M', 'It\'s under the desk, and the door\'s open. Let me know if you get this message. Thanks!']],
  [
    ['idea', 'What is the speaker doing?', ['Preparing for an event', 'Moving to a new office', 'Shopping for furniture', 'Driving to a meeting'], 'I\'m at the convention center, setting up our booth for tomorrow', '<b lang="en">Setting up our booth</b> es armar el puesto para la feria de mañana.', ['La oficina se menciona por la caja.', 'Las mesas son para el puesto.', 'La que conduce es Beth, y mañana.']],
    ['dato', 'What problem does the speaker mention?', ['A shipment will arrive too late.', 'Some lights are broken.', 'A door is locked.', 'Some samples are damaged.'], 'they say it won\'t be here until tomorrow night', 'La caja llega mañana por la noche, cuando la feria ya terminó.', ['Las luces ya están ahí y no dice que fallen.', 'La puerta está abierta.', 'Las muestras no han llegado, pero no están dañadas.']],
    ['intencion', 'What does the speaker imply when he says, "there\'s still a box of samples in my office"?', ['He wants the listener to bring it.', 'He forgot to pay for it.', 'He plans to throw it away.', 'He thinks the box is too heavy.'], 'I know you\'re driving here in the morning', 'Beth viene en carro mañana y él le dice dónde está la caja: le pide que la traiga, sin decirlo directo.', ['No se habla de pagar.', 'La necesita para la feria.', 'No se habla del peso.']],
  ]],
  ['news report', { W: 'W2' }, [
    ['W', 'In business news, the furniture maker Hollis and Vane announced today that it will move its main factory from Denton to Carver City next spring. The company says the new building is closer to the port, which will cut its shipping costs in half.'],
    ['W', 'All two hundred employees have been offered jobs at the new location, and the company will help pay their moving expenses.'],
    ['W', 'The mayor of Denton said she was disappointed, but added that three other companies have already asked about the old factory.']],
  [
    ['idea', 'What is the news report about?', ['A company\'s relocation', 'A new shipping law', 'An election for mayor', 'A furniture sale'], 'it will move its main factory from Denton to Carver City', '<b lang="en">Move</b> de una ciudad a otra es <b lang="en">relocation</b>.', ['Los envíos son la razón, pero no hay ninguna ley.', 'Habla la alcaldesa, pero no hay elecciones.', 'Hacen muebles, pero no anuncian una venta.']],
    ['dato', 'What advantage does the company mention?', ['Lower transportation costs', 'A larger showroom', 'Cheaper materials', 'More skilled workers'], 'which will cut its shipping costs in half', '<b lang="en">Shipping costs</b> es <b lang="en">transportation costs</b>, y bajan a la mitad.', ['No se habla de una sala de exhibición.', 'Lo que baja es el envío, no los materiales.', 'Se llevan a los mismos empleados.']],
    ['infiere', 'What is suggested about the old factory?', ['Other businesses are interested in it.', 'It will be torn down.', 'It was damaged.', 'The city plans to buy it.'], 'three other companies have already asked about the old factory', 'Si tres empresas ya preguntaron, les interesa.', ['No se habla de demolerla.', 'No se dice que tenga daños.', 'Preguntaron empresas, no la ciudad.']],
  ]],
  ['excerpt from a meeting', { M: 'M1' }, [
    ['M', 'Good morning, team. As you know, the hotel will be full this weekend because of the marathon. We\'re expecting more than two hundred guests to check in on Friday alone.'],
    ['M', 'Now, I know that some of you asked for Friday off. I looked at the numbers again last night. We need everyone.'],
    ['M', 'To thank you, I\'m giving each of you an extra vacation day that you can use anytime this year. Also, breakfast will start at five on Saturday, since the runners have to leave early. Kitchen staff, please see me after this meeting.']],
  [
    ['dato', 'Why will the hotel be busy?', ['A sports event is taking place.', 'A holiday is approaching.', 'A conference is being held.', 'A new wing has opened.'], 'the hotel will be full this weekend because of the marathon', 'Un maratón es un evento deportivo: <b lang="en">sports event</b>.', ['No se menciona ningún feriado.', 'No se habla de conferencias.', 'No se habla de una ampliación.']],
    ['intencion', 'What does the speaker mean when he says, "We need everyone"?', ['Requests for time off are denied.', 'More staff should be hired.', 'All the guests must check in.', 'Everyone did a good job.'], 'some of you asked for Friday off', 'Algunos pidieron el viernes libre. Si los necesita a todos, la respuesta es no.', ['Habla del equipo que ya tiene.', 'Habla del personal, no de los huéspedes.', 'Agradece después, pero esta frase contesta a los permisos.']],
    ['dato', 'What will happen on Saturday?', ['Breakfast will be served early.', 'A bonus will be paid.', 'The kitchen will be closed.', 'A meeting will be held.'], 'breakfast will start at five on Saturday', 'El desayuno empieza a las cinco porque los corredores salen temprano.', ['Les da un día de vacaciones, no dinero.', 'Al contrario: abre más temprano.', 'La reunión con la cocina es hoy, después de esta.']],
  ]],
  ['announcement', { W: 'W3' }, [
    ['W', 'Good afternoon, and welcome to the second day of the Green Building Conference. I hope you all enjoyed your lunch.'],
    ['W', 'I have one change to announce. Professor Lund\'s flight was delayed, so he won\'t be able to speak at two o\'clock. He\'ll switch places with Ms. Farrow, who will speak at two instead.'],
    ['W', 'Everything else on the program stays the same. And if you haven\'t picked up your conference bag yet, please stop by the desk in the lobby. There\'s a ticket for tonight\'s boat tour inside.']],
  [
    ['infiere', 'When is the announcement being made?', ['In the afternoon', 'Early in the morning', 'In the evening', 'At midnight'], 'Good afternoon, and welcome to the second day', 'Dice <b lang="en">good afternoon</b> y acaban de almorzar.', ['Ya almorzaron.', 'El paseo en bote es esta noche, todavía no.', 'No hay nada que lo indique.']],
    ['grafico', 'Look at the graphic. When will Professor Lund give his talk?', ['At 4:00', 'At 2:00', 'At 3:00', 'At 5:00'], 'He\'ll switch places with Ms. Farrow', '<b lang="en">Switch places</b> es cambiar de lugar. Ms. Farrow estaba a las 4:00, así que él pasa a las 4:00.', ['Era su hora original, y ahora la toma Ms. Farrow.', 'Es la de Mr. Chen, que no cambia.', 'Es la de Dr. Amari, que no cambia.']],
    ['dato', 'What can listeners find in the conference bag?', ['A ticket', 'A map', 'A meal coupon', 'A name tag'], 'There\'s a ticket for tonight\'s boat tour inside', 'Adentro hay un boleto para el paseo en bote.', ['Es común en una conferencia, pero no se menciona.', 'El almuerzo ya pasó.', 'También es común, pero no se dice.']],
  ], { t: 'Day 2: Afternoon Program', filas: [['Time', 'Speaker'], ['2:00', 'Professor Lund'], ['3:00', 'Mr. Chen'], ['4:00', 'Ms. Farrow'], ['5:00', 'Dr. Amari']] }],
  ['telephone message', { M: 'M2' }, [
    ['M', 'Hello, Ms. Petrov. This is Alan from Greenway Landscaping. I\'m calling about the work on your garden this week.'],
    ['M', 'We\'re planning to plant the trees on the day you asked for, but the forecast says there will be heavy rain on that day, and the ground will be too wet. So I\'d like to do it on the sunny day instead.'],
    ['M', 'The price will be the same, of course. One more thing. Our truck is quite wide, so please move your car out of the driveway that morning. Please call me if the new day doesn\'t work for you.']],
  [
    ['idea', 'What is the purpose of the message?', ['To change the date of some work', 'To give a price estimate', 'To apologize for an error', 'To advertise a service'], 'So I\'d like to do it on the sunny day instead', '<b lang="en">Instead</b> es en lugar de: propone otro día.', ['El precio se menciona solo para decir que no cambia.', 'No hubo ningún error: es la lluvia.', 'Ella ya es clienta.']],
    ['grafico', 'Look at the graphic. When does the speaker want to plant the trees?', ['On Thursday', 'On Tuesday', 'On Wednesday', 'On Friday'], 'I\'d like to do it on the sunny day', 'Busca el día soleado en la tabla: solo el jueves dice <b lang="en">Sunny</b>.', ['La tabla dice nublado.', 'Es el día de lluvia fuerte, el que quiere evitar.', 'La tabla dice viento.']],
    ['dato', 'What is the listener asked to do?', ['Move a vehicle', 'Water some plants', 'Open a gate', 'Pay a deposit'], 'please move your car out of the driveway', '<b lang="en">Car</b> pasa a ser <b lang="en">vehicle</b>.', ['Habla de árboles, pero no pide regarlos.', 'No se menciona ningún portón.', 'No pide dinero.']],
  ], { t: 'Weather Forecast', filas: [['Day', 'Weather'], ['Tuesday', 'Cloudy'], ['Wednesday', 'Heavy rain'], ['Thursday', 'Sunny'], ['Friday', 'Windy']] }],
];
