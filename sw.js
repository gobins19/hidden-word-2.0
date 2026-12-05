const C='hw1',F=['./','index.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.request.url.startsWith(self.location.origin)&&e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
