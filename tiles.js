/* بلاطة «الأدوات» في الخانة الفاضية في الرئيسية — نفس شكل البلاطات، وتفتح كل الأدوات.
   ملف إضافي فقط: مش بيغيّر ترتيب البلاطات ولا بيشيل حاجة. */
(function(){
'use strict';
if(window.__tiles2)return;window.__tiles2=1;
function open(){
  try{if(window.XAM&&XAM.home){XAM.home();return}}catch(e){}
  try{if(window.MTG&&MTG.o){MTG.o('xHome');return}}catch(e){}
}
function tick(){
  try{
    var m=document.getElementById('main');
    if(!m)return;
    var t=m.querySelector('.tiles');
    if(!t)return;
    var b=document.getElementById('xtile');
    if(!b){
      b=document.createElement('button');
      b.className='tile';b.id='xtile';
      b.innerHTML='<div class="emo" style="font-size:64px">\uD83E\uDDE9</div><span>الأدوات</span>';
      b.onclick=open;
      t.appendChild(b);
      return;
    }
    /* لو موجودة، خليها في آخر خانة بالظبط وبالاسم الجديد */
    if(t.lastElementChild!==b)t.appendChild(b);
    var sp=b.querySelector('span');
    if(sp&&sp.textContent!=='الأدوات')sp.textContent='الأدوات';
    if(b.onclick!==open)b.onclick=open;
  }catch(e){}
}
try{setInterval(tick,900);setTimeout(tick,300)}catch(e){}
})();
