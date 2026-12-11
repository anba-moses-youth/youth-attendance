/* دخول الخادم — ملف إضافي بس، مش بيغيّر أي شاشة موجودة.
   الهدف: شاشة الحضور والتقارير تتقرأ بحساب خادم بدل ما تكون مفتوحة للزوار.
   شغال دلوقتي في وضع «مستني التفعيل»: بيعرض كارت دخول على شاشة الحضور،
   ولو مزوّد الدخول مش مفعّل في الكونسول بيقول كده بهدوء من غير ما يعطّل أي حاجة. */
(function(){
'use strict';
if(window.__srvAuth)return;window.__srvAuth=1;

var CFG=window.ATT_FB_CFG||{apiKey:'AIzaSyCDQM6oBqcXeXgpp8UcmzoKo-vdemdkTh0',projectId:'anba-moses'};
var BASE='https://www.gstatic.com/firebasejs/10.12.2/';
var S={ready:false,auth:null,user:null,err:'',locked:null};

function loadScript(src){
  return new Promise(function(res,rej){
    var s=document.createElement('script');s.src=src;s.async=true;
    s.onload=function(){res()};s.onerror=function(){rej(new Error('load'))};
    document.head.appendChild(s);
  });
}
var booted=false;
function boot(){
  if(booted)return Promise.resolve();booted=true;
  var p=window.firebase?Promise.resolve():loadScript(BASE+'firebase-app-compat.js');
  return p.then(function(){
    if(!firebase.apps.length)firebase.initializeApp(CFG);
    if(!firebase.auth)return loadScript(BASE+'firebase-auth-compat.js');
  }).then(function(){
    S.auth=firebase.auth();
    S.ready=true;
    S.auth.onAuthStateChanged(function(u){S.user=u||null;render()});
    return true;
  }).catch(function(e){S.err=String(e&&e.message||e)});
}

function probe(){
  var url='https://firestore.googleapis.com/v1/projects/'+CFG.projectId+'/databases/(default)/documents/attendance?key='+CFG.apiKey+'&pageSize=1';
  fetch(url,{cache:'no-store'}).then(function(r){
    var was=S.locked;
    S.locked=(r.status===403||r.status===401);
    if(was!==S.locked)render();
  }).catch(function(){});
}

function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function box(html){return '<div class="card" style="background:#fff8e1;border:2px solid #e3c85a;margin:8px 0">'+html+'</div>'}

function card(){
  if(!S.auth)return box('<div class="name" style="font-size:17px">🔐 دخول الخادم</div><div class="sub">بيتحمّل…</div>');
  if(S.user)return box('<div class="name" style="font-size:16px">✅ الخادم داخل</div><div class="sub" style="direction:ltr;text-align:right">'+esc(S.user.email||'')+'</div>'+
    '<button class="btn sec" style="width:100%;margin-top:8px;padding:10px;font-size:15px" onclick="SRV.out()">خروج</button>');
  return box('<div class="name" style="font-size:17px">🔐 دخول الخادم</div>'+
    '<div class="sub" style="line-height:1.7">الحضور والتقارير بتتقرأ بحساب الخادم. دخّل مرة واحدة والجهاز هيفضل فاكر.</div>'+
    '<input id="srv_m" type="email" inputmode="email" placeholder="إيميل الخادم" style="width:100%;margin-top:8px;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;direction:ltr">'+
    '<input id="srv_p" type="password" placeholder="الباسورد" style="width:100%;margin-top:8px;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;direction:ltr">'+
    '<button class="btn" style="width:100%;margin-top:10px;padding:13px;font-size:16px" onclick="SRV.go()">دخول</button>'+
    '<div id="srv_e" class="sub" style="color:#a11;margin-top:6px;display:none"></div>');
}

function render(){
  try{
    var m=document.getElementById('main');if(!m)return;
    var need=(S.locked===true);
    if(!need){var o0=document.getElementById('srvcard');if(o0)o0.remove();return}
    if(!document.getElementById('alist')){var old=document.getElementById('srvcard');if(old)old.remove();return}
    var c=document.getElementById('srvcard');
    if(!c){
      c=document.createElement('div');c.id='srvcard';
      var host=document.getElementById('attwk');
      if(host&&host.parentNode)host.parentNode.insertBefore(c,host);
      else m.insertBefore(c,m.firstChild);
    }
    c.innerHTML=card();
  }catch(e){}
}

function showErr(t){var e=document.getElementById('srv_e');if(!e)return;e.textContent=t;e.style.display='block'}

window.SRV={
  user:function(){return S.user},
  ready:function(){return S.ready},
  go:function(){
    var m=document.getElementById('srv_m'),p=document.getElementById('srv_p');
    var em=m?String(m.value||'').trim():'',pw=p?String(p.value||''):'';
    if(!em||!pw){showErr('اكتب الإيميل والباسورد');return}
    if(!S.auth){showErr('الدخول لسه مش متحمّل — جرّب بعد شوية');return}
    S.auth.signInWithEmailAndPassword(em,pw).then(function(){render()}).catch(function(err){
      var c=(err&&err.code)||'';
      if(c==='auth/operation-not-allowed')showErr('الدخول بالإيميل لسه مش مفعّل في إعدادات المشروع.');
      else if(c==='auth/wrong-password'||c==='auth/invalid-credential')showErr('الباسورد غلط');
      else if(c==='auth/user-not-found')showErr('الإيميل ده مش متسجل كخادم');
      else if(c==='auth/network-request-failed')showErr('النت مش شغال');
      else showErr('مش قادر أدخّلك: '+(c||'خطأ'));
    });
  },
  out:function(){if(S.auth)S.auth.signOut().then(function(){render()})}
};

boot().then(probe);
setTimeout(function(){boot().then(probe)},1500);
setInterval(probe,60000);
try{setInterval(render,1200)}catch(e){}
})();
