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
function put(key,value){try{localStorage.setItem('e27-'+key,JSON.stringify(value));return true}catch{toast('Este navegador no permite guardar. Conserva el archivo familiar.');return false}}
const portable=window.PACK||null,docNames={trevi:'Fuente de Trevi · 6 entradas',col:'Coliseo · 6 entradas',papa:'Audiencia · Confirmación de recogida',nj:'Nightjet · Dos billetes de grupo',it:'Itinerario original · referencia'}
const docDay={1:['trevi'],2:['col','papa','trevi'],3:['papa'],4:['trevi'],12:['nj'],13:['nj'],14:['nj']}
const party=['Stiven','Ruth','Danna','Adolfo','Hernando','Rosa']
const fresh=()=>({phones:[],addresses:{},meeting:{},notes:{},checks:{}})
let data={...fresh(),...get('datos',portable?.data||{})}
const save=()=>put('datos',data)
const activated=()=>data.phones.some(Boolean)
const phone=n=>String(data.phones[n]||'').replace(/\D/g,'').slice(-10)
function validData(d){return d&&Array.isArray(d.phones)&&d.phones.length<=6&&d.phones.every(x=>!x||/^\d{10}$/.test(x))&&['addresses','meeting','notes','checks'].every(k=>!d[k]||typeof d[k]==='object'&&!Array.isArray(d[k]))}
function importFamily(d){if(!validData(d))throw Error('datos');data={...data,...d,addresses:{...data.addresses,...d.addresses},checks:{...data.checks,...d.checks},notes:{...data.notes,...d.notes},meeting:{...data.meeting,...d.meeting}};return save()}
let activation=null,files=portable?.files||{},hasFiles=Object.keys(files).length>0,ready=false
if(location.hash.startsWith('#familia=')){
 try{
 const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(9).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))
 if(validData(d))activation={phones:d.phones,addresses:d.addresses||{}}
 }catch{toast('No se pudo leer el enlace. Abre el archivo familiar.')}
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
}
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
 return daybar()+heading()+shortcuts()+`<div class="split"><section class="card" id="agenda"><div class="sectionhead"><h2>Agenda del día</h2><span class="muted">Hora local</span></div>
 <ol class="timeline">${d[6].map(agendaItem).join('')}</ol>
 ${day<21?button('next','next','Mañana · '+days[day+1][1],'soft wide'):''}</section>
 <aside><section class="card reminder"><h2>${ic('list',24)} Para tener en cuenta</h2><p>${d[4]}</p>${day===0?'<p class="verified">'+ic('ok',18)+' Check-in y Check-Mig de ida listos</p>':''}
 ${data.notes[day]?`<p class="note">${esc(data.notes[day])}</p>`:''}
 ${button('note','edit',data.notes[day]?'Editar mi nota':'Añadir una nota','link')}</section>
 <section class="card"><h2>${ic('hotel')} Esta noche</h2><h3 class="space">${esc(address(k)||sleep())}</h3>
 <p>${nights[k]?nights[k][1]:k==='nj'?'Nightjet NJ 421 · Desayuno incluido':k==='avion'?'Air Europa · UX194 · Bogotá a Madrid':'Fin del recorrido'}</p>
 ${button('hotel','hotel','Ver detalles','soft')}</section>
 <section class="card"><h2>${ic('pin')} Punto de encuentro</h2><p>${esc(data.meeting[day]||'Acuerden un lugar y una hora antes de separarse.')}</p>${button('meet','edit','Ver o anotar el punto','link')}</section>
 <section class="card"><h2>${ic('down')} Para usar sin internet</h2><div id="offlineSummary"></div><div class="flex">${button('offline','info','Cómo guardar','link')}${button('setup','familia',activated()?'Datos familiares':'Activar familia','link')}</div></section>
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
 const a=address(k),spot={rom:'cav',mad:'mend',ams:'vond',amd:'pueblo'}[k]
 modal(n[0],`<span class="badge ${k!=='par'?'ok':'task'}">${n[2]}</span><p>${n[1]}</p>
 ${a?`<h3 class="address">${esc(a)}</h3><div class="flex">${hotelNav(k)}${button('taxi:'+k,'idioma','Mostrar al conductor','primary')}</div>`:button('setup','familia','Activar datos familiares')}
 <p>${esc(a&&['rom','amd','mun','par'].includes(k)?'Dirección anotada en el dispositivo. Confirmen con el alojamiento cómo entrar.':n[3])}</p>${spot?button('spot:'+spot,'mapa','Referencia · '+places[spot][1],'link'):''}
 <hr><form id="addressForm" data-key="${k}"><label class="field">Hotel o dirección exacta<textarea maxlength="260" required placeholder="Nombre, calle, número y ciudad">${esc(a)}</textarea></label><button class="primary">Guardar en este dispositivo</button></form>
 ${button('stays','hotel','Todos los alojamientos','link')}`)
}
function taxi(k){modal('Mostrar al conductor',languages()+`<p class="large" lang="${lang}">${say(1)}</p><p class="address">${esc(address(k))}</p>${voiceButton(1)}`,'taxi:'+k)}
function contacts(){
 return party.map((n,i)=>`<div class="person"><span class="avatar">${n[0]}</span><div><b>${n}</b><small>${phone(i)?'+57 '+phone(i):'Sin activar'}</small></div>${phone(i)?link('tel:+57'+phone(i),'Llamar','call','soft')+link('https://wa.me/57'+phone(i),'WhatsApp','chat','primary'):''}</div>`).join('')
}
function family(){return `<div class="intro"><h1>Familia</h1><p>Las llamadas necesitan señal telefónica. WhatsApp necesita internet.</p></div>
 <div class="split"><section class="card"><h2>Contactos</h2>${!activated()?'<p>Activa el archivo familiar una vez para ver los números sin conexión.</p>'+button('setup','familia','Activar familia','primary'):''}${contacts()}${button('edit','edit','Editar números','link')}</section>
 <aside><section class="card"><h2>Si te separas del grupo</h2><p>Quédate en un lugar seguro y visible. Muestra tu tarjeta de ayuda al personal de la estación, del hotel o de un comercio.</p>${button('help','help','Mostrar tarjeta de ayuda','danger wide')}${button('locate','gps','Ver y compartir mi ubicación','soft wide')}</section>
 <section class="card"><h2>Mis datos</h2><p>Las direcciones, notas y contactos quedan en este dispositivo. Los cambios no se sincronizan.</p>${button('setup','folder','Archivo familiar','soft')}</section></aside></div>`}
function help(){
 let idx=party.findIndex((n,i)=>phone(i))
 modal('Necesito ayuda',`${languages()}<p class="large" lang="${lang}">${idx>=0?say(0):say(4)}</p>
 ${idx>=0?`<a class="bigphone" href="tel:+57${phone(idx)}">${ic('call')} ${party[idx]} · +57 ${phone(idx)}</a>`:button('setup','familia','Activar teléfonos','soft')}
 ${data.meeting[day]?'<p class="note">'+esc(data.meeting[day])+'</p>':''}
 <div class="flex">${button('locate','gps','Mi ubicación')}${button('hotel','hotel','Alojamiento')}</div>
 <h3>En una emergencia</h3>
 <div class="flex">${link('tel:112','112 · Europa y Suiza','call','danger')}${link('tel:123','123 · Bogotá','call','danger')}</div>
 <p class="muted">Llamadas de emergencia. Se necesita cobertura telefónica.</p>
 ${button('phrase:2','idioma','Pedir una ambulancia','link')}<hr>${contacts()}
 <small>Fuentes · <a href="https://digital-strategy.ec.europa.eu/es/policies/112" target="_blank" rel="noopener">UE</a> · <a href="https://www.ch.ch/fr/voyager-et-emigrer/vacances-en-suisse/dangers-et-urgences/" target="_blank" rel="noopener">Suiza</a> · <a href="https://bogota.gov.co/servicios/linea-123" target="_blank" rel="noopener">Bogotá</a></small>`,'help')
}
function editPhones(){modal('Contactos de Colombia',`<form id="phones">${party.map((n,i)=>`<label class="field">${n} · +57<input type="tel" pattern="[0-9]{10}" maxlength="10" value="${phone(i)}" placeholder="10 dígitos"></label>`).join('')}<button class="primary">Guardar contactos</button></form>`)}
function note(kind){
 const meeting=kind==='meet',key=meeting?'meeting':'notes',txt=data[key][day]||''
 modal(meeting?'Punto de encuentro':'Mi nota',`<p>${dateName(day)} · ${days[day][1]}</p>
 ${txt?`<p class="address">${esc(txt)}</p>${button('share:'+key,'chat','Compartir')}`:''}
 <form id="noteForm" data-key="${key}"><label class="field">${meeting?'Lugar y hora acordados':'Anotación para hoy'}<textarea maxlength="600" placeholder="${meeting?'Ej. 18:15, bajo el reloj de la entrada principal':'Escribe aquí…'}">${esc(txt)}</textarea></label><button class="primary">Guardar</button></form><p class="muted">Solo se guarda aquí. Compártelo para que lo sepan los demás.</p>`)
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
if(!portable)vault().then(x=>{files=x||{};hasFiles=Object.keys(files).length>0;if(modalName==='docs')docs()}).catch(()=>{})
function setup(){modal('Archivo familiar',`<p>${activated()?data.phones.filter(Boolean).length+' teléfonos guardados.':'Los teléfonos y las reservas privadas no están en la web pública.'} ${hasFiles?'Los comprobantes están disponibles.':''}</p>
 <p>Abre <b>Familia.europa</b> desde el teléfono de cada viajero para guardar los contactos, las direcciones disponibles y los comprobantes. Si instalaste la guía, hazlo desde el icono instalado.</p>
 <label class="file">Cargar archivo familiar<input type="file" id="import"></label>
 <p class="muted">Usa solo el archivo de tu grupo. Se lee en este navegador. Los datos quedan accesibles a quien use el teléfono y se reemplazan los campos que vengan en el archivo.</p>
 <div class="flex">${button('edit','edit','Editar teléfonos')}${button('stays','hotel','Direcciones')}</div>
 ${activated()?button('export','down','Guardar copia privada','primary wide'):''}
 ${!portable?button('erase','','Borrar datos de este dispositivo','link'):''}`)}
async function loadFile(f){
 if(!f)return
 try{
 if(f.size>18000000)throw Error('size')
 const p=JSON.parse(await f.text())
 if(p.version!==1||!validData(p.data)||!p.files||!Object.entries(p.files).every(([k,v])=>Object.hasOwn(docNames,k)&&typeof v==='string'&&/^data:(application\/pdf|image\/jpeg);base64,[a-zA-Z0-9+/=]+$/.test(v)))throw Error('format')
 const merged={...files,...p.files}
 if(!portable)await vault(merged)
 files=merged;hasFiles=Object.keys(files).length>0
 const stored=importFamily(p.data);closeBox();render(false);modal('Datos familiares',`<p>${data.phones.filter(Boolean).length} contactos y ${Object.keys(files).length} comprobantes cargados.</p><p>${stored&&!portable?'Disponibles en este navegador. Conserva el archivo como respaldo.':'Conserva el archivo y vuelve a abrirlo si cierras la guía.'}</p>${button('familia','familia','Ver contactos','primary')}`)
 }catch{toast('No se pudo importar. Revisa el archivo y el almacenamiento del teléfono.')}
}
function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),90000)}
function docs(){
 const rows=Object.keys(docNames).filter(k=>k!=='it'||files[k]).sort((a,b)=>Number(docDay[day]?.includes(b)||false)-Number(docDay[day]?.includes(a)||false))
 modal('Billetes y entradas',`<p>${hasFiles?'Guardados en este dispositivo. Lleva también los originales.':'Activa el archivo familiar para abrir las entradas sin conexión.'}</p>
 ${rows.map(k=>`<button class="row" data-go="${files[k]?'file:'+k:'setup'}">${ic('ticket')}<span>${docNames[k]}<small>${files[k]?'Abrir documento':'Cargar archivo familiar'}</small></span>${ic('next')}</button>`).join('')}
 <p><b>Nightjet</b> · Impresos en A4 vertical, los dos billetes. ${hasFiles?'Vagón 444. Grupo de dos en 41 y 42 abajo. Grupo de cuatro en 11 y 12 abajo, 13 y 14 arriba.':''}</p>
 <p class="muted">La confirmación del Papa sirve para recoger las entradas. Llevar por separado el Roma Pass, las tarjetas de embarque, las reservas de hotel y las entradas de fútbol.</p>${button('setup','folder','Archivo familiar')}`,'docs')
}
function openFile(k){
 const [meta,str]=files[k].split(','),type=meta.slice(5,-7),url=URL.createObjectURL(new Blob([Uint8Array.from(atob(str),x=>x.charCodeAt(0))],{type}))
 modal(docNames[k],`<div class="flex">${link(url,'Abrir completo','out','primary')}<a class="soft" href="${url}" download="${k}.${type==='image/jpeg'?'jpg':'pdf'}">Guardar</a></div>
 <p class="muted">Para ver todas las páginas en el móvil, pulsa «Abrir completo» o guarda el archivo.</p>
 ${type==='image/jpeg'?'<img class="doc" alt="Confirmación papal" src="'+url+'">':'<iframe class="doc" title="Billete" src="'+url+'"></iframe>'}
 ${button('docs','back','Todos los documentos','link')}`)
 $('box').addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),60000),{once:true})
}
function offlineInfo(){modal('Guía sin conexión',`<p id="copyStatus">${copyState()}</p>
 ${portable?'<p>Esta copia tiene mapas, frases y comprobantes integrados. Guarda el archivo en el dispositivo y ábrelo con un navegador que ejecute JavaScript.</p>':`<ol class="steps"><li>Con internet, abre esta página en Safari o Chrome. En el menú del navegador, busca <b>Añadir a pantalla de inicio</b> o <b>Instalar</b>.</li><li>Ábrela desde el icono y espera a ver «Lista sin conexión».</li><li>Carga Familia.europa desde la guía instalada. Prueba a abrir un mapa y un billete en modo avión antes de salir.</li></ol><div class="flex">${button('setup','folder','Archivo familiar')}${button('refresh','down','Revisar copia')}</div>`}
 <p>Sin datos funcionan la agenda, los planos guardados, las frases y los contactos activados. El GPS depende del equipo y del permiso de ubicación. Las llamadas requieren cobertura.</p>
 <p class="muted">WhatsApp, las rutas externas y el texto libre necesitan internet. Guardar una copia aparte es importante si el dispositivo libera espacio o se borran datos del navegador.</p>`,'offline')}
function copyState(){
 if(portable)return 'Copia portátil · Contenido integrado'
 if(workerError&&!ready)return 'Copia sin verificar · Pulsa para reintentar'
 if(ready)return 'Lista sin conexión'
 if(!('serviceWorker'in navigator)||!isSecureContext)return 'Abrir en Safari o Chrome por HTTPS para guardar'
 return navigator.onLine?'Preparando copia sin conexión…':'Sin conexión · Copia sin verificar'
}
function statusBar(){
 $('offline').innerHTML=ic(ready||portable?'ok':'down',19)+copyState()
 if($('offlineSummary'))$('offlineSummary').innerHTML='<p>'+esc(copyState())+'</p>'
 if($('copyStatus'))$('copyStatus').textContent=copyState()
 $('personal').innerHTML=ic('familia',19)+(activated()?'Datos familiares':'Activar familia')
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
 case 'stays':modal('Alojamientos',Object.entries(nights).map(([key,n])=>`<button class="row" data-go="hotel:${key}">${ic('hotel')}<span>${n[0]}<small>${n[1]} · ${n[2]}</small><small>${esc(address(key))}</small></span>${ic('next')}</button>`).join(''));break
 case 'taxi':taxi(v);break
 case 'help':help();break
 case 'locate':locate();break
 case 'pending':pending();break
 case 'spot':closeBox();page='mapa';toSpot(v);render();break
 case 'zoom':mapZoom(+v);break
 case 'center':resetFrame();break
 case 'phrase':phraseBox(+v);break
 case 'voice':speak(+v);break
 case 'share':shareText(dateName(day)+' · '+days[day][1]+' · '+data[v][day]);break
 case 'sharePos':shareText(locationText());break
 case 'meet':case 'note':note(k);break
 case 'setup':setup();break
 case 'confirmFamily':if(activation){const saved=importFamily(activation);activation=null;closeBox();page='familia';render();if(saved)toast('Contactos y direcciones guardados')}break
 case 'edit':editPhones();break
 case 'docs':docs();break
 case 'file':openFile(v);break
 case 'export':download(URL.createObjectURL(new Blob([JSON.stringify({version:1,data,files})],{type:'application/octet-stream'})),'Familia.europa');break
 case 'erase':modal('Borrar datos locales','<p>Se quitarán los contactos, notas, direcciones y comprobantes de este navegador. Conserva primero tu copia privada.</p>'+button('clearYes','','Borrar de este dispositivo','danger')+button('close','','Cancelar'));break
 case 'clearYes':vault({}).then(()=>{data=fresh();save();files={};hasFiles=false;closeBox();render();toast('Datos locales eliminados')}).catch(()=>toast('No se pudo borrar. Revisa los datos del sitio.'));break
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
 if(t.id==='import')loadFile(t.files[0])
 if(t.id==='city'){mapCity=t.value;focusID=null;render(false)}
 if(t.id==='language'){lang=t.value;if($('box').open){act(modalName);if(page==='idioma')render(false)}else{const text=$('custom')?.value;render(false);if(text)$('custom').value=text}}
})
document.addEventListener('input',e=>{
 if(e.target.id==='words'){
 const flat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 let n=0
 Array.from($('phrases').children).forEach(row=>{row.hidden=!flat(row.textContent).includes(flat(e.target.value.trim()));if(!row.hidden)n++});$('nomatch').hidden=n>0
 }
})
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target
 if(f.id==='translate'){const t=$('custom').value.trim();if(!navigator.onLine)return toast('Sin conexión. Usa las frases guardadas.');if(t)window.open('https://translate.google.com/?sl=es&tl='+lang+'&text='+encodeURIComponent(t)+'&op=translate','_blank','noopener,noreferrer');return}
 if(f.id==='addressForm')data.addresses[f.dataset.key]=f.querySelector('textarea').value.trim()
 if(f.id==='noteForm')data[f.dataset.key][day]=f.querySelector('textarea').value.trim()
 if(f.id==='phones')data.phones=Array.from(f.querySelectorAll('input')).map(x=>x.value.trim())
 const saved=save();closeBox();render(false);if(saved)toast('Guardado en este dispositivo')
 if(f.id==='addressForm')hotel(f.dataset.key)
})
if(get('big',false))document.documentElement.classList.add('big')
function updateClock(){if(today()!==current){current=today();if(!manualDay&&page==='hoy'&&!$('box').open)setDay(current)}else if(page==='hoy'&&!$('box').open){clock();const h=document.querySelector('.hero');if(h)h.outerHTML=heading()}}
setInterval(updateClock,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateClock()})
window.addEventListener('online',statusBar);window.addEventListener('offline',statusBar)
render(false);install()
if(activation)modal('Activar mi familia','<p>Este enlace contiene los contactos familiares y direcciones de los hoteles. Comprueba que sea el enlace privado del grupo antes de guardarlos.</p><p>'+party.map((n,i)=>n+' · '+esc(activation.phones[i]?.slice(-4))).join('<br>')+'</p>'+button('confirmFamily','familia','Guardar en este dispositivo','primary wide')+button('close','','Cancelar','link'))
