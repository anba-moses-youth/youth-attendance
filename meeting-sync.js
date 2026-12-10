/* مزامنة برنامج الاجتماع الأسبوعي — ملف إضافي بس، مش بيغيّر أي شاشة موجودة.
   البرنامج اللي بيتحفظ على الموبايل (mtg.v1 → plans) بيترفع على Firestore
   (collection: sync، مستند: plans) فبيظهر على كل الأجهزة.
   الكتابة من جهاز الخادم بس (الجهاز اللي فتح قايمة المخدومين بكودها)،
   والقراءة للكل. لو السيرفر رفض أو مفيش نت، التطبيق بيفضل شغال محلي زي الأول. */
(function(){
'use strict';
if(window.__meetingSync)return;window.__meetingSync=1;

var CFG=window.ATT_FB_CFG||{apiKey:'AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0',projectId:'anba-moses'};
var BASE='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/sync/';
var LS='mtg.v1', STK='msync.v1', KEEP=26;

function ld(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
function st(){try{return JSON.parse(localStorage.getItem(STK))||{}}catch(e){return {}}}
function sst(o){try{localStorage.setItem(STK,JSON.stringify(o))}catch(e){}}
function isAdmin(){try{return !!(window.LK&&LK.open&&LK.open())}catch(e){return false}}
function toast2(m){try{toast(m)}catch(e){}}

function prune(plans){
  var ks=Object.keys(plans||{}).sort();
  if(ks.length<=KEEP)return plans;
  var out={};
  ks.slice(-KEEP).forEach(function(k){out[k]=plans[k]});
  return out;
}

function pull(){
  return fetch(BASE+'plans?key='+CFG.apiKey+'&x='+Date.now(),{cache:'no-store'}).then(function(r){
    if(!r.ok)return null;return r.json();
  }).then(function(j){
    if(!j||!j.fields)return false;
    var at=(j.fields.at&&j.fields.at.stringValue)||'';
    var raw=(j.fields.json&&j.fields.json.stringValue)||'';
    if(!raw)return false;
    var s=st();
    if(at&&s.applied===at)return false;
    var remote;try{remote=JSON.parse(raw)}catch(e){return false}
    if(!remote||typeof remote!=='object')return false;
    var o=ld();var cur=o.plans||{};var changed=false;
    Object.keys(remote).forEach(function(d){
      if(JSON.stringify(cur[d])!==JSON.stringify(remote[d])){cur[d]=remote[d];changed=true}
    });
    if(!changed){s.applied=at;sst(s);return false}
    o.plans=cur;sv(o);
    s.applied=at;s.appliedLocal=JSON.stringify(cur);sst(s);
    if(!(window.M&&M.s==='plan'))toast2('برنامج الاجتماع اتحدّث من السيرفر');
    return true;
  }).catch(function(){return false});
}

function push(plans){
  var at=new Date().toISOString();
  var body={fields:{
    json:{stringValue:JSON.stringify(prune(plans))},
    at:{stringValue:at},
    kind:{stringValue:'plans'}
  }};
  return fetch(BASE+'plans?key='+CFG.apiKey,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){
      if(!r.ok)throw new Error('denied');
      var s=st();s.pushed=JSON.stringify(prune(plans));s.pushedAt=at;sst(s);
      return true;
    })
    .catch(function(){return false});
}

var busy=false;
function tick(){
  if(busy)return;busy=true;
  try{
    if(!isAdmin()){busy=false;return}
    var plans=ld().plans||{};
    var key=JSON.stringify(prune(plans));
    var s=st();
    if(key!=='{}'&&key!==s.pushed){
      push(plans).then(function(){busy=false},function(){busy=false});
      return;
    }
  }catch(e){}
  busy=false;
}

setTimeout(function(){pull()},900);
setInterval(tick,4000);
setInterval(pull,45000);
document.addEventListener('visibilitychange',function(){if(!document.hidden){pull();tick()}});
window.MEETING_SYNC={pull:pull,push:push};
})();
