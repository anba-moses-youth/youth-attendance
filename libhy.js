/* إضافة صلاة النوم وتمجيد العذراء «يا يمامة» وتمجيد الأنبا موسى لقايمة «ترانيم وتماجيد»
   ملف إضافي فقط: بيضيف قسم جديد تحت القايمة، ومش بيغيّر ولا بيشيل أي حاجة موجودة. */
(function(){
'use strict';
if(window.__libhy)return;window.__libhy=1;
var TARGETS=['salah-el-nom','tamgid-yamama','tamgid-anba-moussa'];
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
var CACHE=null;
function items(){
  if(CACHE&&CACHE.length===TARGETS.length)return CACHE;
  var all=[],out=[];
  try{var d=JSON.parse(localStorage.getItem('lib.v1')||'null');all=(d&&d.items)||[]}catch(e){}
  if(!all.length)return CACHE||[];
  TARGETS.forEach(function(id){all.forEach(function(it){if(String(it.id)===id)out.push(it)})});
  if(out.length)CACHE=out;
  return out;
}
function pull(){
  if(items().length)return;
  fetch('content.json').then(function(r){return r.ok?r.json():null}).then(function(d){
    if(!d||!d.items)return;
    var out=[];
    TARGETS.forEach(function(id){d.items.forEach(function(it){if(String(it.id)===id)out.push(it)})});
    if(out.length){CACHE=out;try{block()}catch(e){}}
  }).catch(function(){});
}
function textOf(it){
  var out=[];
  (it.sections||[]).forEach(function(s){
    if(!s)return;
    if(s.t)out.push('— '+s.t);
    (s.lines||[]).forEach(function(l){out.push(Array.isArray(l)?l.join('\n'):l)});
    out.push('');
  });
  return out.join('\n').replace(/\n{3,}/g,'\n\n').trim();
}
function detail(id){
  var it=items().filter(function(x){return String(x.id)===String(id)})[0];
  if(!it)return;
  var hd=document.getElementById('hd');
  if(hd)hd.innerHTML='<button class="ib" style="font-size:26px;font-weight:900" onclick="vHy()">\u2190</button><div class="t" style="font-size:15px">'+esc(it.title)+'</div><span class="ib"></span>';
  var m=document.getElementById('main');if(!m)return;
  var body='<button onclick="(window.libPlay||window.hy3New)(\''+esc(id)+'\',0)" style="width:100%;padding:16px;font:bold 18px inherit;background:#2b2410;color:#f2c230;border:0;border-radius:14px;margin:0 0 14px">🎬 عرض الشرائح (ربع ربع)</button>';
  body+='<div class="card" style="white-space:pre-wrap;line-height:1.9;font-size:19px">'+esc(textOf(it))+'</div>';
  m.innerHTML=body;
  m.scrollTop=0;
}
window.libhyDetail=detail;
var SIG='';
function block(){
  var hl=document.getElementById('hl');
  if(!hl)return;
  var q='';
  try{q=((document.getElementById('hq')||{}).value||'').trim()}catch(e){}
  var its=items();
  if(!its.length){pull();return}
  var sig=its.length+'|'+q;
  var cur=document.getElementById('libhysec');
  if(cur&&cur.getAttribute('data-sig')===sig)return;
  if(cur)cur.remove();
  if(q){
    var nq=String(q).replace(/[\u064B-\u065F]/g,'');
    its=its.filter(function(it){return String(it.title||'').indexOf(nq)>-1});
    if(!its.length)return;
  }
  var rows=its.map(function(it){
    return '<details class="card" data-lid="'+esc(it.id)+'"><summary class="name" onclick="libhyOpen(this)">'+esc(it.title)+'</summary><div class="hb"></div></details>';
  }).join('');
  var sec=document.createElement('div');
  sec.id='libhysec';
  sec.setAttribute('data-sig',sig);
  sec.innerHTML='<h3 style="margin-top:14px">📜 تماجيد وصلوات بالسلايدات <span class="sub">('+num(its.length)+')</span></h3>'+rows;
  hl.appendChild(sec);
}
window.libhyOpen=function(el){
  var d=el.parentNode,id=d.getAttribute('data-lid'),b=d.querySelector('.hb');
  if(!b.dataset.f){
    b.dataset.f=1;
    var it=items().filter(function(x){return String(x.id)===String(id)})[0]||{};
    b.innerHTML='<button class="btn" style="margin-top:8px;padding:10px 18px;font-size:18px" onclick="(window.libPlay||window.hy3New)(\''+esc(id)+'\',0)">🎬 عرض الشرائح (ربع ربع)</button>'+
      '<div style="white-space:pre-wrap;line-height:1.9;margin-top:8px">'+esc(textOf(it))+'</div>';
  }
};
var H0=window.hyList;
if(typeof H0==='function'){
  window.hyList=function(){var r=H0.apply(this,arguments);try{block()}catch(e){}return r};
}
var V0=window.vHy;
if(typeof V0==='function'){
  window.vHy=function(){var r=V0.apply(this,arguments);setTimeout(block,80);return r};
}
try{setInterval(function(){block();pull()},1200)}catch(e){}
})();
