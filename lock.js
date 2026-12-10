/* قفل قايمة المخدومين — تشفير حقيقي (PBKDF2 + AES-GCM) وأوف لاين */
(function(){
'use strict';
var FILE='roster.enc.json';
var LSK='youth-att.lock3';
var IT=210000;

function E(s){return new TextEncoder().encode(s)}
function D(b){return new TextDecoder().decode(b)}
function b64(buf){var b=new Uint8Array(buf),s='';for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s)}
function ub64(s){var bin=atob(s),b=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);return b}
function b64u(buf){return b64(buf).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function ub64u(s){s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return ub64(s)}
function rnd(n){var b=new Uint8Array(n);crypto.getRandomValues(b);return b}

function hasCrypto(){return !!(window.crypto&&window.crypto.subtle&&window.crypto.subtle.importKey)}

function derive(code,salt,it){
  return crypto.subtle.importKey('raw',E(code),'PBKDF2',false,['deriveKey']).then(function(base){
    return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:it,hash:'SHA-256'},base,{name:'AES-GCM',length:256},true,['encrypt','decrypt']);
  });
}
function seal(obj,code){
  var salt=rnd(16),iv=rnd(12);
  return derive(code,salt,IT).then(function(key){
    return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,E(JSON.stringify(obj))).then(function(ct){
      return crypto.subtle.exportKey('raw',key).then(function(raw){
        return {env:{v:1,kdf:'PBKDF2-SHA256',it:IT,salt:b64u(salt),iv:b64u(iv),ct:b64u(ct)},key:b64(raw)};
      });
    });
  });
}
function open(env,code){
  var it=+env.it||IT;
  return derive(code,ub64u(env.salt),it).then(function(key){
    return crypto.subtle.decrypt({name:'AES-GCM',iv:ub64u(env.iv)},key,ub64u(env.ct)).then(function(pt){
      return {data:JSON.parse(D(pt)),key:key};
    });
  });
}

/* ===== حالة الفتح ===== */
function saved(){try{return JSON.parse(localStorage.getItem(LSK)||'null')}catch(e){return null}}
function isOpen(){var s=saved();return !!(s&&s.k)}
function setOpen(k){try{localStorage.setItem(LSK,JSON.stringify({k:k,t:Date.now()}))}catch(e){}}
function clearOpen(){try{localStorage.removeItem(LSK)}catch(e){}}

function mems(){try{return (typeof S!=='undefined'&&S&&S.members)?S.members:[]}catch(e){return []}}
function membersPayload(){
  var m=mems();
  return {v:1,at:new Date().toISOString(),n:m.length,members:m.map(function(x){
    return {id:x.id,name:x.name||'',phone:x.phone||'',parent:x.parent||'',birthday:x.birthday||'',father:x.father||'',addr:x.addr||'',notes:x.notes||'',points:x.points||0,g:x.g||''};
  })};
}
function mergeMembers(list){
  if(typeof S==='undefined'||!S)return 0;
  S.members=S.members||[];
  var n=0;
  (list||[]).forEach(function(o){
    if(!o||!o.name)return;
    var hit=S.members.filter(function(m){return (o.id&&m.id===o.id)||(String(m.name||'').trim()===String(o.name).trim()&&String(m.phone||'')===String(o.phone||''))})[0];
    if(hit){Object.keys(o).forEach(function(k){if(o[k]!==''&&o[k]!==undefined&&(hit[k]===undefined||hit[k]===''||k==='id'))hit[k]=o[k]});return}
    S.members.push({id:o.id||('m'+Math.random().toString(36).slice(2,9)),name:o.name,phone:o.phone||'',parent:o.parent||'',birthday:o.birthday||'',father:o.father||'',addr:o.addr||'',notes:o.notes||'',points:o.points||0,g:o.g||''});
    n++;
  });
  try{if(typeof save==='function')save()}catch(e){}
  return n;
}

