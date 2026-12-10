/* ================= كل الأدوات — الدفعة التانية من الـ٤٥ فكرة =================
   ملف إضافي فوق منصة الاجتماع. مفيش أي شاشة قديمة بتتشال أو بتتغير.
   البيانات بتتخزن في مفتاح منفصل: iam2.v1 (والأعضاء من youth-att.v1 زي التطبيق). */
(function(){
'use strict';
if(!window.MTG||window.__iam2)return; window.__iam2=1;

/* ---------- أدوات صغيرة ---------- */
var K='iam2.v1';
function S(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}
function sv(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){alert('مساحة الجهاز اتمتلت — امسح صور قديمة')}}
function get(k,d){var o=S();return (o[k]===undefined||o[k]===null)?d:o[k]}
function set(k,v){var o=S();o[k]=v;sv(o)}
function N(n){return String(n==null?'':n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function p2(n){return String(n).padStart(2,'0')}
function iso(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function today(){return iso(new Date())}
function dp(s){var p=String(s||'').split('-');return new Date(+p[0],(+p[1]||1)-1,+p[2]||1)}
function dfmt(s){if(!s)return '—';var d=dp(s);if(isNaN(d.getTime()))return '—';
  var DAY=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  return DAY[d.getDay()]+' '+N(d.getDate())+' '+MON[d.getMonth()]}
function daysAgo(s){if(!s)return 9999;return Math.floor((dp(today())-dp(s))/86400000)}
function nextFri(){var n=new Date();n.setHours(0,0,0,0);var d=(5-n.getDay()+7)%7;n.setDate(n.getDate()+d);return iso(n)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function q(s){return document.querySelector(s)}
function val(id){var e=document.getElementById(id);return e?String(e.value||'').trim():''}
function chk(id){var e=document.getElementById(id);return !!(e&&e.checked)}
function toast(m){try{if(typeof window.toast==='function'){window.toast(m);return}}catch(e){}
  var d=document.getElementById('xtoast');if(d)d.remove();d=document.createElement('div');d.id='xtoast';
  d.textContent=m;d.setAttribute('style','position:fixed;bottom:90px;right:50%;transform:translateX(50%);background:#2b2b2b;color:#fff;padding:11px 18px;border-radius:22px;font:bold 15px sans-serif;z-index:100000;max-width:88vw;text-align:center');
  document.body.appendChild(d);setTimeout(function(){if(d)d.remove()},2600)}

var NMAP={s1:'أولى ثانوي',s2:'ثاني ثانوي',s3:'ثالث ثانوي',c1:'أولى جامعي',c2:'ثاني جامعي',c3:'ثالث جامعي',c4:'رابع جامعي',df:'دبلومات فنية',gc:'خريجين كليات'};
function mem(){try{var y=JSON.parse(localStorage.getItem('youth-att.v1'))||{};return y.members||[]}catch(e){return []}}
function mBy(id){var a=mem();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function mName(id){var m=mBy(id);return m?m.name:'—'}
function gName(g){return NMAP[g]||g||'—'}
function phone20(p){p=String(p||'').replace(/[^0-9]/g,'');if(!p)return '';if(p.indexOf('20')===0)return p;if(p.charAt(0)==='0')return '20'+p.slice(1);return '20'+p}
function waLink(p,txt){var ph=phone20(p);return 'https://wa.me/'+ph+'?text='+encodeURIComponent(txt||'')}
function telLink(p){return 'tel:'+String(p||'').replace(/\s/g,'')}

/* ---------- نافذة (شيت) ---------- */
function sheet(html){closeM();var d=document.createElement('div');d.id='xm';
  d.setAttribute('style','position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:99998;display:flex;align-items:flex-end;justify-content:center');
  d.innerHTML='<div style="background:#fffdf6;color:#222;width:100%;max-width:520px;border-radius:18px 18px 0 0;padding:16px 14px 22px;max-height:88vh;overflow:auto;direction:rtl;font-family:inherit;box-shadow:0 -4px 18px rgba(0,0,0,.25)">'+html+'</div>';
  document.body.appendChild(d);return d}
function closeM(){var d=document.getElementById('xm');if(d)d.remove()}
function fld(lab,id,ph,v){return '<label style="display:block;margin:10px 0 4px;font-weight:800;font-size:15px">'+lab+'</label>'+
  '<input id="'+id+'" value="'+E(v||'')+'" placeholder="'+E(ph||'')+'" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'}
function area(lab,id,ph,v){return '<label style="display:block;margin:10px 0 4px;font-weight:800;font-size:15px">'+lab+'</label>'+
  '<textarea id="'+id+'" placeholder="'+E(ph||'')+'" style="width:100%;min-height:96px;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'+E(v||'')+'</textarea>'}
function btn(t,on,sec){return '<button class="'+(sec?'btn sec':'btn')+'" style="width:100%;padding:15px;font-size:17px;margin-top:10px" onclick="'+on+'">'+t+'</button>'}
function del(t,on){return '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="'+on+'">'+t+'</button>'}
function empty(txt,btnT,on){return '<div class="card"><div class="sub" style="text-align:center;padding:8px">'+txt+'</div>'+
  (btnT?btn(btnT,on):'')+'</div>'}
function back(href){return '<a href="'+href+'" target="_blank" rel="noopener" style="display:block;text-align:center;padding:14px;background:#f2c230;color:#222;border-radius:14px;font-weight:800;font-size:17px;text-decoration:none;margin:8px 0">'+href.slice(0,44)+'</a>'}

/* ---------- الشاشات ---------- */
var SC={},H={};
function reg(id,t,fn){SC[id]={t:t,b:fn}}
window.XAM=H;

function draw(id){
  var d=SC[id];if(!d)return;
  var hd=document.getElementById('hd');
  if(hd)hd.innerHTML='<button class="ib" style="font-size:26px;font-weight:900" onclick="XAM.home()">←</button>'+
    '<div class="t" style="font-size:15px;line-height:1.3">'+E(d.t)+'</div><span class="ib"></span>';
  var m=document.getElementById('main');
  if(m){m.innerHTML=d.b();m.scrollTop=0}
  try{window.scrollTo(0,0)}catch(e){}
}
var _o=MTG.o;
MTG.o=function(s,x){
  if(SC[s]){CUR=s;draw(s);return}
  CUR=null;_o.call(MTG,s,x);
  if(s==='home'||s===undefined)setTimeout(addTile,60);
};
H.home=function(){MTG.o('xHome')};
H.go=function(id){MTG.o(id)};
var CUR=null;

function addTile(){
  var m=document.getElementById('main');if(!m||document.getElementById('xtile'))return;
  var t=m.querySelector('.tiles');if(!t)return;
  var b=document.createElement('button');b.className='tile';b.id='xtile';
  b.innerHTML='<div class="emo" style="font-size:64px">🧩</div><span>كل الأدوات</span>';
  b.onclick=function(){MTG.o('xHome')};
  t.appendChild(b);
}

/* ---------- الرئيسية ---------- */
reg('xHome','كل الأدوات',function(){
  var cats=[['xCont','📚','المحتوى','عظات · أرشيف · ألعاب · أسئلة'],
            ['xRun','🎯','التشغيل','مشاركة · تنبيهات · حضور · تقارير'],
            ['xMem','🧑‍🤝‍🧑','المخدومين','خريطة · شرف · شارات · أول مرة'],
            ['xSrv','🤝','الخدام','خطة سنة · سكربتات · شمامسة · كلمة'],
            ['xApp','⚙️','التطبيق','وضع ليلي · نسخة احتياطية · QR']];
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:23px">كل الأدوات</div>'+
    '<div class="sub" style="color:#3a3320">٣٠ فكرة جوه التطبيق — كلها بتشتغل أوفلاين</div></div>'+
    '<div class="tiles">'+cats.map(function(c){
      return '<button class="tile" onclick="XAM.go(\''+c[0]+'\')"><div class="emo" style="font-size:58px">'+c[1]+'</div><span>'+c[2]+'</span></button>';
    }).join('')+'</div><div style="height:120px"></div>';
});
function catScreen(id,title,items){
  reg(id,title,function(){
    return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">'+title+'</div></div>'+
      items.map(function(it){
        return '<div class="card" style="padding:0"><button class="btn" style="width:100%;text-align:right;padding:16px;font-size:17px;display:flex;gap:10px;align-items:center;justify-content:flex-start" onclick="XAM.go(\''+it[0]+'\')">'+
        '<span style="font-size:26px">'+it[1]+'</span><span>'+it[2]+'</span></button></div>';
      }).join('')+'<div style="height:120px"></div>';
  });
}
catScreen('xCont','المحتوى',[
  ['xSerm','🎧','مكتبة العظات والأرشيف الصوتي'],
  ['xRec','⏺️','سجّل العظة دلوقتي'],
  ['xArch','🖼️','أرشيف صور وفيديو كل جمعة'],
  ['xGames','🎲','بنك ألعاب وتحديات للخدام'],
  ['xScripts','📝','سكربتات فقرات جاهزة'],
  ['xQbank','❓','مكتبة أسئلة الاجتماعات السابقة']
]);
catScreen('xRun','التشغيل',[
  ['xShare','📤','شارك الفقرة على واتساب'],
  ['xAlerts','🔔','تنبيهات الجمعة والخميس'],
  ['xServing','🙋','مين في الخدمة النهاردة'],
  ['xReport','📄','تقرير شهري PDF'],
  ['xCup','🏆','مسابقة موسمية بين مجموعتين'],
  ['xConf','🙏','تذكير بمواعيد الاعتراف']
]);
catScreen('xMem','المخدومين',[
  ['xData','🗂️','بيانات المخدومين — استيراد وتصدير'],
  ['xPhoto','📸','صور المخدومين'],
  ['xMap','🗺️','خريطة الافتقاد — مين محتاج زيارة'],
  ['xHonor','🏅','لوحة شرف ومكافآت كل ٣ شهور'],
  ['xIdeas','💡','صندوق أفكار المخدومين'],
  ['xFirst','🎉','سجل «أول مرة»'],
  ['xPal','🤝','رفيق الخدمة'],
  ['xNew','🆕','أسماء جديدة ومتابعة تلقائية'],
  ['xCall','📞','مكالمة افتقاد بضغطة'],
  ['xBadge','🎖️','شارات وإنجازات']
]);
catScreen('xSrv','الخدام',[
  ['xPlan','📅','خطة العظات لسنة كاملة'],
  ['xWord','💬','«كلمة الخادم» الأسبوعية'],
  ['xDeac','🕊️','ترتيب الشمامسة'],
  ['xAq','🙋‍♂️','سؤال مجهول للخدام'],
  ['xMind','🧠','خريطة ذهنية للعظة كصورة']
]);
catScreen('xApp','التطبيق',[
  ['xDark','🌙','وضع ليلي'],
  ['xBak','💾','نسخة احتياطية'],
  ['xQr','📲','QR على الباب للحضور']
]);

/* ---------- IndexedDB للصوت المسجّل ---------- */
function idb(){return new Promise(function(res,rej){try{var r=indexedDB.open('iam2',2);
  r.onupgradeneeded=function(){var db=r.result;if(!db.objectStoreNames.contains('blob'))db.createObjectStore('blob');if(!db.objectStoreNames.contains('photo'))db.createObjectStore('photo')};
  r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}}catch(e){rej(e)}})}
function putB(k,b){return idb().then(function(db){return new Promise(function(res,rej){var t=db.transaction('blob','readwrite');t.objectStore('blob').put(b,k);t.oncomplete=function(){res(1)};t.onerror=function(){rej(t.error)}})})}
function getB(k){return idb().then(function(db){return new Promise(function(res,rej){var t=db.transaction('blob','readonly'),r=t.objectStore('blob').get(k);r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})})}
function delB(k){return idb().then(function(db){return new Promise(function(res,rej){var t=db.transaction('blob','readwrite');t.objectStore('blob').delete(k);t.oncomplete=function(){res(1)};t.onerror=function(){rej(t.error)}})})}

/* ================= ٦ · مكتبة العظات + أرشيف صوتي ================= */
reg('xSerm','مكتبة العظات',function(){
  var a=get('serm',[]).slice().sort(function(x,y){return (y.date||'').localeCompare(x.date||'')});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">مكتبة العظات</div>'+
    '<div class="sub" style="color:#3a3320">'+N(a.length)+' عظة محفوظة · كلها بتشتغل من غير نت</div></div>';
  h+=btn('➕ ضيف عظة','XAM.sermAdd()');
  if(!a.length)return h+empty('مفيش عظات لسه — اضغط «ضيف عظة» أو سجّل العظة صوت من «المحتوى».','','');
  h+=a.map(function(s){
    return '<div class="card"><div class="name" style="font-size:18px">'+E(s.title)+'</div>'+
      '<div class="sub">'+dfmt(s.date)+(s.speaker?' · '+E(s.speaker):'')+(s.verse?' · '+E(s.verse):'')+'</div>'+
      (s.link?'<audio controls preload="none" src="'+E(s.link)+'" style="width:100%;margin-top:8px"></audio>':'')+
      (s.rec?'<button class="btn sec" style="width:100%;padding:12px;margin-top:8px" onclick="XAM.playRec(\''+s.id+'\')">▶️ شغّل التسجيل</button>':'')+
      (s.notes?'<div class="sub" style="margin-top:6px;white-space:pre-wrap">'+E(s.notes)+'</div>':'')+
      '<div style="display:flex;gap:8px;flex-wrap:wrap">'+
      '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.sermEdit(\''+s.id+'\')">✏️ تعديل</button>'+
      del('🗑️ امسح','XAM.sermDel(\''+s.id+'\')')+'</div></div>';
  }).join('')+'<div style="height:120px"></div>';
  return h;
});
H.sermAdd=function(){H.sermEdit('')};
H.sermEdit=function(id){
  var a=get('serm',[]),s=null;for(var i=0;i<a.length;i++)if(a[i].id===id)s=a[i];
  sheet('<h3 style="margin:0 0 6px">'+(s?'تعديل عظة':'عظة جديدة')+'</h3>'+
    fld('عنوان العظة','s_t','مثال: خبز الحياة',s?s.title:'')+
    fld('التاريخ','s_d','',(s&&s.date)||today())+
    fld('الخادم','s_sp','اسم اللي قال العظة',s?s.speaker:'')+
    fld('الآية','s_v','مثال: يو ٦:٣٥',s?s.verse:'')+
    fld('رابط صوت (اختياري)','s_l','https://…mp3',s?s.link:'')+
    area('ملاحظات','s_n','',s?s.notes:'')+
    btn('💾 احفظ','XAM.sermSave(\''+id+'\')')+btn('إلغاء','XAM.closeM()',1));
};
H.sermSave=function(id){
  var a=get('serm',[]);
  var o={id:id||uid(),title:val('s_t')||'عظة',date:val('s_d')||today(),speaker:val('s_sp'),verse:val('s_v'),link:val('s_l'),notes:val('s_n')};
  if(!o.title){toast('اكتب عنوان العظة');return}
  var done=false;
  for(var i=0;i<a.length;i++)if(a[i].id===id){o.rec=a[i].rec;a[i]=o;done=true}
  if(!done)a.push(o);
  set('serm',a);closeM();draw('xSerm');toast('اتحفظت');
};
H.sermDel=function(id){
  if(!confirm('تمسح العظة دي؟'))return;
  var a=get('serm',[]).filter(function(s){return s.id!==id});
  set('serm',a);delB('rec:'+id).catch(function(){});draw('xSerm');
};
H.playRec=function(id){
  sheet('<h3 style="margin:0 0 10px">التسجيل</h3><div id="plr" class="sub">جاري التحميل…</div>'+btn('إغلاق','XAM.closeM()',1));
  getB('rec:'+id).then(function(b){
    var el=document.getElementById('plr');
    if(!b||!el){if(el)el.textContent='التسجيل مش موجود على الجهاز ده';return}
    var u=URL.createObjectURL(b);
    el.innerHTML='<audio controls autoplay src="'+u+'" style="width:100%"></audio>';
  }).catch(function(){var el=document.getElementById('plr');if(el)el.textContent='مش قادر أفتح التسجيل'});
};
H.closeM=closeM;

/* ================= ٢٣ · تسجيل العظة صوت ================= */
var REC={mr:null,ch:[],t0:0,tm:null};
reg('xRec','سجّل العظة',function(){
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">سجّل العظة دلوقتي</div>'+
    '<div class="sub" style="color:#3a3320">التسجيل بيتحفظ على الجهاز ويدخل المكتبة لوحده</div></div>'+
    '<div class="card"><div id="recst" class="name" style="font-size:20px;text-align:center">جاهز للتسجيل</div>'+
    '<div id="rectm" class="sub" style="font-size:34px;text-align:center;font-weight:900;color:#8a6d00">٠:٠٠</div>'+
    btn('⏺️ ابدأ التسجيل','XAM.recStart()')+
    '<button class="btn sec" id="recstop" style="width:100%;padding:15px;font-size:17px;margin-top:10px;display:none" onclick="XAM.recStop()">⏹️ وقّف واحفظ</button>'+
    fld('عنوان العظة (قبل الحفظ)','rec_t','عظة الجمعة','')+
    '<div class="sub" style="margin-top:10px">ملاحظة: لازم تسمح للمتصفح باستخدام المايك أول مرة.</div></div>'+
    '<div style="height:120px"></div>';
});
H.recStart=function(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('المتصفح مش بيدعم التسجيل');return}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
    var mr=new MediaRecorder(st);REC.mr=mr;REC.ch=[];
    mr.ondataavailable=function(e){if(e.data&&e.data.size)REC.ch.push(e.data)};
    mr.onstop=function(){
      st.getTracks().forEach(function(t){t.stop()});
      var b=new Blob(REC.ch,{type:REC.ch[0]?REC.ch[0].type:'audio/webm'});
      var id=uid(),title=val('rec_t')||('تسجيل '+dfmt(today()));
      putB('rec:'+id,b).then(function(){
        var a=get('serm',[]);a.push({id:id,title:title,date:today(),speaker:'',verse:'',link:'',notes:'تسجيل من التطبيق',rec:1});
        set('serm',a);toast('اتحفظ التسجيل في المكتبة');draw('xRec');
      }).catch(function(){toast('مش قادر أحفظ التسجيل')});
    };
    mr.start();REC.t0=Date.now();
    clearInterval(REC.tm);
    REC.tm=setInterval(function(){
      var s=Math.floor((Date.now()-REC.t0)/1000);
      var el=document.getElementById('rectm');if(el)el.textContent=N(Math.floor(s/60))+':'+N(p2(s%60));
    },500);
    var st1=document.getElementById('recst');if(st1)st1.textContent='🔴 جاري التسجيل…';
    var sb=document.getElementById('recstop');if(sb)sb.style.display='block';
  }).catch(function(){toast('مرفوض الوصول للمايك')});
};
H.recStop=function(){
  clearInterval(REC.tm);
  if(REC.mr&&REC.mr.state!=='inactive')REC.mr.stop();
  var st=document.getElementById('recst');if(st)st.textContent='بيتحفظ…';
  var sb=document.getElementById('recstop');if(sb)sb.style.display='none';
};

/* ================= ٩ · أرشيف صور وفيديو كل جمعة ================= */
reg('xArch','أرشيف كل جمعة',function(){
  var a=get('arch',[]).slice().sort(function(x,y){return (y.date||'').localeCompare(x.date||'')});
  var by={};a.forEach(function(x){by[x.date||'—']=(by[x.date||'—']||[]).concat([x])});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">أرشيف صور وفيديو</div>'+
    '<div class="sub" style="color:#3a3320">'+N(a.length)+' حاجة محفوظة على '+N(Object.keys(by).length)+' جمعة</div></div>';
  h+=btn('➕ ضيف صورة أو فيديو','XAM.archAdd()');
  var ks=Object.keys(by).sort().reverse();
  if(!ks.length)return h+empty('مفيش صور لسه — ضيف أول صورة من الجمعة اللي فاتت.','','');
  h+=ks.map(function(d){
    return '<div class="card"><div class="name" style="font-size:17px">'+dfmt(d)+'</div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">'+
      by[d].map(function(x){
        var media=x.data?('<img src="'+x.data+'" style="width:100%;border-radius:12px;display:block">'):('<video src="'+E(x.url)+'" controls style="width:100%;border-radius:12px;display:block"></video>');
        return '<div style="position:relative">'+media+
          '<div style="font-size:12px;text-align:center;margin-top:2px">'+E(x.title||'')+'</div>'+
          '<button onclick="XAM.archDel(\''+x.id+'\')" style="position:absolute;top:4px;left:4px;background:#000a;color:#fff;border:0;border-radius:50%;width:26px;height:26px;font-size:14px">✕</button></div>';
      }).join('')+'</div></div>';
  }).join('')+'<div style="height:120px"></div>';
  return h;
});
H.archAdd=function(){
  sheet('<h3 style="margin:0 0 6px">ضيف للأرشيف</h3>'+
    fld('التاريخ','ar_d','',nextFri())+
    fld('عنوان قصير','ar_t','مثال: فقرة الألعاب','')+
    fld('رابط صورة أو فيديو (اختياري)','ar_u','https://…','')+
    '<label style="display:block;margin:12px 0 4px;font-weight:800;font-size:15px">أو اختار صورة من الموبايل</label>'+
    '<input id="ar_f" type="file" accept="image/*" style="width:100%;padding:10px;background:#fff;border:1.5px solid #d9c98a;border-radius:12px">'+
    '<div class="sub" style="margin-top:6px">الصورة بتتصغر تلقائي عشان تتحفظ على الجهاز.</div>'+
    btn('💾 احفظ','XAM.archSave()')+btn('إلغاء','XAM.closeM()',1));
};
H.archSave=function(){
  var d=val('ar_d')||today(),t=val('ar_t'),u=val('ar_u');
  var f=document.getElementById('ar_f');
  function push(o){var a=get('arch',[]);a.push(o);set('arch',a);closeM();draw('xArch');toast('اتحفظ')}
  if(f&&f.files&&f.files[0]){
    var rd=new FileReader();
    rd.onload=function(){
      var img=new Image();
      img.onload=function(){
        var mx=900,w=img.width,h=img.height;
        if(w>mx){h=Math.round(h*mx/w);w=mx}
        var c=document.createElement('canvas');c.width=w;c.height=h;
        c.getContext('2d').drawImage(img,0,0,w,h);
        push({id:uid(),date:d,title:t,data:c.toDataURL('image/jpeg',0.72)});
      };
      img.onerror=function(){toast('الصورة مش مقروءة')};
      img.src=rd.result;
    };
    rd.readAsDataURL(f.files[0]);return;
  }
  if(!u){toast('اختار صورة أو اكتب رابط');return}
  push({id:uid(),date:d,title:t,url:u});
};
H.archDel=function(id){
  if(!confirm('تمسح دي من الأرشيف؟'))return;
  set('arch',get('arch',[]).filter(function(x){return x.id!==id}));draw('xArch');
};

/* ================= ١٢ · بنك ألعاب ================= */
var GAMES=[
 ['⚡ برق','الخدام يقسموا لصفين، كل صف يرد على سؤال سريع. أول صف يغلط يخرج. آخر واحد يفوز.'],
 ['🎈 بالونة الأسئلة','كل بالونة فيها سؤال. اللي يفقعها يجاوب، ولو غلط المجموعة كلها تجاوب.'],
 ['🧩 رتب الآية','الآية متقطعة على كروت. أول مجموعة ترتبها صح تكسب.'],
 ['🕵️ مين أنا؟','شخصية من الكتاب على الجبهة، والباقي يوصفوا من غير ما ينطقوا الاسم.'],
 ['🎤 كمل المزمور','تقرا أول كلمة من مزمور والمخدومين يكملوا.'],
 ['🏃 محطات سريعة','٤ محطات في القاعة، كل محطة سؤال أو حركة، والمجموعة تلف عليهم بسرعة.'],
 ['📖 سلسلة الرسل','كل واحد يقول اسم رسول بسرعة من غير تكرار — اللي يتلخبط يخرج.'],
 ['❤️ آية في قلبي','كل واحد يكتب آية بيحبها ويشرحها في ٣٠ ثانية.']
];
reg('xGames','بنك الألعاب',function(){
  var cus=get('games',[]);
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">بنك ألعاب وتحديات</div>'+
    '<div class="sub" style="color:#3a3320">'+N(GAMES.length+cus.length)+' لعبة جاهزة للخدام</div></div>'+
    btn('➕ ضيف لعبة','XAM.gameAdd()')+
    GAMES.concat(cus.map(function(g){return [g.t,g.d,g.id]})).map(function(g,i){
      return '<div class="card"><div class="name" style="font-size:18px">'+E(g[0])+'</div>'+
        '<div class="sub" style="white-space:pre-wrap;line-height:1.9;margin-top:6px">'+E(g[1])+'</div>'+
        (g[2]?del('🗑️ امسح','XAM.gameDel(\''+g[2]+'\')'):'')+'</div>';
    }).join('')+'<div style="height:120px"></div>';
});
H.gameAdd=function(){
  sheet('<h3 style="margin:0 0 6px">لعبة جديدة</h3>'+fld('اسم اللعبة','g_t','','')+area('طريقة اللعب','g_d','اكتب الخطوات ببساطة','')+
    btn('💾 احفظ','XAM.gameSave()')+btn('إلغاء','XAM.closeM()',1));
};
H.gameSave=function(){
  var t=val('g_t'),d=val('g_d');if(!t){toast('اكتب اسم اللعبة');return}
  var a=get('games',[]);a.push({id:uid(),t:t,d:d});set('games',a);closeM();draw('xGames');toast('اتحفظت');
};
H.gameDel=function(id){set('games',get('games',[]).filter(function(x){return x.id!==id}));draw('xGames')};

/* ================= ٢٧ · سكربتات فقرات جاهزة ================= */
var SCRIPTS=[
 ['فقرة التسبيح','١) افتح بآية قصيرة. ٢) سبحوا ترنيمة من الترانيم اللي في التطبيق. ٣) اربط التسبيح بموضوع العظة في جملة. ٤) سلّم للكاهن.'],
 ['فقرة الأسئلة','١) جهّز ٥ أسئلة من العظة. ٢) اقسم لفرق. ٣) سؤال لكل فريق بالتبادل. ٤) احسب النقاط وأعلن الفايز.'],
 ['فقرة الألعاب','١) اختار لعبة من بنك الألعاب. ٢) اشرح القواعد في ٣٠ ثانية. ٣) العب ١٠ دقايق. ٤) اربط اللعبة بفكرة روحية.'],
 ['فقرة الشخصية المجهولة','١) اختار شخصية من الكتاب. ٢) ٣ تلميحات تدريجية. ٣) اسأل مين هي. ٤) احكي قصتها في دقيقتين.'],
 ['فقرة الافتقاد','١) اذكر أسماء الغايبين بمحبة. ٢) صلي لأجلهم. ٣) وزّع أسماء على الخدام للزيارة.'],
 ['فقرة الختام','١) لخّص العظة في ٣ نقاط. ٢) آية الختام. ٣) إعلانات الأسبوع. ٤) صلاة الختام.']
];
reg('xScripts','سكربتات جاهزة',function(){
  var cus=get('scripts',[]);
  var all=SCRIPTS.concat(cus.map(function(s){return [s.t,s.d,s.id]}));
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">سكربتات فقرات جاهزة</div>'+
    '<div class="sub" style="color:#3a3320">اضغط «انسخ» وحطها في واتساب الخدام</div></div>'+
    btn('➕ ضيف سكربت','XAM.scrAdd()')+
    all.map(function(s){
      return '<div class="card"><div class="name" style="font-size:18px">'+E(s[0])+'</div>'+
        '<div class="sub" style="white-space:pre-wrap;line-height:1.9;margin-top:6px">'+E(s[1])+'</div>'+
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.copy(\''+encodeURIComponent(s[0]+'\n'+s[1])+'\')">📋 انسخ</button>'+
        (s[2]?del('🗑️ امسح','XAM.scrDel(\''+s[2]+'\')'):'')+'</div></div>';
    }).join('')+'<div style="height:120px"></div>';
});
H.copy=function(txt){var t=decodeURIComponent(txt);
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast('اتنسخ')}).catch(function(){toast('انسخه يدوي')})}
  else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('اتنسخ')}catch(e){toast('انسخه يدوي')}a.remove()}};
