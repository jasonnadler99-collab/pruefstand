const NAME='pruefstand-v5-maintenance-20261210-1',FILES=["index.html","pruefungen.html","wissen.html","dashboard.html","training.html","lernwelt.html","lernkarten.html","einstellungen.html","ueber-uns.html","kontakt.html","impressum.html","datenschutz.html","pruefung-escooter.html","pruefung-jugendschutz.html","pruefung-drogen.html","pruefung-vapes.html","pruefung-datenschutz.html","pruefung-verkehrszeichen.html","style.css","design-v3.js","quiz.js","config.js","fragen-v3.js","lernstand.js","pool.js","training.js","dashboard.js","lernwelt.js","lernkarten.js","einstellungen.js","wissen.js","katalog.js","kontakt.js","escooter.js","jugendschutz.js","drogen.js","vapes.js","datenschutz.js","verkehrszeichen.js","favicon.PNG","app-icon.svg","manifest.webmanifest","wartung.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pruefstand-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const file=u.pathname.slice(scope.pathname.length)||'index.html';
 // The global status must never be served from the offline cache.
 if(file==='wartung.json'){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
 if(!FILES.includes(file))return;
 if(file.endsWith('.html')||file==='design-v3.js'||file==='style.css'){
   e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>r.ok?r:caches.open(NAME).then(c=>c.match(file)).then(c=>c||r)).catch(()=>caches.open(NAME).then(c=>c.match(file)).then(r=>r||Response.error())));
   return;
 }
 e.respondWith(caches.open(NAME).then(c=>c.match(file)).then(r=>r||fetch(e.request)));
});
