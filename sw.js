// network first, cached copy when offline
const C='wildverse-v1',F=['./','css/style.css','manifest.json','vendor/three.min.js','js/core.js','js/world.js','js/entities.js','js/render.js','js/game.js','js/features.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