H.scrAdd=function(){sheet('<h3 style="margin:0 0 6px">سكربت جديد</h3>'+fld('اسم الفقرة','sc_t','','')+area('الخطوات','sc_d','','')+btn('💾 احفظ','XAM.scrSave()')+btn('إلغاء','XAM.closeM()',1))};
H.scrSave=function(){var t=val('sc_t'),d=val('sc_d');if(!t){toast('اكتب الاسم');return}
  var a=get('scripts',[]);a.push({id:uid(),t:t,d:d});set('scripts',a);closeM();draw('xScripts');toast('اتحفظ')};
H.scrDel=function(id){set('scripts',get('scripts',[]).filter(function(x){return x.id!==id}));draw('xScripts')};

/* ================= ٣٨ · مكتبة أسئلة الاجتماعات ================= */
reg('xQbank','مكتبة الأسئلة',function(){
  var a=get('qbank',[]);
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">أسئلة الاجتماعات السابقة</div>'+
    '<div class="sub" style="color:#3a3320">'+N(a.length)+' سؤال بإجاباته</div></div>'+
    btn('➕ ضيف سؤال','XAM.qbAdd()')+
    (a.length?'<div class="card"><input id="qb_s" placeholder="دوّر في الأسئلة…" oninput="XAM.qbSearch(this.value)" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit"></div>':'')+
    '<div id="qb_list">'+(a.length?a.map(qbRow).join(''):empty('مفيش أسئلة محفوظة — ضيف أول سؤال.','',''))+'</div>'+
    '<div style="height:120px"></div>';
});
function qbRow(x){return '<div class="card"><div class="name" style="font-size:17px">'+E(x.q)+'</div>'+
  (x.a?'<div class="sub" style="margin-top:6px">✅ '+E(x.a)+'</div>':'')+
  (x.d?'<div class="sub">'+dfmt(x.d)+'</div>':'')+
  del('🗑️ امسح','XAM.qbDel(\''+x.id+'\')')+'</div>'}