/* ===== شاشة القفل ===== */
function hd(title){
  var h=document.getElementById('hd');
  if(h)h.innerHTML='<button class="ib" style="font-size:26px;font-weight:900" onclick="go(\'home\')">\u2190</button><div class="t" style="font-size:15px">'+title+'</div><span class="ib"></span>';
}
function box(html){
  var m=document.getElementById('main');if(!m)return;
  m.innerHTML='<div style="padding:18px 6px;max-width:520px;margin:0 auto">'+html+'</div>';
  m.scrollTop=0;
}
var STY='width:100%;padding:16px;font:bold 20px inherit;text-align:center;border-radius:14px;border:2px solid #d9c98a;background:#fffdf0;margin-bottom:12px';
var BTN='width:100%;padding:17px;font:bold 19px inherit;background:#2b2410;color:#f2c230;border:0;border-radius:14px;margin-top:6px';

function msg(t,ok){var d=document.getElementById('lkmsg');if(d){d.textContent=t;d.style.color=ok?'#1d6b34':'#c0392b';d.style.display='block'}}


function getEnv(){
  return fetch(FILE).then(function(r){return r.ok?r.json():null}).catch(function(){
    try{return caches.match(FILE).then(function(c){return c?c.json():null}).catch(function(){return null})}catch(e){return null}
  });
}
function setTab(t){try{tab=t}catch(e){}}
function showLock(){
  if(!hasCrypto()){
    hd('قفل القايمة');
    box('<div class="card"><div class="name">المتصفح ده مش بيدعم التشفير</div><div class="sub" style="margin-top:8px">افتح التطبيق من كروم أو سفاري على الموبايل.</div></div>');
    return;
  }
  setTab('lock');
  hd('قفل القايمة');
  box('<div class="card" style="text-align:center"><div class="name" style="font-size:20px">جاري التحقق…</div></div>');
  getEnv().then(function(env){ if(env&&env.ct){entry(env)} else {setup()} });
}

function entry(env){
  setTab('lock');
  hd('قفل القايمة');
  box('<div class="card" style="text-align:center">'+
    '<div class="name" style="font-size:21px">قايمة المخدومين مقفولة</div>'+
    '<div class="sub" style="margin:8px 0 16px;line-height:1.7">اكتب الكود اللي اخترته عشان تفتح الأسماء والأرقام.</div>'+
    '<input id="lkcode" type="password" inputmode="numeric" autocomplete="off" placeholder="الكود" style="'+STY+'">'+
    '<div id="lkmsg" style="display:none;font:bold 15px inherit;margin:6px 0"></div>'+
    '<button id="lkgo" style="'+BTN+'">فتح</button></div>'+
    '<div class="card" style="text-align:center"><div class="sub" style="line-height:1.8">القايمة محفوظة مشفّرة على السيرفر، ومحدش يقدر يقراها من غير الكود.</div></div>');
  var inp=document.getElementById('lkcode');
  var btn=document.getElementById('lkgo');
  function run(){
    var c=(inp.value||'').trim();
    if(!c){msg('اكتب الكود الأول');return}
    btn.textContent='بيفتح…';
    open(env,c).then(function(res){
      setOpen(b64(res.key));
      setTab('mem');
      var added=mergeMembers(res.data.members);
      try{if(window.__lkRefresh)window.__lkRefresh()}catch(e){}
      try{if(typeof toast==='function')toast(added?'اتفتحت — اتضاف '+added+' مخدوم':'اتفتحت القايمة ✓')}catch(e){}
      if(typeof vMem==='function')vMem();else if(typeof go==='function')go('mem');
    }).catch(function(){
      btn.textContent='فتح';
      msg('الكود غلط، جرب تاني');
      inp.value='';
      inp.focus();
    });
  }
  btn.onclick=run;
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')run()});
  setTimeout(function(){try{inp.focus()}catch(e){}},250);
}

