/* آية الأسبوع المشتركة — ملف إضافي بس، مش بيغيّر أي شاشة موجودة.
   الآية بتتخزن في Firestore (مشروع anba-moses) فبتظهر على كل الأجهزة،
   وأزرار «ضيف آية الأسبوع» / «تعديل الآية» بتظهر للخادم بس.
   قواعد الأمان: السيرفر عمره ما يمسح آية موجودة على الجهاز،
   والجهاز عمره ما يمسح آية موجودة على السيرفر — والنسخة المحلية ليها نسخة احتياطية
   بترجّعها لو أي حد مسحها. */
(function(){
'use strict';
if(window.__verseShared)return;window.__verseShared=1;

var CFG=window.ATT_FB_CFG||{apiKey:'AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0',projectId:'anba-moses'};
var DOC='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/meta/verse?key='+CFG.apiKey;
var LS='mtg.v1', LASTK='verse.sync.v1', BAK='verse.bak.v1';
/* نسخة في الذاكرة: بتخلي الآية تظهر حتى لو التخزين على الجهاز مرفوض أو مليان */
var MEM=null, STATIC_DONE=false;

function ld(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
function isAdmin(){try{return !!(window.LK&&LK.open&&LK.open())}catch(e){return false}}
/* القفل مش بيفضل محمّل من أول لحظة، فبنخفي أزرار الخادم بالـCSS لحد ما نتأكد إنه مفتوح.
   كده مفيش وميض: الزرار مش بيظهر أصلًا قبل التأكيد. */
function mark(){try{document.body.classList.toggle('vs-admin',isAdmin())}catch(e){}}
function styleOnce(){
  try{
    if(document.getElementById('vs-css'))return;
    var st=document.createElement('style');st.id='vs-css';
    st.textContent='#vcard button{display:none!important}body.vs-admin #vcard button{display:revert!important}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
}
styleOnce();mark();
function home(){try{if(typeof vHome==='function'){vHome();return true}}catch(e){}try{if(window.vHome){window.vHome();return true}}catch(e){}return false}
function cur(){if(MEM&&String(MEM.text||'').trim())return {text:String(MEM.text),ref:String(MEM.ref||'')};var v=ld().verse||{};return {text:String(v.text||''),ref:String(v.ref||'')}}
function bak(){try{var b=JSON.parse(localStorage.getItem(BAK)||'null');return (b&&b.text)?b:null}catch(e){return null}}
function setBak(text,ref){if(!text)return;try{localStorage.setItem(BAK,JSON.stringify({text:String(text),ref:String(ref||'')}))}catch(e){}}

function writeLocal(text,ref){
  if(!String(text||'').trim())return false;
  MEM={text:String(text),ref:String(ref||'')};
  try{var o=ld();o.verse={text:MEM.text,ref:MEM.ref};sv(o)}catch(e){}
  setBak(MEM.text,MEM.ref);
  return true;
}

function applyVerse(text,ref){
  if(!String(text||'').trim())return false;
  var c=cur();
  if(c.text===String(text)&&c.ref===String(ref||'')){setBak(text,ref);return false}
  writeLocal(text,ref);
  return true;
}

function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function cardHtml(v){
  var edit='<button class="btn sec block" style="margin-top:8px" onclick="MTG.verseEdit()">';
  return (v.text
    ?'<div class="sub" style="color:#8a7a3a">آية الأسبوع</div><div class="name" style="font-size:19px;line-height:1.8">'+esc(v.text)+'</div>'+(v.ref?'<div class="sub">'+esc(v.ref)+'</div>':'')+edit+'✏️ تعديل الآية</button>'
    :'<div class="sub">مفيش آية للأسبوع ده</div>'+edit+'➕ ضيف آية الأسبوع</button>');
}
function rerender(){
  try{
    var c=document.getElementById('vcard');
    if(!c)return;                      /* مش في الرئيسية: البيانات بتظهر أول ما يرجع لها */
    c.innerHTML=cardHtml(cur());
    hideForMembers();
  }catch(e){}
}
function hideForMembers(){
  if(isAdmin())return;
  try{
    var c=document.getElementById('vcard');if(!c)return;
    var bs=c.querySelectorAll('button');
    for(var i=0;i<bs.length;i++){
      var t=bs[i].textContent||'';
      if(t.indexOf('آية الأسبوع')>-1||t.indexOf('تعديل الآية')>-1)bs[i].style.display='none';
    }
  }catch(e){}
}

/* حارس: لو أي حد مسح الآية من الجهاز، نرجّعها من النسخة الاحتياطية */
function guard(){
  try{
    var c=cur();
    if(c.text){setBak(c.text,c.ref);
      try{if(!String(((ld().verse||{}).text)||''))writeLocal(c.text,c.ref)}catch(e){}
      return}
    var b=bak();
    if(b&&b.text){writeLocal(b.text,b.ref);rerender()}
  }catch(e){}
}

function pull(){
  return fetch(DOC,{cache:'no-store'}).then(function(r){
    if(r.status===404){
      var c0=cur()||bak();
      if(c0&&c0.text&&isAdmin())push(c0.text,c0.ref||'');
      return null;
    }
    if(!r.ok)return null;return r.json();
  }).then(function(j){
    if(!j||!j.fields)return false;
    var t=(j.fields.text&&j.fields.text.stringValue)||'';
    var f=(j.fields.ref&&j.fields.ref.stringValue)||'';
    var at=(j.fields.at&&j.fields.at.stringValue)||'';
    if(!String(t).trim())return false;            /* السيرفر فاضي: مانمسحش المحلي */
    var c=cur();
    if(at&&localStorage.getItem(LASTK)===at&&c.text===String(t)&&c.ref===String(f||''))return false;
    if(at)try{localStorage.setItem(LASTK,at)}catch(e){}
    if(applyVerse(t,f)){rerender();return true}
    rerender();
    return false;
  }).catch(function(){staticVerse();return false});
}

function push(text,ref){
  if(!String(text||'').trim())return Promise.resolve(false);
  var at=new Date().toISOString();
  var body={fields:{text:{stringValue:String(text)},ref:{stringValue:String(ref||'')},at:{stringValue:at}}};
  return fetch(DOC,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){
      if(!r.ok)throw new Error('denied');
      try{localStorage.setItem(LASTK,at)}catch(e){}
      setBak(text,ref);
      return true;
    })
    .catch(function(){
      try{toast('الآية اتحفظت على الجهاز بس — مش قادر يوصل للسيرفر')}catch(e){}
      return false;
    });
}

/* لو مفيش آية لا في الذاكرة ولا على الجهاز، نجيبها من ملف ثابت على الموقع */
function staticVerse(){
  if(STATIC_DONE)return;STATIC_DONE=true;
  try{
    fetch('verse.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j||!String(j.text||'').trim())return;
      if(cur().text)return;
      if(applyVerse(j.text,j.ref||''))rerender();
    }).catch(function(){});
  }catch(e){}
}

window.VERSE_SYNC={pull:pull,push:push,isAdmin:isAdmin,staticVerse:staticVerse};

function wrapSave(){
  try{
    if(!window.MTG||!MTG.verseSave||MTG.verseSave.__vs)return;
    var orig=MTG.verseSave;
    MTG.verseSave=function(){
      orig.apply(this,arguments);
      var c=cur();
      if(c.text){push(c.text,c.ref);setBak(c.text,c.ref)}
      setTimeout(rerender,400);
    };
    MTG.verseSave.__vs=1;
  }catch(e){}
}

setTimeout(function(){styleOnce();mark();wrapSave();guard();hideForMembers();},300);
setTimeout(function(){if(!cur().text)staticVerse()},1500);
setInterval(function(){styleOnce();mark();wrapSave();guard();hideForMembers()},1000);
setInterval(pull,45000);
setTimeout(pull,500);
document.addEventListener('visibilitychange',function(){if(!document.hidden){guard();pull()}});
})();
