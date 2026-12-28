/* مزامنة برنامج الاجتماع الأسبوعي — ملف إضافي بس، مش بيغيّر أي شاشة موجودة.
   كل أسبوع ليه مستنده لوحده في meta/plan_YYYY-MM-DD عشان حجم الأسبوع الواحد
   ما يتعدّاش حد القاعدة (٢٠٠٠ حرف)، والأسابيع القديمة ما تختفيش.
   بنقرا كمان meta/plans القديم كاحتياطي (بأولوية أقل)، والكتابة من جهاز الخادم بس.
   لو السيرفر رفض أو مفيش نت، التطبيق بيفضل شغال محلي زي الأول. */
(function(){
'use strict';
if(window.__meetingSync)return;window.__meetingSync=1;

var CFG=window.ATT_FB_CFG||{apiKey:'AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0',projectId:'anba-moses'};
var META='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/meta';
var K='?key='+CFG.apiKey;
var LEGACY=META+'/plans'+K, LIST=META+K+'&pageSize=50';
var WEEKRE=/^plan_(\d{4}-\d{2}-\d{2})$/;
var LS='mtg.v1', STK='msync.v1';

function ld(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
function st(){try{return JSON.parse(localStorage.getItem(STK))||{}}catch(e){return {}}}
function sst(o){try{localStorage.setItem(STK,JSON.stringify(o))}catch(e){}}
function isAdmin(){try{return !!(window.LK&&LK.open&&LK.open())}catch(e){return false}}
function toast2(m){try{toast(m)}catch(e){}}

/* حماية: الخطة المشتركة عمرها ما تتمسح بحالة محلية فاضية،
   والقالب المبدئي (tpl:true) عمره ما يكتب فوق خطة حقيقية على السيرفر. */
function realPlan(p){return !!(p&&p.items&&p.items.length&&!p.tpl)}
function realPlans(plans){
  var out={},ks=Object.keys(plans||{});
  for(var i=0;i<ks.length;i++){if(realPlan(plans[ks[i]]))out[ks[i]]=plans[ks[i]]}
  return out;
}
function sig(o){try{return JSON.stringify(o)}catch(e){return ''}}

function mergeRemote(rem){
  var o=ld(),cur=o.plans||{},ch=false;
  Object.keys(rem||{}).forEach(function(d){
    if(JSON.stringify(cur[d])!==JSON.stringify(rem[d])){cur[d]=rem[d];ch=true}
  });
  if(ch){o.plans=cur;sv(o)}
  return ch;
}

function pull(){
  var changed=false;
  return fetch(LEGACY,{cache:'no-store'}).then(function(r){
    if(!r.ok)return null;return r.json();
  }).then(function(j){
    try{
      if(j&&j.fields&&j.fields.text){
        var rem=JSON.parse(j.fields.text.stringValue);
        if(rem&&typeof rem==='object')changed=mergeRemote(rem)||changed;
      }
    }catch(e){}
    return fetch(LIST,{cache:'no-store'});
  }).then(function(r){
    if(!r.ok)return null;return r.json();
  }).then(function(j){
    if(j&&j.documents){
      j.documents.forEach(function(d){
        var m=String(d.name||'').split('/').pop().match(WEEKRE);
        if(!m)return;
        try{
          var t=d.fields&&d.fields.text&&d.fields.text.stringValue;
          if(!t)return;
          var p=JSON.parse(t);
          if(p&&typeof p==='object'){var one={};one[m[1]]=p;changed=mergeRemote(one)||changed}
        }catch(e){}
      });
    }
    if(changed){
      var s=st();s.applied=new Date().toISOString();sst(s);
      if(!(window.M&&M.s==='plan'))toast2('برنامج الاجتماع اتحدّث من السيرفر');
    }
    return changed;
  }).catch(function(){return false});
}

function push(plans){
  var rp=realPlans(plans),ks=Object.keys(rp);
  if(!ks.length)return Promise.resolve(false);
  var at=new Date().toISOString();
  var jobs=ks.map(function(k){
    var body={fields:{text:{stringValue:JSON.stringify(rp[k])},ref:{stringValue:k},at:{stringValue:at}}};
    return fetch(META+'/plan_'+k+K,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){if(!r.ok)throw new Error('denied');return true});
  });
  return Promise.all(jobs).then(function(){
    var s=st();s.pushed=sig(rp);s.pushedAt=at;sst(s);return true;
  }).catch(function(){return false});
}

var busy=false;
function tick(){
  if(busy)return;
  if(!isAdmin())return;
  var rp=realPlans(ld().plans||{});
  if(!Object.keys(rp).length)return;
  var s=st();
  if(sig(rp)===s.pushed)return;
  busy=true;
  push(ld().plans||{}).then(function(){busy=false},function(){busy=false});
}

setTimeout(function(){pull()},900);
setInterval(tick,4000);
setInterval(pull,45000);
document.addEventListener('visibilitychange',function(){if(!document.hidden){pull();tick()}});
window.MEETING_SYNC={pull:pull,push:push};
})();