H.qbSearch=function(v){var a=get('qbank',[]).filter(function(x){return (x.q+' '+(x.a||'')).indexOf(v)>-1});
  var l=document.getElementById('qb_list');if(l)l.innerHTML=a.length?a.map(qbRow).join(''):'<div class="card"><div class="sub" style="text-align:center">مفيش نتيجة</div></div>'};
H.qbAdd=function(){sheet('<h3 style="margin:0 0 6px">سؤال جديد</h3>'+area('السؤال','qb_q','','')+area('الإجابة','qb_a','','')+fld('تاريخ الاجتماع','qb_d','',today())+btn('💾 احفظ','XAM.qbSave()')+btn('إلغاء','XAM.closeM()',1))};
H.qbSave=function(){var q=val('qb_q');if(!q){toast('اكتب السؤال');return}
  var a=get('qbank',[]);a.push({id:uid(),q:q,a:val('qb_a'),d:val('qb_d')});set('qbank',a);closeM();draw('xQbank');toast('اتحفظ')};
H.qbDel=function(id){set('qbank',get('qbank',[]).filter(function(x){return x.id!==id}));draw('xQbank')};

/* ---------- قراءة خطة الجمعة من غير ما نلمس بياناتها ---------- */
function mtgStore(){try{return JSON.parse(localStorage.getItem('mtg.v1'))||{}}catch(e){return {}}}
function planObj(){
  var o=mtgStore(),ks=Object.keys(o);
  for(var i=0;i<ks.length;i++){var v=o[ks[i]];
    if(v&&typeof v==='object'&&!Array.isArray(v)){
      var dk=Object.keys(v);if(dk.length&&v[dk[0]]&&typeof v[dk[0]]==='object'&&v[dk[0]].items)return v;
    }}
  return null;
}
function planDate(d){var p=planObj();return (p&&p[d])?p[d]:null}
function planNext(){
  var p=planObj();if(!p)return null;
  var t=today(),ks=Object.keys(p).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k)&&k>=t}).sort();
  return ks.length?{d:ks[0],p:p[ks[0]]}:null;
}

/* ================= ٢٥ · مشاركة الفقرة على واتساب ================= */
reg('xShare','مشاركة الفقرة',function(){
  var nx=planNext();
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">شارك الفقرة على واتساب</div>'+
    '<div class="sub" style="color:#3a3320">بضغطة واحدة لكل الخدام</div></div>';
  if(nx&&nx.p.items&&nx.p.items.length){
    h+='<div class="card"><div class="name" style="font-size:18px">خطة '+dfmt(nx.d)+'</div>'+
      nx.p.items.map(function(it,i){
        return '<div class="card" style="background:#fffdf0;margin-top:8px"><div class="name" style="font-size:16px">'+E(it.n||('فقرة '+N(i+1)))+'</div>'+
          '<div class="sub">'+(it.w?'المسؤول: '+E(it.w):'مفيش مسؤول')+(it.t?' · '+E(it.t):'')+(it.m?' · '+N(it.m)+' دقيقة':'')+'</div>'+
          '<button class="btn sec" style="width:100%;padding:12px;margin-top:6px" onclick="XAM.shareSeg(\''+nx.d+'\','+i+')">📤 ابعت لواتساب</button></div>';
      }).join('')+'</div>';
  }else{
    h+=empty('مفيش خطة جمعة محفوظة لسه — اكتب الفقرة بإيدك وابعتا.','','');
  }
  h+='<div class="card"><div class="name" style="font-size:17px">أو اكتب حاجة وابعتا</div>'+
    '<textarea id="sh_t" placeholder="مثال: فقرة الألعاب يوم الجمعة ٧م — المسؤول: مينا" style="width:100%;min-height:90px;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;margin-top:8px"></textarea>'+
    btn('📤 ابعت على واتساب','XAM.shareText()')+'</div><div style="height:120px"></div>';
  return h;
});
H.shareSeg=function(d,i){
  var p=planDate(d);if(!p||!p.items[i])return;
  var it=p.items[i];
  var t='📋 فقرة: '+(it.n||'')+'\n📅 '+dfmt(d)+'\n'+(it.w?'المسؤول: '+it.w+'\n':'')+(it.t?'التوقيت: '+it.t+'\n':'')+(it.m?'المدة: '+it.m+' دقيقة\n':'')+'\nمن تطبيق اجتماع الأنبا موسى';
  open('https://wa.me/?text='+encodeURIComponent(t));
};
H.shareText=function(){var t=val('sh_t');if(!t){toast('اكتب حاجة الأول');return}
  open('https://wa.me/?text='+encodeURIComponent(t+'\n\n— من تطبيق اجتماع الأنبا موسى'))};

/* ================= ١٧ · تنبيهات الجمعة والخميس ================= */
reg('xAlerts','تنبيهات الجمعة',function(){
  var c=get('alerts',{on:1,thu:'20:00',fri:'14:00',last:''});
  var d=new Date(),day=d.getDay();
  var due='';
  if(c.on){
    if(day===4)due='النهار خميس — افتكر الافتقاد وتأكيد الخدام';
    if(day===5)due='النهار جمعة — الاجتماع النهاردة';
  }
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">تنبيهات الجمعة والخميس</div>'+
    '<div class="sub" style="color:#3a3320">تنبيه جوه التطبيق + إشعار لو سمحت للمتصفح</div></div>'+
    (due?'<div class="card" style="background:#fff3c4;border:2px solid #e0b400"><div class="name" style="font-size:19px">🔔 '+due+'</div></div>':'')+
    '<div class="card"><label style="display:flex;align-items:center;gap:10px;font-size:18px;font-weight:800">'+
    '<input type="checkbox" id="al_on" '+(c.on?'checked':'')+' onchange="XAM.alSave()" style="width:26px;height:26px"> التنبيهات شغالة</label>'+
    '<div style="margin-top:12px">'+fld('وقت تنبيه الخميس','al_thu','20:00',c.thu)+'</div>'+
    '<div>'+fld('وقت تنبيه الجمعة','al_fri','14:00',c.fri)+'</div>'+
    btn('💾 احفظ','XAM.alSave()')+
    btn('🔔 اسمح بالإشعارات','XAM.alPerm()',1)+'</div>'+
    '<div class="card"><div class="sub">التنبيه بيظهر جوه التطبيق أول ما تفتحه في يوم الخميس أو الجمعة، وكمان كإشعار على الموبايل لو سمحت.</div></div>'+
    '<div style="height:120px"></div>';
});
H.alSave=function(){
  var c=get('alerts',{});c.on=chk('al_on')?1:0;c.thu=val('al_thu')||'20:00';c.fri=val('al_fri')||'14:00';
  set('alerts',c);toast('اتحفظ');draw('xAlerts');
};
H.alPerm=function(){
  if(!('Notification' in window)){toast('المتصفح مش بيدعم الإشعارات');return}
  Notification.requestPermission().then(function(p){toast(p==='granted'?'الإشعارات اتسمحت':'الإشعارات مرفوضة')});
};
function alertsTick(){
  var c=get('alerts',null);if(!c||!c.on)return;
  var d=new Date(),day=d.getDay();
  if(day!==4&&day!==5)return;
  var hm=p2(d.getHours())+':'+p2(d.getMinutes());
  var want=day===4?(c.thu||'20:00'):(c.fri||'14:00');
  if(hm<want)return;
  var key=today()+want;
  if(c.last===key)return;
  c.last=key;set('alerts',c);
  var msg=day===4?'النهار خميس: افتكر الافتقاد وتأكيد الخدام للجمعة':'النهار جمعة: الاجتماع النهاردة — راجع الخطة';
  toast('🔔 '+msg);
  try{if('Notification' in window&&Notification.permission==='granted')new Notification('اجتماع الأنبا موسى',{body:msg})}catch(e){}
}

/* ================= ٤١ · مين في الخدمة النهاردة ================= */
reg('xServing','مين في الخدمة',function(){
  var a=get('serving',[]).slice().sort(function(x,y){return (y.d||'').localeCompare(x.d||'')});
  var t=today();
  var todays=a.filter(function(x){return x.d===t});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">مين في الخدمة النهاردة</div>'+
    '<div class="sub" style="color:#3a3320">'+dfmt(t)+'</div></div>';
  h+=todays.length?todays.map(function(x){
    return '<div class="card"><div class="name" style="font-size:19px">'+E(x.n)+'</div><div class="sub">'+E(x.r||'')+'</div>'+
      del('🗑️ امسح','XAM.svDel(\''+x.id+'\')')+'</div>';
  }).join(''):empty('مفيش حد متسجل للنهاردة — ضيف اللي بيخدم.','','');
  h+=btn('➕ ضيف واحد للنهاردة','XAM.svAdd()');
  var others=a.filter(function(x){return x.d!==t}).slice(0,20);
  if(others.length)h+='<div class="card"><div class="name" style="font-size:17px">أيام تانية</div>'+
    others.map(function(x){return '<div class="sub" style="padding:6px 0;border-bottom:1px solid #eee">'+dfmt(x.d)+' — '+E(x.n)+(x.r?' · '+E(x.r):'')+'</div>'}).join('')+'</div>';
  return h+'<div style="height:120px"></div>';
});
H.svAdd=function(){
  var names=mem().slice().sort(function(a,b){return (a.name||'').localeCompare(b.name||'')});
  sheet('<h3 style="margin:0 0 6px">مين بيخدم؟</h3>'+
    '<label style="display:block;margin:10px 0 4px;font-weight:800;font-size:15px">اختار من المخدومين أو اكتب اسم</label>'+
    '<select id="sv_p" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'+
    '<option value="">— اكتب الاسم تحت —</option>'+names.map(function(m){return '<option value="'+E(m.name)+'">'+E(m.name)+'</option>'}).join('')+'</select>'+
    fld('الاسم','sv_n','','')+fld('الدور','sv_r','مثال: فقرة الألعاب','')+fld('التاريخ','sv_d','',today())+
    btn('💾 احفظ','XAM.svSave()')+btn('إلغاء','XAM.closeM()',1));
};
H.svSave=function(){
  var sel=document.getElementById('sv_p');var n=val('sv_n')||(sel?sel.value:'');
  if(!n){toast('اكتب الاسم');return}
  var a=get('serving',[]);a.push({id:uid(),n:n,r:val('sv_r'),d:val('sv_d')||today()});set('serving',a);closeM();draw('xServing');toast('اتحفظ')
};
H.svDel=function(id){set('serving',get('serving',[]).filter(function(x){return x.id!==id}));draw('xServing')};

