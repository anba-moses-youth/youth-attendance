const C='youth-att-v48',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','parch.jpg','splash.jpg','banner.jpg','group.jpg','church.jpg','icon-maskable.png','tile1.webp','tile2.webp','tile3.webp','tile4.webp','tile5.webp','tile6.webp','tile7.webp','member.html','member.webmanifest','hymns.js','hymns2.js','pp1.js','pp2.js','pt1.js','pt2.js','pt3.js','ppfix.js','audio.js','qr.js','meeting2.js','hymn-sync.js','ideas2.js','ideas3.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(/\/hymn-audio\/|\.(mp3|m4a|aac|ogg|wav)(\?|$)/i.test(e.request.url)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
    return;
  }e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
