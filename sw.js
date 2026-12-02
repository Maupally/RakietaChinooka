/* Chinook's Rocket service worker – newest version when online, full app offline */
const VERSION='2026.12.02-3';
const CACHE='rakietachinooka-'+VERSION;
const FILES=['./','index.html','install.js','qr.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','chinook.png','maplebear.png','qr.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('rakietachinooka-')&&n!==CACHE)).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
const fresh=req=>fetch(req,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return res;});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin)return;
  if(e.request.mode==='navigate'||/\.(html|js|json|webmanifest)$/.test(url.pathname)||url.pathname.endsWith('/')){
    e.respondWith(fresh(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const n=fresh(e.request).catch(()=>r);return r||n;}));
});