/* ================= ٤٢ · تقرير شهري ================= */
reg('xReport','تقرير شهري',function(){
  var y=JSON.parse(localStorage.getItem('youth-att.v1')||'{}')||{};
  var ses=y.sessions||{};var ks=Object.keys(ses);
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">تقرير شهري</div>'+
    '<div class="sub" style="color:#3a3320">إحصائيات الخدمة على ورقة تطبعها أو تحولها PDF</div></div>';
  h+='<div class="card">'+fld('الشهر (YYYY-MM)','rp_m','',today().slice(0,7))+
    '<div class="sub" style="margin-top:6px">'+(ks.length?('مسجل '+N(ks.length)+' اجتماع'):'مفيش حضور مسجل لسه في التطبيق')+'</div>'+
    btn('📄 اعمل التقرير','XAM.rpMake()')+'</div><div style="height:120px"></div>';
  return h;
});
H.rpMake=function(){
  var m=val('rp_m')||today().slice(0,7);
  var y=JSON.parse(localStorage.getItem('youth-att.v1')||'{}')||{};
  var ses=y.sessions||{},ms=mem();
  var days=Object.keys(ses).filter(function(k){return k.indexOf(m)===0}).sort();
  var cnt={};var tot=0;
  days.forEach(function(k){
    var v=ses[k];var ids=[];
    if(Array.isArray(v))ids=v;
    else if(v&&typeof v==='object'){ids=Object.keys(v).filter(function(x){return v[x]})}
    tot+=ids.length;ids.forEach(function(id){cnt[id]=(cnt[id]||0)+1});
  });
  var rows=ms.map(function(x){return {n:x.name,g:gName(x.g),c:cnt[x.id]||0}}).sort(function(a,b){return b.c-a.c});
  var gs={};ms.forEach(function(x){var g=gName(x.g);gs[g]=gs[g]||{n:0,s:0};gs[g].n++;gs[g].s+=(cnt[x.id]||0)});
  var html='<html dir="rtl"><head><meta charset="utf-8"><title>تقرير '+m+'</title>'+
    '<style>body{font-family:sans-serif;padding:24px;color:#222}h1{color:#8a6d00;font-size:24px}h2{font-size:18px;margin-top:22px}table{width:100%;border-collapse:collapse;font-size:14px}td,th{border:1px solid #ccc;padding:6px 8px;text-align:right}th{background:#f2c230}</style></head><body>'+
    '<h1>تقرير خدمة اجتماع الأنبا موسى — '+m+'</h1>'+
    '<p>عدد المخدومين: '+N(ms.length)+' · عدد الاجتماعات المسجلة: '+N(days.length)+' · إجمالي الحضور: '+N(tot)+'</p>'+
    '<h2>حضور المجموعات</h2><table><tr><th>المجموعة</th><th>العدد</th><th>مرات الحضور</th></tr>'+
    Object.keys(gs).map(function(g){return '<tr><td>'+g+'</td><td>'+N(gs[g].n)+'</td><td>'+N(gs[g].s)+'</td></tr>'}).join('')+'</table>'+
    '<h2>أكثر المخدومين حضورًا</h2><table><tr><th>الاسم</th><th>المجموعة</th><th>مرات الحضور</th></tr>'+
    rows.slice(0,25).map(function(r){return '<tr><td>'+E(r.n)+'</td><td>'+E(r.g)+'</td><td>'+N(r.c)+'</td></tr>'}).join('')+'</table>'+
    '<p style="margin-top:24px;font-size:12px;color:#777">اتولد من تطبيق اجتماع الأنبا موسى — '+dfmt(today())+'</p></body></html>';
  var w=window.open('','_blank');
  if(!w){toast('اسمح بالنوافذ المنبثقة');return}
  w.document.write(html);w.document.close();
  setTimeout(function(){try{w.print()}catch(e){}},600);
};

/* ================= ٤٣ · مسابقة موسمية بين مجموعتين ================= */
reg('xCup','مسابقة موسمية',function(){
  var c=get('cup',{a:'s1',b:'s2',name:'كأس الخدمة'});
  var ms=mem();
  function pts(g){var t=0;ms.forEach(function(m){if(m.g===g)t+=(+m.points||0)});return t}
  function cnt(g){return ms.filter(function(m){return m.g===g}).length}
  function avg(g){var n=cnt(g);return n?Math.round(pts(g)/n):0}
  var gs=Object.keys(NMAP);
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">'+E(c.name||'مسابقة موسمية')+'</div>'+
    '<div class="sub" style="color:#3a3320">مجموعتين بيتنافسوا على النقاط</div></div>';
  h+='<div class="card"><div class="row" style="display:flex;gap:8px">'+
    '<select id="cp_a" onchange="XAM.cupSave()" style="flex:1;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:15px inherit;background:#fff">'+gs.map(function(g){return '<option value="'+g+'" '+(c.a===g?'selected':'')+'>'+NMAP[g]+'</option>'}).join('')+'</select>'+
    '<select id="cp_b" onchange="XAM.cupSave()" style="flex:1;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:15px inherit;background:#fff">'+gs.map(function(g){return '<option value="'+g+'" '+(c.b===g?'selected':'')+'>'+NMAP[g]+'</option>'}).join('')+'</select></div>'+
    fld('اسم المسابقة','cp_n','كأس الخدمة',c.name)+btn('💾 احفظ','XAM.cupSave()')+'</div>';
  var A=avg(c.a),B=avg(c.b);
  h+='<div class="card" style="text-align:center"><div style="display:flex;gap:10px;align-items:center;justify-content:center">'+
    '<div style="flex:1"><div class="name" style="font-size:19px">'+NMAP[c.a]+'</div><div style="font-size:34px;font-weight:900;color:#8a6d00">'+N(A)+'</div><div class="sub">متوسط النقاط</div></div>'+
    '<div style="font-size:40px">🏆</div>'+
    '<div style="flex:1"><div class="name" style="font-size:19px">'+NMAP[c.b]+'</div><div style="font-size:34px;font-weight:900;color:#8a6d00">'+N(B)+'</div><div class="sub">متوسط النقاط</div></div></div>'+
    '<div class="name" style="margin-top:12px;font-size:18px">'+(A===B?'تعادل لحد دلوقتي':('الفايز دلوقتي: '+(A>B?NMAP[c.a]:NMAP[c.b])+' 🎉'))+'</div></div>';
  return h+'<div style="height:120px"></div>';
});
H.cupSave=function(){
  var a=document.getElementById('cp_a'),b=document.getElementById('cp_b');
  set('cup',{a:a?a.value:'s1',b:b?b.value:'s2',name:val('cp_n')||'كأس الخدمة'});draw('xCup');
};

/* ================= ٤٤ · تذكير بمواعيد الاعتراف ================= */
reg('xConf','مواعيد الاعتراف',function(){
  var a=get('conf',[]).slice().sort(function(x,y){return (x.d||'').localeCompare(y.d||'')});
  var soon=a.filter(function(x){return daysAgo(x.d)<=0&&daysAgo(x.d)>=-30});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">مواعيد الاعتراف</div>'+
    '<div class="sub" style="color:#3a3320">تذكير قبل الميعاد للخدام والمخدوم</div></div>';
  if(soon.length)h+='<div class="card" style="background:#fff3c4;border:2px solid #e0b400"><div class="name" style="font-size:17px">⏰ جاي قريب</div>'+
    soon.map(function(x){return '<div class="sub" style="padding:4px 0">'+E(mName(x.mid))+' — '+dfmt(x.d)+'</div>'}).join('')+'</div>';
  h+=btn('➕ ضيف ميعاد','XAM.confAdd()');
  h+=a.length?a.map(function(x){
    return '<div class="card"><div class="name" style="font-size:17px">'+E(mName(x.mid))+'</div>'+
      '<div class="sub">'+dfmt(x.d)+(x.note?' · '+E(x.note):'')+(daysAgo(x.d)>0?' · فات':'')+'</div>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap">'+
      '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.confWa(\''+x.id+'\')">📤 تذكير واتساب</button>'+
      del('🗑️ امسح','XAM.confDel(\''+x.id+'\')')+'</div></div>';
  }).join(''):empty('مفيش مواعيد مسجلة.','','');
  return h+'<div style="height:120px"></div>';
});
H.confAdd=function(){
  var ms=mem().slice().sort(function(a,b){return (a.name||'').localeCompare(b.name||'')});
  sheet('<h3 style="margin:0 0 6px">ميعاد اعتراف</h3>'+
    '<label style="display:block;margin:10px 0 4px;font-weight:800;font-size:15px">المخدوم</label>'+
    '<select id="cf_m" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'+
    ms.map(function(m){return '<option value="'+m.id+'">'+E(m.name)+'</option>'}).join('')+'</select>'+
    fld('الميعاد','cf_d','',today())+fld('ملاحظة','cf_n','','')+btn('💾 احفظ','XAM.confSave()')+btn('إلغاء','XAM.closeM()',1));
};
H.confSave=function(){
  var s=document.getElementById('cf_m');if(!s||!s.value){toast('اختار مخدوم');return}
  var a=get('conf',[]);a.push({id:uid(),mid:s.value,d:val('cf_d')||today(),note:val('cf_n')});set('conf',a);closeM();draw('xConf');toast('اتحفظ')
};
H.confDel=function(id){set('conf',get('conf',[]).filter(function(x){return x.id!==id}));draw('xConf')};
H.confWa=function(id){
  var a=get('conf',[]),x=null;for(var i=0;i<a.length;i++)if(a[i].id===id)x=a[i];
  if(!x)return;var m=mBy(x.mid);
  open(waLink(m&&m.phone,'سلام ونعمة. فاكرينك بميعاد الاعتراف: '+dfmt(x.d)+'. ربنا يباركك ❤️'));
};

