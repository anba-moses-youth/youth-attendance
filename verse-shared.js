/* آية الأسبوع المشتركة — ملف إضافي بس، مش بيغيّر أي شاشة موجودة.
   الآية بتتخزن في Firestore (مشروع anba-moses) فبتظهر على كل الأجهزة،
   وأزرار «ضيف آية الأسبوع» / «تعديل الآية» بتظهر للخادم بس
   (الجهاز اللي فتح قايمة المخدومين بكودها).
   لو السيرفر مش متاح أو رفض، التطبيق بيفضل شغال بالنسخة المحلية زي الأول. */
(function(){
'use strict';
if(window.__verseShared)return;window.__verseShared=1;

var CFG=window.ATT_FB_CFG||{apiKey:'AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0',projectId:'anba-moses'};
var DOC='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/meta/verse?key='+CFG.apiKey;
var LS='mtg.v1', LASTK='verse.sync.v1';

function ld(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
function isAdmin(){try{return !!(window.LK&&LK.open&&LK.open())}catch(e){return false}}
function home(){try{if(typeof vHome==='function'){vHome();return true}}catch(e){}try{if(window.vHome){window.vHome();return true}}catch(e){}return false}

function applyVerse(text,ref){
  var o=ld(),v=o.verse||{};
  if(v.text===text&&(v.ref||'')===(ref||''))return false;
  o.verse={text:text||'',ref:ref||''};sv(o);
  return true;
}
function rerender(){
  try{var c=document.getElementById('vcard');if(c&&c.parentNode)c.parentNode.removeChild(c)}catch(e){}
  home();hideForMembers();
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

function pull(){
  return fetch(DOC+'&x='+Date.now(),{cache:'no-store'}).then(function(r){
    if(r.status===404){
      var v=ld().verse||{};
      if(v.text&&isAdmin())push(v.text,v.ref||'');
      return null;
    }
    if(!r.ok)return null;return r.json();
  }).then(function(j){
    if(!j||!j.fields)return false;
    var t=(j.fields.text&&j.fields.text.stringValue)||'';
    var f=(j.fields.ref&&j.fields.ref.stringValue)||'';
    var at=(j.fields.at&&j.fields.at.stringValue)||'';
    if(!t)return false;
    if(at&&localStorage.getItem(LASTK)===at)return false;
    if(at)try{localStorage.setItem(LASTK,at)}catch(e){}
    if(applyVerse(t,f)){rerender();return true}
    return false;
  }).catch(function(){return false});
}

function push(text,ref){
  var at=new Date().toISOString();
  var body={fields:{text:{stringValue:String(text||'')},ref:{stringValue:String(ref||'')},at:{stringValue:at}}};
  return fetch(DOC,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){
      if(!r.ok)throw new Error('denied');
      try{localStorage.setItem(LASTK,at)}catch(e){}
      return true;
    })
    .catch(function(){
      try{toast('الآية اتحفظت على الجهاز بس — مش قادر يوصل للسيرفر')}catch(e){}
      return false;
    });
}

window.VERSE_SYNC={pull:pull,push:push,isAdmin:isAdmin};

function wrapSave(){
  try{
    if(!window.MTG||!MTG.verseSave||MTG.verseSave.__vs)return;
    var orig=MTG.verseSave;
    MTG.verseSave=function(){
      orig.apply(this,arguments);
      var v=ld().verse||{};
      push(v.text||'',v.ref||'');
      setTimeout(rerender,400);
    };
    MTG.verseSave.__vs=1;
  }catch(e){}
}

setTimeout(function(){wrapSave();hideForMembers();},800);
setInterval(function(){wrapSave();hideForMembers()},1500);
setInterval(pull,60000);
setTimeout(pull,600);
document.addEventListener('visibilitychange',function(){if(!document.hidden)pull()});
})();
