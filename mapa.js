let mapCity,focusID,frame,position,drawNow
const planes={},keyplaces={mad:['Four Points Flex · Madrid',40.397015,-3.682469],ams:['City Garden · Ámsterdam',52.35917,4.87638]}
function localPoints(){
 const out={...places}
 for(const [k,[name,y,x]] of Object.entries(keyplaces)){
  if(address(k)&&address(k).toLowerCase().includes(name.split(' · ')[0].toLowerCase()))out['hotel'+k]=[k,name,y,x,address(k)]
 }
 return out
}
function resetMap(){mapCity=null;focusID=null;frame=null}
function toSpot(id){focusID=id;mapCity=localPoints()[id][0];frame=null}
function mapZoom(m){if(!frame)return;frame.scale=Math.min(3000000,Math.max(300,frame.scale*m));drawNow?.()}
function resetFrame(){frame=null;drawNow?.()}
function mapPage(){
 const daySpots=days[day][5],pts=localPoints()
 mapCity=mapCity||days[day][0]
 const ids=Object.keys(pts).filter(i=>pts[i][0]===mapCity)
 focusID=focusID||daySpots.find(i=>ids.includes(i))||ids[0]
 const list=[...new Set([focusID,...daySpots.filter(i=>ids.includes(i)),...ids])]
 const [,name,y,x,sub]=pts[focusID]
 const other=daySpots.filter(i=>!ids.includes(i))
 return `<div class="maptitle"><h1>Mapa</h1><select id="city" aria-label="Cambiar plano">${Object.entries(cities).map(([k,v])=>`<option value="${k}" ${mapCity===k?'selected':''}>${v[0]}</option>`).join('')}</select></div>
 <div class="mapgrid"><div>
 <div class="mapbox"><canvas id="map" aria-label="Plano de ${cities[mapCity][0]}. Elige un lugar de la lista."></canvas><div class="controls"><button data-go="zoom:1.6" aria-label="Acercar">+</button><button data-go="zoom:0.625" aria-label="Alejar">−</button><button data-go="center" aria-label="Centrar plano">${ic('mapa')}</button><button data-go="locate" aria-label="Mi ubicación">${ic('gps')}</button></div><span id="mapmessage">Cargando plano…</span><span class="attribution">© OpenStreetMap · Norte ↑</span></div>
 <section class="card focus"><h2>${ic('pin')} ${esc(name)}</h2><p>${esc(sub)}</p>
 ${position&&Date.now()-position.when<300000?'<p>'+distance(y,x)+' en línea recta desde el último GPS</p>':''}
 <div class="flex">${link('https://www.google.com/maps/dir/?api=1&destination='+y+','+x,'Ruta en línea','route','primary')}${button('locate','gps','Mi ubicación')}</div></section>
 </div><aside class="card"><h2>Lugares en ${cities[mapCity][0]}</h2><p class="muted">Toca un lugar para centrar el plano. Usa + y − o arrastra para explorar.</p>
 ${list.map(k=>`<button class="row ${k===focusID?'active':''}" data-go="spot:${k}">${ic(k.startsWith('hotel')?'hotel':'pin')}<span>${esc(pts[k][1])}<small>${esc(pts[k][4])}</small></span>${ic('next',17)}</button>`).join('')}
 ${other.length?'<h3 class="space">Otras paradas del día</h3>'+other.map(id=>button('spot:'+id,'pin',places[id][1],'link')).join(''):''}
 <p class="muted">Plano de referencia. No calcula rutas ni sustituye la señalización. <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">Datos de OpenStreetMap</a>.</p></aside></div>`
}
function distance(y,x){
 const m=111195*Math.hypot((position.lon-x)*Math.cos(y*Math.PI/180),position.lat-y)
 return m<1000?Math.round(m)+' m':(m/1000).toFixed(1)+' km'
}
function locationText(){return 'Estoy aquí · '+new Date(position.when).toLocaleTimeString('es-CO')+' · Margen GPS ±'+position.acc+' m. https://www.google.com/maps?q='+position.lat+','+position.lon}
let gpsTarget,gpsWatch,gpsTimer,gpsRound=0
function stopGPS(){
 ++gpsRound;clearTimeout(gpsTimer)
 if(gpsWatch!=null)navigator.geolocation?.clearWatch(gpsWatch)
 gpsWatch=null
}
function landmark(){
 stopGPS()
 const options=days[day][5].map(i=>places[i]).filter(Boolean)
 modal('Enviar dónde estoy',`<p>Busca el nombre de la estación, un comercio, una puerta o una calle. Elige una referencia solo si estás allí.</p>
 <label class="field">Lugar o señal que ves<textarea id="placeText" maxlength="260" placeholder="Ej. Terminal 1, puerta 4, junto al café"></textarea></label>
 ${button('sendPlace','chat','Compartir este lugar','primary wide')}
 ${options.map(p=>'<button class="row" data-place="'+esc(p[1]+' · '+cities[p[0]][0])+'">'+ic('pin')+esc(p[1])+'</button>').join('')}
 ${button('help','help','Pedir ayuda','danger')}`,'manual')
 $('box').querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{$('placeText').value=b.dataset.place;$('placeText').focus()})
}
function locate(){
 stopGPS()
 const round=gpsRound
 gpsTarget=null
 const errors=['Este navegador no ofrece GPS. Abre la guía en Chrome o Safari.','Permiso bloqueado. En los ajustes del navegador permite la ubicación para este sitio y vuelve a intentarlo.','El celular no tiene una señal suficiente. Si puedes, acércate a una ventana.','La ubicación está tardando. Puedes enviar una referencia sin esperar.']
 modal('Mi ubicación',`<div id="gpsState" role="status">Buscando ubicación…</div><div id="gpsResult"></div>
 <div class="flex">${button('landmark','pin','Indicar dónde estoy','soft')}${button('locate','gps','Reintentar','link')}</div>
 ${link('https://www.google.com/maps/','Abrir Google Maps','mapa')}
 <p class="muted">Solo se envía tu ubicación si eliges compartirla. En WhatsApp también puedes usar Adjuntar → Ubicación.</p>
 ${button('help','help','Pedir ayuda','danger')}`,'gps')
 const active=()=>round===gpsRound&&modalName==='gps'&&$('box').open&&$('gpsState')
 let best
 function end(code){
  if(!active())return
  $('gpsState').textContent=best?'Última lectura en este momento':errors[code]||errors[2]
  stopGPS()
 }
 function accept(r){
  if(!active())return
  const {latitude:y,longitude:x,accuracy:a}=r.coords
  if(![x,y,a].every(Number.isFinite)||Date.now()-r.timestamp>125000)return
  if(best&&best.acc<=a&&r.timestamp-best.when<30000)return
  best=position={lat:+y.toFixed(6),lon:+x.toFixed(6),acc:Math.ceil(a),when:r.timestamp}
  const near=Object.entries(localPoints()).sort((a,b)=>dist(a[1])-dist(b[1]))[0]
  function dist([,n,lat,lon]){return Math.hypot(y-lat,(x-lon)*Math.cos(lat*Math.PI/180))}
  const region=near[1][0],capture=best
  gpsTarget=null
  $('gpsState').textContent='Ubicación aproximada · Afinando la señal…'
  $('gpsResult').innerHTML=`<p class="address">${position.lat}, ${position.lon}<small>±${position.acc} m · ${new Date(position.when).toLocaleTimeString('es-CO')}</small></p>
  <div id="gpsArea"></div>
  ${button('sharePos','route','Compartir ubicación','primary wide')}
  <details><summary>Enviar por WhatsApp</summary>${party.map((n,i)=>phone(i)?link('https://wa.me/57'+phone(i)+'?text='+encodeURIComponent(locationText()),n,'chat','row'):'').join('')||'Abre el enlace completo.'}</details>`
  cityFile(region).then(({bbox:[s,w,n,e]})=>{
   if(position!==capture||modalName!=='gps'||!$('gpsArea'))return
   if(y<s||y>n||x<w||x>e){$('gpsArea').textContent='Fuera de los planos guardados.';return}
   gpsTarget=near[0]
   $('gpsArea').innerHTML='<p>'+esc(near[1][1])+' a '+distance(near[1][2],near[1][3])+' en línea recta.</p>'+button('gpsMap','mapa','Ver punto azul en el plano','soft wide')
  }).catch(()=>{})
  if(a<=25&&Date.now()-r.timestamp<30000)end()
 }
 if(!navigator.geolocation)return end(0)
 gpsTimer=setTimeout(()=>end(3),16000)
 try{
  navigator.geolocation.getCurrentPosition(accept,e=>{if(e.code===1)end(1)},{enableHighAccuracy:false,timeout:4500,maximumAge:90000})
  gpsWatch=navigator.geolocation.watchPosition(accept,e=>{if(e.code===1)end(1);else if(active()&&!best)$('gpsState').textContent=errors[e.code]||errors[2]},{enableHighAccuracy:true,timeout:12500,maximumAge:0})
 }catch{end(0)}
}
async function cityFile(city){
 if(!planes[city])planes[city]=window.PLANOS?.[city]||await (await fetch('./map-'+city+'.json')).json()
 return planes[city]
}
let sizeWatch
async function paintMap(){
 const canvas=$('map'),city=mapCity,pts=localPoints(),sel=pts[focusID]
 frame=null;sizeWatch?.disconnect()
 let d
 try{d=await cityFile(city)}catch{if(canvas.isConnected)$('mapmessage').textContent='Plano no guardado. Usa la lista de lugares.';return}
 if(!canvas.isConnected)return
 const [s,w,n,e]=d.bbox,c=Math.cos(sel[2]*Math.PI/180)
 const project=([lon,lat])=>[(lon-w)*c,n-lat],xy=p=>project([p[3],p[2]])
 const pins=Object.entries(pts).filter(([id,p])=>p[0]===city).sort(([a],[b])=>(b===focusID)-(a===focusID)||days[day][5].includes(b)-days[day][5].includes(a))
 const gps=position&&Date.now()-position.when<300000&&position.lat>=s&&position.lat<=n&&position.lon>=w&&position.lon<=e?project([position.lon,position.lat]):null
 const paths=(rows,minor=false)=>{const p=new Path2D();for(let a of rows){let u=0,v=0;for(let i=0;i<a.length;i+=2){let x,y;if(minor){u+=a[i];v+=a[i+1];x=u*c/10000;y=v/10000}else [x,y]=project([a[i],a[i+1]])
 if(i===0)p.moveTo(x,y);else p.lineTo(x,y)}}return p}
 const parks=paths(d.parks),rivers=paths(d.river),roads=paths(d.roads),minor=paths(d.minor,true),lines=d.lines.filter(l=>/^(U?\d+|L\d+|[ABC])$/.test(l.r)).map(l=>[paths(l.p),/^#[0-9a-f]{6}$/i.test(l.c)?l.c:'#438f92'])
 let hit=[]
 const draw=()=>{
  if(!canvas.isConnected)return
  const W=canvas.clientWidth,H=canvas.clientHeight,F=Math.min(2,devicePixelRatio||1)
  if(!W||!H)return
  if(!frame){
   const [a,b]=xy(sel),relevant=pins.filter(([k])=>days[day][5].includes(k)||k===focusID||k.startsWith('hotel')).map(([,p])=>xy(p))
   if(gps)relevant.push(gps)
   const dx=Math.max(.008,...relevant.map(p=>Math.abs(p[0]-a))),dy=Math.max(.008,...relevant.map(p=>Math.abs(p[1]-b)))
   const scale=Math.min((W-90)/(2*dx),(H-90)/(2*dy))
   frame={x:a,y:b,scale}
   if(gps&&gpsTarget===focusID)frame={x:gps[0],y:gps[1],scale:Math.min(W,H)/.018}
   if(['arena','u6'].includes(focusID)&&!gps)frame={x:a,y:b,scale:Math.min(W,H)/.022}
  }
  canvas.width=W*F;canvas.height=H*F
  const ctx=canvas.getContext('2d'),z=frame.scale,ox=W/2-frame.x*z,oy=H/2-frame.y*z
  const screen=([x,y])=>[x*z+ox,y*z+oy]
  ctx.scale(F,F);ctx.fillStyle='#e1e8e3';ctx.fillRect(0,0,W,H)
  ctx.save();ctx.translate(ox,oy);ctx.scale(z,z)
  ctx.fillStyle='#f0ede3';ctx.fillRect(0,0,(e-w)*c,n-s);ctx.fillStyle='#b4d8ae';ctx.fill(parks)
  function stroke(path,col,px){ctx.lineWidth=px/z;ctx.strokeStyle=col;ctx.lineJoin='round';ctx.stroke(path)}
  stroke(minor,'#d5d2c9',2);stroke(minor,'#fffefa',1.25);stroke(roads,'#d4c6ad',4);stroke(roads,'#fff9e7',2.8);stroke(rivers,'#84c0dc',7)
  for(const [p,col]of lines)stroke(p,col,2)
  ctx.restore()
  const dot=(x,y,r,col)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke()}
  const boxes=[[W-60,0,W,211]],free=(x,y,a,b)=>x>1&&x+a<W-2&&y>1&&y+b<H-18&&!boxes.some(([l,t,r,z])=>x<r&&x+a>l&&y<z&&y+b>t)
  hit=[];ctx.font='bold 13px sans-serif'
  const label=(t,x,y,sel,col)=>{
   const width=Math.min(W-12,ctx.measureText(t).width+16),left=Math.max(4,Math.min(W-width-4,x-width/2))
   for(let [u,v] of [[left,y-42],[left,y+14],[x+12,y-12],[x-width-12,y-12],[left,y-69],[left,y+42]]){
    if(!free(u,v,width,24))continue
    boxes.push([u-1,v-1,u+width+1,v+25]);ctx.fillStyle=sel?col:'#fffcf5';ctx.beginPath();ctx.roundRect(u,v,width,24,6);ctx.fill();ctx.fillStyle=sel?'#fff':'#163747';ctx.fillText(t,u+8,v+17,width-16);return [u,v,width]
   }
  }
  for(const [id,p]of pins){
   const [x,y]=screen(xy(p));if(x<0||y<0||x>W||y>H)continue
   const main=id===focusID,col=main?'#bc4021':id.startsWith('hotel')?'#66429a':'#075d58'
   if(!main&&!free(x-5,y-5,10,10))continue
   boxes.push([x-7,y-7,x+7,y+7]);dot(x,y,main?10:6,col)
   const tag=label(p[1],x,y,main,col);hit.push({id,x,y,tag})
  }
  if(z>17000)for(const [t,lon,lat]of d.st){const [x,y]=screen(project([lon,lat]));if(free(x-3,y-3,6,6)){dot(x,y,4,'#4d6170');if(z>25500)label(t,x,y,false)}}
  if(gps){const [x,y]=screen(gps);dot(x,y,9,'#136be2');label('Mi ubicación',x,y,true,'#136be2')}
  const m=[50,100,200,500,1000,2000,5000,10000].filter(l=>z*l/111195<104).at(-1)||20
  ctx.fillStyle='#173447';ctx.fillText(m>=1000?(m/1000)+' km':m+' m',12,H-17);ctx.fillRect(12,H-12,m*z/111195,3)
 }
 $('mapmessage').hidden=true;drawNow=draw;draw();sizeWatch=new ResizeObserver(draw);sizeWatch.observe(canvas)
 let drag=null
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,frame.x,frame.y]}
 canvas.onpointermove=e=>{if(!drag)return;frame.x=drag[2]-(e.clientX-drag[0])/frame.scale;frame.y=drag[3]-(e.clientY-drag[1])/frame.scale;draw()}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{if(!drag)return;const move=Math.hypot(e.clientX-drag[0],e.clientY-drag[1]);drag=null;if(move>7)return
 const item=hit.find(({x,y,tag})=>Math.hypot(x-e.offsetX,y-e.offsetY)<13||tag&&e.offsetX>=tag[0]&&e.offsetX<=tag[0]+tag[2]&&e.offsetY>=tag[1]&&e.offsetY<=tag[1]+24);if(item)act('spot:'+item.id)}
}
