/* تزامن الصوت والكلمات — طبقة إضافية فوق منصة الاجتماع (تطبيق الأنبا موسى الأصفر).
   مكان واحد للصوت: ACFG تحت. مفيش أي شاشة قديمة بتتشال. */
(function(){
'use strict';
if(typeof window.MTG==='undefined'||!window.MTG||typeof window.MTG.song!=='function')return;
if(window.__hsync)return; window.__hsync=1;

/* ====== مكان واحد للتعديل: فولدر الصوت (+ ملف توقيت اختياري) ====== */
var ACFG={
  base:'audio/',          /* audio/01.mp3 … audio/19.mp3 */
  ext:'.mp3',
  pad:2,                  /* 01, 02 … */
  timing:'audio/timing.json',  /* اختياري: لو موجود بياخد الأولوية على الحساب التلقائي */
  cache:'hymn-audio-v1',
  links:'audio/links.json',
  b64base:'audio/',   /* الصوت محفوظ كنص base64: audio/01.b64 أو audio/01.part01.b64 … */   /* اختياري: روابط جاهزة لكل ترنيمة لو الصوت مش في الريبو */
  intro:5,                /* ثواني مقدمة من غير تقديم */
  outro:6                 /* ثواني خاتمة */
};
/* ================================================================= */

var LS='mtg.v1';
function LD(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function N(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function toast(m){try{if(typeof window.toast==='function')window.toast(m);else console.log(m)}catch(e){}}
function cfg(){var c=(LD().acfg||{});return {
  base:c.base||ACFG.base, ext:c.ext||ACFG.ext,
  pad:(c.pad||ACFG.pad), timing:c.timing||ACFG.timing,
  cache:ACFG.cache, intro:(c.intro!=null?c.intro:ACFG.intro), outro:(c.outro!=null?c.outro:ACFG.outro),
  links:c.links||ACFG.links, b64base:c.b64base||ACFG.b64base}}
function anum(i){var n=String(i+1),p=cfg().pad;while(n.length<p)n='0'+n;return n}
/* روابط جاهزة (اختياري) — بتاخد الأولوية على مسار الريبو */
var LINKS={},LINKP=null;
function loadLinks(){
  if(LINKP)return LINKP;
  LINKP=fetch(cfg().links,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()})
    .then(function(j){Object.keys(j||{}).forEach(function(k){if(typeof j[k]==='string')LINKS[String(k)]=j[k]});return LINKS})
    .catch(function(){return LINKS});
  return LINKP;
}
function asrc(i){var k=anum(i);return LINKS[k]||(cfg().base+k+cfg().ext)}
function songs(){var o=LD();return (o.songs||[])}
function songAt(i){return songs()[i]||null}

/* ---------- مقاطع الكلمات ---------- */
function sectionsOf(i){
  var s=songAt(i)||{}; var out=[];
  if(s.sec&&s.sec.length){ s.sec.forEach(function(x){ out.push({t:x[0]||'',lines:(x[1]||[]).filter(function(l){return String(l).trim()})}) }) }
  else if(s.l){ out.push({t:'',lines:String(s.l).split(/\n+/).filter(function(l){return l.trim()})}) }
  return out;
}

/* ---------- التوقيت: من طول الملف الحقيقي + عدد سطور كل مقطع ---------- */
function autoTiming(secs,dur){
  if(!dur||!isFinite(dur)||dur<=0||!secs.length)return [];
  var c=cfg();
  var intro=Math.min(c.intro,dur*0.12), outro=Math.min(c.outro,dur*0.12);
  var body=dur-intro-outro;
  if(body<=0){intro=0;outro=0;body=dur}
  var w=secs.map(function(s){return Math.max(1,(s.lines||[]).length)});
  var tot=w.reduce(function(a,b){return a+b},0)||1;
  var out=[],t=intro;
  w.forEach(function(x){var d=body*x/tot;out.push([t,t+d]);t+=d});
  return out;
}
var TIM=null,TIMP=null;
function timingJSON(){
  if(TIM)return Promise.resolve(TIM);
  if(TIMP)return TIMP;
  TIMP=fetch(cfg().timing,{cache:'no-store'}).then(function(r){
    if(!r.ok)throw new Error('HTTP '+r.status); return r.json();
  }).then(function(j){TIM=normTim(j);return TIM}).catch(function(){TIM={};return TIM});
  return TIMP;
}
function normTim(j){
  var out={}; if(!j)return out;
  var src=j.songs||j.hymns||j;
  function one(v){
    var secs=[];
    if(!v)return {secs:secs};
    var arr=v.secs||v.sections||v.segments||(Array.isArray(v)?v:null);
    if(Array.isArray(arr))arr.forEach(function(x){
      if(Array.isArray(x))secs.push([+x[0]||0,+x[1]||0]);
      else if(x&&typeof x==='object'){
        var s=x.start!=null?x.start:(x.s!=null?x.s:x.from);
        var e=x.end!=null?x.end:(x.e!=null?x.e:x.to);
        secs.push([+s||0,+e||0]);
      }
    });
    return {secs:secs};
  }
  function pad2(k){var s=String(k).replace(/[^0-9]/g,'');if(!s)return String(k);while(s.length<2)s='0'+s;return s}
  if(Array.isArray(src)){src.forEach(function(h,idx){if(h)out[pad2(h.n||h.num||h.id||String(idx+1))]=one(h)})}
  else Object.keys(src).forEach(function(k){out[pad2(k)]=one(src[k])});
  return out;
}
/* بيرجّع المقاطع بالتوقيت: JSON لو موجود، وإلا حساب تلقائي من duration */
function timedSections(i,dur){
  var secs=sectionsOf(i);
  return timingJSON().then(function(T){
    var t=T[anum(i)];
    if(t&&t.secs&&t.secs.length)return {secs:secs,tim:t.secs,auto:false};
    return {secs:secs,tim:autoTiming(secs,dur),auto:true};
  });
}


/* ---------- الصوت من ملفات base64 (كوميتات نصية) ---------- */
function pad2s(k){var s=String(k);while(s.length<2)s='0'+s;return s}
function fetchText(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()})}
function b64one(base){
  return fetchText(base+'.b64').then(function(t){return [t]}).catch(function(){
    var out=[],k=1;
    function next(){
      if(k>80)return Promise.reject(new Error('too many parts'));
      return fetchText(base+'.part'+pad2s(k)+'.b64').then(function(t){out.push(t);k++;return next()})
        .catch(function(){ if(!out.length)throw new Error('no b64'); return out });
    }
    return next();
  });
}
/* الصوت الجديد بيتحط في audio2/ — لو مش موجود بيرجع للقديم في audio/ */
function b64parts(i){
  var nn=anum(i);
  return b64one('audio2/'+nn).catch(function(){return b64one(cfg().b64base+nn)});
}
function buildB64(i){
  return b64parts(i).then(function(parts){
    var s=parts.join('').replace(/\s+/g,'');
    var bin=atob(s), n=bin.length, u8=new Uint8Array(n);
    for(var j=0;j<n;j++)u8[j]=bin.charCodeAt(j);
    return new Blob([u8],{type:'audio/mpeg'});
  });
}
function cachedKey(i){var k='aud2:'+anum(i);return cacheOK()?caches.open(cfg().cache).then(function(c){return c.match(k)}).then(function(r){return r?r.blob():null}).catch(function(){return null}):Promise.resolve(null)}
/* ترتيب المصادر: كاش الجهاز → لينك مباشر من links.json → base64 في الريبو → audio/NN.mp3 */
function sourceOf(i){
  return loadLinks().then(function(){
    var k=anum(i);
    if(LINKS[k])return {kind:'url',url:LINKS[k]};
    return buildB64(i).then(function(bl){return {kind:'blob',blob:bl}}).catch(function(){
      return {kind:'url',url:cfg().base+k+cfg().ext};
    });
  });
}
function audioFor(i){
  return cachedKey(i).then(function(b){
    if(b)return {kind:'blob',blob:b,cached:true};
    return loadLinks().then(function(){
      var k=anum(i);
      if(LINKS[k]){
        var u=LINKS[k];
        if(!cacheOK())return {kind:'url',url:u};
        return caches.match(u).then(function(m){return {kind:'url',url:u,cached:!!m}}).catch(function(){return {kind:'url',url:u}});
      }
      return buildB64(i).then(function(bl){return {kind:'blob',blob:bl}}).catch(function(){
        return {kind:'url',url:cfg().base+k+cfg().ext};
      });
    });
  }).catch(function(){return {kind:'none'}});
}
function applySrc(aud,i,st){
  return audioFor(i).then(function(r){
    if(r.kind==='blob'){
      if(HS.srcUrl)try{URL.revokeObjectURL(HS.srcUrl)}catch(e){}
      HS.srcUrl=URL.createObjectURL(r.blob); aud.src=HS.srcUrl;
      if(st)st.textContent=r.cached?'✔ الصوت متخزن على الجهاز — بيشتغل أوفلاين':'الصوت جاهز — شغّله من الزرار';
    }else if(r.kind==='url'){
      aud.src=r.url;
      if(st)st.textContent=r.cached?'✔ الصوت متخزن على الجهاز — بيشتغل أوفلاين':'الصوت جاهز — شغّله من الزرار';
    }else if(st)st.textContent='لحن الترنيمة لسه مش مرفوع على السيرفر';
    return r;
  });
}
/* ---------- التخزين المحلي (تنزيل مرة واحدة) ---------- */
function cacheOK(){try{return 'caches' in window}catch(e){return false}}
function cachedBlob(u){
  if(!cacheOK())return Promise.resolve(null);
  return caches.open(cfg().cache).then(function(c){return c.match(u)})
    .then(function(r){return r?r.blob():null}).catch(function(){return null});
}
function dl(i){
  var st=document.getElementById('hs_state');
  if(!cacheOK()){toast('الجهاز مش بيدعم التخزين');return}
  if(st)st.textContent='بينزّل الصوت...';
  loadLinks().then(function(){
    var k=anum(i), u=LINKS[k];
    if(u){
      /* بنخزّن الرد كما هو (حتى لو opaque) والـservice worker بيقدمه أوفلاين */
      var req=new Request(u,{mode:'no-cors'});
      return fetch(req).then(function(res){
        if(res.type!=='opaque'&&!res.ok)throw new Error('HTTP '+res.status);
        return caches.open(cfg().cache).then(function(c){return c.put(u,res)});
      }).then(function(){return caches.match(u)}).then(function(m){ if(!m)throw new Error('nostore') });
    }
    return buildB64(i).then(function(bl){
      return caches.open(cfg().cache).then(function(c){return c.put('aud2:'+k,new Response(bl))});
    });
  }).then(function(){
    if(st)st.textContent='✔ الصوت متخزن على الجهاز — بيشتغل أوفلاين';
    toast('الصوت اتخزن');
  }).catch(function(){
    if(st)st.textContent='الصوت لسه مش متاح للتنزيل';
    toast('الصوت مش متاح لسه');
  });
}

/* ---------- شاشة الترنيمة ---------- */
var HS=window.HS={i:0,secs:[],tim:[],cur:-1,srcUrl:null,autoAt:0,userAt:0,dur:0};

function lyricDivs(){
  var main=document.getElementById('main'); if(!main)return [];
  var cards=[].slice.call(main.children).filter(function(c){
    return c.className&&String(c.className).indexOf('card')>=0&&c.innerHTML.indexOf('>الكلمات<')>=0;
  });
  if(!cards.length)return [];
  return [].slice.call(cards[0].querySelectorAll('div[style*="margin:10px 0"]'));
}

function inject(i){
  var main=document.getElementById('main'); if(!main)return;
  var old=document.getElementById('hs_card'); if(old)old.remove();
  HS.i=i; HS.cur=-1; HS.tim=[]; HS.dur=0;
  var card=document.createElement('div');
  card.className='card'; card.id='hs_card';
  card.innerHTML=
    '<div class="sub" style="color:#8a7a3a;font-weight:800;margin-bottom:6px">🎧 اللحن والكلمات مع بعض</div>'+
    '<audio id="hs_aud" controls playsinline preload="metadata" style="width:100%"></audio>'+
    '<div class="row" style="gap:8px;margin-top:8px">'+
      '<button class="btn sec" style="flex:1;padding:12px;font-size:16px" onclick="HS.move(-1)">⏮ السابق</button>'+
      '<button class="btn sec" style="flex:1;padding:12px;font-size:16px" onclick="HS.move(1)">التالي ⏭</button>'+
    '</div>'+
    '<div class="row" style="gap:8px;margin-top:8px">'+
      '<button class="btn" style="flex:1;padding:13px;font-size:16px" onclick="HS.dl()">⬇️ نزّل الصوت</button>'+
      '<button class="btn sec" style="flex:1;padding:13px;font-size:16px" onclick="HS.pres()">📺 عرض مع الصوت</button>'+
    '</div>'+
    '<div class="sub" id="hs_state" style="font-size:13px;margin-top:6px"></div>';
  var first=main.children[0];
  if(first&&first.parentNode===main)first.insertAdjacentElement('afterend',card);
  else main.insertBefore(card,main.firstChild);
  /* كارت الفيديو المنفصل اتشال: مفيش mp4، والفيديو بقى هو «عرض مع الصوت» */
  var vb=document.getElementById('vidbox'); if(vb)vb.style.display='none';

  var aud=document.getElementById('hs_aud');
  var u=asrc(i);
  var st=document.getElementById('hs_state');
  if(st)st.textContent='بيحمّل الصوت...';
  applySrc(aud,i,st);
  aud.addEventListener('timeupdate',tick);
  aud.addEventListener('loadedmetadata',function(){
    HS.dur=aud.duration||0;
    timedSections(i,HS.dur).then(function(r){
      HS.secs=r.secs; HS.tim=r.tim; HS.cur=-1;
      if(r.tim.length&&st&&st.textContent.indexOf('✔')<0)st.textContent='الكلمات بتمشي لوحدها مع الصوت';
    });
  });
  aud.addEventListener('error',function(){ if(st)st.textContent='لحن الترنيمة لسه مش مرفوع على السيرفر' });

  var mainEl=document.getElementById('main');
  if(mainEl&&!mainEl.__hsScroll){
    mainEl.__hsScroll=1;
    mainEl.addEventListener('scroll',function(){ if(Date.now()-HS.autoAt>800)HS.userAt=Date.now() },{passive:true});
  }
}

function idxIn(tim,t){
  if(!tim.length)return -1;
  for(var k=0;k<tim.length;k++){ if(t>=tim[k][0]&&(t<tim[k][1]||k===tim.length-1))return k }
  return t<tim[0][0]?-1:tim.length-1;
}

function tick(){
  var a=document.getElementById('hs_aud'); if(!a)return;
  if(!HS.tim.length)return;
  var k=idxIn(HS.tim,a.currentTime);
  if(k===HS.cur)return;
  HS.cur=k; paint(k);
}

function paint(k){
  var divs=lyricDivs();
  divs.forEach(function(d,idx){
    if(idx===k){
      d.style.background='#fff8e1';
      d.style.borderRight='6px solid #f2c230';
      d.style.paddingRight='10px';
      d.style.borderRadius='10px';
      d.style.transition='background .25s';
    }else{
      d.style.background=''; d.style.borderRight=''; d.style.paddingRight='';
    }
  });
  if(k>=0&&divs[k]&&Date.now()-HS.userAt>8000){
    HS.autoAt=Date.now();
    try{divs[k].scrollIntoView({block:'center',behavior:'smooth'})}catch(e){try{divs[k].scrollIntoView()}catch(e2){}}
  }
  var st=document.getElementById('hs_state');
  if(st&&k>=0&&divs[k]){
    var ttl=((divs[k].querySelector('.sub')||{}).textContent||'');
    if(ttl)st.textContent='دلوقتي: '+ttl;
  }
}

HS.dl=function(){ dl(HS.i) };
HS.move=function(n){
  if(!HS.tim.length){toast('لسه مفيش توقيت — شغّل الصوت الأول');return}
  var k=Math.max(0,Math.min(HS.tim.length-1,(HS.cur<0?0:HS.cur)+n));
  var a=document.getElementById('hs_aud');
  if(a){try{a.currentTime=HS.tim[k][0]}catch(e){}}
  HS.cur=k; paint(k);
};

/* ---------- العرض على الشاشة الكبيرة بالصوت ---------- */
var PS=window.PS={open:false,i:0,secs:[],tim:[],cur:-1,ttl:''};

HS.pres=function(i){
  i=(i==null)?HS.i:i;
  var secs=sectionsOf(i); var ttl=(songAt(i)||{}).t||'';
  if(!secs.length){ toast('مفيش كلمات للعرض'); return }
  PS.i=i; PS.secs=secs; PS.tim=[]; PS.ttl=ttl; PS.cur=-1; PS.open=true;
  var old=document.getElementById('ps'); if(old)old.remove();
  var d=document.createElement('div'); d.id='ps';
  d.style.cssText='position:fixed;inset:0;background:#0d0d0d;color:#fff;z-index:99998;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:4vw;text-align:center;direction:rtl';
  d.innerHTML=
    '<div id="ps_ttl" style="position:absolute;top:10px;right:14px;font-size:14px;opacity:.45"></div>'+
    '<div id="ps_sec" style="font-size:clamp(16px,3.2vw,26px);color:#f2c230;font-weight:800;margin-bottom:2vh"></div>'+
    '<div id="ps_txt" style="font-size:clamp(26px,6.4vw,84px);font-weight:800;line-height:1.6;max-width:95%;white-space:pre-wrap"></div>'+
    '<div id="ps_bar" style="position:absolute;bottom:0;left:0;right:0;display:flex;gap:10px;justify-content:center;padding:10px;opacity:.3;transition:opacity .3s">'+
      '<button onclick="event.stopPropagation();PS.move(-1)" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:20px">‹</button>'+
      '<button id="ps_pp" onclick="event.stopPropagation();PS.toggle()" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:18px">⏸</button>'+
      '<button onclick="event.stopPropagation();PS.move(1)" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:20px">›</button>'+
      '<button onclick="event.stopPropagation();PS.full()" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:18px">⛶</button>'+
      '<button onclick="event.stopPropagation();PS.close()" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:18px">✕</button>'+
    '</div>'+
    '<audio id="ps_aud" preload="metadata"></audio>';
  document.body.appendChild(d);
  document.getElementById('ps_ttl').textContent=ttl;
  var aud=document.getElementById('ps_aud');
  var u=asrc(i);
  audioFor(i).then(function(r){
    if(r.kind==='blob'){aud.src=URL.createObjectURL(r.blob)}else if(r.kind==='url'){aud.src=r.url}
    try{aud.play().catch(function(){})}catch(e){}
  });
  aud.addEventListener('loadedmetadata',function(){
    timedSections(i,aud.duration||0).then(function(r){ PS.tim=r.tim; PS.draw(0) });
  });
  aud.addEventListener('timeupdate',psTick);
  aud.addEventListener('error',function(){ toast('الصوت لسه مش مرفوع — العرض بالكلمات بس') });
  d.addEventListener('click',function(){PS.move(1)});
  document.addEventListener('keydown',psKey);
  var bar=document.getElementById('ps_bar');
  setTimeout(function(){if(bar)bar.style.opacity='0'},3000);
  d.addEventListener('mousemove',function(){bar.style.opacity='.6';clearTimeout(PS.t);PS.t=setTimeout(function(){bar.style.opacity='0'},2500)});
  PS.draw(0);
};

function psTick(){
  var a=document.getElementById('ps_aud'); if(!a)return;
  if(!PS.tim.length)return;
  var k=idxIn(PS.tim,a.currentTime);
  if(k>=0&&k!==PS.cur)PS.draw(k);
}
PS.draw=function(k){
  if(k<0)k=0; PS.cur=Math.max(0,Math.min(PS.secs.length-1,k));
  var s=PS.secs[PS.cur]||{t:'',lines:[]};
  var el=document.getElementById('ps_sec'); if(el)el.textContent=s.t||'';
  var t=document.getElementById('ps_txt'); if(t)t.textContent=(s.lines||[]).join('\n');
  var n=document.getElementById('ps_ttl');
  if(n)n.textContent=PS.ttl+' · '+N(PS.cur+1)+'/'+N(PS.secs.length);
};
PS.move=function(n){
  PS.draw((PS.cur<0?0:PS.cur)+n);
  var a=document.getElementById('ps_aud');
  if(a&&PS.tim[PS.cur]){ try{a.currentTime=PS.tim[PS.cur][0]}catch(e){} }
};
PS.toggle=function(){
  var a=document.getElementById('ps_aud'); if(!a)return;
  if(a.paused){a.play().catch(function(){})}else{a.pause()}
  var b=document.getElementById('ps_pp'); if(b)b.textContent=a.paused?'▶':'⏸';
};
PS.full=function(){var d=document.getElementById('ps');if(!d)return;if(document.fullscreenElement){document.exitFullscreen()}else if(d.requestFullscreen){d.requestFullscreen().catch(function(){})}};
PS.close=function(){
  var d=document.getElementById('ps'); if(d)d.remove();
  var a=document.getElementById('ps_aud'); if(a){try{a.pause()}catch(e){}}
  PS.open=false;
  document.removeEventListener('keydown',psKey);
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
};
function psKey(e){
  if(!document.getElementById('ps'))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowUp'){PS.move(-1);e.preventDefault()}
  else if(e.key==='ArrowRight'||e.key==='ArrowDown'){PS.move(1);e.preventDefault()}
  else if(e.key===' '){PS.toggle();e.preventDefault()}
  else if(e.key==='Escape'){PS.close()}
}

/* ---------- تحميل الروابط الجاهزة (لو موجودة) ---------- */
try{ loadLinks(); }catch(e){}

/* ---------- ربط الشاشة والعرض ---------- */
var _song=window.MTG.song;
window.MTG.song=function(i){ _song(i); setTimeout(function(){inject(i)},80) };

var _video=window.MTG.video;
window.MTG.video=function(i){ try{ if(window.MTG.present){window.MTG.present('song',i);return} }catch(e){} if(typeof _video==='function')return _video(i) };
var _present=window.MTG.present;
window.MTG.present=function(kind,i){
  if(kind==='song'){ HS.pres(i); return }
  return _present.apply(this,arguments);
};
})();
