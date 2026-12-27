'use strict'
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const button=(a,k,t,css='soft')=>`<button type="button" class="${css}" data-go="${a}">${k?ic(k,20):''}${t}</button>`
const link=(url,t,k='out',css='link')=>`<a rel="noopener noreferrer" target="_blank" href="${esc(url)}" class="${css}">${ic(k,18)}${esc(t)}</a>`
const dates=days.map((d,i)=>new Date(Date.UTC(2026,11,27+i)))
const dateName=(i,short=false)=>dates[i].toLocaleDateString('es-CO',{timeZone:'UTC',weekday:short?'short':'long',day:'numeric',month:short?'short':'long'}).replaceAll('.','')
const dateStr=(d,zone)=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(d)
const today=()=>{const now=new Date(),z=now<Date.UTC(2026,11,28,5)||now>=Date.UTC(2027,0,17,18)?'America/Bogota':'Europe/Rome';return Math.min(21,Math.max(0,Math.round((Date.parse(dateStr(now,z))-dates[0])/86400000)))}
const timeIn=zone=>new Date().toLocaleTimeString('es-CO',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const get=(key,base)=>{try{return JSON.parse(localStorage.getItem('e27-'+key))??base}catch{return base}}
let timer
function toast(t){const parent=$('box').open?$('box'):document.body;if($('toast').parentNode!==parent)parent.append($('toast'));$('toast').textContent=t;$('toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('visible'),4400)}
function put(key,value){try{localStorage.setItem('e27-'+key,JSON.stringify(value));return true}catch{toast('Este navegador no permite guardar. Abre el enlace del grupo la próxima vez.');return false}}
const portable=window.PACK||null,docNames={
 air:'Air Europa · Ida de Hernando',rom:'Roma · Reserva del apartamento',trevi:'Fuente de Trevi · 6 entradas',col:'Coliseo · 6 entradas',papa:'Audiencia · Confirmación de recogida',pass:'Roma Pass · Recibo de compra',
 ryan:'Ryanair · Confirmación para seis',mad:'Madrid · Confirmación del hotel',real:'Real Madrid · Entradas',
 iber:'Iberia · Confirmación para seis',amd:'Amden · Reserva del chalé',klm:'KLM · Registro del pago',ams:'Ámsterdam · Datos del hotel',nj:'Nightjet · Dos billetes de grupo',
 mun:'Múnich · Reserva del apartamento',bay1:'Bayern · Pedido 1 de 2',bay2:'Bayern · Pedido 2 de 2',bayern:'Bayern · Entradas digitales',
 tgv:'Múnich a París · Tren',par:'París · Reserva del hotel',ret:'París a Bogotá · Regreso',it:'Itinerario original · referencia'}
const docDay={0:['air'],1:['air','rom','trevi'],2:['col','pass','papa','trevi'],3:['papa'],4:['trevi'],5:['ryan','mad'],7:['real'],9:['iber','amd'],12:['klm','ams','nj'],13:['nj'],14:['nj','mun'],16:['bay1','bay2','bayern'],17:['bayern','bay1','bay2'],18:['tgv','par'],21:['ret']}
const warnings={air:'Este billete corresponde únicamente a Hernando. Llevar las tarjetas de embarque de todos.',pass:'El cargo no sirve como pase. Lleven cada Roma Pass activo para el Coliseo.',papa:'Presentar para recoger las entradas físicas.',nj:'Imprimir ambas páginas en A4 vertical. Vagón 444. Grupo de dos en 41 y 42. Grupo de cuatro en 11, 12, 13 y 14.',ryan:'Confirmación de compra. Llevar también las tarjetas de embarque.',iber:'Confirmación de compra. Llevar también las tarjetas de embarque.',klm:'Movimiento bancario pendiente en la captura. Revisar el vuelo y llevar los pases de abordar.',bay1:'Comprobante del pedido. No permite entrar al estadio.',bay2:'Comprobante del pedido. No permite entrar al estadio.'}
const party=['Stiven','Ruth','Danna','Adolfo','Hernando','Rosa']
const fresh=()=>({phones:[],addresses:{},meeting:{},notes:{},checks:{}})
let data={...fresh(),...get('datos',portable?.data||{})}
const save=()=>put('datos',data)
const activated=()=>data.phones.some(Boolean)
const phone=n=>String(data.phones[n]||'').replace(/\D/g,'').slice(-10)
let files=portable?.files||{},hasFiles=Object.keys(files).length>0,ready=false
const menu={hoy:'Mi día',plan:'Viaje',mapa:'Mapa',idioma:'Traductor',familia:'Familia'}
let current=today(),day=current,page='hoy',modalName='',lang=suggest(),manualDay=false
function suggest(){let key=cities[days[day][0]][2];return key==='es'?(day===0?'it':'en'):key}
const stayKey=()=>days[day][3]
const address=k=>String(data.addresses[k]||'').trim()
const sleep=()=>nights[stayKey()]?.[0]||({nj:'Tren nocturno',avion:'Noche en vuelo',casa:'Regreso a casa'})[stayKey()]
function setDay(i,go=true){
 day=Math.min(21,Math.max(0,i));manualDay=day!==today();lang=suggest();if(go)page='hoy'
 resetMap();render()
}
const labels={ok:'Confirmado',task:'Por revisar',idea:'Opcional',plan:'Hora sugerida'}
function flag(s){return '<span class="badge '+s+'">'+labels[s]+'</span>'}
const hotelNav=k=>link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address(k)),'Abrir en Maps','route','soft')
function modal(title,html,key=''){
 if(modalName==='gps'&&key!=='gps')stopGPS()
 const b=$('box');if(b.contains($('toast')))document.body.append($('toast'));modalName=key;b.innerHTML=`<div class="bar"><h2 id="boxTitle">${esc(title)}</h2><button class="square" data-go="close" aria-label="Cerrar">${ic('close')}</button></div><div class="inside">${html}</div>`
 if(!b.open)b.showModal();b.scrollTop=0;b.querySelector('.square').focus({preventScroll:true})
}
function closeBox(){if($('box').open)$('box').close()}
function agendaItem([t,title,note,p,status,src],i){
 const done=data.checks[day+'-'+i]
 return `<li class="event ${status} ${done?'done':''}"><div class="when">${t}</div><div class="rail"></div><div class="detail">
 <h3>${title}</h3>${done?'<span class="badge ok">Listo</span>':status==='plan'&&!t.includes(':')?'':flag(status)}
 <p>${note}</p><div class="flex">
 ${p?(places[p]?button('spot:'+p,'pin',places[p][1],'link'):link(p,'Ver ubicación')):''}
 ${src?link(links[src][1],links[src][0]):''}
 ${status==='task'?button('tick:'+i,'check',done?'Desmarcar':'Marcar listo','link'):''}</div></div></li>`
}
function daybar(){
 return `<div class="daybar"><div class="switch"><button data-go="prev" aria-label="Día anterior" ${day===0?'disabled':''}>${ic('back')}</button>
 <button data-go="pick" class="date">${ic('plan',19)}${dateName(day)}${ic('next',16)}</button>
 <button data-go="next" aria-label="Día siguiente" ${day===21?'disabled':''}>${ic('next')}</button></div>
 <div class="clocks">${ic('clock',18)} Bogotá <b id="btime"></b><i></i> Europa central <b id="etime"></b></div>
 ${day!==today()?button('hoy','','Ir a hoy','soft jump'):''}</div>`
}
function heading(){const [city,name,topic]=days[day]
 const list=days[day][6],now=timeIn(day===0?'America/Bogota':'Europe/Rome')
 const next=list.find((e,i)=>/^\d\d:/.test(e[0])&&day>=today()&&(day!==today()||e[0]>=now)&&!data.checks[day+'-'+i])
 return `<section class="hero">${art(city)}<div class="heroText"><div class="over">Día ${String(day+1).padStart(2,'0')} de 22 <i></i> ${day===3?'Ciudad del Vaticano':cities[city][1]}</div>
 <h1>${name}</h1><p>${topic}</p>
 <button data-go="agenda" class="upnext">${ic(next?'clock':'list',19)}<span>${next?next[0]+' · '+next[1]:'Ver agenda del día'}</span>${ic('next',18)}</button></div></section>`
}
function shortcuts(){
 const items=[['hotel','hotel','Alojamiento'],['docs','ticket','Billetes'],['meet','pin','Encuentro'],['locate','gps','Mi ubicación']]
 return '<div class="quick">'+items.map(([a,k,t])=>button(a,k,t,'quickbtn')).join('')+'</div>'
}
function home(){
 const d=days[day],k=stayKey()
 return daybar()+heading()+shortcuts()+(data.meeting[day]?'<button data-go="meet" class="meetingBanner">'+ic('pin')+'<span><small>Encuentro · '+esc(dateName(day,true))+'</small>'+esc(data.meeting[day])+'</span>'+ic('next')+'</button>':'')+`<div class="split"><section class="card" id="agenda"><div class="sectionhead"><h2>Agenda del día</h2><span class="muted">Hora local</span></div>
 <ol class="timeline">${d[6].map(agendaItem).join('')}</ol>
 ${day<21?button('next','next','Mañana · '+days[day+1][1],'soft wide'):''}</section>
 <aside><section class="card reminder"><h2>${ic('list',24)} Para tener en cuenta</h2><p>${d[4]}</p>${day===0?'<p class="verified">'+ic('ok',18)+' Check-in y Check-Mig de ida listos</p>':''}
 ${data.notes[day]?`<p class="note">${esc(data.notes[day])}</p>`:''}
 ${button('note','edit',data.notes[day]?'Editar mi nota':'Añadir una nota','link')}</section>
 <section class="card"><h2>${ic('hotel')} Esta noche</h2><h3 class="space">${esc(address(k)||sleep())}</h3>
 <p>${nights[k]?nights[k][1]:k==='nj'?'Nightjet NJ 421 · Desayuno incluido':k==='avion'?'Air Europa · UX194 · Bogotá a Madrid':'Fin del recorrido'}</p>
 ${button('hotel','hotel','Ver detalles','soft')}</section>
 <section class="card"><h2>${ic('pin')} Punto de encuentro</h2><p>${esc(data.meeting[day]||'Acuerden un lugar y una hora antes de separarse.')}</p>${button('meet','edit','Ver o anotar el punto','link')}</section>
 <section class="card"><h2>${ic('down')} Para usar sin internet</h2><div id="offlineSummary"></div><div class="flex">${button('offline','info','Cómo guardar','link')}${button('grupo','familia','Guía compartida','link')}</div></section>
 </aside></div>`
}
const tasks=[
 ['train','Tren Múnich → París','14 ene · TGV 9578 de las 6:51 elegido, compra sin confirmar.'],
 ['paris','Hotel de París','14 al 17 ene · 3 noches sin comprobante.'],
 ['return','Regreso a Bogotá','Ver billetes de los seis, hora, aeropuerto y número de vuelo. El pago compartido menciona cuatro.'],
 ['real','Real Madrid – Getafe','3 ene · Hay cuatro inscripciones. No aparecen las entradas al partido.'],
 ['swiss','Transporte en Suiza','5 al 8 ene · Falta contrato del carro o plan de traslado desde Amden.'],
 ['toledo','Madrid ↔ Toledo','4 ene · Revisar los pasajes si mantienen la excursión.'],
 ['bayern','Recibir las 4 entradas del Bayern','Dos pedidos de dos en sección 103. Guardar los billetes digitales cuando lleguen.'],
 ['print','Imprimir el Nightjet','Imprimir ambas páginas en hojas A4 verticales y llevar identificación.'],
 ['keys','Acceso a los tres Airbnb','Guardar calles, números, hora y forma de entrada en Roma, Amden y Múnich.'],
 ['baggage','Equipaje de dos vuelos','En Roma–Madrid y Zúrich–Ámsterdam constan cinco maletas para seis. Revisar a quién corresponde cada una.'],
 ['events','Planes con entrada','Si siguen en pie, revisar Museos Vaticanos, Palacio Real, Van Gogh, Ana Frank, castillo y visitas de París.']
]
function picklist(){return dates.map((d,i)=>`<button class="row dateRow ${i===day?'active':''}" data-go="day:${i}"><span class="cal">${d.getUTCDate()}<small>${i<5?'DIC':'ENE'}</small></span><span>${days[i][1]} ${i===today()?'<span class="badge ok">Hoy</span>':''}<small>${days[i][2]}</small></span>${ic('next',18)}</button>`).join('')}
function journey(){
 const remaining=tasks.filter(([k])=>!data.checks[k]).length
 return `<div class="intro"><h1>El viaje</h1><p>27 dic 2026 – 17 ene 2027 · 22 días</p></div>
 <div class="quick three">${button('pending','list','Revisar ('+remaining+')','quickbtn')}${button('stays','hotel','Alojamientos','quickbtn')}${button('docs','ticket','Billetes','quickbtn')}</div>
 <div class="split"><section class="card"><h2>Todos los días</h2>${picklist()}</section><aside class="card"><h2>Vuelos y trenes</h2>${[[0,'Bogotá → Madrid','UX194 · 21:35 → 13:10 (+1)'],[1,'Madrid → Roma','UX1047 · 15:00 → 17:25'],[5,'Roma → Madrid','FR9673 · 13:25 → 16:00'],[9,'Madrid → Zúrich','IB629 · 11:15 → 13:35'],[12,'Zúrich → Ámsterdam','KLM · 09:10 → 10:55'],[13,'Ámsterdam → Múnich','NJ 421 · 19:00 → 07:15 (+1)'],[18,'Múnich → París','TGV 9578 · 06:51 → 12:06 · Sin billete'],[21,'París → Bogotá','Avianca · Verificar pasajeros y hora']].map(([i,a,b])=>`<button class="row" data-go="day:${i}">${ic(i===18||i===13?'train':'plane')}<span><small>${dateName(i,true)}</small>${a}<small>${b}</small></span>${ic('next',16)}</button>`).join('')}<p class="muted">Horarios locales. (+1) indica llegada al día siguiente. Revisen cambios y puertas con el operador.</p></aside></div>`
}
function pending(){modal('Antes de viajar',`<p>Dos compras principales y otras comprobaciones. Las marcas se guardan en este dispositivo.</p>${tasks.map(([k,t,d])=>`<label class="row"><input type="checkbox" data-check="${k}" ${data.checks[k]?'checked':''}><span>${t}<small>${d}</small></span></label>`).join('')}`)}
function hotel(k=stayKey()){
 const n=nights[k]
 if(!n)return modal(sleep(),`<p>${k==='nj'?'Nightjet NJ 421 · 6 cabinas individuales. Dos billetes, uno para cuatro y otro para dos. Llevar ambas hojas impresas en A4.':k==='avion'?'Llegamos a Madrid por la T1 y salimos desde la T2 hacia Roma.':'Revisen las maletas antes de salir.'}</p>${button('stays','hotel','Todos los alojamientos')}${k==='nj'?button('docs','ticket','Ver billetes'):''}`)
 const ref=data.stayLinks?.[k],stayLink=typeof ref==='string'&&/^https:\/\/www\.airbnb\.com(?:\.co)?\/(?:rooms|l)\/[a-zA-Z0-9_-]+$/.test(ref)?link(ref,'Enlace del grupo · Airbnb'):''
 const a=address(k),spot={rom:'cav',mad:'mend',ams:'vond',amd:'pueblo'}[k]
 modal(n[0],`<span class="badge ${k!=='par'?'ok':'task'}">${n[2]}</span><p>${n[1]}</p>
 ${a?`<h3 class="address">${esc(a)}</h3><div class="flex">${hotelNav(k)}${button('taxi:'+k,'idioma','Mostrar al conductor','primary')}</div>`:activated()?'<p class="note">Dirección exacta pendiente</p>':button('grupo','familia','Ver guía compartida')}
 <div class="flex">${files[k]?button('file:'+k,'ticket','Abrir reserva','primary'):''}${stayLink}</div>
 <p>${esc(a&&['rom','amd','mun','par'].includes(k)?'Dirección registrada. Confirmen con el alojamiento cómo entrar.':n[3])}</p>${spot?button('spot:'+spot,'mapa','Referencia · '+places[spot][1],'link'):''}
 <hr><form id="addressForm" data-key="${k}"><label class="field">Hotel o dirección exacta<textarea maxlength="260" required placeholder="Nombre, calle, número y ciudad">${esc(a)}</textarea></label><div class="flex">${saveOptions()}</div></form>
 ${button('stays','hotel','Todos los alojamientos','link')}`,'hotel:'+k)
}
function taxi(k){modal('Mostrar al conductor',languages()+`<p class="large" lang="${lang}">${say(1)}</p><p class="address">${esc(address(k))}</p>${voiceButton(1)}`,'taxi:'+k)}
function contacts(){
 return party.map((n,i)=>`<div class="person"><span class="avatar">${n[0]}</span><div><b>${n}</b><small>${phone(i)?'+57 '+phone(i):''}</small></div>${phone(i)?link('tel:+57'+phone(i),'Llamar','call','soft')+link('https://wa.me/57'+phone(i),'WhatsApp','chat','primary'):''}</div>`).join('')
}
function family(){return `<div class="intro"><h1>Familia</h1><p>Las llamadas necesitan señal telefónica. WhatsApp necesita internet.</p></div>
 <section class="card groupPanel"><div><h2>${ic('familia')} Grupo familiar</h2><span data-sync>${esc(syncStatus())}</span></div>${button('grupo','familia','Ver detalles','primary')}</section>
 <div class="split"><section class="card"><h2>Contactos</h2>${!activated()?'<p data-sync>'+esc(syncStatus())+'</p>':contacts()}</section>
 <aside><section class="card"><h2>Si te separas del grupo</h2><p>Quédate en un lugar seguro y visible. Muestra tu tarjeta de ayuda al personal de la estación, del hotel o de un comercio.</p>${button('help','help','Mostrar tarjeta de ayuda','danger wide')}${button('locate','gps','Ver y compartir mi ubicación','soft wide')}</section>
 <section class="card"><h2>Mis datos</h2><p>Las notas y la ubicación son personales. Puedes enviar al grupo los puntos de encuentro, direcciones y billetes.</p>${connected()?button('shareLink','chat','Compartir enlace','soft'):''}</section></aside></div>`}
function help(){
 let idx=party.findIndex((n,i)=>phone(i))
 modal('Necesito ayuda',`${languages()}<p class="large" lang="${lang}">${idx>=0?say(0):say(4)}</p>
 ${idx>=0?`<a class="bigphone" href="tel:+57${phone(idx)}">${ic('call')} ${party[idx]} · +57 ${phone(idx)}</a>`:button('grupo','familia','Ver guía compartida','soft')}
 ${data.meeting[day]?'<p class="note">'+esc(data.meeting[day])+'</p>':''}
 <div class="flex">${button('locate','gps','Mi ubicación')}${button('hotel','hotel','Alojamiento')}</div>
 <h3>En una emergencia</h3>
 <div class="flex">${link('tel:112','112 · Europa y Suiza','call','danger')}${link('tel:123','123 · Bogotá','call','danger')}</div>
 <p class="muted">Llamadas de emergencia. Se necesita cobertura telefónica.</p>
 ${button('phrase:2','idioma','Pedir una ambulancia','link')}<hr>${contacts()}
 <small>Fuentes · <a href="https://digital-strategy.ec.europa.eu/es/policies/112" target="_blank" rel="noopener">UE</a> · <a href="https://www.ch.ch/fr/voyager-et-emigrer/vacances-en-suisse/dangers-et-urgences/" target="_blank" rel="noopener">Suiza</a> · <a href="https://bogota.gov.co/servicios/linea-123" target="_blank" rel="noopener">Bogotá</a></small>`,'help')
}
function saveOptions(){
 return connected()?'<button type="submit" value="group" class="primary">'+ic('familia')+'Guardar para todos</button>':portable?'<button class="primary">Guardar solo aquí</button>':button('grupo','familia','Ver enlace de la familia')
}
function note(kind){
 const meeting=kind==='meet',key=meeting?'meeting':'notes',txt=data[key][day]||''
 modal(meeting?'Punto de encuentro':'Mi nota',`<p>${dateName(day)} · ${days[day][1]}</p>
 ${txt?`<p class="address">${esc(txt)}</p>${button('share:'+key,'chat','Compartir')}`:''}
 <form id="noteForm" data-key="${key}"><label class="field">${meeting?'Lugar y hora acordados':'Anotación para hoy'}<textarea maxlength="600" placeholder="${meeting?'Ej. 18:15, bajo el reloj de la entrada principal':'Escribe aquí…'}">${esc(txt)}</textarea></label><div class="flex">${meeting?saveOptions():'<button class="primary">Guardar</button>'}</div></form><p class="muted">${meeting?(connected()?'Los demás lo verán al abrir la guía con internet o en unos segundos si ya está abierta.':'Usa el enlace completo para guardar cambios para todos.'):'La nota es personal.'}</p>`,kind)
}
function shareText(txt){if(navigator.share)navigator.share({text:txt}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('Copiado para compartir')).catch(()=>prompt('Copia este mensaje',txt));else prompt('Copia este mensaje',txt)}
function vault(value){
 return new Promise((res,rej)=>{
  const req=indexedDB.open('europa27',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('viaje')
  req.onerror=()=>rej(req.error)
  req.onsuccess=()=>{const db=req.result,tx=db.transaction('viaje',value?'readwrite':'readonly'),store=tx.objectStore('viaje'),r=value?store.put(value,'billetes'):store.get('billetes')
   tx.oncomplete=()=>{res(r.result);db.close()};tx.onabort=()=>rej(tx.error)}
 })
}
function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),90000)}
function docs(){
 const relevant=[...new Set([...(docDay[day]||[]),stayKey()])].filter(k=>docNames[k])
 const rest=Object.keys(docNames).filter(k=>files[k]&&!relevant.includes(k))
 const rows=keys=>keys.map(k=>`<button class="row" data-go="${files[k]?'file:'+k:connected()?'upload:'+k:'grupo'}">${ic('ticket')}<span>${docNames[k]}<small>${files[k]?'Abrir · Sin conexión':hasFiles?'Sin documento':'Abrir la guía compartida'}</small></span>${ic('next')}</button>`).join('')
 modal('Billetes y reservas',`<p>${hasFiles?Object.keys(files).length+' documentos en este dispositivo.':'Abre el enlace completo para consultar los billetes.'}</p>
 <div class="flex">${connected()?button('upload','down','Añadir documento')+button('grupo','familia','Grupo familiar'):''}</div>
 <h3>${dateName(day)}</h3>${rows(relevant)}
 ${rest.length?'<h3>Otros documentos</h3>'+rows(rest):''}
 <p>Para el Nightjet lleven ambas hojas impresas en A4 vertical. Los recibos de compra no sustituyen las entradas o pases de abordar.</p>${button('grupo','familia','Guía compartida')}`,'docs')
}
function openFile(k){
 const [meta,str]=files[k].split(','),type=meta.slice(5,-7),url=URL.createObjectURL(new Blob([Uint8Array.from(atob(str),x=>x.charCodeAt(0))],{type}))
 modal(docNames[k],`<div class="flex">${link(url,'Abrir completo','out','primary')}<a class="soft" href="${url}" download="${k}.${type==='image/jpeg'?'jpg':type==='image/png'?'png':'pdf'}">Guardar</a></div>
 ${warnings[k]?'<p class="note">'+esc(warnings[k])+'</p>':''}

 <p class="muted">Para ver todas las páginas en el móvil, pulsa «Abrir completo» o guarda el archivo.</p>
 ${type.startsWith('image/')?'<img class="doc" alt="Comprobante de la reserva" src="'+url+'">':'<iframe class="doc" title="Billete" src="'+url+'"></iframe>'}
 ${button('docs','back','Todos los documentos','link')}`)
 $('box').addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),60000),{once:true})
}
function offlineInfo(){modal('Guía sin conexión',`<p id="copyStatus">${copyState()}</p>
 ${portable?'<p>Esta copia tiene mapas, frases y comprobantes integrados. Guarda el archivo en el dispositivo y ábrelo con un navegador que ejecute JavaScript.</p>':`<ol class="steps"><li>Con internet, abre esta página en Safari o Chrome. En el menú del navegador, busca <b>Añadir a pantalla de inicio</b> o <b>Instalar</b>.</li><li>Ábrela desde el icono y espera a ver «Lista sin conexión».</li><li>Comprueba que abren los billetes y un mapa en modo avión. Los cambios del grupo se descargan al recuperar internet.</li></ol><div class="flex">${button('grupo','familia','Guía compartida')}${button('refresh','down','Revisar copia')}</div>`}
 <p>Sin datos funcionan la agenda, los planos guardados, las frases y los contactos. El GPS depende del equipo y del permiso de ubicación. Las llamadas requieren cobertura.</p>
 <p class="muted">WhatsApp, las rutas externas y el texto libre necesitan internet. Guardar una copia aparte es importante si el dispositivo libera espacio o se borran datos del navegador.</p>`,'offline')}
