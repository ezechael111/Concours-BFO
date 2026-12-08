var C="concours-pret-v3",F=["./","index.html","banque.js","concours.json","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;
e.respondWith(fetch(e.request).then(function(n){if(e.request.url.indexOf(self.location.origin)===0){var c=n.clone();caches.open(C).then(function(x){x.put(e.request,c)})}return n}).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match("index.html")})}))});