/* ================= ١٨ · خريطة الافتقاد ================= */
reg('xMap','خريطة الافتقاد',function(){
  var v=get('visits',{}),ms=mem();
  var list=ms.map(function(m){return {m:m,last:v[m.id]||''}}).sort(function(a,b){return (a.last||'0').localeCompare(b.last||'0')});
  var need=list.filter(function(x){return daysAgo(x.last)>=30}).length;
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">خريطة الافتقاد</div>'+
    '<div class="sub" style="color:#3a3320">'+N(need)+' مخدوم محتاج زيارة · '+N(ms.length)+' مخدوم</div></div>';
  h+='<div class="card"><input id="mp_s" placeholder="دوّر باسم المخدوم…" oninput="XAM.mpSearch(this.value)" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit"></div>';
  h+='<div id="mp_list">'+list.slice(0,80).map(mpRow).join('')+'</div><div style="height:120px"></div>';
  return h;
});
function mpRow(x){
  var m=x.m,d=x.last,dA=daysAgo(d);
  var tag=!d?'<span style="background:#ffd6d6;color:#a00;border-radius:10px;padding:2px 8px;font-size:13px">لسه مفيش زيارة</span>':
    (dA>=30?'<span style="background:#ffe6b3;color:#8a5a00;border-radius:10px;padding:2px 8px;font-size:13px">بقاله '+N(dA)+' يوم</span>':
    '<span style="background:#dff5d8;color:#2d6a1f;border-radius:10px;padding:2px 8px;font-size:13px">اتزار '+N(dA)+' يوم</span>');
  return '<div class="card"><div class="name" style="font-size:17px">'+E(m.name)+' '+tag+'</div>'+
    '<div class="sub">'+E(gName(m.g))+(m.addr?' · '+E(m.addr):'')+(m.phone?' · '+E(m.phone):'')+'</div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">'+
    '<button class="btn" style="padding:11px 14px;font-size:14px" onclick="XAM.mpVisit(\''+m.id+'\')">✅ اتزار النهاردة</button>'+
    (m.addr?'<a class="btn sec" style="padding:11px 14px;font-size:14px;text-decoration:none" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(m.addr)+'" target="_blank" rel="noopener">🗺️ الخريطة</a>':'')+
    (m.phone?'<a class="btn sec" style="padding:11px 14px;font-size:14px;text-decoration:none" href="'+telLink(m.phone)+'">📞 اتصل</a>':'')+
    '</div></div>';
}
H.mpSearch=function(v){
  var vv=get('visits',{}),ms=mem().filter(function(m){return (m.name||'').indexOf(v)>-1||(m.addr||'').indexOf(v)>-1});
  var l=document.getElementById('mp_list');
  if(l)l.innerHTML=ms.length?ms.map(function(m){return mpRow({m:m,last:vv[m.id]||''})}).join(''):'<div class="card"><div class="sub" style="text-align:center">مفيش نتيجة</div></div>';
};
H.mpVisit=function(id){var v=get('visits',{});v[id]=today();set('visits',v);toast('اتسجلت زيارة');draw('xMap')};

/* ================= ٢٠ · لوحة شرف ومكافآت ================= */
reg('xHonor','لوحة الشرف',function(){
  var d=new Date(),q=Math.floor(d.getMonth()/3)+1,yr=d.getFullYear();
  var key=yr+'-Q'+q;
  var ms=mem().slice().sort(function(a,b){return (+b.points||0)-(+a.points||0)});
  var rw=get('rewards',{});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">لوحة الشرف</div>'+
    '<div class="sub" style="color:#3a3320">الربع '+N(q)+' سنة '+N(yr)+'</div></div>';
  h+='<div class="card">'+ms.slice(0,10).map(function(m,i){
    var medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':N(i+1)+'.';
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #eee">'+
      '<div style="font-size:22px;width:34px">'+medal+'</div>'+
      '<div style="flex:1"><div class="name" style="font-size:17px">'+E(m.name)+'</div><div class="sub">'+E(gName(m.g))+'</div></div>'+
      '<div style="font-weight:900;color:#8a6d00;font-size:19px">'+N(m.points||0)+'</div></div>';
  }).join('')+'</div>';
  h+='<div class="card"><div class="name" style="font-size:17px">مكافأة الربع</div>'+
    '<div class="sub" style="margin-top:6px">'+(rw[key]?E(rw[key]):'مفيش مكافأة محددة للربع ده')+'</div>'+
    btn('🎁 حدد المكافأة','XAM.hnReward(\''+key+'\')')+'</div><div style="height:120px"></div>';
  return h;
});
H.hnReward=function(key){
  var rw=get('rewards',{});
  sheet('<h3 style="margin:0 0 6px">مكافأة الربع</h3>'+area('المكافأة','hn_r','مثال: رحلة للكبار — أول ٣ أسماء',rw[key]||'')+
    btn('💾 احفظ','XAM.hnSave(\''+key+'\')')+btn('إلغاء','XAM.closeM()',1));
};
H.hnSave=function(key){var rw=get('rewards',{});rw[key]=val('hn_r');set('rewards',rw);closeM();draw('xHonor');toast('اتحفظت')};

/* ================= ٢١ · صندوق أفكار المخدومين ================= */
reg('xIdeas','صندوق الأفكار',function(){
  var a=get('ideas',[]).slice().reverse();
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">صندوق أفكار</div>'+
    '<div class="sub" style="color:#3a3320">المخدومين يرفعوا أفكار فقرات للخدام</div></div>'+
    btn('💡 ضيف فكرة','XAM.idAdd()');
  h+=a.length?a.map(function(x){
    return '<div class="card"><div class="name" style="font-size:17px">'+E(x.t)+'</div>'+
      (x.d?'<div class="sub" style="margin-top:6px;white-space:pre-wrap">'+E(x.d)+'</div>':'')+
      '<div class="sub">'+dfmt(x.dt)+(x.by?' · '+E(x.by):'')+(x.done?' · ✅ اتنفذت':'')+'</div>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap">'+
      '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.idDone(\''+x.id+'\')">'+(x.done?'↩️ رجّعها':'✅ اتنفذت')+'</button>'+
      del('🗑️ امسح','XAM.idDel(\''+x.id+'\')')+'</div></div>';
  }).join(''):empty('مفيش أفكار لسه — أول فكرة ممكن تيجي من المخدومين.','','');
  return h+'<div style="height:120px"></div>';
});
H.idAdd=function(){sheet('<h3 style="margin:0 0 6px">فكرة جديدة</h3>'+fld('الفكرة','id_t','مثال: فقرة تمثيل صامت','')+area('تفاصيل','id_d','','')+fld('صاحب الفكرة (اختياري)','id_b','','')+btn('💾 احفظ','XAM.idSave()')+btn('إلغاء','XAM.closeM()',1))};
H.idSave=function(){var t=val('id_t');if(!t){toast('اكتب الفكرة');return}
  var a=get('ideas',[]);a.push({id:uid(),t:t,d:val('id_d'),by:val('id_b'),dt:today(),done:0});set('ideas',a);closeM();draw('xIdeas');toast('اتحفظت')};
H.idDone=function(id){var a=get('ideas',[]);a.forEach(function(x){if(x.id===id)x.done=x.done?0:1});set('ideas',a);draw('xIdeas')};
H.idDel=function(id){set('ideas',get('ideas',[]).filter(function(x){return x.id!==id}));draw('xIdeas')};

/* ================= ٣١ · سجل «أول مرة» ================= */
reg('xFirst','سجل أول مرة',function(){
  var a=get('firsts',{});
  var ms=mem().slice().sort(function(x,y){return (x.name||'').localeCompare(y.name||'')});
  var done=Object.keys(a).filter(function(k){var v=a[k];return v&&v.svc&&v.seg&&v.vis}).length;
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">سجل «أول مرة»</div>'+
    '<div class="sub" style="color:#3a3320">'+N(done)+' مخدوم كملوا أول ٣ خطوات</div></div>';
  h+='<div class="card"><input id="fr_s" placeholder="دوّر باسم…" oninput="XAM.frSearch(this.value)" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit"></div>';
  if(!ms.length)return h+empty('مفيش مخدومين لسه — استورد ملف المخدومين من «بيانات المخدومين».','','')+'<div style="height:120px"></div>';
  h+='<div id="fr_list">'+ms.slice(0,80).map(function(m){return frRow(m,a[m.id])}).join('')+'</div><div style="height:120px"></div>';
  return h;
});
function frRow(m,v){
  v=v||{};
  var all=v.svc&&v.seg&&v.vis;
  return '<div class="card"><div class="name" style="font-size:17px">'+E(m.name)+(all?' 🎉':'')+'</div>'+
    '<div class="sub">أول خدمة: '+(v.svc?dfmt(v.svc):'—')+' · أول فقرة: '+(v.seg?dfmt(v.seg):'—')+' · أول افتقاد: '+(v.vis?dfmt(v.vis):'—')+'</div>'+
    '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.frEdit(\''+m.id+'\')">✏️ سجّل</button></div>';
}
H.frSearch=function(q2){
  var a=get('firsts',{}),ms=mem().filter(function(m){return (m.name||'').indexOf(q2)>-1});
  var l=document.getElementById('fr_list');
  if(l)l.innerHTML=ms.map(function(m){return frRow(m,a[m.id])}).join('');
};
H.frEdit=function(id){
  var a=get('firsts',{}),v=a[id]||{};
  sheet('<h3 style="margin:0 0 6px">'+E(mName(id))+'</h3>'+
    fld('أول خدمة (تاريخ)','fr1','',v.svc||'')+fld('أول فقرة (تاريخ)','fr2','',v.seg||'')+fld('أول افتقاد (تاريخ)','fr3','',v.vis||'')+
    btn('💾 احفظ','XAM.frSave(\''+id+'\')')+btn('إلغاء','XAM.closeM()',1));
};
H.frSave=function(id){
  var a=get('firsts',{});var was=a[id]||{};
  a[id]={svc:val('fr1'),seg:val('fr2'),vis:val('fr3')};
  set('firsts',a);closeM();draw('xFirst');
  if(a[id].svc&&a[id].seg&&a[id].vis&&!(was.svc&&was.seg&&was.vis)){
    sheet('<div style="text-align:center;padding:10px"><div style="font-size:60px">🎉</div><div class="name" style="font-size:22px">مبروك!</div>'+
      '<div class="sub" style="margin-top:8px">'+E(mName(id))+' كمل أول خدمة وأول فقرة وأول افتقاد. قولهم كده في الاجتماع.</div>'+
      btn('تمام','XAM.closeM()')+'</div>');
  }else toast('اتحفظ');
};

/* ================= ٣٢ · رفيق الخدمة ================= */
reg('xPal','رفيق الخدمة',function(){
  var a=get('pals',[]);
  var ms=mem().slice().sort(function(x,y){return (x.name||'').localeCompare(y.name||'')});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">رفيق الخدمة</div>'+
    '<div class="sub" style="color:#3a3320">كل مخدوم جديد معاه رفيق من القدام</div></div>'+btn('➕ اربط رفيق','XAM.palAdd()');
  h+=a.length?a.map(function(x){
    return '<div class="card"><div class="name" style="font-size:17px">'+E(mName(x.n))+' 🤝 '+E(mName(x.o))+'</div>'+
      '<div class="sub">'+dfmt(x.d)+'</div>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap">'+
      '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.palWa(\''+x.id+'\')">📤 رسالة تعريف</button>'+
      del('🗑️ امسح','XAM.palDel(\''+x.id+'\')')+'</div></div>';
  }).join(''):empty('مفيش روابط لسه.','','');
  return h+'<div style="height:120px"></div>';
});
H.palAdd=function(){
  var ms=mem().slice().sort(function(x,y){return (x.name||'').localeCompare(y.name||'')});
  function opts(id){return '<select id="'+id+'" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'+
    ms.map(function(m){return '<option value="'+m.id+'">'+E(m.name)+' — '+E(gName(m.g))+'</option>'}).join('')+'</select>'}
  sheet('<h3 style="margin:0 0 6px">ربط رفيق</h3>'+
    '<label style="display:block;margin:10px 0 4px;font-weight:800">المخدوم الجديد</label>'+opts('pl_n')+
    '<label style="display:block;margin:12px 0 4px;font-weight:800">الرفيق (من القدام)</label>'+opts('pl_o')+
    btn('💾 احفظ','XAM.palSave()')+btn('إلغاء','XAM.closeM()',1));
};
H.palSave=function(){
  var n=document.getElementById('pl_n'),o=document.getElementById('pl_o');
  if(!n||!o||n.value===o.value){toast('اختار شخصين مختلفين');return}
  var a=get('pals',[]);a.push({id:uid(),n:n.value,o:o.value,d:today()});set('pals',a);closeM();draw('xPal');toast('اتربطوا');
};
H.palDel=function(id){set('pals',get('pals',[]).filter(function(x){return x.id!==id}));draw('xPal')};
H.palWa=function(id){
  var a=get('pals',[]),x=null;for(var i=0;i<a.length;i++)if(a[i].id===id)x=a[i];if(!x)return;
  var m=mBy(x.n);
  open(waLink(m&&m.phone,'سلام ونعمة يا '+mName(x.n)+'. أنا '+mName(x.o)+' وهكون رفيقك في الخدمة. لو احتاجت أي حاجة أنا موجود ❤️'));
};

/* ================= ٣٣ · أسماء جديدة ومتابعة تلقائية ================= */
reg('xNew','أسماء جديدة',function(){
  var a=get('news',[]).slice().sort(function(x,y){return (y.d||'').localeCompare(x.d||'')});
  var due=a.filter(function(x){return !x.done&&daysAgo(x.d)>=2});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">أسماء جديدة</div>'+
    '<div class="sub" style="color:#3a3320">'+N(a.length)+' اسم · '+N(due.length)+' محتاج متابعة</div></div>';
  if(due.length)h+='<div class="card" style="background:#fff3c4;border:2px solid #e0b400"><div class="name" style="font-size:17px">⏰ مستحقين متابعة</div>'+
    due.map(function(x){return '<div class="sub" style="padding:4px 0">'+E(x.n)+' — بعد '+N(daysAgo(x.d))+' يوم من أول زيارة</div>'}).join('')+'</div>';
  h+=btn('➕ ضيف اسم جديد','XAM.nwAdd()');
  h+=a.length?a.map(function(x){
    return '<div class="card"><div class="name" style="font-size:17px">'+E(x.n)+(x.done?' ✅':'')+'</div>'+
      '<div class="sub">'+dfmt(x.d)+(x.ph?' · '+E(x.ph):'')+'</div>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">'+
      (x.ph?'<a class="btn sec" style="padding:10px 14px;font-size:14px;text-decoration:none" href="'+telLink(x.ph)+'">📞 اتصل</a>':'')+
      (x.ph?'<button class="btn sec" style="padding:10px 14px;font-size:14px" onclick="XAM.nwWa(\''+x.id+'\')">📤 واتساب</button>':'')+
      '<button class="btn sec" style="padding:10px 14px;font-size:14px" onclick="XAM.nwDone(\''+x.id+'\')">'+(x.done?'↩️ رجّع':'✅ اتابع')+'</button>'+
      del('🗑️','XAM.nwDel(\''+x.id+'\')')+'</div></div>';
  }).join(''):empty('مفيش أسماء جديدة لسه.','','');
  return h+'<div style="height:120px"></div>';
});
H.nwAdd=function(){sheet('<h3 style="margin:0 0 6px">اسم جديد</h3>'+fld('الاسم','nw_n','','')+fld('الموبايل','nw_p','01xxxxxxxxx','')+fld('تاريخ أول زيارة','nw_d','',today())+btn('💾 احفظ','XAM.nwSave()')+btn('إلغاء','XAM.closeM()',1))};
H.nwSave=function(){var n=val('nw_n');if(!n){toast('اكتب الاسم');return}
  var a=get('news',[]);a.push({id:uid(),n:n,ph:val('nw_p'),d:val('nw_d')||today(),done:0});set('news',a);closeM();draw('xNew');toast('اتحفظ')};
H.nwDone=function(id){var a=get('news',[]);a.forEach(function(x){if(x.id===id)x.done=x.done?0:1});set('news',a);draw('xNew')};
H.nwDel=function(id){set('news',get('news',[]).filter(function(x){return x.id!==id}));draw('xNew')};
H.nwWa=function(id){var a=get('news',[]),x=null;for(var i=0;i<a.length;i++)if(a[i].id===id)x=a[i];if(!x)return;
  open(waLink(x.ph,'سلام ونعمة يا '+x.n+'. فرحنا بيك في الاجتماع، ونورتنا ❤️ لو احتاجت أي حاجة احنا موجودين.'))};

/* ================= ٣٤ · مكالمة افتقاد بضغطة ================= */
reg('xCall','مكالمة افتقاد',function(){
  var c=get('calls',{}),ms=mem();
  var list=ms.filter(function(m){return m.phone}).map(function(m){return {m:m,last:c[m.id]||''}})
    .sort(function(a,b){return (a.last||'0').localeCompare(b.last||'0')});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">مكالمة افتقاد</div>'+
    '<div class="sub" style="color:#3a3320">اضغط على الاسم واتصل بضغطة</div></div>';
  h+='<div class="card"><input id="cl_s" placeholder="دوّر باسم…" oninput="XAM.clSearch(this.value)" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit"></div>';
  if(!list.length)return h+empty('مفيش مخدومين بأرقام موبايل لسه — استورد ملف المخدومين من «بيانات المخدومين».','','')+'<div style="height:120px"></div>';
  h+='<div id="cl_list">'+list.slice(0,60).map(clRow).join('')+'</div><div style="height:120px"></div>';
  return h;
});
function clRow(x){
  var m=x.m,d=x.last;
  return '<div class="card"><div class="name" style="font-size:17px">'+E(m.name)+'</div>'+
    '<div class="sub">'+E(m.phone)+(d?' · آخر مكالمة '+dfmt(d):' · لسه ماتصلناش')+'</div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">'+
    '<a class="btn" style="padding:11px 16px;font-size:15px;text-decoration:none" href="'+telLink(m.phone)+'">📞 اتصل</a>'+
    '<button class="btn sec" style="padding:11px 14px;font-size:14px" onclick="XAM.clLog(\''+m.id+'\')">✅ سجّل مكالمة</button>'+
    '<button class="btn sec" style="padding:11px 14px;font-size:14px" onclick="XAM.clWa(\''+m.id+'\')">📤 واتساب</button>'+
    '</div></div>';
}
H.clSearch=function(v){var c=get('calls',{}),ms=mem().filter(function(m){return m.phone&&(m.name||'').indexOf(v)>-1});
  var l=document.getElementById('cl_list');if(l)l.innerHTML=ms.map(function(m){return clRow({m:m,last:c[m.id]||''})}).join('')};
H.clLog=function(id){var c=get('calls',{});c[id]=today();set('calls',c);toast('اتسجلت');draw('xCall')};
H.clWa=function(id){var m=mBy(id);open(waLink(m&&m.phone,'سلام ونعمة يا '+m.name+'. وحشتنا في الاجتماع ❤️'))};

/* ================= ٣٥ · شارات وإنجازات ================= */
var BADGES=[
 ['📖','حافظ الشهر','حفظ آيتين أو أكتر في الشهر'],
 ['🙋','أول فقرة','قدّم فقرة لأول مرة'],
 ['❤️','رفيق','كان رفيق لمخدوم جديد'],
 ['🔥','مواظب','حضر ٤ جمع متتالية'],
 ['🎯','فايز المسابقة','كسب مسابقة الأسئلة'],
 ['🤝','خادم الافتقاد','زار مخدومين ٣ مرات']
];
reg('xBadge','الشارات',function(){
  var a=get('badges',{});
  var total=0;Object.keys(a).forEach(function(k){total+=(a[k]||[]).length});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">شارات وإنجازات</div>'+
    '<div class="sub" style="color:#3a3320">'+N(total)+' شارة اتوزعت</div></div>'+btn('🎖️ ادي شارة','XAM.bgAdd()');
  var ks=Object.keys(a).filter(function(k){return (a[k]||[]).length});
  h+=ks.length?ks.map(function(k){
    return '<div class="card"><div class="name" style="font-size:17px">'+E(mName(k))+'</div>'+
      '<div class="sub" style="margin-top:6px">'+a[k].map(function(b){var bb=BADGES[b.i]||['🎖️',b.i];return bb[0]+' '+E(bb[1])}).join(' · ')+'</div></div>';
  }).join(''):empty('مفيش شارات لسه — ادي أول شارة لمخدوم.','','');
  h+='<div class="card"><div class="name" style="font-size:17px">الشارات المتاحة</div>'+
    BADGES.map(function(b){return '<div class="sub" style="padding:4px 0">'+b[0]+' '+E(b[1])+' — '+E(b[2])+'</div>'}).join('')+'</div>';
  return h+'<div style="height:120px"></div>';
});
H.bgAdd=function(){
  var ms=mem().slice().sort(function(x,y){return (x.name||'').localeCompare(y.name||'')});
  sheet('<h3 style="margin:0 0 6px">ادي شارة</h3>'+
    '<label style="display:block;margin:10px 0 4px;font-weight:800">المخدوم</label>'+
    '<select id="bg_m" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'+
    ms.map(function(m){return '<option value="'+m.id+'">'+E(m.name)+'</option>'}).join('')+'</select>'+
    '<label style="display:block;margin:12px 0 4px;font-weight:800">الشارة</label>'+
    '<select id="bg_b" style="width:100%;padding:12px;border:1.5px solid #d9c98a;border-radius:12px;font:16px inherit;background:#fff">'+
    BADGES.map(function(b,i){return '<option value="'+i+'">'+b[0]+' '+E(b[1])+'</option>'}).join('')+'</select>'+
    btn('💾 ادي','XAM.bgSave()')+btn('إلغاء','XAM.closeM()',1));
};
H.bgSave=function(){
  var m=document.getElementById('bg_m'),b=document.getElementById('bg_b');
  if(!m||!b)return;var a=get('badges',{});a[m.value]=(a[m.value]||[]).concat([{i:+b.value,d:today()}]);
  set('badges',a);closeM();draw('xBadge');toast('اتدت الشارة 🎖️');
};

/* ================= ٢٦ · خطة العظات لسنة كاملة ================= */
function fridays(n){
  var out=[],d=new Date();d.setHours(0,0,0,0);
  var add=(5-d.getDay()+7)%7;d.setDate(d.getDate()+add);
  for(var i=0;i<n;i++){out.push(iso(d));d.setDate(d.getDate()+7)}
  return out;
}
reg('xPlan','خطة السنة',function(){
  var p=get('plan26',{});
  var fs=fridays(52),filled=0;fs.forEach(function(d){if(p[d]&&p[d].t)filled++});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">خطة العظات لسنة</div>'+
    '<div class="sub" style="color:#3a3320">'+N(filled)+' من '+N(fs.length)+' جمعة متخططة</div></div>';
  h+='<div class="card" style="padding:0">'+fs.slice(0,30).map(function(d){
    var x=p[d]||{};
    return '<div style="padding:11px 12px;border-bottom:1px solid #eee;display:flex;gap:10px;align-items:center">'+
      '<div style="width:96px;font-size:13px;color:#8a7a3a;font-weight:800">'+dfmt(d)+'</div>'+
      '<div style="flex:1"><div style="font-weight:800;font-size:15px">'+(x.t?E(x.t):'— فاضية —')+'</div>'+
      (x.w?'<div style="font-size:13px;color:#777">'+E(x.w)+'</div>':'')+'</div>'+
      '<button class="btn sec" style="padding:8px 12px;font-size:13px" onclick="XAM.plEdit(\''+d+'\')">✏️</button></div>';
  }).join('')+'</div><div class="sub" style="text-align:center;padding:10px">أول ٣٠ جمعة — الباقي بيتضاف لوحده</div><div style="height:120px"></div>';
  return h;
});
H.plEdit=function(d){
  var p=get('plan26',{}),x=p[d]||{};
  sheet('<h3 style="margin:0 0 6px">'+dfmt(d)+'</h3>'+fld('عنوان العظة','pl_t','','')+fld('الخادم','pl_w','','')+fld('الآية','pl_v','','')+
    btn('💾 احفظ','XAM.plSave(\''+d+'\')')+btn('إلغاء','XAM.closeM()',1));
  setTimeout(function(){var a=document.getElementById('pl_t');if(a)a.value=x.t||'';var b=document.getElementById('pl_w');if(b)b.value=x.w||'';var c=document.getElementById('pl_v');if(c)c.value=x.v||''},30);
};
H.plSave=function(d){var p=get('plan26',{});p[d]={t:val('pl_t'),w:val('pl_w'),v:val('pl_v')};set('plan26',p);closeM();draw('xPlan');toast('اتحفظ')};

/* ================= ٣٩ · كلمة الخادم الأسبوعية ================= */
reg('xWord','كلمة الخادم',function(){
  var w=get('word',{});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">كلمة الخادم</div>'+
    '<div class="sub" style="color:#3a3320">رسالة قصيرة كل أسبوع للمخدومين</div></div>';
  h+='<div class="card">'+area('كلمة الأسبوع','wd_t','اكتب كلمة قصيرة…',w.text||'')+
    fld('التاريخ','wd_d','',w.d||today())+btn('💾 احفظ الكلمة','XAM.wdSave()')+'</div>';
  var ms=mem().filter(function(m){return m.phone});
  if(w.text){
    h+='<div class="card"><div class="name" style="font-size:17px">ابعتا للمخدومين</div>'+
      '<div class="sub">'+N(ms.length)+' مخدوم عندهم موبايل</div>'+
      btn('📤 ابعت للكل على واتساب','XAM.wdAll()')+
      '<div style="max-height:340px;overflow:auto;margin-top:10px">'+ms.map(function(m){
        return '<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #eee">'+
          '<div style="flex:1;font-size:15px">'+E(m.name)+'</div>'+
          '<button class="btn sec" style="padding:8px 12px;font-size:13px" onclick="XAM.wdOne(\''+m.id+'\')">📤</button></div>';
      }).join('')+'</div></div>';
  }
  return h+'<div style="height:120px"></div>';
});
H.wdSave=function(){set('word',{text:val('wd_t'),d:val('wd_d')||today()});draw('xWord');toast('اتحفظت')};
H.wdOne=function(id){
  var w=get('word',{});var m=mBy(id);if(!m||!w.text)return;
  open(waLink(m.phone,'كلمة الأسبوع ('+dfmt(w.d)+'):\n'+w.text+'\n\n— اجتماع الأنبا موسى'));
};
H.wdAll=function(){
  var w=get('word',{});if(!w.text)return;
  var ms=mem().filter(function(m){return m.phone});
  if(!confirm('هيفتح واتساب '+N(ms.length)+' مرة — واحد لكل مخدوم. نكمل؟'))return;
  var i=0;
  (function nx(){
    if(i>=ms.length){toast('خلصت');return}
    var m=ms[i++];
    window.open(waLink(m.phone,'كلمة الأسبوع ('+dfmt(w.d)+'):\n'+w.text+'\n\n— اجتماع الأنبا موسى'),'_blank');
    setTimeout(nx,1200);
  })();
};

/* ================= ٢٨ · ترتيب الشمامسة ================= */
reg('xDeac','ترتيب الشمامسة',function(){
  var d=get('deac',{}),names=get('deacNames',[]);
  var fs=fridays(8);
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">ترتيب الشمامسة</div>'+
    '<div class="sub" style="color:#3a3320">مين يخدم أنهي أسبوع</div></div>'+btn('➕ ضيف شماس','XAM.dcAdd()');
  if(!names.length)return h+empty('ضيف أسماء الشمامسة الأول.','','')+'<div style="height:120px"></div>';
  h+='<div class="card">'+fs.map(function(f){
    return '<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #eee">'+
      '<div style="width:100px;font-size:13px;color:#8a7a3a;font-weight:800">'+dfmt(f)+'</div>'+
      '<select onchange="XAM.dcSet(\''+f+'\',this.value)" style="flex:1;padding:10px;border:1.5px solid #d9c98a;border-radius:10px;font:15px inherit;background:#fff">'+
      '<option value="">— فاضي —</option>'+names.map(function(n){return '<option value="'+E(n)+'" '+(d[f]===n?'selected':'')+'>'+E(n)+'</option>'}).join('')+'</select></div>';
  }).join('')+'</div>';
  h+='<div class="card"><div class="name" style="font-size:16px">الشمامسة</div>'+
    names.map(function(n,i){return '<div class="sub" style="padding:6px 0;border-bottom:1px solid #eee;display:flex;justify-content:space-between"><span>'+E(n)+'</span><button onclick="XAM.dcDel('+i+')" style="background:#fff;border:1px solid #ddd;border-radius:8px;padding:4px 10px">✕</button></div>'}).join('')+'</div>';
  return h+'<div style="height:120px"></div>';
});
H.dcAdd=function(){sheet('<h3 style="margin:0 0 6px">شماس جديد</h3>'+fld('الاسم','dc_n','','')+btn('💾 ضيف','XAM.dcSave()')+btn('إلغاء','XAM.closeM()',1))};
H.dcSave=function(){var n=val('dc_n');if(!n){toast('اكتب الاسم');return}
  var a=get('deacNames',[]);if(a.indexOf(n)<0)a.push(n);set('deacNames',a);closeM();draw('xDeac')};
H.dcDel=function(i){var a=get('deacNames',[]);a.splice(i,1);set('deacNames',a);draw('xDeac')};
H.dcSet=function(f,v){var d=get('deac',{});if(v)d[f]=v;else delete d[f];set('deac',d);toast('اتحفظ')};

/* ================= ١٥ · سؤال مجهول للخدام ================= */
reg('xAq','سؤال مجهول',function(){
  var a=get('aq',[]).slice().reverse();
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">سؤال مجهول للخدام</div>'+
    '<div class="sub" style="color:#3a3320">محدش بيعرف مين اللي سأل</div></div>';
  h+='<div class="card">'+area('اكتب سؤالك','aq_t','اكتب اللي في بالك…','')+btn('📨 ابعت السؤال','XAM.aqSend()')+'</div>';
  h+=a.length?a.map(function(x){
    return '<div class="card"><div class="sub">'+dfmt(x.d)+'</div><div style="font-size:16px;line-height:1.9;white-space:pre-wrap">'+E(x.t)+'</div>'+
      (x.r?'<div class="sub" style="margin-top:8px;background:#fff8dc;padding:8px;border-radius:10px">رد الخادم: '+E(x.r)+'</div>':'')+
      '<div style="display:flex;gap:8px;flex-wrap:wrap">'+
      '<button class="btn sec" style="padding:10px 14px;font-size:14px;margin-top:6px" onclick="XAM.aqReply(\''+x.id+'\')">✏️ رد</button>'+
      del('🗑️','XAM.aqDel(\''+x.id+'\')')+'</div></div>';
  }).join(''):empty('مفيش أسئلة لسه.','','');
  return h+'<div style="height:120px"></div>';
});
H.aqSend=function(){var t=val('aq_t');if(!t){toast('اكتب السؤال');return}
  var a=get('aq',[]);a.push({id:uid(),t:t,d:today(),r:''});set('aq',a);draw('xAq');toast('وصل — ومحدش عارف مين')};
H.aqReply=function(id){
  var a=get('aq',[]),x=null;for(var i=0;i<a.length;i++)if(a[i].id===id)x=a[i];if(!x)return;
  sheet('<h3 style="margin:0 0 6px">رد على السؤال</h3><div class="sub" style="margin-bottom:8px">'+E(x.t)+'</div>'+
    area('الرد','aq_r','','')+btn('💾 احفظ','XAM.aqSave(\''+id+'\')')+btn('إلغاء','XAM.closeM()',1));
  setTimeout(function(){var e=document.getElementById('aq_r');if(e)e.value=x.r||''},30);
};
H.aqSave=function(id){var a=get('aq',[]);a.forEach(function(x){if(x.id===id)x.r=val('aq_r')});set('aq',a);closeM();draw('xAq');toast('اتحفظ')};
H.aqDel=function(id){set('aq',get('aq',[]).filter(function(x){return x.id!==id}));draw('xAq')};

/* ================= ٣٧ · خريطة ذهنية للعظة كصورة ================= */
reg('xMind','خريطة ذهنية',function(){
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">خريطة ذهنية للعظة</div>'+
    '<div class="sub" style="color:#3a3320">تتحول صورة تبعتها على واتساب</div></div>'+
    '<div class="card">'+fld('موضوع العظة','md_t','مثال: خبز الحياة','')+
    area('الفروع (كل فرع في سطر)','md_b','مثال:\nالخبز اللي بيفنى\nالخبز الحقيقي\nالجوع لله','')+
    btn('🎨 اعمل الصورة','XAM.mdMake()')+'</div>'+
    '<div class="card" id="md_out" style="display:none;text-align:center"><div class="name" style="font-size:17px">الصورة جاهزة</div>'+
    '<div id="md_img" style="margin-top:8px"></div>'+
    btn('⬇️ نزّل الصورة','XAM.mdDl()')+btn('📤 ابعتها','XAM.mdShare()',1)+'</div>'+
    '<div style="height:120px"></div>';
});
var MIND=null;
H.mdMake=function(){
  var t=val('md_t')||'العظة',br=val('md_b').split('\n').map(function(s){return s.trim()}).filter(Boolean);
  if(!br.length){toast('اكتب فرع واحد على الأقل');return}
  var W=900,H=900,c=document.createElement('canvas');c.width=W;c.height=H;
  var x=c.getContext('2d');
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff8e1');g.addColorStop(1,'#ffe9a8');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#e0b400';x.lineWidth=6;x.strokeRect(10,10,W-20,H-20);
  x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='#8a6d00';x.font='bold 46px sans-serif';
  x.fillText(t.slice(0,26),W/2,120);
  var n=br.length,R=270;
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+(i*2*Math.PI/n),cx=W/2+Math.cos(a)*R,cy=H/2+40+Math.sin(a)*R;
    x.beginPath();x.moveTo(W/2,H/2+40);x.lineTo(cx,cy);x.strokeStyle='#c9a227';x.lineWidth=4;x.stroke();
    x.beginPath();x.arc(cx,cy,110,0,Math.PI*2);x.fillStyle='#fffdf0';x.fill();x.lineWidth=3;x.strokeStyle='#d9b64a';x.stroke();
    x.fillStyle='#333';x.font='bold 24px sans-serif';
    var words=br[i].split(' '),lines=[],cur='';
    words.forEach(function(w){if((cur+' '+w).trim().length>11){if(cur)lines.push(cur);cur=w}else cur=(cur+' '+w).trim()});
    if(cur)lines.push(cur);
    lines.slice(0,4).forEach(function(ln,j){x.fillText(ln,cx,cy+(j-(Math.min(lines.length,4)-1)/2)*30)});
  }
  x.beginPath();x.arc(W/2,H/2+40,120,0,Math.PI*2);x.fillStyle='#f2c230';x.fill();x.lineWidth=5;x.strokeStyle='#b8860b';x.stroke();
  x.fillStyle='#3a3320';x.font='bold 30px sans-serif';x.fillText('العظة',W/2,H/2+40);
  x.fillStyle='#8a7a3a';x.font='bold 20px sans-serif';x.fillText('اجتماع الأنبا موسى · '+dfmt(today()),W/2,H-40);
  MIND=c.toDataURL('image/png');
  var o=document.getElementById('md_out');if(o)o.style.display='block';
  var im=document.getElementById('md_img');if(im)im.innerHTML='<img src="'+MIND+'" style="width:100%;border-radius:14px">';
  toast('الصورة جاهزة');
};
H.mdDl=function(){if(!MIND){toast('اعمل الصورة الأول');return}
  var a=document.createElement('a');a.href=MIND;a.download='mindmap-'+today()+'.png';document.body.appendChild(a);a.click();a.remove()};
