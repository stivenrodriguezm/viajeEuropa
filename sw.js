const version='europa-27-v4'
const base=new URL('./',self.location.href)
const items=['./','index.html','familia.html','guia.css','guia.js','grupo.js','grupo.bin','viaje.js','idiomas.js','mapa.js','vistas.js','manifest.webmanifest','assets/manrope.ttf','assets/icon-192.png','assets/icon-512.png',...['rom','mad','tol','amd','zrh','zur','ams','mun','par','bog'].map(k=>'map-'+k+'.json')].map(k=>new URL(k,base).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(version);await c.addAll(items.map(k=>new Request(k,{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('europa-27-')&&k!==version)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);url.search='';url.hash=''
 if(e.request.method!=='GET'||!items.includes(url.href))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(url.href))||fetch(e.request)))
})
self.addEventListener('message',e=>{if(e.data==='verify')e.waitUntil(caches.open(version).then(async c=>{const all=new Set((await c.keys()).map(r=>r.url));e.ports[0].postMessage(items.every(k=>all.has(k))) }))})
