/* مزامنة برنامج الاجتماع الأسبوعي — ملف إضافي بس، مش بيغيّر أي شاشة موجودة.
   البرنامج اللي بيتحفظ على الموبايل (mtg.v1 → plans) بيترفع على Firestore
   في meta/plans (حقل text فيه JSON) فبيظهر على كل الأجهزة.
   الكتابة من جهاز الخادم بس (الجهاز اللي فتح قايمة المخدومين بكودها)، والقراءة للكل.
   بنحفظ الأسبوع الحالي واللي بعده بس (حد القاعدة ٢٠٠٠ حرف).
   لو السيرفر رفض أو مفيش نت، التطبيق بيفضل شغال محلي زي الأول. */
(function(){
'use strict';
if(window.__meetingSync)return;window.__meetingSync=1;

var CFG=window.ATT_FB_CFG||{apiKey:'AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0',projectId:'anba-moses'};
var DOC='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/meta/plans?key='+CFG.apiKey;
var LS='mtg.v1', STK='msync.v1', MAXC=1900;

function ld(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
function st(){try{return JSON.parse(localStorage.getItem(STK))||{}}catch(e){return {}}}
function sst(o){try{localStorage.setItem(STK,JSON.stringify(o))}catch(e){}}
function isAdmin(){try{return !!(window.LK&&LK.open&&LK.open())}catch(e){return false}}
function toast2(m){try{toast(m)}catch(e){}}

/* حماية: الخطة المشتركة عمرها ما تتمسح بحالة محلية فاضية،
   والقالب المبدئي (tpl:true) عمره ما يكتب فوق خطة حقيقية على السيرفر. */
function realPlan(p){return !!(p&&p.items&&p.items.length&&!p.tpl)}
function hasPlanContent(plans){
  if(!plans||typeof plans!=='object')return false;
  var ks=Object.keys(plans);
  for(var i=0;i<ks.length;i++){
    if(realPlan(plans[ks[i]]))return true;
  }
  return false;
}

/* آخر أسبوعين بس، ولو الحجم زاد نكتفي بواحد */
function pack(plans){
  if(!hasPlanContent(plans))return null;
  var ks=Object.keys(plans||{}).filter(function(k){return realPlan(plans[k])}).sort();
  var out={},i;
  for(i=Math.max(0,ks.length-2);i<ks.length;i++)out[ks[i]]=plans[ks[i]];
  var s=JSON.stringify(out);
  if(s.length>MAXC&&ks.length){
    out={};out[ks[ks.length-1]]=plans[ks[ks.length-1]];s=JSON.stringify(out);
  }
  if(s.length>MAXC)return null;
  return s;
}

function pull(){
  return fetch(DOC,{cache:'no-store'}).then(function(r){
    if(!r.ok)return null;return r.json();
  }).then(function(j){
    if(!j||!j.fields)return false;
    var at=(j.fields.at&&j.fields.at.stringValue)||'';
    var raw=(j.fields.text&&j.fields.text.stringValue)||'';
    if(!raw)return false;
    var remote;try{remote=JSON.parse(raw)}catch(e){return false}
    if(!remote||typeof remote!=='object')return false;
    var o=ld(),cur=o.plans||{},changed=false;
    Object.keys(remote).forEach(function(d){
      if(JSON.stringify(cur[d])!==JSON.stringify(remote[d])){cur[d]=remote[d];changed=true}
    });
    var s=st();
    if(!changed){s.applied=at;sst(s);return false}
    o.plans=cur;sv(o);
    s.applied=at;sst(s);
    if(!(window.M&&M.s==='plan'))toast2('برنامج الاجتماع اتحدّث من السيرفر');
    return true;
  }).catch(function(){return false});
}

function push(plans){
  if(!hasPlanContent(plans))return Promise.resolve(false);
  var s0=st();
  var payload=pack(plans);
  if(!payload){toast2('البرنامج أكبر من المساحة المتاحة للمزامنة');return Promise.resolve(false)}
  var at=new Date().toISOString();
  var body={fields:{text:{stringValue:payload},ref:{stringValue:'plans'},at:{stringValue:at}}};
  return fetch(DOC,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){
      if(!r.ok)throw new Error('denied');
      var s=st();s.pushed=payload;s.pushedAt=at;sst(s);
      return true;
    })
    .catch(function(){return false});
}

var busy=false;
function tick(){
  if(busy)return;
  if(!isAdmin())return;
  var plans=ld().plans||{};
  if(!hasPlanContent(plans))return;
  var payload=pack(plans);
  if(!payload)return;
  var s=st();
  if(payload===s.pushed)return;
  busy=true;
  push(plans).then(function(){busy=false},function(){busy=false});
}

setTimeout(function(){pull()},900);
setInterval(tick,4000);
setInterval(pull,45000);
document.addEventListener('visibilitychange',function(){if(!document.hidden){pull();tick()}});
window.MEETING_SYNC={pull:pull,push:push};
})();
