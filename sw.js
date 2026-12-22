// Arquivos grandes (modelo e motor): cache primeiro. O resto: rede primeiro, cache se estiver sem internet.
const C='contador-v1',BIG=['ort.js','runtime-data.js','model-data.js'];
const ALL=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png',...BIG];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ALL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const net=()=>fetch(q).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(q,copy))}return r});
 e.respondWith(BIG.some(f=>q.url.endsWith(f))?caches.match(q).then(r=>r||net()):net().catch(()=>caches.match(q)))});
