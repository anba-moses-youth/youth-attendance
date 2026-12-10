/* service worker — أوف لاين كامل.
   القايمة بتتولّد من ملفات index.html نفسها + الأساسيات، وكل ملف بيتحفظ لوحده
   عشان ملف واحد فاشل ميكسرش التثبيت كله. */
const C='youth-att-v75';
const BASE=['./','index.html','manifest.webmanifest','member.html','member.webmanifest',
  'icon-192.png','icon-512.png','icon-maskable.png','parch.jpg','splash.jpg','banner.jpg','group.jpg','church.jpg',
  'tile1.webp','tile2.webp','tile3.webp','tile4.webp','tile5.webp','tile6.webp','tile7.webp',
  'content.json','church-logo.svg','roster.enc.json'];
let STATUS={done:false,ok:0,total:0,missing:[]};
let SIM=false; /* للاختبار بس: رسالة SIM_OFFLINE بتخلي الـSW يسلك كأن النت مقطوع */

function uniq(a){const s=new Set();const o=[];a.forEach(x=>{if(x&&!s.has(x)){s.add(x);o.push(x)}});return o}

async function listFromIndex(){
  try{
    const r=await fetch('./index.html',{cache:'reload'});
    const t=await r.text();
    const out=[];const re=/<script[^>]+src=["']([^"']+)["']/g;let m;
    while((m=re.exec(t))){out.push(m[1].split('?')[0].replace(/^\.?\//,''))}
    return out;
  }catch(e){return []}
}

async function precache(){
  const list=uniq(BASE.concat(await listFromIndex()));
  const c=await caches.open(C);
  let ok=0;const missing=[];
  for(const u of list){
    try{
      const res=await fetch(u,{cache:'reload'});
      if(res&&res.ok){await c.put(u,res.clone());ok++}else{missing.push(u)}
    }catch(e){missing.push(u)}
  }
  STATUS={done:true,ok:ok,total:list.length,missing:missing};
  try{
    const cs=await self.clients.matchAll({includeUncontrolled:true});
    cs.forEach(cl=>cl.postMessage({type:'PRECACHE_STATUS',status:STATUS}));
  }catch(e){}
}

self.addEventListener('install',e=>{
  e.waitUntil(precache().then(()=>self.skipWaiting()).catch(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('message',e=>{
  const d=e.data||{};
  if(d.type==='SKIP_WAITING')self.skipWaiting();
  if(d.type==='SIM_OFFLINE'){SIM=!!d.on;try{if(e.source)e.source.postMessage({type:'SIM_OFFLINE',on:SIM})}catch(x){}}
  if(d.type==='PRECACHE_STATUS'&&e.source){e.source.postMessage({type:'PRECACHE_STATUS',status:STATUS})}
});

const OFFLINE_HTML='<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'+
'<meta name="viewport" content="width=device-width,initial-scale=1"><title>مفيش نت</title>'+
'<style>body{margin:0;background:#f7efd9;font-family:Arial,Tahoma,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:20px}'+
'.b{background:#fff;border:2px solid #f2c230;border-radius:18px;padding:26px 20px;text-align:center;max-width:420px}'+
'h1{font-size:22px;margin:0 0 10px}p{font-size:17px;line-height:1.8;color:#6b5b23;margin:0 0 18px}'+
'button{background:#f2c230;border:0;border-radius:14px;padding:15px 26px;font:bold 18px inherit;color:#2b2410}</style></head>'+
'<body><div class="b"><h1>مفيش اتصال بالنت</h1><p>التطبيق محتاج يتفتح مرة واحدة والنت شغال عشان يحفظ نفسه على الجهاز.</p>'+
'<button onclick="location.reload()">حاول تاني</button></div></body></html>';

function fromCache(req,url){
  return caches.match(req)
    .then(r=>r||caches.match(url.pathname))
    .then(r=>r||caches.match(url.pathname.replace(/^\//,'')))
    .then(r=>r||caches.match('./'))
    .then(r=>r||caches.match('index.html'));
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  let url;try{url=new URL(req.url)}catch(x){return}
  if(url.origin!==location.origin)return;

  if(/\/hymn-audio\/|\.(mp3|m4a|aac|ogg|wav)(\?|$)/i.test(req.url)){
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(x=>{
      const cl=x.clone();caches.open(C).then(k=>k.put(req,cl));return x;
    }).catch(()=>r||caches.match(url.pathname))));
    return;
  }

  if(SIM){
    e.respondWith(fromCache(req,url).then(r=>r||(req.mode==='navigate'
      ? new Response(OFFLINE_HTML,{headers:{'Content-Type':'text/html; charset=utf-8'}})
      : new Response('',{status:503}))));
    return;
  }

  if(req.mode==='navigate'){
    e.respondWith(
      fetch(req,{cache:'no-cache'}).then(r=>{
        if(r&&r.ok){const cl=r.clone();caches.open(C).then(k=>k.put(req,cl))}
        return r;
      }).catch(()=>fromCache(req,url).then(r=>r||new Response(OFFLINE_HTML,{headers:{'Content-Type':'text/html; charset=utf-8'}})))
    );
    return;
  }

  e.respondWith(
    fetch(req,{cache:'no-cache'}).then(r=>{
      if(r&&r.ok){const cl=r.clone();caches.open(C).then(k=>k.put(req,cl))}
      return r;
    }).catch(()=>fromCache(req,url))
  );
});
