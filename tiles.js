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

/* ٥ سطور في صفحة السلايد — طبقة فوق hyslide.js، من غير ما نلمس أي شاشة قديمة */
(function(){
  if(window.__sl5)return; window.__sl5=1;
  function build(x){
    var f=window.ppSlides;
    if(typeof f!=='function'||f.__sl5)return false;
    var base=f;
    var g=function(y){
      var a=base(y);
      if(!a||a.length<2)return a;
      var lines=[],title=null;
      if(a[0].indexOf('\n')<0&&a[0].length<34)title=a[0];
      for(var i=0;i<a.length;i++){
        if(title&&i===0)continue;
        var ls=String(a[i]).split('\n');
        for(var j=0;j<ls.length;j++){var t=ls[j].replace(/\s+$/,'');if(t)lines.push(t)}
      }
      var out=[];
      if(title)out.push(title);
      for(var k=0;k<lines.length;k+=5)out.push(lines.slice(k,k+5).join('\n'));
      return out.length?out:a;
    };
    g.__sl5=1;
    window.ppSlides=g;
    return true;
  }
  var n=0;
  var t=setInterval(function(){ n++; if(build()||n>120)clearInterval(t) },500);
  try{document.addEventListener('DOMContentLoaded',function(){setTimeout(build,600)})}catch(e){}
})();
