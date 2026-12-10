/* قسم «جديد» في شاشة الحضور + زر «ضيفه للمخدومين».
   ملف إضافي بس: مفيش أي شاشة قديمة بتتغير، ولو حاجة فشلت التطبيق بيفضل شغال عادي. */
(function(){
'use strict';
if(window.__attnew)return;window.__attnew=1;
var LS='mtg.v1',ID='attnew';
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function nm(s){try{if(window.ATTFX&&ATTFX.normName)return ATTFX.normName(s)}catch(e){}return String(s==null?'':s).replace(/\s+/g,' ').trim()}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function isAdmin(){try{return !!(window.LK&&LK.open&&LK.open())}catch(e){return false}}
function roster(){var o=jget(LS,null);return (o&&o.members&&o.members.length)?o.members:[]}
function week(){try{return (window.ATTFX&&ATTFX.week)?ATTFX.week():''}catch(e){return ''}}
var rows=[],busy=false;

function say(t){
  try{ if(window.toast){toast(t);return} }catch(e){}
  try{
    var d=document.createElement('div');d.textContent=t;
    d.setAttribute('style','position:fixed;left:50%;transform:translateX(-50%);top:14px;z-index:100060;background:#0f2d17;color:#c9f7c9;font:bold 18px inherit;padding:12px 18px;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.35);direction:rtl');
    document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}},3600);
  }catch(e){}
}

function host(){
  try{
    var m=document.getElementById('main');if(!m)return null;
    if(!document.getElementById('alist'))return null;      /* شاشة الحضور بس */
    if(!isAdmin())return null;                              /* الخادم بس */
    return document.getElementById('attwk')||document.getElementById('alist')||m.firstChild;
  }catch(e){return null}
}

function draw(){
  var h=host();
  var el=document.getElementById(ID);
  if(!h){if(el)try{el.remove()}catch(e){}return}
  if(!rows.length){if(el)try{el.remove()}catch(e){}return}
  if(!el){el=document.createElement('div');el.id=ID;}
  if(el.previousSibling!==h&&el.parentNode!==h.parentNode){try{h.parentNode.insertBefore(el,h.nextSibling)}catch(e){}}
  var html='<div style="margin:10px 0;padding:12px 14px;border-radius:14px;background:#2a1b06;border:1px solid #f2c230;direction:rtl">'
    +'<div style="font:bold 18px inherit;color:#ffe08a;margin-bottom:6px">جديد — مش في قايمة المخدومين ('+rows.length+')</div>';
  rows.forEach(function(r,i){
    html+='<div style="display:flex;align-items:center;gap:8px;justify-content:space-between;padding:8px 0;border-top:1px solid rgba(242,194,48,.25)">'
      +'<div style="flex:1;min-width:0">'
      +'<div style="font:bold 17px inherit;color:#fff">'+esc(r.name)+'</div>'
      +(r.phone?'<div style="font:14px inherit;color:#e8d9a8;direction:ltr">'+esc(r.phone)+'</div>':'')
      +'</div>'
      +'<button data-i="'+i+'" style="background:#f2c230;color:#241a00;border:0;border-radius:12px;padding:10px 14px;font:bold 16px inherit;white-space:nowrap">ضيفه للمخدومين</button>'
      +'</div>';
  });
  html+='</div>';
  el.innerHTML=html;
  [].forEach.call(el.querySelectorAll('button[data-i]'),function(b){
    b.onclick=function(){add(+b.getAttribute('data-i'))};
  });
}

function add(i){
  var r=rows[i];if(!r||busy)return;busy=true;
  var o=jget(LS,null);
  if(!o||typeof o!=='object')o={};
  if(!o.members||!o.members.length)o.members=[];
  var k=nm(r.name);
  if(o.members.some(function(m){return nm(m&&m.name)===k})){rows.splice(i,1);busy=false;draw();return}
  var tpl=o.members[0]||{},m={};
  try{Object.keys(tpl).forEach(function(x){m[x]=tpl[x]})}catch(e){}
  m.id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  m.name=r.name;m.phone=r.phone||'';
  if(!('parent' in m))m.parent='';
  o.members.push(m);
  if(!jset(LS,o)){say('⚠️ مش قادر أحفظ على الجهاز');busy=false;return}
  rows.splice(i,1);draw();
  say('✅ '+r.name+' اتضاف لقايمة المخدومين — بنحدّث الصفحة');
  setTimeout(function(){try{location.reload()}catch(e){}},1400);
}

function fetchRows(){
  try{
    if(!(window.firebase&&firebase.firestore))return;
    var w=week();if(!w)return;
    firebase.firestore().collection('attendance').where('week','==',w).get().then(function(snap){
      var ros=roster(),seen={},out=[];
      snap.forEach(function(d){
        var x=d.data()||{},n=String(x.name||'').trim();if(!n)return;
        if(/(تجرب|اختبار|test)/i.test(n))return;   /* تسجيلات التجربة مش بتتحسب */
        var k=nm(n);if(seen[k])return;seen[k]=1;
        for(var j=0;j<ros.length;j++){if(nm(ros[j]&&ros[j].name)===k)return}
        out.push({name:n,phone:String(x.phone||'')});
      });
      rows=out;draw();
    }).catch(function(){});
  }catch(e){}
}

setInterval(function(){try{fetchRows();draw()}catch(e){}},5000);
try{document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){try{fetchRows();draw()}catch(e){}},1500)})}catch(e){}
window.ATTNEW={refresh:function(){fetchRows();draw()}};
})();
