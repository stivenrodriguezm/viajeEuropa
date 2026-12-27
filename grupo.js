// El enlace completo abre la misma guía en cualquier equipo. El fragmento
// no se envía a GitHub. Los cambios se cifran antes de salir del navegador.
const endpoint='https://europa-en-familia-e2dea6025a750fdb.mystictitan131073.chatgpt.site/'
const docKeys=['air','rom','col','trevi','papa','pass','ryan','mad','real','iber','amd','klm','ams','nj','mun','bay1','bay2','bayern','tgv','par','ret']
const allowDoc=(k,v)=>Object.hasOwn(docNames,k)&&typeof v==='string'&&/^data:(application\/pdf|image\/jpeg|image\/png);base64,[a-zA-Z0-9+/=]+$/.test(v)
const encoder=new TextEncoder(),decoder=new TextDecoder()
let groupStatus='',sending=false,reading=false,sessionKey='',loading=false
const connected=()=>!!sessionKey&&!portable
const fullLink=()=>new URL('familia.html',location.href).href+'#'+sessionKey
const syncStatus=()=>!connected()?loading?'Abriendo la guía…':groupStatus||'Abre el enlace completo de la familia':!navigator.onLine?'Sin internet · Última copia guardada':groupStatus||'Buscando cambios…'
function statusGroup(text){
 groupStatus=text
 for(const el of document.querySelectorAll('[data-sync]'))el.textContent=syncStatus()
}
async function aes(secret){
 const bytes=Uint8Array.from(atob(secret.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 return crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
}
async function unseal(secret,id,buf){
 const bytes=new Uint8Array(buf)
 const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:encoder.encode(id)},await aes(secret),bytes.slice(12))
 return JSON.parse(decoder.decode(clear))
}
async function seal(id,value){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(id)},await aes(sessionKey),encoder.encode(JSON.stringify(value)))
 const out=new Uint8Array(12+encrypted.byteLength)
 out.set(iv);out.set(new Uint8Array(encrypted),12);return out
}
async function server(id,body){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),id.startsWith('file-')?60000:14000)
 try{
  const res=await fetch(endpoint+id,{method:body?'PUT':'GET',headers:{'X-Family':data.groupKey},body,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal})
  if(!res.ok)throw Error('red')
  return await (body||id==='cambios'?res.json():res.arrayBuffer())
 }finally{clearTimeout(timer)}
}
function latestView(){
 if(page!=='mapa')render(false)
 if(!$('box').open)return
 if(modalName==='docs')docs()
 if(modalName==='help')help()
 if(modalName==='grupo')groupPanel()
 if(modalName==='stays')act('stays')
 if(modalName==='meet'&&!$('noteForm')?.querySelector('textarea')?.dataset.edited)note('meet')
 if(modalName.startsWith('hotel:')&&!$('addressForm')?.querySelector('textarea')?.dataset.edited)hotel(modalName.slice(6))
}
async function openGuide(){
 if(portable||loading)return
 const fromHash=location.hash.slice(1),secret=/^[\w-]{43}$/.test(fromHash)?fromHash:get('access','')
 if(!secret)return
 loading=true;statusGroup('Abriendo la guía…')
 try{
  const response=await fetch('grupo.bin')
  if(!response.ok)throw Error()
  const pack=await unseal(secret,'europa27',await response.arrayBuffer())
  if(!pack?.data?.groupKey||!pack.files)throw Error()
  const prev=data.groupKey===pack.data.groupKey
  sessionKey=secret
  data={...fresh(),...data,...pack.data,addresses:prev?{...pack.data.addresses,...data.addresses}:{...data.addresses,...pack.data.addresses},versions:prev?data.versions||{}:{}}
  files=pack.files
  hasFiles=true
  put('access',secret);save()
  if(location.hash!=='#'+secret)history.replaceState(null,'',fullLink())
  if(prev){
   const overrides=await vault().catch(()=>null)
   for(const k of docKeys){
    if(overrides?.[k]&&data.versions['file-'+k])files[k]=overrides[k]
    else delete data.versions['file-'+k]
   }
  }
  latestView()
 }catch{statusGroup('No se pudo abrir. Revisa el enlace completo y la conexión.')}
 finally{loading=false;statusGroup(groupStatus);statusBar()}
 if(connected())runGroup()
}
function groupPanel(){
 modal('Guía compartida',`<p class="note" data-sync>${esc(syncStatus())}</p>
 ${connected()?`<p>Todos ven los encuentros, las direcciones y los billetes al abrir este enlace en cualquier celular o computador.</p>
 ${button('shareLink','chat','Compartir enlace','primary wide')}${button('pull','down','Buscar cambios','soft wide')}
 <p>Quien tenga el enlace puede ver los datos y hacer cambios. Comparte solo con la familia. Las notas, tareas y el GPS son personales.</p>
 <p>En un equipo prestado, usa una ventana privada y ciérrala al terminar.</p>`:
 portable?'<p>Esta copia de respaldo contiene los documentos guardados al crearla. Usa el enlace web para ver los cambios del grupo.</p>':
 '<p>Usa el enlace completo que recibiste del grupo, incluida la parte después de #. No necesitas instalar nada.</p>'+button('retry','down','Volver a intentar')}`,'grupo')
}
async function cacheOverrides(){
 const changed=Object.fromEntries(docKeys.filter(k=>files[k]&&data.versions?.['file-'+k]).map(k=>[k,files[k]]))
 await vault(changed)
}
async function publish(kind,k,value){
 if(sending)return toast('Espera a que termine el envío.')
 const id=kind+'-'+k
 sending=true
 modal('Guardando para todos','<p>Mantén la guía abierta hasta que termine.</p>','sending')
 try{
  if(!connected()||!navigator.onLine)throw Error()
  const response=await server(id,await seal(id,value))
  if(!response.etag)throw Error()
  data.versions[id]=response.etag
  if(kind==='file'){files[k]=value;hasFiles=true;await cacheOverrides().catch(()=>toast('Documento compartido. No queda espacio para la copia local.'))}
  else data[kind][k]=value
  save();statusGroup('Guardado para todos');latestView()
  if(modalName==='sending'&&$('box').open)closeBox()
  toast('Guardado para todos')
 }catch{
  statusGroup('No se pudo guardar para el grupo.')
  if(kind!=='file'){data[kind][k]=value;save();render(false)}
  if(modalName==='sending'&&$('box').open)modal('No se pudo compartir',`<p>${kind==='file'?'La versión anterior sigue disponible.':'Conservas el cambio solo en este dispositivo.'} Revisa internet y vuelve a intentarlo.</p><button class="primary" id="tryAgain">Reintentar envío</button>`)
  if($('tryAgain'))$('tryAgain').onclick=()=>publish(kind,k,value)
 }finally{sending=false}
}
async function pullGroup(){
 if(!connected()||!navigator.onLine||sending||reading)return
 reading=true;statusGroup('Buscando cambios…')
 let changes=0,docsChanged=false
 try{
  const index=await server('cambios')
  for(const [id,version] of Object.entries(index)){
   if(data.versions[id]===version||sending)continue
   const [kind,k]=id.split('-')
   if(kind==='meeting'?!dates[+k]:kind==='addresses'?!Object.hasOwn(nights,k):kind!=='file'||!docKeys.includes(k))continue
   const prev=data.versions[id]
   const value=await unseal(sessionKey,id,await server(id))
   if(data.versions[id]!==prev||sending)continue
   if(kind==='file'){
    if(!allowDoc(k,value))continue
    files[k]=value;docsChanged=true
   }else{
    if(typeof value!=='string'||value.length>600)continue
    data[kind][k]=value
   }
   changes++;data.versions[id]=version
  }
  if(docsChanged)await cacheOverrides()
  statusGroup('Actualizado · '+new Date().toLocaleTimeString('es-CO',{hour:'2-digit',minute:'2-digit'}))
 }catch{statusGroup('No se pudo actualizar. Conservas la última copia.')}
 finally{reading=false;if(changes){save();latestView();toast('Guía actualizada para el grupo')}}
}
function runGroup(){
 if(document.hidden)return
 if(!connected()&&!loading)return openGuide()
 if(navigator.onLine)pullGroup()
 else statusGroup(groupStatus)
}
function groupAction(k,v){
 if(k==='grupo')groupPanel()
 if(k==='pull'||k==='retry')runGroup()
 if(k==='shareLink'&&connected())shareText(fullLink())
 if(k==='upload'&&connected())addDoc(v)
}
function addDoc(k){
 modal('Añadir un documento',`<form id="newDoc"><label class="field">Reserva<select id="docKey">${docKeys.map(i=>'<option value="'+i+'" '+(i===k?'selected':'')+'>'+esc(docNames[i])+'</option>').join('')}</select></label>
 <p>El archivo sustituirá el de esa reserva para todos. Elige solo billetes o confirmaciones para compartir.</p>
 <label class="field">PDF, JPG o PNG de hasta 5 MB<input type="file" required accept="application/pdf,image/jpeg,image/png" id="newFile"></label>
 <button class="primary">Guardar para todos</button></form>`)
}
async function saveDoc(){
 const k=$('docKey').value,f=$('newFile').files[0]
 if(!docKeys.includes(k)||!f||f.size>5000000||!f.size)return toast('Selecciona un archivo de hasta 5 MB.')
 const reader=new FileReader()
 reader.onerror=()=>toast('No se pudo leer el archivo.')
 reader.onload=async()=>{
  const v=reader.result
  if(!allowDoc(k,v))return toast('Usa un PDF, JPG o PNG.')
  await publish("file",k,v)
 }
 reader.readAsDataURL(f)
}