function copyState(){
 if(portable)return 'Copia portátil · Contenido integrado'
 if(workerError&&!ready)return 'Copia sin verificar · Pulsa para reintentar'
 if(ready&&loading)return 'Preparando documentos…'
 if(ready)return connected()?'Lista sin conexión · '+Object.keys(files).length+' documentos':'Planos y agenda sin conexión'
 if(!('serviceWorker'in navigator)||!isSecureContext)return 'Abrir en Safari o Chrome por HTTPS para guardar'
 return navigator.onLine?'Preparando copia sin conexión…':'Sin conexión · Copia sin verificar'
}
function statusBar(){
 $('offline').innerHTML=ic(ready||portable?'ok':'down',19)+copyState()
 if($('offlineSummary'))$('offlineSummary').innerHTML='<p>'+esc(copyState())+'</p>'
 if($('copyStatus'))$('copyStatus').textContent=copyState()
 $('personal').innerHTML=ic('familia',19)+'Guía compartida'
}
let workerError=false
async function install(){
 if(portable||!('serviceWorker'in navigator)||!isSecureContext)return statusBar()
 try{
 const registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
 const verify=async()=>{const currentSW=await navigator.serviceWorker.ready;const gate=new MessageChannel()
  gate.port1.onmessage=({data:x})=>{ready=x===true;statusBar()}
  currentSW.active.postMessage('verify',[gate.port2])}
 navigator.serviceWorker.addEventListener('controllerchange',verify)
 if(registration.installing)registration.installing.addEventListener('statechange',e=>{if(e.target.state==='redundant'){workerError=true;statusBar()}})
 await verify()
 }catch{workerError=true;statusBar()}
}
function clock(){if($('btime')){$('btime').textContent=timeIn('America/Bogota');$('etime').textContent=timeIn('Europe/Rome')}}
function render(scroll=true){
 $('nav').innerHTML=Object.entries(menu).map(([k,t])=>`<button data-go="${k}" ${k===page?'aria-current="page"':''}>${ic(k)}${t}</button>`).join('')
 $('sos').innerHTML=ic('help',21)+'Ayuda'
 $('main').innerHTML=({hoy:home,plan:journey,idioma:translatePage,familia:family,mapa:mapPage})[page]()
 if(page==='mapa')paintMap()
 if(scroll){window.scrollTo(0,0);$('main').focus({preventScroll:true})}
 clock();statusBar()
}
function act(action){
 const [k,v]=action.split(':')
 if(menu[k]){closeBox();if(k==='hoy')return setDay(today());page=k;render();return}
 switch(k){
 case 'prev':setDay(day-1,false);break
 case 'next':setDay(day+1,false);break
 case 'day':closeBox();setDay(+v);break
 case 'pick':modal('Elegir día',picklist());setTimeout(()=>$('box').querySelector('.active')?.scrollIntoView({block:'center'}),30);break
 case 'agenda':$('agenda').scrollIntoView({block:'start'});break
 case 'hotel':hotel(v);break
 case 'stays':modal('Alojamientos',Object.entries(nights).map(([key,n])=>`<button class="row" data-go="hotel:${key}">${ic('hotel')}<span>${n[0]}<small>${n[1]} · ${n[2]}</small><small>${esc(address(key))}</small></span>${ic('next')}</button>`).join(''),'stays');break
 case 'taxi':taxi(v);break
 case 'help':help();break
 case 'locate':locate();break
 case 'gpsMap':if(position&&gpsTarget){closeBox();toSpot(gpsTarget);page='mapa';render()}break
 case 'landmark':landmark();break
 case 'sendPlace':if($('placeText').value.trim())shareText('Estoy en '+$('placeText').value.trim()+' · ¿Pueden venir por mí?');else toast('Escribe el lugar donde estás.');break
 case 'grupo':case 'pull':case 'shareLink':case 'retry':case 'upload':groupAction(k,v);break
 case 'pending':pending();break
 case 'spot':closeBox();page='mapa';toSpot(v);render();break
 case 'zoom':mapZoom(+v);break
 case 'center':resetFrame();break
 case 'phrase':phraseBox(+v);break
 case 'voice':speak(+v);break
 case 'share':shareText(dateName(day)+' · '+days[day][1]+' · '+data[v][day]);break
 case 'sharePos':shareText(locationText());break
 case 'meet':case 'note':note(k);break
 case 'docs':docs();break
 case 'file':openFile(v);break
 case 'tick':data.checks[day+'-'+v]=!data.checks[day+'-'+v];save();render(false);break
 case 'close':closeBox();break
 case 'size':document.documentElement.classList.toggle('big');put('big',document.documentElement.classList.contains('big'));toast(document.documentElement.classList.contains('big')?'Texto grande':'Texto normal');break
 case 'offline':offlineInfo();break
 case 'refresh':if(navigator.onLine)location.reload();else toast('Conéctate para actualizar la copia.');break
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!b.disabled)act(b.dataset.go)})
document.addEventListener('change',e=>{
 const t=e.target
 if(t.dataset.check){data.checks[t.dataset.check]=t.checked;save();render(false)}

 if(t.id==='city'){mapCity=t.value;focusID=null;render(false)}
 if(t.id==='language'){lang=t.value;if($('box').open){act(modalName);if(page==='idioma')render(false)}else{const text=$('custom')?.value;render(false);if(text)$('custom').value=text}}
})
document.addEventListener('input',e=>{
 if(e.target.closest('#noteForm,#addressForm'))e.target.dataset.edited='true'
 if(e.target.id==='words'){
 const flat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 let n=0
 Array.from($('phrases').children).forEach(row=>{row.hidden=!flat(row.textContent).includes(flat(e.target.value.trim()));if(!row.hidden)n++});$('nomatch').hidden=n>0
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target
 if(f.id==='translate'){const t=$('custom').value.trim();if(!navigator.onLine)return toast('Sin conexión. Usa las frases guardadas.');if(t)window.open('https://translate.google.com/?sl=es&tl='+lang+'&text='+encodeURIComponent(t)+'&op=translate','_blank','noopener,noreferrer');return}
 if(f.id==='newDoc'){saveDoc();return}
 const send=e.submitter?.value==='group',kind=f.id==='addressForm'?'addresses':f.dataset.key,key=f.id==='addressForm'?f.dataset.key:day
 if(f.id==='addressForm'&&!f.querySelector('textarea').value.trim())return toast('Escribe la dirección.')
 if(send&&['addresses','meeting'].includes(kind)){publish(kind,key,f.querySelector('textarea').value.trim());return}
 if(f.id==='addressForm')data.addresses[f.dataset.key]=f.querySelector('textarea').value.trim()
 if(f.id==='noteForm')data[f.dataset.key][day]=f.querySelector('textarea').value.trim()

 const saved=save();closeBox();render(false)

 if(saved)toast('Guardado en este dispositivo')
 if(f.id==='addressForm')hotel(f.dataset.key)
})
if(portable)data={...data,...portable.data,addresses:{...portable.data.addresses,...data.addresses}}
if(get('big',false))document.documentElement.classList.add('big')
function updateClock(){if(today()!==current){current=today();if(!manualDay&&page==='hoy'&&!$('box').open)setDay(current)}else if(page==='hoy'&&!$('box').open){clock();const h=document.querySelector('.hero');if(h)h.outerHTML=heading()}}
setInterval(updateClock,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateClock()})
window.addEventListener('online',statusBar);window.addEventListener('offline',statusBar)
$('box').addEventListener('close',stopGPS)
render(false);install()
if(!portable){
 openGuide()
 setInterval(runGroup,30000)
 document.addEventListener('visibilitychange',runGroup)
 window.addEventListener('online',runGroup)
 window.addEventListener('offline',runGroup)
 window.addEventListener('hashchange',()=>{if(location.hash.length===44&&location.hash.slice(1)!==sessionKey)openGuide()})
}