H.mdShare=async function(){
  if(!MIND){toast('اعمل الصورة الأول');return}
  try{
    var r=await fetch(MIND),b=await r.blob(),f=new File([b],'mindmap.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'خريطة العظة'});return}
    toast('النزّل الصورة وابعتها من واتساب');
  }catch(e){toast('النزّل الصورة وابعتها من واتساب')}
};

/* ================= ٢٤ · QR على الباب ================= */
reg('xQr','QR على الباب',function(){
  var url=location.href.split('?')[0];
  var q='';
  try{if(window.qrcode){var qq=window.qrcode(0,'M');qq.addData(url);qq.make();
    q=(qq.createSvgTag?qq.createSvgTag(8,10):qq.createImgTag(8,10))}}catch(e){q=''}
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">QR على الباب</div>'+
    '<div class="sub" style="color:#3a3320">اطبعه وعلقه — المخدوم يصوره ويسجل حضوره</div></div>'+
    '<div class="card" style="text-align:center">'+(q||'<div class="sub">QR مش متاح</div>')+
    '<div class="sub" style="margin-top:10px;word-break:break-all;font-size:13px">'+E(url)+'</div>'+
    btn('🖨️ اطبع الصفحة','XAM.qrPrint()')+'</div>'+
    '<div class="card"><div class="sub">لو الـQR مش ظاهر، استخدم اللينك اللي فوق واعمله QR من أي تطبيق.</div></div>'+
    '<div style="height:120px"></div>';
});
H.qrPrint=function(){window.print()};

/* ================= ٤٥ · وضع ليلي ================= */
var DARKCSS='body.xdark{background:#141414!important;color:#eee!important}'+
 'body.xdark #app,body.xdark main{background:#141414!important;color:#eee!important}'+
 'body.xdark .card{background:#222!important;color:#eee!important;border-color:#333!important}'+
 'body.xdark .card[style*="f2c230"]{background:#8a6d00!important;color:#fff!important}'+
 'body.xdark .name,body.xdark .sub{color:#eee!important}'+
 'body.xdark input,body.xdark textarea,body.xdark select{background:#2b2b2b!important;color:#eee!important;border-color:#555!important}'+
 'body.xdark header#hd{background:#1e1e1e!important;color:#f2c230!important}'+
 'body.xdark .tile{background:#222!important;color:#eee!important}'+
 'body.xdark nav#nav{background:#1e1e1e!important}';
function applyDark(){
  if(!document.getElementById('xdark')){var s=document.createElement('style');s.id='xdark';s.textContent=DARKCSS;document.head.appendChild(s)}
  var on=get('dark',0);
  document.body.classList.toggle('xdark',!!on);
}
reg('xDark','وضع ليلي',function(){
  var on=get('dark',0);
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">وضع ليلي</div>'+
    '<div class="sub" style="color:#3a3320">ألوان هادية لليل</div></div>'+
    '<div class="card"><label style="display:flex;align-items:center;gap:12px;font-size:19px;font-weight:800">'+
    '<input type="checkbox" id="dk" '+(on?'checked':'')+' onchange="XAM.darkSet(this.checked)" style="width:28px;height:28px"> الوضع الليلي شغال</label></div>'+
    '<div class="card"><div class="sub">الوضع بيتحفظ ويفضل شغال لما تقفل التطبيق وتفتحه تاني.</div></div>'+
    '<div style="height:120px"></div>';
});
H.darkSet=function(v){set('dark',v?1:0);applyDark();toast(v?'وضع ليلي شغال':'رجعنا النهاري')};

/* ================= نسخة احتياطية ================= */
reg('xBak','نسخة احتياطية',function(){
  var keys=['youth-att.v1','mtg.v1','iam2.v1'];
  var info=keys.map(function(k){var v=localStorage.getItem(k)||'';return k+' — '+(v.length/1024).toFixed(0)+' كيلو'});
  return '<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">نسخة احتياطية</div>'+
    '<div class="sub" style="color:#3a3320">نزّل كل بياناتك في ملف واحد</div></div>'+
    '<div class="card">'+info.map(function(t){return '<div class="sub" style="padding:4px 0">'+E(t)+'</div>'}).join('')+
    btn('⬇️ نزّل النسخة','XAM.bakDl()')+'</div>'+
    '<div class="card"><div class="name" style="font-size:17px">استرجاع</div>'+
    '<div class="sub" style="margin:6px 0">اختار ملف النسخة (JSON) اللي نزّلته قبل كده.</div>'+
    '<input id="bk_f" type="file" accept=".json,application/json" style="width:100%;padding:10px;background:#fff;border:1.5px solid #d9c98a;border-radius:12px">'+
    btn('♻️ رجّع البيانات','XAM.bakRestore()')+'</div>'+
    '<div style="height:120px"></div>';
});
H.bakDl=function(){
  var o={v:1,at:new Date().toISOString(),data:{}};
  ['youth-att.v1','mtg.v1','iam2.v1'].forEach(function(k){try{o.data[k]=JSON.parse(localStorage.getItem(k)||'null')}catch(e){o.data[k]=null}});
  var b=new Blob([JSON.stringify(o)],{type:'application/json'});
  var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='anba-moses-backup-'+today()+'.json';
  document.body.appendChild(a);a.click();a.remove();toast('اتنزلت النسخة');
};
H.bakRestore=function(){
  var f=document.getElementById('bk_f');if(!f||!f.files[0]){toast('اختار الملف الأول');return}
  if(!confirm('ده هيمسح البيانات الحالية ويرجع اللي في الملف. نكمل؟'))return;
  var r=new FileReader();
  r.onload=function(){
    try{var o=JSON.parse(r.result);var d=o.data||o;
      Object.keys(d).forEach(function(k){if(d[k]!=null)localStorage.setItem(k,JSON.stringify(d[k]))});
      toast('رجعت البيانات — هعمل تحديث');setTimeout(function(){location.reload()},1200);
    }catch(e){toast('الملف مش سليم')}
  };
  r.readAsText(f.files[0]);
};

/* ================= بيانات المخدومين: استيراد/تصدير =================
   البيانات الشخصية مش موجودة في الريبو ولا في أي ملف عام.
   بتتحمّل من ملف على جهاز المستخدم مرة واحدة، وبتفضل في localStorage. */
var MCOLS=['name','g','points','birthday','phone','parent','addr','email','father','notes','qr'];
function memStore(){try{return JSON.parse(localStorage.getItem('youth-att.v1'))||{}}catch(e){return {}}}
reg('xData','بيانات المخدومين',function(){
  var ms=mem();
  var gs={};ms.forEach(function(m){var g=gName(m.g);gs[g]=(gs[g]||0)+1});
  var cnt={phone:0,parent:0,birthday:0,addr:0,email:0,father:0,qr:0};
  ms.forEach(function(m){Object.keys(cnt).forEach(function(k){if(String(m[k]==null?'':m[k]).trim())cnt[k]++})});
  var LBL={phone:'موبايل',parent:'موبايل ولي الأمر',birthday:'تاريخ الميلاد',addr:'العنوان',email:'إيميل',father:'أب الاعتراف',qr:'كود الحضور'};
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">بيانات المخدومين</div>'+
    '<div class="sub" style="color:#3a3320">'+N(ms.length)+' مخدوم على '+N(Object.keys(gs).length)+' مجموعة</div></div>';
  h+='<div class="card"><div class="name" style="font-size:17px">الملف الخاص</div>'+
    '<div class="sub" style="margin:6px 0;line-height:1.8">بيانات المخدومين مش جوه التطبيق ولا في الريبو. بتتحمّل من ملف على جهازك مرة واحدة وبتفضل محفوظة على الجهاز.</div>'+
    '<input id="dt_f" type="file" accept=".json,application/json" style="width:100%;padding:11px;background:#fff;border:1.5px solid #d9c98a;border-radius:12px">'+
    btn('📥 استورد الملف','XAM.dtImport()')+btn('⬇️ صدّر نسخة من البيانات','XAM.dtExport()',1)+'</div>';
  h+='<div class="card"><div class="name" style="font-size:17px">اللي محفوظ على الجهاز</div>'+
    (ms.length?Object.keys(cnt).map(function(k){return '<div class="sub" style="padding:4px 0;display:flex;justify-content:space-between"><span>'+LBL[k]+'</span><b>'+N(cnt[k])+'</b></div>'}).join(''):
    '<div class="sub">مفيش بيانات لسه — استورد الملف.</div>')+'</div>';
  return h+'<div style="height:120px"></div>';
});
H.dtImport=function(){
  var f=document.getElementById('dt_f');
  if(!f||!f.files||!f.files[0]){toast('اختار الملف الأول');return}
  var rd=new FileReader();
  rd.onload=function(){
    var arr=null;
    try{arr=JSON.parse(rd.result)}catch(e){toast('الملف مش JSON سليم');return}
    if(arr&&!Array.isArray(arr)&&Array.isArray(arr.members))arr=arr.members;
    if(!Array.isArray(arr)){toast('الملف مش فيه قايمة مخدومين');return}
    var y=memStore();y.members=Array.isArray(y.members)?y.members:[];
    var add=0,upd=0,skip=0;
    arr.forEach(function(r){
      if(!r||!String(r.name||'').trim()){skip++;return}
      var nm=String(r.name).trim(),ph=String(r.phone||'').replace(/\s/g,'');
      var ex=null;
      if(r.id)ex=y.members.filter(function(m){return m.id===r.id})[0]||null;
      if(!ex)ex=y.members.filter(function(m){return String(m.name||'').trim()===nm})[0]||null;
      if(!ex&&ph)ex=y.members.filter(function(m){return String(m.phone||'').replace(/\s/g,'')===ph})[0]||null;
      if(ex){MCOLS.forEach(function(k){var v=r[k];if(v!==undefined&&v!==null&&String(v).trim()!=='')ex[k]=(k==='points')?(+v||0):String(v).trim()});upd++}
      else{var o={id:r.id||uid(),name:nm,phone:'',parent:'',birthday:'',notes:'',father:'',addr:'',points:0,g:'',email:'',qr:''};
        MCOLS.forEach(function(k){var v=r[k];if(v!==undefined&&v!==null&&String(v).trim()!=='')o[k]=(k==='points')?(+v||0):String(v).trim()});
        y.members.push(o);add++}
    });
    try{localStorage.setItem('youth-att.v1',JSON.stringify(y))}catch(e){toast('مساحة الجهاز اتمتلت');return}
    alert('تم: اتضاف '+N(add)+' · اتحدّث '+N(upd)+(skip?' · اتخطى '+N(skip):'')+'\nالإجمالي: '+N(y.members.length));
    setTimeout(function(){location.reload()},500);
  };
  rd.readAsText(f.files[0]);
};
H.dtExport=function(){
  var ms=mem();
  if(!ms.length){toast('مفيش بيانات تصدّرها');return}
  var out=ms.map(function(m){var o={};MCOLS.forEach(function(k){o[k]=(k==='points')?(+m[k]||0):String(m[k]==null?'':m[k])});o.id=m.id;return o});
  var b=new Blob([JSON.stringify(out,null,1)],{type:'application/json'});
  var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='members-'+today()+'.json';
  document.body.appendChild(a);a.click();a.remove();toast('اتنزل الملف');
};

/* ================= صور المخدومين (IndexedDB، مضغوطة) ================= */
var PHOTO={},PHOK=0;
function ptx(mode){return idb().then(function(db){return db.transaction('photo',mode).objectStore('photo')})}
function pPut(k,v){return ptx('readwrite').then(function(s){return new Promise(function(res,rej){var r=s.put(v,k);r.onsuccess=function(){res(1)};r.onerror=function(){rej(r.error)}})})}
function pDel(k){return ptx('readwrite').then(function(s){return new Promise(function(res,rej){var r=s.delete(k);r.onsuccess=function(){res(1)};r.onerror=function(){rej(r.error)}})})}
function pLoadAll(){return ptx('readonly').then(function(s){return new Promise(function(res,rej){var ks=s.getAllKeys(),vs=s.getAll();var out={};vs.onsuccess=function(){var vv=vs.result||[];var kk=ks.result||[];kk.forEach(function(k,i){out[k]=vv[i]});res(out)};vs.onerror=function(){rej(vs.error)}})})}
function compressImg(file,cb){
  var rd=new FileReader();
  rd.onload=function(){
    var img=new Image();
    img.onload=function(){
      var mx=250,w=img.width||250,h=img.height||250;
      if(w>h){if(w>mx){h=Math.round(h*mx/w);w=mx}}else{if(h>mx){w=Math.round(w*mx/h);h=mx}}
      var c=document.createElement('canvas');c.width=w;c.height=h;
      var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);
      try{cb(c.toDataURL('image/jpeg',0.72))}catch(e){cb(null)}
    };
    img.onerror=function(){cb(null)};
    img.src=rd.result;
  };
  rd.onerror=function(){cb(null)};
  rd.readAsDataURL(file);
}
function phImg(id,sz){var d=PHOTO[id];if(!d)return '';
  return '<img class="xph" src="'+d+'" style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;object-fit:cover;flex:0 0 auto;border:2px solid #f2c230">'}
