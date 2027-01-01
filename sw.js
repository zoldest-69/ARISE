const C="arise-v6",F=["./","estilos.css?v=6","app.js?v=6","extras.js?v=6","config.js?v=6","ranking.js?v=6","nuevos.js?v=6","manifest.json","icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)))});
