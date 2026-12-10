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