/* يحط الصور في قايمة المخدومين وكارت المخدوم — بالـid بالظبط، مش بالاسم */
function injectPhotos(){
  try{
    var main=document.getElementById('main');if(!main)return;
    var cards=main.querySelectorAll('.card');
    for(var i=0;i<cards.length;i++){
      var c=cards[i];
      if(c.querySelector('img.xph'))continue;
      var id=null,els=c.querySelectorAll('[onclick]');
      for(var k=0;k<els.length;k++){
        var oc=String(els[k].getAttribute('onclick')||'');
        var mm=oc.match(/MTG\.[A-Za-z]+\('([a-z0-9]{10,20})'\)/)||oc.match(/\('([a-z0-9]{10,20})'\)/);
        if(mm&&PHOTO[mm[1]]){id=mm[1];break}
      }
      if(!id)continue;
      var im=document.createElement('img');
      im.className='xph';im.src=PHOTO[id];
      im.setAttribute('style','width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #f2c230;flex:0 0 auto');
      var host=els[k];
      while(host&&host!==c&&!(host.className&&String(host.className).indexOf('grow')>-1))host=host.parentElement;
      if(!host||host===c)host=c;
      im.setAttribute('style','float:right;margin:0 0 4px 10px;width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #f2c230');
      host.insertBefore(im,host.firstChild);
    }
  }catch(e){}
}
reg('xPhoto','صور المخدومين',function(){
  var ms=mem().slice().sort(function(a,b){return String(a.name||'').localeCompare(String(b.name||''))});
  var have=0;ms.forEach(function(m){if(PHOTO[m.id])have++});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:21px">صور المخدومين</div>'+
    '<div class="sub" style="color:#3a3320">'+N(have)+' من '+N(ms.length)+' عندهم صورة · محفوظة على الجهاز</div></div>';
  if(!ms.length)return h+empty('مفيش مخدومين لسه — استورد ملف المخدومين الأول.','','')+'<div style="height:120px"></div>';
  h+='<div class="card"><div class="sub">الصورة بتتصغر لـ٢٥٠ بكسل وتتحفظ في IndexedDB — مابتقلشش مساحة التطبيق.</div></div>';
  h+='<div class="card" style="padding:0">'+ms.map(function(m){
    return '<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid #eee">'+
      (PHOTO[m.id]?phImg(m.id,44):'<div style="width:44px;height:44px;border-radius:50%;background:#f5ecc9;display:flex;align-items:center;justify-content:center;font-size:20px;flex:0 0 auto">👤</div>')+
      '<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:15px">'+E(m.name)+'</div><div style="font-size:12px;color:#8a7a3a">'+E(gName(m.g))+'</div></div>'+
      '<button class="btn sec" style="padding:8px 10px;font-size:13px" onclick="XAM.phPick(\''+m.id+'\',1)">📷</button>'+
      '<button class="btn sec" style="padding:8px 10px;font-size:13px" onclick="XAM.phPick(\''+m.id+'\',0)">🖼️</button>'+
      (PHOTO[m.id]?'<button class="btn sec" style="padding:8px 10px;font-size:13px" onclick="XAM.phDel(\''+m.id+'\')">🗑️</button>':'')+
      '</div>';
  }).join('')+'</div><div style="height:120px"></div>';
  return h;
});
H.phPick=function(id,cam){
  var inp=document.createElement('input');inp.type='file';inp.accept='image/*';
  if(cam)inp.setAttribute('capture','environment');
  inp.style.display='none';document.body.appendChild(inp);
  inp.onchange=function(){
    var f=inp.files&&inp.files[0];
    if(!f){inp.remove();return}
    compressImg(f,function(d){
      inp.remove();
      if(!d){toast('الصورة مش مقروءة');return}
      pPut(id,d).then(function(){PHOTO[id]=d;toast('اتحفظت الصورة');draw('xPhoto');setTimeout(injectPhotos,80)}).catch(function(){toast('مش قادر أحفظ الصورة')});
    });
  };
  inp.click();
};
H.phDel=function(id){
  if(!confirm('تمسح صورة المخدوم دي؟'))return;
  pDel(id).then(function(){delete PHOTO[id];draw('xPhoto');toast('اتمسحت')}).catch(function(){toast('مش قادر')});
};