function setup(){
  setTab('lock');
  hd('كود جديد للقايمة');
  var n=mems().length;
  box('<div class="card">'+
    '<div class="name" style="font-size:20px">اعمل كود للقايمة</div>'+
    '<div class="sub" style="margin:8px 0 14px;line-height:1.8">الكود ده هو اللي هيفتح أسماء وأرقام المخدومين على أي جهاز. اختار رقم سهل عليك وصعب على غيرك (٦ أرقام أو أكتر).</div>'+
    '<input id="lk1" type="password" inputmode="numeric" autocomplete="off" placeholder="الكود" style="'+STY+'">'+
    '<input id="lk2" type="password" inputmode="numeric" autocomplete="off" placeholder="الكود تاني" style="'+STY+'">'+
    '<div id="lkmsg" style="display:none;font:bold 15px inherit;margin:6px 0"></div>'+
    '<button id="lkset" style="'+BTN+'">تشفير القايمة ('+n+' مخدوم)</button></div>'+
    '<div class="card"><div class="sub" style="line-height:1.9">بعد ما تدوس، التطبيق بيعمل ملف مشفّر اسمه <b>roster.enc.json</b> — ابعته لخادمك أو ارفعه على GitHub بدل الملف القديم. جواه أسماء وأرقام مشفّرة، مفيش رقم واحد ظاهر.</div></div>');
  var a=document.getElementById('lk1'),b=document.getElementById('lk2'),btn=document.getElementById('lkset');
  btn.onclick=function(){
    var c1=(a.value||'').trim(),c2=(b.value||'').trim();
    if(c1.length<6){msg('الكود ٦ أرقام على الأقل');return}
    if(c1!==c2){msg('الكودين مش زي بعض');return}
    var p=membersPayload();
    if(!p.n){msg('مفيش مخدومين في التطبيق عشان يتشفروا');return}
    btn.textContent='بيشفّر…';
    seal(p,c1).then(function(out){
      setOpen(out.key);
      setTab('mem');
      deliver(out.env);
      try{if(typeof toast==='function')toast('اتشفرت ✓ — ارفع الملف المشفّر')}catch(e){}
      if(typeof vMem==='function')vMem();else if(typeof go==='function')go('mem');
    }).catch(function(){btn.textContent='تشفير القايمة';msg('حصلت مشكلة، جرب تاني')});
  };
}

/* ===== إخراج الملف المشفّر ===== */
function fileOf(env){
  var txt=JSON.stringify(env,null,1);
  return new File([txt],FILE,{type:'application/json'});
}
function deliver(env){
  var f=fileOf(env);
  try{
    var url=URL.createObjectURL(f);
    var a=document.createElement('a');a.href=url;a.download=FILE;
    document.body.appendChild(a);a.click();
    setTimeout(function(){a.remove();URL.revokeObjectURL(url)},4000);
  }catch(e){}
  setTimeout(function(){share(env)},700);
}
function share(env){
  try{
    if(!navigator.canShare||!navigator.canShare({files:[fileOf(env)]}))return;
    var d=document.getElementById('lkshare');
    if(!d)return;
    d.style.display='block';
    d.onclick=function(){navigator.share({files:[fileOf(env)],title:FILE}).catch(function(){})};
  }catch(e){}
}

