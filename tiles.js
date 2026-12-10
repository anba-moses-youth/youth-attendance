/* بلاطة «الأدوات» في الخانة الفاضية في الرئيسية — نفس شكل البلاطات، وتفتح كل الأدوات.
   ملف إضافي فقط: مش بيغيّر ترتيب البلاطات ولا بيشيل حاجة. */
(function(){
'use strict';
if(window.__tiles2)return;window.__tiles2=1;
function open(){
  try{if(window.XAM&&XAM.home){XAM.home();return}}catch(e){}
  try{if(window.MTG&&MTG.o){MTG.o('xHome');return}}catch(e){}
}

function libTile(){
  try{
    var m=document.getElementById('main');if(!m)return;
    var t=m.querySelector('.tiles');if(!t)return;
    if(document.getElementById('libtile'))return;
    var b=document.createElement('button');
    b.className='tile';b.id='libtile';
    b.innerHTML='<div class="emo" style="font-size:64px">\uD83D\uDCDA</div><span>المكتبة</span>';
    b.onclick=function(){try{window.libDraw()}catch(e){}};
    var kids=[].slice.call(t.children);
    var hy=null;
    for(var i=0;i<kids.length;i++){if((kids[i].textContent||'').indexOf('ترانيم')>-1){hy=kids[i];break}}
    if(hy&&hy.nextSibling)t.insertBefore(b,hy.nextSibling);else t.insertBefore(b,t.firstChild);
  }catch(e){}
}
function noFloat(){
  try{var l=document.getElementById('libbtn');if(l){l.style.display='none';l.remove()}}catch(e){}
}
function tick(){
  try{
    var m=document.getElementById('main');
    if(!m)return;
    var t=m.querySelector('.tiles');
    if(!t)return;
    libTile();noFloat();
    var b=document.getElementById('xtile');
    if(!b){
      b=document.createElement('button');
      b.className='tile';b.id='xtile';
      b.innerHTML='<div class="emo" style="font-size:64px">\uD83E\uDDE9</div><span>الأدوات</span>';
      b.onclick=open;
      b.style.gridColumn='1 / -1';b.style.width='100%';
      t.appendChild(b);
      return;
    }
    /* لو موجودة، خليها في آخر خانة بالظبط وبالاسم الجديد */
    if(t.lastElementChild!==b)t.appendChild(b);
    if(b.style.gridColumn!=='span 2')b.style.gridColumn='1 / -1';b.style.width='100%';
    var sp=b.querySelector('span');
    if(sp&&sp.textContent!=='الأدوات')sp.textContent='الأدوات';
    if(b.onclick!==open)b.onclick=open;
  }catch(e){}
}
try{setInterval(tick,900);setTimeout(tick,300)}catch(e){}
})();

/* ٤ سطور (مقطعين) في صفحة السلايد بدل سطرين — طبقة فوق hyslide.js، من غير ما نلمس أي شاشة قديمة */
(function(){
  if(window.__sl4)return; window.__sl4=1;
  function wrap(){
    var f=window.ppSlides;
    if(typeof f!=='function'||f.__sl4)return false;
    var g=function(x){
      var a=f(x);
      if(!a||a.length<2)return a;
      var out=[],st=0;
      if(a[0].indexOf('\n')<0&&a[0].length<34){out.push(a[0]);st=1}
      for(var k=st;k<a.length;k+=2)out.push(a.slice(k,k+2).join('\n'));
      return out;
    };
    g.__sl4=1;
    window.ppSlides=g;
    return true;
  }
  var n=0;
  var t=setInterval(function(){ n++; if(wrap()||n>60)clearInterval(t) },500);
  try{document.addEventListener('DOMContentLoaded',function(){setTimeout(wrap,600)})}catch(e){}
})();