/* ================= فلتر شهور في أعياد الميلاد ================= */
var MONA=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var BDSEL=new Date().getMonth()+1;
function bdLayer(){
  try{
    var main=document.getElementById('main');if(!main)return;
    var ms=mem().filter(function(m){return /^\d{4}-\d{2}-\d{2}$/.test(String(m.birthday||''))});
    var bar='<div style="display:flex;gap:6px;overflow-x:auto;padding:4px 2px 10px">'+
      ['all'].concat([1,2,3,4,5,6,7,8,9,10,11,12]).map(function(m){
        var on=(m==='all'?BDSEL===0:BDSEL===m);
        return '<button onclick="XAM.bdSel(\''+m+'\')" style="flex:0 0 auto;padding:9px 14px;border-radius:18px;border:1.5px solid #d9c98a;font:bold 14px inherit;background:'+(on?'#f2c230':'#fffdf0')+';color:#222">'+(m==='all'?'كل الشهور':MONA[m-1])+'</button>';
      }).join('')+'</div>';
    var list=ms.filter(function(m){return BDSEL===0||(+m.birthday.slice(5,7))===BDSEL})
      .sort(function(a,b){return (+a.birthday.slice(8,10))-(+b.birthday.slice(8,10))});
    var rows=list.length?list.map(function(m){
      var d=+m.birthday.slice(8,10),mo=+m.birthday.slice(5,7);
      return '<div class="card row" style="display:flex;align-items:center;gap:10px">'+
        (PHOTO[m.id]?phImg(m.id,40):'')+
        '<div class="grow name" style="flex:1">'+E(m.name)+'</div>'+
        '<span class="badge g" style="background:#f2c230;color:#222;border-radius:12px;padding:4px 10px;font-weight:800;font-size:13px">'+N(d)+' '+MONA[mo-1]+'</span>'+
        (m.phone?'<a href="'+telLink(m.phone)+'" style="text-decoration:none;font-size:19px;padding:0 4px">📞</a>':'')+
        (m.phone?'<button onclick="XAM.bdWa(\''+m.id+'\')" style="background:none;border:0;font-size:19px;padding:0 4px">💬</button>':'')+
        '</div>';
    }).join(''):'<div class="empty" style="text-align:center;padding:26px;color:#8a7a3a">مفيش أعياد ميلاد في الشهر ده</div>';
    main.innerHTML=bar+'<div class="sub" style="margin-bottom:8px">'+(BDSEL===0?'كل الشهور':MONA[BDSEL-1])+' — '+N(list.length)+' مخدوم</div>'+rows;
    main.scrollTop=0;
  }catch(e){}
}
H.bdSel=function(m){BDSEL=(m==='all'?0:+m);bdLayer()};
H.bdWa=function(id){var m=mBy(id);if(!m)return;open(waLink(m.phone,'كل سنة وانت طيب يا '+m.name+'! 🎂 ربنا يبارك حياتك ويحفظك.'))};

/* ---------- تشغيل ---------- */
applyDark();
function boot(){
  try{addTile()}catch(e){}
  try{alertsTick()}catch(e){}
  try{pLoadAll().then(function(o){PHOTO=o||{};PHOK=1;injectPhotos()}).catch(function(){})}catch(e){}
}
var _go3=window.go;
if(typeof _go3==='function'){window.go=function(t){_go3.apply(this,arguments);setTimeout(function(){if(t==='bd')bdLayer();else injectPhotos()},70)}}
if(document.readyState==='complete'||document.readyState==='interactive')setTimeout(boot,900);
else document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,900)});
setTimeout(boot,2200);
setTimeout(boot,5000);
})();
