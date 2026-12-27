const langs={es:'Español',it:'Italiano',de:'Alemán',nl:'Neerlandés',fr:'Francés',en:'Inglés'}
const voices=['es-ES','it-IT','de-DE','nl-NL','fr-FR','en-GB']
const phrases=[
 ['Me separé de mi familia. ¿Puede llamar a este número?','Ho perso di vista la mia famiglia. Può chiamare questo numero?','Ich habe meine Familie aus den Augen verloren. Können Sie diese Nummer anrufen?','Ik ben mijn familie kwijt. Kunt u dit nummer bellen?','Je ne retrouve plus ma famille. Pouvez-vous appeler ce numéro ?','I lost sight of my family. Could you call this number?'],
 ['Por favor, lléveme a esta dirección.','Mi porti a questo indirizzo, per favore.','Bitte bringen Sie mich zu dieser Adresse.','Breng me alstublieft naar dit adres.','Emmenez-moi à cette adresse, s’il vous plaît.','Please take me to this address.'],
 ['Necesito ayuda médica. Llame a una ambulancia.','Ho bisogno di assistenza medica. Chiami un’ambulanza.','Ich brauche medizinische Hilfe. Rufen Sie bitte einen Krankenwagen.','Ik heb medische hulp nodig. Bel een ambulance.','J’ai besoin d’aide médicale. Appelez une ambulance.','I need medical help. Please call an ambulance.'],
 ['¿Dónde está el baño más cercano?','Dov’è il bagno più vicino?','Wo ist die nächste Toilette?','Waar is het dichtstbijzijnde toilet?','Où sont les toilettes les plus proches ?','Where is the nearest toilet?'],
 ['Hablo español. ¿Podría escribirlo, por favor?','Parlo spagnolo. Potrebbe scriverlo, per favore?','Ich spreche Spanisch. Können Sie das bitte aufschreiben?','Ik spreek Spaans. Kunt u dat opschrijven?','Je parle espagnol. Pouvez-vous l’écrire, s’il vous plaît ?','I speak Spanish. Could you write that down, please?'],
 ['¿Dónde está la estación central?','Dov’è la stazione centrale?','Wo ist der Hauptbahnhof?','Waar is het centraal station?','Où se trouve la gare centrale ?','Where is the central station?'],
 ['¿De qué andén sale este tren?','Da quale binario parte questo treno?','Von welchem Gleis fährt dieser Zug ab?','Van welk spoor vertrekt deze trein?','De quelle voie part ce train ?','What platform does this train leave from?'],
 ['¿Dónde está la puerta de embarque?','Dov’è la porta d’imbarco?','Wo ist das Abfluggate?','Waar is de gate?','Où est la porte d’embarquement ?','Where is the boarding gate?'],
 ['¿Dónde está el ascensor?','Dov’è l’ascensore?','Wo ist der Aufzug?','Waar is de lift?','Où est l’ascenseur ?','Where is the elevator?'],
 ['¿Podemos dejar aquí las maletas?','Possiamo lasciare qui i bagagli?','Können wir unser Gepäck hier lassen?','Mogen we onze bagage hier laten?','Peut-on laisser nos bagages ici ?','Can we leave our bags here?'],
 ['Tenemos una reserva para seis personas.','Abbiamo una prenotazione per sei persone.','Wir haben für sechs Personen reserviert.','We hebben gereserveerd voor zes personen.','Nous avons une réservation pour six personnes.','We have a reservation for six people.'],
 ['¿Está incluido el desayuno?','La colazione è inclusa?','Ist das Frühstück inbegriffen?','Is het ontbijt inbegrepen?','Le petit-déjeuner est-il compris ?','Is breakfast included?'],
 ['¿Cuánto cuesta?','Quanto costa?','Wie viel kostet das?','Hoeveel kost dit?','Combien ça coûte ?','How much is it?'],
 ['¿Puedo pagar con tarjeta?','Posso pagare con la carta?','Kann ich mit Karte bezahlen?','Kan ik met de kaart betalen?','Puis-je payer par carte ?','Can I pay by card?'],
 ['La cuenta, por favor.','Il conto, per favore.','Die Rechnung, bitte.','De rekening, alstublieft.','L’addition, s’il vous plaît.','The bill, please.'],
 ['¿Dónde hay una farmacia?','Dove posso trovare una farmacia?','Wo ist eine Apotheke?','Waar is een apotheek?','Où est la pharmacie ?','Where is a pharmacy?'],
 ['Perdí mi pasaporte. Necesito hablar con la policía.','Ho perso il passaporto. Devo parlare con la polizia.','Ich habe meinen Reisepass verloren. Ich muss mit der Polizei sprechen.','Ik ben mijn paspoort kwijt. Ik moet met de politie spreken.','J’ai perdu mon passeport. Je dois parler à la police.','I lost my passport. I need to speak to the police.'],
 ['¿Puede mostrarme en el mapa dónde estamos?','Può mostrarmi sulla mappa dove siamo?','Können Sie mir auf der Karte zeigen, wo wir sind?','Kunt u op de kaart aanwijzen waar we zijn?','Pouvez-vous me montrer où nous sommes sur la carte ?','Could you show me where we are on the map?'],
 ['Necesito sentarme y descansar un momento.','Ho bisogno di sedermi e riposare un momento.','Ich muss mich kurz hinsetzen und ausruhen.','Ik moet even zitten en uitrusten.','J’ai besoin de m’asseoir et de me reposer un peu.','I need to sit down and rest for a moment.'],
 ['Buenos días, muchas gracias.','Buongiorno, grazie mille.','Guten Tag, vielen Dank.','Goedendag, hartelijk dank.','Bonjour, merci beaucoup.','Good morning, thank you very much.']
]
const speechIndex=()=>Object.keys(langs).indexOf(lang)
const say=(n)=>phrases[n][speechIndex()]
function languages(){return '<label class="field">Mostrar en<select id="language">'+Object.entries(langs).map(([id,l])=>'<option value="'+id+'" '+(id===lang?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'}
function translatePage(){return `<div class="intro"><h1>Traductor</h1><p>20 frases sin conexión. Toca una para mostrarla en grande.</p></div>
<div class="split"><section class="card">${languages()}<label class="field">Buscar en las frases<input id="words" type="search" placeholder="Baño, tren, ayuda…"></label>
<div id="phrases">${phrases.map((p,i)=>`<button class="row" data-go="phrase:${i}"><span>${p[0]}<small lang="${lang}">${say(i)}</small></span>${ic('next')}</button>`).join('')}</div><p id="nomatch" hidden>Sin coincidencias. Prueba con una palabra o usa la traducción en línea.</p></section>
<aside class="card"><h2>Traducir otro texto</h2><form id="translate"><label class="field">Español a ${langs[lang]}<textarea id="custom" maxlength="900" required placeholder="Escribe tu mensaje"></textarea></label><button class="primary">Abrir Google Translate ${ic('out',18)}</button></form><p class="muted">Necesita internet. Solo se envía el texto que escribas al pulsar el botón. Evita datos personales.</p></aside></div>`}
function phraseBox(i){modal('Mostrar esta frase',languages()+`<p class="large" lang="${lang}">${say(i)}</p><p>${phrases[i][0]}</p>`+voiceButton(i),'phrase:'+i)}
function voiceButton(i){return button('voice:'+i,'voice','Escuchar','primary')+'<p class="muted">El audio depende de las voces instaladas en el teléfono.</p>'}
function speak(i){
 if(!window.speechSynthesis)return toast('Este dispositivo no tiene voz disponible.')
 const msg=new SpeechSynthesisUtterance(say(i));msg.lang=voices[speechIndex()];msg.rate=.84
 const v=speechSynthesis.getVoices().find(o=>o.lang.startsWith(lang)&&o.localService)
 if(v)msg.voice=v
 msg.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('No se pudo reproducir la voz. Muestra el texto en pantalla.')}
 speechSynthesis.cancel();speechSynthesis.speak(msg)
}
