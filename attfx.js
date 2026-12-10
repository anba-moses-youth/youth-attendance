/* حضور فوري: ربط Firebase (Firestore) + إشعار صوتي وهزاز لحظة تسجيل أي حد.
   ملف إضافي بس، مش بيغيّر أي شاشة موجودة، ولو مفيش إعدادات بيفضل التطبيق شغال عادي أوفلاين. */
(function(){
'use strict';
if(window.__attfx)return;window.__attfx=1;

window.ATT_FB_CFG={apiKey:"AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0",authDomain:"anba-moses.firebaseapp.com",projectId:"anba-moses",storageBucket:"anba-moses.firebasestorage.app",messagingSenderId:"676911792547",appId:"1:676911792547:web:4459463a0ac21e32619a16"};
var CFGK='att.fb.v1';
var QK='att.queue.v1';
var COL='attendance';

function isTestName(n){return /(تجرب|اختبار)/.test(String(n||''))}
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

/* ===== مفتاح الأسبوع (نفس منطق att2.js) ===== */
function isoWeek(d){
  d=d||new Date();
  var t=new Date(d.getFullYear(),d.getMonth(),d.getDate());
  var day=(t.getDay()+6)%7;t.setDate(t.getDate()-day+3);
  var first=new Date(t.getFullYear(),0,4);
  var fday=(first.getDay()+6)%7;first.setDate(first.getDate()-fday+3);
  var wk=1+Math.round((t-first)/604800000);
  return t.getFullYear()+'-W'+('0'+wk).slice(-2);
}

function loadScript(src){
  return new Promise(function(res,rej){
    var s=document.createElement('script');s.src=src;s.async=true;
    s.onload=function(){res()};s.onerror=function(){rej(new Error('load'))};
    document.head.appendChild(s);
  });
}

var S={ready:false,db:null,count:0,status:'off',watching:false,booted:false,first:true};

function cfg(){
  var c=window.ATT_FB_CFG||jget(CFGK,null);
  return (c&&c.projectId&&c.apiKey)?c:null;
}

/* ===== صوت + هزاز + توست ===== */
var AC=null;
function ac(){
  try{var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;if(!AC)AC=new A();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}
}
function beep(){
  var c=ac();if(!c)return;
  try{
    var t=c.currentTime;
    [0,0.22].forEach(function(off,i){
      var o=c.createOscillator(),g=c.createGain();
      o.type='sine';o.frequency.value=i?1180:880;
      o.connect(g);g.connect(c.destination);
      g.gain.setValueAtTime(0.0001,t+off);
      g.gain.exponentialRampToValueAtTime(0.4,t+off+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t+off+0.18);
      o.start(t+off);o.stop(t+off+0.2);
    });
  }catch(e){}
}
function vib(){try{if(navigator.vibrate)navigator.vibrate([180,90,180])}catch(e){}}
function say(t){
  try{ if(window.toast){toast(t);return} }catch(e){}
  try{
    var d=document.createElement('div');
    d.textContent=t;
    d.setAttribute('style','position:fixed;left:50%;transform:translateX(-50%);top:14px;z-index:100050;background:#0f2d17;color:#c9f7c9;font:bold 18px inherit;padding:12px 18px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.35);direction:rtl');
    document.body.appendChild(d);
    setTimeout(function(){try{d.remove()}catch(e){}} ,3600);
  }catch(e){}
}

/* ===== عدّاد حي على شاشة الحضور ===== */
function chip(){
  try{
    var m=document.getElementById('main');if(!m)return;
    if(!document.getElementById('alist'))return; /* شاشة الحضور بس */
    var el=document.getElementById('attlive');
    if(!el){
      el=document.createElement('div');el.id='attlive';
      el.setAttribute('style','margin:10px 0;padding:12px 14px;border-radius:14px;background:#101b12;color:#d8ffd8;font:bold 17px inherit;display:flex;align-items:center;gap:10px;justify-content:space-between;direction:rtl');
      var host=document.getElementById('attwk');
      if(host&&host.parentNode)host.parentNode.insertBefore(el,host.nextSibling);
      else m.insertBefore(el,m.firstChild);
    }
    var txt;
    if(S.ready) txt='<span>🟢 الحضور بيوصل لحظيًا</span><span>الحاضرين: '+S.count+'</span>';
    else txt='<span>🔴 المزامنة مش متوصلة (لسه إعدادات Firebase)</span><span>محفوظ على الجهاز: '+S.count+'</span>';
    el.innerHTML=txt;
  }catch(e){}
}

/* ===== الرفع ===== */
function queue(rec){var q=jget(QK,[]);q.push(rec);jset(QK,q)}
function flush(){
  if(!S.ready)return;
  var q=jget(QK,[]);
  if(!q.length)return;
  jset(QK,[]);
  q.forEach(function(r){push(r)});
}
/* ===== اسم موحّد + بصمة الاسم: مطابقة الكشف + منع التكرار في نفس الأسبوع ===== */
function normName(s){
  return String(s==null?'':s)
    .replace(/[\u0640\u064B-\u0652\u0670]/g,'')
    .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
    .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
    .replace(/\u0624/g,'\u0648').replace(/\u0626/g,'\u064A')
    .replace(/[\u0660-\u0669]/g,function(d){return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d))})
    .replace(/\s+/g,' ').trim();
}
function nameHash(n){
  try{
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(normName(n))).then(function(b){
      var u=new Uint8Array(b),s='';for(var i=0;i<8;i++)s+=('0'+u[i].toString(16)).slice(-2);return s;
    });
  }catch(e){return Promise.resolve('')}
}
function push(rec){
  if(!rec||!rec.name)return Promise.resolve('err');
  if(!S.ready){queue(rec);return Promise.resolve('queued')}
  var week=rec.week||isoWeek();
  var hp=rec.h?Promise.resolve(String(rec.h)):nameHash(rec.name);
  return hp.then(function(h){
    try{
      var doc={week:week,name:String(rec.name),isNew:!!rec.isNew,at:rec.at||new Date().toISOString(),ts:(window.firebase&&firebase.firestore&&firebase.firestore.FieldValue)?firebase.firestore.FieldValue.serverTimestamp():null};
      /* رقم التليفون بيتبعت للجديد بس (بشو طلبه عشان يعرف مين الجديد ويقدر يكلمه).
         أي حد موجود في قايمة المخدومين مفيش رقم ليه على السيرفر. */
      var ph=String(rec.phone||'').replace(/[^0-9+]/g,'').slice(0,20);
      if(rec.isNew&&ph)doc.phone=ph;
      var ref=h?S.db.collection(COL).doc(week+'_'+h):S.db.collection(COL).doc();
      return ref.set(doc).then(function(){return 'ok'}).catch(function(e){
        var code=(e&&e.code)||'';
        if(code==='already-exists'||code==='permission-denied')return 'dup';
        queue(rec);return 'err';
      });
    }catch(e){queue(rec);return Promise.resolve('err')}
  });
}

