const V='ramtin-v7',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png'],
EXT=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&display=swap'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{await c.addAll(CORE);for(const u of EXT){try{await c.add(new Request(u,{mode:'no-cors'}))}catch(x){}}}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const put=(q,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>put('index.html',r)).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||fetch(q).then(r=>put(q,r))))});
