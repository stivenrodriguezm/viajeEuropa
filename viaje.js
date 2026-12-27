// Guía pública. Los contactos, direcciones privadas y comprobantes se cargan en el dispositivo.
const cities={
 bog:['Bogotá','Colombia','es'],rom:['Roma','Italia','it'],mad:['Madrid','España','es'],tol:['Toledo','España','es'],amd:['Amden','Suiza','de'],zur:['Zúrich','Suiza','de'],zrh:['Aeropuerto de Zúrich','Suiza','de'],ams:['Ámsterdam','Países Bajos','nl'],mun:['Múnich','Alemania','de'],par:['París','Francia','fr']
}
const places={
 dor:['bog','El Dorado · Terminal 1',4.698,-74.141,'Salidas internacionales'],
 term:['rom','Estación central · Termini',41.901,12.5016,'Roma Termini'],
 cav:['rom','Metro Cavour',41.895,12.4935,'Barrio de Monti · Línea B'],
 trevi:['rom','Fuente de Trevi',41.9009,12.4833,'Fontana di Trevi'],
 pant:['rom','Panteón',41.8986,12.4769,'Piazza della Rotonda'],
 col:['rom','Coliseo',41.8902,12.4922,'Colosseo · Piazza del Colosseo'],
 foro:['rom','Foro y Palatino',41.8915,12.4865,'Foro Romano e Palatino'],
 tras:['rom','Trastévere',41.8894,12.47,'Trastevere'],
 bronce:['rom','Plaza de San Pedro',41.9022,12.4571,'Portone di Bronzo · Columnata derecha mirando a la basílica'],
 paul:['rom','Aula Pablo VI',41.9003,12.455,'Aula Paolo VI · Vaticano'],
 vat:['rom','Museos Vaticanos',41.9065,12.4536,'Musei Vaticani · Viale Vaticano'],
 maria:['rom','Santa María la Mayor',41.8976,12.4984,'Basilica di Santa Maria Maggiore'],
 esp:['rom','Plaza de España',41.9059,12.4823,'Piazza di Spagna'],
 nav:['rom','Plaza Navona',41.8992,12.4731,'Piazza Navona'],
 mend:['mad','Estación Méndez Álvaro',40.3954,-3.6786,'Metro y tren de cercanías'],
 sol:['mad','Puerta del Sol',40.4169,-3.7035,'Reloj de la plaza'],
 pal:['mad','Palacio Real',40.418,-3.7143,'Plaza de la Armería'],
 mayor:['mad','Plaza Mayor',40.4155,-3.7074,'Casco antiguo'],
 via:['mad','Gran Vía',40.4196,-3.701,'Centro'],
 ret:['mad','Parque del Retiro',40.4153,-3.6845,'Estanque grande'],
 ber:['mad','Santiago Bernabéu',40.4531,-3.6883,'Estadio del Real Madrid · Metro L10'],
 ato:['mad','Estación de Atocha',40.4066,-3.6892,'Madrid Puerta de Atocha'],
 toledo:['tol','Estación de Toledo',39.86256,-4.01083,'Trenes a Madrid'],
 cat:['tol','Catedral de Toledo',39.857,-4.0245,'Plaza del Ayuntamiento'],
 jud:['tol','Judería',39.8565,-4.0312,'Sinagoga del Tránsito'],
 airz:['zrh','Aeropuerto de Zúrich',47.4501,8.5619,'Zürich Flughafen · ZRH'],
 pueblo:['amd','Amden · Centro',47.149,9.142,'Referencia del pueblo, no del chalé'],
 lago:['amd','Lago de Walen',47.1245,9.1055,'Weesen · Walensee'],
 zurich:['zur','Estación central',47.3782,8.5402,'Zürich HB'],
 viejo:['zur','Casco antiguo',47.373,8.5412,'Lindenhof · Mirador'],
 muelle:['zur','Paseo del lago',47.3669,8.5412,'Bürkliplatz'],
 vond:['ams','Parque Vondel',52.359,4.873,'Vondelpark'],
 van:['ams','Museo Van Gogh',52.3584,4.8811,'Van Gogh Museum · Museumplein 6'],
 dam:['ams','Plaza Dam',52.3731,4.8926,'Palacio Real'],
 ana:['ams','Casa de Ana Frank',52.3752,4.884,'Anne Frank Huis · Westermarkt 20'],
 cen:['ams','Estación central',52.3789,4.90058,'Amsterdam Centraal · Tren nocturno'],
 hbf:['mun','Estación central',48.1402,11.56,'München Hauptbahnhof · Hbf'],
 mar:['mun','Plaza principal',48.1374,11.5755,'Marienplatz · Ayuntamiento'],
 cer:['mun','Cervecería bávara',48.1376,11.5799,'Hofbräuhaus · Platzl 9'],
 mer:['mun','Mercado de alimentos',48.1351,11.5763,'Viktualienmarkt'],
 jar:['mun','Jardín Inglés',48.1438,11.5906,'Englischer Garten'],
 res:['mun','Palacio real',48.141,11.579,'Residenz'],
 bmw:['mun','Museo y centro BMW',48.1772,11.5563,'BMW Welt · Parque Olímpico'],
 u6:['mun','Metro del estadio',48.2119,11.6165,'Fröttmaning · U6'],
 arena:['mun','Estadio del Bayern',48.2188,11.6247,'Allianz Arena · Acceso según la entrada'],
 est:['par','Estación del Este',48.8768,2.3592,'Gare de l’Est · París'],
 eif:['par','Torre Eiffel',48.8584,2.2945,'Tour Eiffel · Campo de Marte'],
 tro:['par','Mirador de la torre',48.8629,2.2873,'Trocadéro'],
 arc:['par','Arco del Triunfo',48.8738,2.295,'Arc de Triomphe'],
 lou:['par','Museo del Louvre',48.8606,2.3376,'Musée du Louvre'],
 nd:['par','Catedral de Notre-Dame',48.853,2.3499,'Isla de la Ciudad'],
 mont:['par','Basílica del Sagrado Corazón',48.8867,2.3431,'Montmartre · Sacré-Cœur']
}
const links={
 mad:['Conexiones en Barajas','https://www.aena.es/es/adolfo-suarez-madrid-barajas/servicios-del-aeropuerto/conexion-de-vuelos.html'],
 leo:['Tren del aeropuerto','https://www.trenitalia.com/en/connections/leonardo-express.html'],
 papa:['Calendario del Vaticano','https://www.vatican.va/content/leo-xiv/it/events/event.dir.html/content/vaticanevents/it/2026/12/30/udienza-generale.html'],
 get:['Entradas oficiales','https://tickets.realmadrid.com/realmadrid_ligamatchday/select/2939862?hl=es-ES'],
 tren:['Renfe','https://www.renfe.com/es/es'],car:['Devolución del carro','https://www.flughafen-zuerich.ch/en/passengers/practical/parking-and-transport/car-hire'],
 vg:['Museo Van Gogh','https://www.vangoghmuseum.nl/en/visit/address-and-opening-hours'],
 ana:['Entradas oficiales','https://www.annefrank.org/en/museum/tickets/'],
 nj:['Consultar el tren','https://www.oebb.at/en/'],castle:['Entradas del castillo','https://www.neuschwanstein.de/englisch/tourist/'],
 u6:['Cómo llegar al estadio','https://allianz-arena.com/en/getting-here/matchday'],bayern:['FC Bayern','https://fcbayern.com/de/tickets/status-ticketing'],
 tgv:['Consultar el tren','https://www.bahn.de/'],mercado:['Horario del mercado','https://www.munich.travel/en/pois/urban-districts/viktualienmarkt']
}
const nights={
 rom:['Apartamento en Roma','28 dic – 1 ene · 4 noches','Reservado','Falta la calle, el número y cómo entrar. El metro Cavour es una referencia de la zona.'],
 mad:['Hotel en Madrid','1 – 5 ene · 4 noches','Reservado','3 habitaciones con desayuno según el plan. El último mensaje indica pago pendiente.'],
 amd:['Chalé en Amden','5 – 8 ene · 3 noches','Reservado','El chalé cubre la noche del 7. Hace falta la dirección y cómo recoger las llaves.'],
 ams:['Hotel en Ámsterdam','8 – 9 ene · 1 noche','Reservado','Último mensaje del grupo: pago pendiente. Confirmen dónde dejar las maletas el día 9.'],
 mun:['Apartamento en Múnich','10 – 14 ene · 4 noches','Reservado','Falta la dirección. Confirmen si pueden dejar maletas al llegar por la mañana.'],
 par:['Alojamiento en París','14 – 17 ene · 3 noches','Sin confirmar','No hay constancia de la reserva. Falta el nombre y la dirección.']
}
// hora, título, indicación, lugar, categoría, fuente
const days=[
 ['bog','Bogotá','Rumbo a Roma','avion','Pasaportes, tarjetas de embarque de ambos vuelos y equipaje de mano.',['dor'],[
 ['18:30','Cita en El Dorado','Hora sugerida para reunirnos los seis en salidas internacionales de la T1. Revisen las pantallas para el mostrador y la puerta.','dor','plan'],
 ['21:35','Vuelo a Madrid','Air Europa · UX194 · BOG T1 → MAD T1. Pasamos la noche a bordo. Al llegar, seguimos a la T2 para volar a Roma.','','ok']]],
 ['rom','Roma','Escala en Madrid y llegada a Italia','rom','En Madrid hay 1 h 50 de conexión. Tengan a mano el pasaporte y el pase a Roma.',['term','cav','trevi','pant'],[
 ['13:10','Llegada a Madrid · T1','Seguir «Conexiones» hacia la T2 y pasar el control de pasaportes. Revisar la puerta de UX1047 de inmediato.','','ok','mad'],
 ['15:00','Madrid → Roma','Air Europa UX1047 · Salida de Barajas T2. Confirmen la puerta en la pantalla.','','ok'],
 ['17:25','Roma · Fiumicino T1','Recoger maletas. El Leonardo Express conecta el aeropuerto con Roma Termini en 32 min. Desde allí, metro B a Cavour si corresponde a la dirección final.','term','ok','leo'],
 ['Noche','Trevi y el Panteón','Paseo si hay energía. Hay seis entradas abiertas para la fuente. Si el acceso está cerrado, úsenlas otro día.','trevi','idea']]],
 ['rom','Roma','El Coliseo y la ciudad antigua','rom','Pasaportes, seis entradas y cada Roma Pass activo. Llevar también la confirmación papal.',['col','foro','bronce','tras'],[
 ['09:15','Llegar al Coliseo','Margen sugerido. Localicen la entrada indicada en los billetes y tengan listos los QR.','col','plan'],
 ['09:45','Entrada al Coliseo','Seis entradas nominativas en modalidad Roma Pass. El QR de la reserva y el pase son documentos distintos.','col','ok'],
 ['11:15','Foro Romano y Palatino','Recorrido tranquilo con pausa para almorzar antes de ir al Vaticano.','foro','plan'],
 ['15:00','Recoger las entradas del Papa','Portón de Bronce, columnata derecha de San Pedro. Atención el 29 de 8:30 a 13:00 y de 15:00 a 19:00. La confirmación indica 7 entradas.','bronce','task'],
 ['Tarde','Trastévere','Paseo y cena después de recoger las entradas.','tras','idea']]],
 ['rom','Vaticano','Audiencia y basílica','rom','Llevar entradas físicas y documentos. La audiencia empieza a las 10:00.',['paul','bronce','vat'],[
 ['07:30','Última opción de recogida','Solo si no las recogieron ayer. Portón de Bronce desde las 7:30.','bronce','plan'],
 ['08:30','Pasar los controles','Llegada sugerida. Desde Termini, metro A a Ottaviano y caminata hacia San Pedro. Sigan el acceso indicado en la entrada.','bronce','plan'],
 ['10:00','Audiencia general del Papa','Aula Pablo VI. La confirmación y la agenda oficial coinciden en esta hora.','paul','ok','papa'],
 ['Tarde','Basílica y Museos Vaticanos','Confirmar el acceso a la basílica. Para los museos falta comprobar entrada y hora.','vat','idea']]],
 ['rom','Roma','Fin de año en Roma','rom','Preparar el equipaje y confirmar el traslado a Fiumicino del 1 de enero.',['maria','esp','nav','trevi'],[
 ['09:00','Santa María la Mayor','Visita a la tumba del papa Francisco. Prever tiempo para la fila.','maria','plan'],
 ['11:00','Plaza de España y centro','Caminar por el centro, con pausa para almorzar. Terminar en la plaza Navona o pasar por Trevi.','esp','plan'],
 ['Tarde','Preparar el vuelo de mañana','Revisar check-in de Ryanair, las cinco maletas anotadas y el traslado de Año Nuevo.','','task'],
 ['Noche','Cena de Nochevieja','Acordar restaurante, hora y punto para reagruparnos.','nav','idea']]],
 ['mad','Madrid','De Roma a Madrid','mad','Revisar FCO, pases de Ryanair y equipaje asignado a cada viajero.',['mend','mayor'],[
 ['10:00','Salir a Fiumicino','Hora sugerida. Verificar antes el transporte de festivo y la terminal.','','plan'],
 ['13:25','Ryanair FR9673','Roma Fiumicino (FCO) → Madrid Barajas (MAD). Vuelo directo para seis.','','ok'],
 ['16:00','Llegada a Barajas','Recoger maletas y dirigirse al hotel cerca de Méndez Álvaro.','mend','ok'],
 ['Tarde','Instalarnos en Madrid','Revisar en recepción el desayuno y el saldo por pagar.','','plan']]],
 ['mad','Madrid','Palacio y plazas del centro','mad','Comprobar la hora de entrada al Palacio Real y las boletas del partido.',['sol','pal','mayor','via'],[
 ['09:30','Puerta del Sol','Empezar en el reloj de la plaza y caminar hacia el Palacio Real.','sol','plan'],
 ['11:00','Palacio Real','Hora propuesta. Confirmar entrada antes de desplazarse.','pal','idea'],
 ['13:30','Plaza Mayor','Almorzar cerca del casco antiguo.','mayor','plan'],
 ['17:00','Gran Vía','Paseo y tiendas. Acordar un lugar de encuentro antes de separarse.','via','idea']]],
 ['mad','Madrid','Día de fútbol','mad','Verificar entradas, puertas y punto para reunirse después del partido.',['ret','via','ber'],[
 ['10:00','Parque del Retiro','Paseo por el estanque. Dejar margen para almorzar antes de ir al estadio.','ret','plan'],
 ['14:30','Ir al Bernabéu','Metro L10 hasta Santiago Bernabéu. Revisar la puerta en cada entrada.','ber','plan'],
 ['16:15','Real Madrid – Getafe','Horario del partido. Hay cuatro inscripciones Madridista. Falta confirmar la compra de las entradas.','ber','task','get'],
 ['Noche','Paseo por Gran Vía','Alternativa para quienes no vayan al partido.','via','idea']]],
 ['tol','Toledo','Excursión desde Madrid','mad','Confirmar billetes de ida y vuelta. Dormimos en Madrid.',['toledo','cat','jud','ato'],[
 ['Mañana','Madrid Atocha → Toledo','Falta el billete. Revisar horas de ida y de regreso antes de salir del hotel.','ato','task','tren'],
 ['Mediodía','Catedral y casco antiguo','Desde la estación, valorar taxi o autobús para evitar la subida.','cat','plan'],
 ['Tarde','Judería y regreso','Guardar tiempo para volver a la estación de Toledo. Preparar el vuelo a Suiza.','jud','plan']]],
 ['amd','Amden','De Madrid a los Alpes','amd','Tener la dirección del chalé y confirmar el transporte desde Zúrich.',['airz','pueblo'],[
 ['08:15','Salir hacia Barajas','Confirmar la terminal con Iberia. El grupo indicó maleta de cabina para los seis.','','plan'],
 ['11:15','Iberia IB629','Madrid (MAD) → Zúrich (ZRH). Vuelo directo.','','ok'],
 ['13:35','Llegada a Zúrich','Recoger las maletas y verificar contrato y lugar de recogida del carro.','airz','ok','car'],
 ['Tarde','Traslado a Amden','Chalé reservado hasta el 8. Acordar entrega de llaves y verificar el acceso. El marcador solo señala el centro del pueblo.','pueblo','plan']]],
 ['amd','Amden','Un día en los Alpes','amd','Consultar el clima y el estado de los caminos antes de salir.',['pueblo','lago'],[
 ['Mañana','Paseo por el pueblo','Día libre. Propuesta corta cerca del chalé, con pausas y sin depender de una reserva.','pueblo','idea'],
 ['Tarde','Lago de Walen','Si el clima y el transporte lo permiten, bajar a Weesen para ver el lago.','lago','idea']]],
 ['zur','Zúrich','Paseo y vuelta a Amden','amd','Última noche en el chalé. Dejar listas las maletas para salir de madrugada.',['zurich','viejo','muelle','pueblo'],[
 ['Mañana','Centro de Zúrich','Visita opcional. La estación central es una referencia para empezar el paseo.','zurich','idea'],
 ['Mediodía','Mirador y paseo junto al lago','Recorrer el centro histórico y seguir hacia el muelle según el clima.','viejo','idea'],
 ['Tarde','Regreso a Amden','Confirmar check-in KLM, combustible, devolución del carro y hora de salida. El vuelo es a las 9:10.','pueblo','task']]],
 ['ams','Ámsterdam','Del chalé a los canales','ams','Salir desde Amden. Revisar nieve, carretera y la devolución del carro.',['airz','vond','van','dam'],[
 ['04:45','Salir del chalé','Hora de referencia si van en carro. Revisar la ruta la noche anterior. Añadir margen si hay nieve.','','plan'],
 ['06:30','Aeropuerto de Zúrich','Objetivo de llegada. Para devolución seguir Car Rental, parqueadero P3, si corresponde al contrato.','airz','plan','car'],
 ['09:10','KLM → Ámsterdam','Revisar número de vuelo y equipaje en Booking. El grupo registró cinco maletas.','','ok'],
 ['10:55','Llegada a Schiphol','Traslado al hotel junto a Vondelpark. Preguntar si guardan equipaje antes de la entrada.','vond','ok'],
 ['Tarde','Van Gogh y canales','El museo requiere hora reservada. Paseo en barco si hay tiempo y disponibilidad.','van','idea','vg']]],
 ['ams','Ámsterdam','Rumbo al tren nocturno','nj','Dos billetes de grupo impresos en A4 y pasaportes. Llevar una mochila para la noche.',['ana','dam','cen'],[
 ['Mañana','Dejar las maletas','Pedir al hotel guardaequipaje. Confirmar a qué hora deben recogerlo.','','plan'],
 ['10:00','Casa de Ana Frank','Horario propuesto, solo con reserva. Los molinos de Zaanse Schans son una alternativa si el tiempo alcanza.','ana','idea','ana'],
 ['16:30','Volver por el equipaje','Contar maletas y tener listas las dos hojas del Nightjet.','','plan'],
 ['18:15','Estación central de Ámsterdam','Mirar el andén de NJ 421 en las pantallas. Reunir a los seis antes de subir.','cen','plan','nj'],
 ['19:00','Nightjet NJ 421','Destino Múnich. Dos billetes de grupo, para 2 y 4 adultos. Seis cabinas individuales con desayuno.','cen','ok']]],
 ['mun','Múnich','Llegada a Baviera','mun','Acordar dónde dejar las maletas antes de entrar al apartamento.',['hbf','mar','cer','mer'],[
 ['07:15','Estación central de Múnich','Bajar en München Hbf. Revisen las cabinas antes de salir.','hbf','ok'],
 ['Mañana','Maletas y plaza principal','Si el apartamento aún no está listo, consultar consignas en la estación. Plaza Marienplatz y Ayuntamiento.','mar','plan'],
 ['Tarde','Centro histórico y cervecería','Es domingo. Dejen la visita a los puestos del mercado para el martes.','cer','idea','mercado']]],
 ['mun','Múnich','Excursión al castillo','mun','Confirmar transporte y entrada al castillo antes de salir.',['hbf','bmw','mar'],[
 ['Mañana','Neuschwanstein','Propuesta sin reserva. En tren, buscar Füssen y continuar en bus a Hohenschwangau. El carro también se habló, sin confirmación.','hbf','idea','castle'],
 ['Visita','Castillo de Neuschwanstein','Confirmar visita guiada, hora y acceso desde el pueblo. No está en el plano urbano de Múnich.','https://www.google.com/maps/search/?api=1&query=Neuschwanstein','idea'],
 ['Alternativa','Parque Olímpico y BMW Welt','Plan en la ciudad si descartan la excursión. Metro U3 a Olympiazentrum.','bmw','idea']]],
 ['mun','Múnich','Cumpleaños en familia','mun','Acordar la cena y revisar el correo de entrega de las cuatro entradas del Bayern.',['mer','mar','res','jar'],[
 ['10:00','Mercado de alimentos','Paseo por el Viktualienmarkt y la plaza principal.','mer','plan','mercado'],
 ['Tarde','Palacio real y jardines','Paseo por el centro. Revisar el horario si quieren entrar a la Residencia.','res','idea'],
 ['Noche','Cena de cumpleaños','Confirmar restaurante y punto para reunirnos los seis.','','task']]],
 ['mun','Múnich','Partido en el Allianz Arena','mun','Solo hay cuatro entradas compradas. Acordar el plan de los otros dos y preparar la salida de mañana.',['arena','u6','mar','hbf'],[
 ['Mañana','Preparar el viaje a París','Comprobar los billetes del TGV y dejar listas las maletas antes del partido.','','task'],
 ['18:30','Metro al estadio','Desde Marienplatz, U6 hacia el norte a Fröttmaning. Unos 16 min de metro más caminata por la explanada y controles.','u6','plan','u6'],
 ['20:30','Bayern – Bayer Leverkusen','Compradas cuatro entradas en dos pedidos. Hacen falta los archivos digitales de acceso. Revisar puertas y asientos en cada entrada.','arena','ok','bayern']]],
 ['par','París','De Múnich a París','par','El tren de las 6:51 es la opción elegida. Falta el billete y confirmar dónde dormir.',['hbf','est','eif'],[
 ['05:50','Ir a la estación central','Solo si se confirma el tren temprano. Recalcular según el apartamento y las maletas.','hbf','plan'],
 ['06:51','TGV 9578 a París','Tren directo elegido por el grupo. No hay comprobante de compra. Verificar la hora antes de salir.','hbf','task','tgv'],
 ['12:06','Llegada prevista a París Este','Hora de la propuesta. Confirmar el alojamiento antes de tomar el metro.','est','plan'],
 ['Tarde','Paseo junto al Sena','Si queda energía, terminar cerca de la Torre Eiffel.','eif','idea']]],
 ['par','París','La torre y el Sena','par','Día propuesto. Comprobar reservas antes de ir a la torre o al museo.',['eif','tro','arc','lou'],[
 ['09:30','Torre Eiffel','Si no hay entrada para subir, disfrutar la vista desde el Campo de Marte.','eif','idea'],
 ['11:30','Trocadéro y Arco del Triunfo','Cruzar hacia el mirador y pasear por los Campos Elíseos.','tro','idea'],
 ['Tarde','Museo del Louvre','Solo si tienen entrada y horario. Alternativa exterior en la plaza de la pirámide.','lou','idea']]],
 ['par','París','Último paseo en familia','par','Revisar el pasaje de vuelta de cada viajero, aeropuerto, terminal y traslado.',['nd','mont','est'],[
 ['Mañana','Notre-Dame','Paseo por la isla y el Barrio Latino.','nd','idea'],
 ['Tarde','Montmartre','Vista de París junto a la basílica. Considerar el funicular para reducir las escaleras.','mont','idea'],
 ['Noche','Preparar el regreso','Acordar hora de salida al aeropuerto después de comprobar el vuelo y el equipaje.','','task']]],
 ['par','París','Regreso a Bogotá','casa','Faltan el horario real y la confirmación de los seis pasajeros. No usar el horario del vuelo de KLM.',['est'],[
 ['Antes','Verificar el regreso','El itinerario marca Avianca como comprado. El soporte compartido menciona cuatro personas y la hora se repite con otro vuelo. Revisen ambos grupos.','','task'],
 ['Salida','Traslado al aeropuerto','Confirmar aeropuerto, terminal y hora con la aerolínea. Planear margen para maletas y controles.','','task'],
 ['Llegada','Bogotá','Reagruparnos tras recoger las maletas y avisar a la familia.','','plan']]]
]