/* ===== الاستماع اللحظي ===== */
function watch(){
  if(!S.ready||S.watching)return;
  S.watching=true;S.first=true;
  try{
    S.db.collection(COL).where('week','==',isoWeek()).onSnapshot(function(snap){
      if(S.first){
        S.first=false;
        var n0=0;snap.forEach(function(dc){if(!isTestName((dc.data()||{}).name))n0++});
        S.count=n0;
        chip();
        return;
      }
      snap.docChanges().forEach(function(ch){
        if(ch.type!=='added')return;
        var d=ch.doc.data()||{};
        var nm=String(d.name||'');
        if(isTestName(nm)){ say('🧪 تسجيل تجربة: '+nm+' (مش محسوب)'); return; }
        S.count++;
        beep();vib();
        say('✅ '+(d.name||'حد')+' حضر'+(d.isNew?' (جديد)':''));
        chip();
      });
    },function(){
      S.status='err';chip();
    });
  }catch(e){S.watching=false}
}

/* ===== التشغيل ===== */
function init(){
  var c=cfg();
  if(!c){S.status='off';chip();return Promise.resolve(false)}
  if(S.booted)return Promise.resolve(S.ready);
  S.booted=true;
  var base='https://www.gstatic.com/firebasejs/10.12.2/';
  return loadScript(base+'firebase-app-compat.js')
    .then(function(){return loadScript(base+'firebase-firestore-compat.js')})
    .then(function(){
      if(!firebase.apps.length)firebase.initializeApp(c);
      S.db=firebase.firestore();
      S.ready=true;S.status='on';
      flush();watch();chip();
      return true;
    })
    .catch(function(){S.status='err';S.booted=false;chip();return false});
}

/* فك قفل الصوت بأول لمسة */
function unlock(){
  var c=ac();if(c&&c.state==='suspended')c.resume();
  document.removeEventListener('touchstart',unlock,true);
  document.removeEventListener('click',unlock,true);
}
try{
  document.addEventListener('touchstart',unlock,true);
  document.addEventListener('click',unlock,true);
}catch(e){}

window.ATTFX={
  get ready(){return S.ready},
  get status(){return S.status},
  get count(){return S.count},
  week:isoWeek,
  init:init,
  push:push,
  normName:normName,
  nameHash:nameHash,
  setConfig:function(c){if(c){jset(CFGK,c);S.booted=false;S.ready=false;S.watching=false;return init()}return false},
  refresh:chip
};

/* كل شوية نحاول نوصل لو الإعدادات موجودة، ونحدّث العدّاد */
setInterval(function(){
  if(!S.ready&&cfg())init(); else chip();
},6000);

if(document.readyState==='complete'||document.readyState==='interactive')setTimeout(function(){init();chip()},1200);
else document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){init();chip()},1200)});

})();