/* ===== تغيير الكود + قفل ===== */
function changeCode(){
  if(!isOpen()){showLock();return}
  var wrap=document.createElement('div');
  wrap.setAttribute('style','position:fixed;inset:0;z-index:100005;background:rgba(0,0,0,.5);display:flex;align-items:flex-end');
  wrap.innerHTML='<div style="background:#fffdf0;width:100%;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;padding:18px;direction:rtl;font-family:inherit">'+
    '<div class="name" style="font-size:20px;margin-bottom:10px">تغيير كود القايمة</div>'+
    '<input id="cc1" type="password" inputmode="numeric" autocomplete="off" placeholder="الكود الجديد" style="'+STY+'">'+
    '<input id="cc2" type="password" inputmode="numeric" autocomplete="off" placeholder="الكود الجديد تاني" style="'+STY+'">'+
    '<div id="ccmsg" style="display:none;font:bold 15px inherit;margin:6px 0"></div>'+
    '<button id="ccok" style="'+BTN+'">تشفير بالكود الجديد</button>'+
    '<button id="ccno" style="width:100%;padding:14px;font:bold 16px inherit;background:#eee;border:0;border-radius:14px;margin-top:10px">إلغاء</button></div>';
  document.body.appendChild(wrap);
  var a=document.getElementById('cc1'),b=document.getElementById('cc2'),mm=document.getElementById('ccmsg'),ok=document.getElementById('ccok');
  function m(t){mm.textContent=t;mm.style.display='block';mm.style.color='#c0392b'}
  document.getElementById('ccno').onclick=function(){wrap.remove()};
  ok.onclick=function(){
    var c1=(a.value||'').trim(),c2=(b.value||'').trim();
    if(c1.length<6){m('الكود ٦ أرقام على الأقل');return}
    if(c1!==c2){m('الكودين مش زي بعض');return}
    ok.textContent='بيشفّر…';
    seal(membersPayload(),c1).then(function(out){
      setOpen(out.key);
      wrap.remove();
      var box2=document.createElement('div');
      box2.setAttribute('style','position:fixed;inset:0;z-index:100005;background:rgba(0,0,0,.5);display:flex;align-items:flex-end');
      box2.innerHTML='<div style="background:#fffdf0;width:100%;border-radius:18px 18px 0 0;padding:20px;direction:rtl;text-align:center">'+
        '<div class="name" style="font-size:20px">تم التشفير بالكود الجديد ✓</div>'+
        '<div class="sub" style="margin:10px 0 16px;line-height:1.8">الملف المشفّر نزل على جهازك باسم <b>roster.enc.json</b> — ارفعه على GitHub بدل الملف القديم. ابعت النسخة الجديدة للخدام اللي معاهم الكود الجديد.</div>'+
        '<button id="lkshare" style="'+BTN+'">إرسال الملف المشفّر</button>'+
        '<button id="lkshut" style="width:100%;padding:14px;font:bold 16px inherit;background:#eee;border:0;border-radius:14px;margin-top:10px">تم</button></div>';
      document.body.appendChild(box2);
      document.getElementById('lkshut').onclick=function(){box2.remove()};
      deliver(out.env);
      setTimeout(function(){try{document.getElementById('lkshare').style.display='block'}catch(e){}},0);
    }).catch(function(){ok.textContent='تشفير بالكود الجديد';m('حصلت مشكلة، جرب تاني')});
  };
}
function lockNow(){
  clearOpen();
  try{if(typeof toast==='function')toast('اتقفلت القايمة 🔒')}catch(e){}
  showLock();
}

/* ===== زرين في شاشة المخدومين ===== */
function memButtons(){
  try{
    var m=document.getElementById('main');
    if(!m||!isOpen())return;
    if(document.getElementById('lkbar'))return;
    var d=document.createElement('div');d.id='lkbar';
    d.setAttribute('style','display:flex;gap:8px;margin:0 0 12px');
    d.innerHTML='<button onclick="LK.change()" style="flex:1;padding:13px;font:bold 15px inherit;background:#fffdf0;color:#2b2410;border:1.5px solid #d9c98a;border-radius:14px">🔑 تغيير الكود</button>'+
      '<button onclick="LK.lock()" style="flex:1;padding:13px;font:bold 15px inherit;background:#2b2410;color:#f2c230;border:0;border-radius:14px">🔒 قفل القايمة</button>';
    var first=m.firstChild;
    if(first)m.insertBefore(d,first);else m.appendChild(d);
  }catch(e){}
}
window.__lkRefresh=memButtons;
var MT=null;
function tick(){memButtons();clearTimeout(MT);MT=setTimeout(tick,1500)}
try{setTimeout(tick,900)}catch(e){}

/* ===== البوابة ===== */
var G0=window.go;
if(typeof G0==='function'){
  window.go=function(n){
    if(n==='mem'&&!isOpen()){showLock();return}
    var r=G0.apply(this,arguments);
    if(n==='mem')setTimeout(memButtons,60);
    return r;
  };
}
var V0=window.vMem;
if(typeof V0==='function'){
  window.vMem=function(){
    if(!isOpen()){showLock();return}
    var r=V0.apply(this,arguments);
    setTimeout(memButtons,50);
    return r;
  };
}
window.LK={lock:lockNow,change:changeCode,open:isOpen,show:showLock,
  /* للتجربة الداخلية */
  _seal:seal,_open:open,_clear:clearOpen};
})();
