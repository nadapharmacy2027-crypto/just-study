const C='cosm-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.url.includes('.mp4'))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
