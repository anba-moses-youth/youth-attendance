/* تعديل وحذف الترانيم من شاشة «ترانيم وتماجيد»
   حذف = أرشفة على الجهاز (مش مسح) + قسم «المحذوفة» للرجوع.
   تعديل = الاسم + التصنيف (ترنيمة/تمجيد/صلاة) + الترتيب.
   كله شغال أوف لاين ومحفوظ في localStorage. */
(function(){
'use strict';
if(window.__hyx)return;window.__hyx=1;
var EK='hy.edit.v1',AK='hy.arch.v1';
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function edits(){return jget(EK,{})}
function arch(){return jget(AK,[])}
function setArch(a){jset(AK,a)}

function secNodes(hl){
  var out=[];
  [].forEach.call(hl.children,function(c){
    if(c.tagName==='H3')out.push({h:c,key:(c.textContent||'').indexOf('تماجيد')>-1?'praise':((c.textContent||'').indexOf('قائمة الترانيم')>-1?'pp':'hymn')});
  });
  return out;
}
function moveTo(hl,row,cat){
  var secs=secNodes(hl);
  var target=null;
  for(var i=0;i<secs.length;i++){if(secs[i].key===cat)target=secs[i]}
  if(!target)return;
  /* آخر صف في القسم */
  var n=target.h.nextElementSibling,last=target.h;
  while(n&&n.tagName!=='H3'&&n.tagName!=='H4'){last=n;n=n.nextElementSibling}
  if(last.nextElementSibling!==row)last.parentNode.insertBefore(row,last.nextElementSibling);
}

function toolbar(row,orig){
  if(row.querySelector('.hxbar'))return;
  var bar=document.createElement('div');
  bar.className='hxbar';
  bar.setAttribute('style','display:inline-flex;gap:4px;margin-inline-start:auto;flex:0 0 auto');
  bar.innerHTML='<button type="button" data-a="edit" title="تعديل" style="padding:7px 10px;border-radius:10px;border:1.5px solid #d9c98a;background:#fffdf0;color:#2b2410;font:bold 14px inherit">✏️</button>'+    '<button type="button" data-a="del" title="حذف" style="padding:7px 10px;border-radius:10px;border:1.5px solid #e0b4b4;background:#fff5f5;color:#a11;font:bold 14px inherit">🗑</button>';
  bar.querySelector('[data-a=edit]').onclick=function(ev){ev.stopPropagation();ev.preventDefault();editSheet(orig)};
  bar.querySelector('[data-a=del]').onclick=function(ev){ev.stopPropagation();ev.preventDefault();doArchive(orig)};
  var sum=row.querySelector('summary');
  if(sum){sum.style.display='flex';sum.style.alignItems='center';sum.style.gap='6px';sum.appendChild(bar)}
  else row.appendChild(bar);
}

function editSheet(orig){
  var e=edits()[orig]||{};
  var cat=e.c||'hymn';
  var html='<h3>تعديل: '+esc(e.t||orig)+'</h3>'+
    '<label>الاسم</label><input id="hx_t" value="'+esc(e.t||orig)+'">'+
    '<label>التصنيف</label><select id="hx_c">'+
      '<option value="hymn"'+(cat==='hymn'?' selected':'')+'>ترنيمة</option>'+
      '<option value="praise"'+(cat==='praise'?' selected':'')+'>تمجيد</option>'+
      '<option value="pp"'+(cat==='pp'?' selected':'')+'>قائمة الترانيم</option>'+
    '</select>'+
    '<label>الترتيب (رقم أصغر = فوق)</label><input id="hx_o" type="number" inputmode="numeric" value="'+(e.o||0)+'">'+
    '<button class="btn block" onclick="HYX.save(\''+esc(orig).replace(/'/g,"\\'")+'\')">حفظ</button>'+
    '<button class="btn sec block" onclick="closeSheet()">إلغاء</button>';
  if(typeof sheet==='function')sheet(html);else alert(orig);
}
window.HYX={
  save:function(orig){
    var t=(document.getElementById('hx_t')||{}).value||orig;
    var c=(document.getElementById('hx_c')||{}).value||'hymn';
    var o=parseInt((document.getElementById('hx_o')||{}).value||0,10)||0;
    var e=edits();e[orig]={t:t.trim()||orig,c:c,o:o};jset(EK,e);
    try{closeSheet()}catch(err){}
    try{toast('اتحفظ التعديل ✓')}catch(err){}
    pass(true);
  },
  arch:doArchive,restore:function(orig){
    setArch(arch().filter(function(x){return x!==orig}));
    try{toast('رجعت القايمة ✓')}catch(e){}
    pass(true);
  }
};
function doArchive(orig){
  if(!confirm('تحذف «'+orig+'» من القايمة؟ مش هتتمسح خالص، هتتحفظ في «المحذوفة» وتقدر ترجّعها.'))return;
  var a=arch();if(a.indexOf(orig)<0)a.push(orig);setArch(a);
  try{toast('اتحذفت من القايمة — في «المحذوفة» تحت')}catch(e){}
  pass(true);
}

function archivedSection(hl){
  var old=document.getElementById('hyxarch');if(old)old.remove();
  var a=arch();if(!a.length)return;
  var d=document.createElement('div');d.id='hyxarch';
  d.innerHTML='<h3 style="margin-top:14px">🗄️ المحذوفة <span class="sub">('+num(a.length)+')</span></h3>'+
    a.map(function(t){
      return '<div class="card" style="display:flex;align-items:center;gap:8px;padding:12px"><div style="flex:1;font:bold 17px inherit">'+esc(t)+'</div>'+
        '<button onclick="HYX.restore(\''+esc(t).replace(/'/g,"\\'")+'\')" style="padding:10px 14px;border-radius:12px;border:0;background:#1d6b34;color:#fff;font:bold 15px inherit">↩ رجّع</button></div>';
    }).join('');
  hl.appendChild(d);
}

var lastSig='';
function pass(force){
  try{
    var hl=document.getElementById('hl');if(!hl)return;
    var rows=[].slice.call(hl.querySelectorAll('details'));
    if(!rows.length)return;
    var e=edits(),a=arch();
    var sig=JSON.stringify([rows.length,e,a]);
    if(!force&&sig===lastSig){archivedSection(hl);return}
    lastSig=sig;
    rows.forEach(function(row){
      var sum=row.querySelector('summary');if(!sum)return;
      var orig=row.getAttribute('data-orig');
      if(!orig){orig=(sum.textContent||'').trim();row.setAttribute('data-orig',orig)}
      if(a.indexOf(orig)>-1){row.style.display='none';return}
      row.style.display='';
      var ed=e[orig];
      if(ed){
        if(ed.t&&(sum.textContent||'').trim()!==ed.t)sum.textContent=ed.t;
        if(ed.c)moveTo(hl,row,ed.c);
      }
      toolbar(row,orig);
    });
    /* الترتيب */
    Object.keys(e).forEach(function(orig){
      if(!e[orig]||!e[orig].o)return;
      var row=rows.filter(function(r){return r.getAttribute('data-orig')===orig})[0];
      if(!row)return;
      var par=row.parentNode,prev=row.previousElementSibling;
      if(prev&&prev.tagName==='DETAILS')par.insertBefore(row,prev);
    });
    archivedSection(hl);
  }catch(err){}
}
try{setInterval(function(){pass(false)},1000);setTimeout(function(){pass(true)},1200)}catch(e){}
})();
