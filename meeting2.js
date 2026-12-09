/* منصة الاجتماع — طبقة إضافية جوه تطبيق الأنبا موسى (الأصفر).
   مفيش أي شاشة قديمة بتتغير: بس مربع جديد + شاشات جديدة جواه. */
(function(){
'use strict';
if(typeof go!=='function'||typeof render!=='function'||typeof vHome!=='function')return;
var V='طبعة ١ · ٩ ديسمبر';
var M={s:null,x:null,y:null,H:[]};
var LS='mtg.v1';
function LD(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function SV(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
function N(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function iso(d){var z=function(n){return String(n).padStart(2,'0')};return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
function dp(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2])}
var DAYN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dfmt(s){if(!s)return '';var d=dp(s);return DAYN[d.getDay()]+' '+N(d.getDate())+' '+MON[d.getMonth()]}
function nowISO(){return iso(new Date())}
function nextFri(){var n=new Date();n.setHours(0,0,0,0);var d=(5-n.getDay()+7)%7;n.setDate(n.getDate()+d);return iso(n)}

/* ---------- عدّاد ٤٣ ---------- */
var ST0='2026-11-25', EN0='2027-01-07';
function load(){var a=dp(ST0),b=dp(EN0),t=dp(nowISO());var tot=Math.round((b-a)/864e5),done=Math.round((t-a)/864e5);
  if(done<0)done=0;if(done>tot)done=tot;return {tot:tot,done:done,left:Math.max(0,tot-done),pct:Math.round(done/tot*100)}}

/* ---------- المحطات ---------- */
var STA=[
 {id:'s1',w:1,date:'2026-12-04',ic:'✈️',n:'وضع طيران',v:'فَادْخُلْ إِلَى مِخْدَعِكَ وَأَغْلِقْ بَابَكَ',vr:'مت ٦:٦',g:'',sm:'',q:[],gm:[],f:[]},
 {id:'s2',w:2,date:'2026-12-11',ic:'📶',n:'إشارة قوية',v:'لِيَكُنْ لِي كَقَوْلِكَ',vr:'لو ١:٣٨',g:'أبونا فلتاؤس',sm:'',q:[],gm:[],f:[]},
 {id:'s3',w:3,date:'2026-12-18',ic:'📡',n:'بث مباشر',v:'',vr:'',g:'',sm:'',q:[],gm:[],f:[]},
 {id:'s4',w:4,date:'2026-12-25',ic:'🔄',n:'إعادة ضبط المصنع',v:'',vr:'',g:'أبونا إيساك روؤف',sm:'',q:[],gm:[],f:[]},
 {id:'s5',w:5,date:'2027-01-01',ic:'🎁',n:'تم التحديث',v:'',vr:'',g:'',sm:'',q:[],gm:[],f:[]}
];
function sts(){var o=LD();if(!o.st43){o.st43=JSON.parse(JSON.stringify(STA));SV(o)}return o.st43}
function st1(id){return sts().filter(function(s){return s.id===id})[0]}
function stSave(id,fn){var o=LD();o.st43=sts().map(function(s){return s.id===id?fn(JSON.parse(JSON.stringify(s))):s});SV(o)}

/* ---------- خطة الجمعة ---------- */
var TPL=[
 {t:'6:00',n:'استقبال وتسجيل الحضور',w:'',m:10},
 {t:'6:10',n:'صلاة افتتاحية',w:'',m:5},
 {t:'6:15',n:'ترانيم الجمعة',w:'',m:10},
 {t:'6:25',n:'فقرة الألعاب والتحدي',w:'',m:10},
 {t:'6:40',n:'العظة',w:'',m:20},
 {t:'7:00',n:'أسئلة ومناقشة',w:'',m:10},
 {t:'7:10',n:'إعلانات وختام',w:'',m:10}
];
var REAL={'2026-12-11':[
 {t:'6:00',n:'ترانيم',w:'شكيم',m:20},
 {t:'6:20',n:'صلاة وتمجيد',w:'شكيم',m:20},
 {t:'6:40',n:'فقرة طقسية «ثيؤطوكس»',w:'أبرام ناصف',m:10},
 {t:'6:50',n:'تحفيظ ثيؤطوكسية الجمعة',w:'شكيم عاطف',m:10},
 {t:'7:00',n:'دراسة رسالة فيلبي',w:'بيشوي مهاود',m:10},
 {t:'7:10',n:'لعبة / تحدي',w:'حنا سمير',m:10},
 {t:'7:20',n:'العظة «إشارة قوية»',w:'أبونا فلتاؤس',m:30}
]};
function mk(list){return list.map(function(x){return {id:Math.random().toString(36).slice(2,9),t:x.t,n:x.n,w:x.w,m:x.m,f:[]}})}
function planFor(d){
  var o=LD();o.plans=o.plans||{};
  if(REAL[d]&&(!o.plans[d]||o.plans[d].tpl)){o.plans[d]={tpl:false,items:mk(REAL[d])};SV(o);return o.plans[d]}
  if(!o.plans[d]){o.plans[d]={tpl:true,items:mk(TPL)};SV(o)}
  return o.plans[d];
}
function planSave(d,p){var o=LD();o.plans=o.plans||{};o.plans[d]=p;SV(o)}
function me(){return LD().me||''}
function cp(t){try{navigator.clipboard.writeText(t);return 1}catch(e){}
  try{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();return 1}catch(e){return 0}}

/* ---------- أعضاء ومجموعات (من بيانات التطبيق نفسه) ---------- */
function mem(){return (S&&S.members)||[]}
function gname(m){return GN[m.g]||'بدون مجموعة'}
function gmem(id){return mem().filter(function(m){return (m.g||'')===id})}
function gpts(id){var s=0;gmem(id).forEach(function(m){s+=(+m.points||0)});return s}
function sess(d){return (S.sessions[d])||{}}
function attPct(id,d){var l=gmem(id);if(!l.length)return 0;var s=sess(d),p=0;l.forEach(function(m){if(s[m.id]==='p')p++});return Math.round(p/l.length*100)}
function setAtt(mid,d,on){S.sessions[d]=S.sessions[d]||{};if(on)S.sessions[d][mid]='p';else delete S.sessions[d][mid];save()}

/* ---------- عناصر الشكل ---------- */
function tag(t,bg){return '<span style="display:inline-block;background:'+(bg||'#f2c230')+';color:#111;border-radius:8px;padding:2px 8px;font-size:14px;font-weight:700">'+t+'</span>'}
function bar(p){return '<div style="height:10px;background:#e6dcc2;border-radius:6px;overflow:hidden;margin:8px 0"><i style="display:block;height:100%;width:'+p+'%;background:#f2c230"></i></div>'}
function btn(l,fn,sec){return '<button class="btn'+(sec?' sec':'')+'" style="padding:9px 12px;font-size:16px" onclick="'+fn+'">'+l+'</button>'}
function row(inner){return '<div class="card"><div class="row">'+inner+'</div></div>'}

/* ---------- الشاشة الرئيسية للمنصة ---------- */
function hub(){
  var l=load(),cs=sts().filter(function(s){return s.date>=nowISO()})[0]||sts()[4],nf=nextFri();
  var h='<div class="card" style="background:#f2c230">'+
    '<div class="name" style="font-size:22px">سلسلة ٤٣ ⏳</div>'+
    '<div style="font-size:34px;font-weight:800;line-height:1.1">'+N(l.left)+' يوم</div>'+
    '<div class="sub" style="color:#3a3320">٤٣ يوم ممكن يغيروا حاجة فيك</div>'+
    '<div style="height:12px;background:#ffffff80;border-radius:8px;overflow:hidden;margin-top:10px"><i style="display:block;height:100%;width:'+l.pct+'%;background:#1c1c1c"></i></div>'+
    '<div class="sub" style="color:#3a3320;margin-top:6px">'+N(l.done)+' من '+N(l.tot)+' يوم · '+N(l.pct)+'٪</div></div>';
  h+='<div class="card"><div class="name">الجمعة الجاية · '+dfmt(nf)+'</div>'+
    '<div style="font-size:22px;font-weight:800;margin:4px 0">'+cs.ic+' '+E(cs.n)+'</div>'+
    '<div class="sub">٦ مساءً · كنيسة السيدة العذراء مريم</div>'+
    '<div class="row" style="margin-top:8px">'+btn('خطة الجمعة',"MTG.o('plan','"+nf+"')")+'</div></div>';
  var T=[['plan','🗓️','خطة الجمعة'],['st','🚉','محطات ٤٣'],['grp','👥','المجموعات'],['card','🎟️','الكارت والحضور']];
  h+='<div class="tiles" style="margin-top:4px">'+T.map(function(x){
    return '<button class="tile" onclick="MTG.o(\''+x[0]+'\')"><div class="emo" style="font-size:64px">'+x[1]+'</div><span>'+x[2]+'</span></button>';
  }).join('')+'</div>';
  h+='<div class="sub" style="text-align:center;padding:10px">'+V+'</div>';
  return h;
}

/* ---------- خطة الجمعة ---------- */
function planView(){
  var d=M.x||nextFri(),p=planFor(d),mine=M.y==='mine',myname=me();
  var it=p.items.slice();
  if(mine&&myname)it=it.filter(function(i){return (i.w||'').indexOf(myname)>=0});
  var tot=0;it.forEach(function(i){tot+=(+i.m||0)});
  var h='<div class="card"><div class="row">'+btn('‹',"MTG.shift(-7)",1)+
    '<div class="grow" style="text-align:center"><b>'+dfmt(d)+'</b><div class="sub">'+E((sts().filter(function(s){return s.date===d})[0]||{}).n||'')+'</div></div>'+
    btn('›',"MTG.shift(7)",1)+'</div></div>';
  h+='<div class="gbar"><button class="gchip'+(mine?'':' on')+'" onclick="MTG.mine(0)">الخطة كاملة</button>'+
     '<button class="gchip'+(mine?' on':'')+'" onclick="MTG.mine(1)">فقراتي'+(myname?' · '+E(myname):'')+'</button></div>';
  if(p.tpl)h+='<div class="sub" style="text-align:center;margin:6px 0">قالب مبدئي — عدّل الفقرات والمسؤولين</div>';
  h+=it.map(function(i){var idx=p.items.indexOf(i);
    return '<div class="card" onclick="MTG.seg(\''+d+'\','+idx+')"><div class="row"><div class="grow">'+
      '<div class="name">'+E(i.n)+'</div><div class="sub">'+(i.w?'مسؤول: '+E(i.w):'مفيش مسؤول')+' · '+N(i.m||0)+' دقيقة'+(i.f&&i.f.length?' · 📎 '+N(i.f.length):'')+'</div></div>'+
      '<div style="font-size:20px;font-weight:800">'+E(i.t)+'</div></div></div>';
  }).join('');
  h+='<div class="card"><div class="row"><div class="grow"><div class="name">إجمالي الوقت</div><div class="sub">'+N(tot)+' دقيقة</div></div></div>'+
     '<div class="row" style="margin-top:8px">'+btn('+ فقرة',"MTG.addSeg('"+d+"')")+btn('📋 نسخ للجروب',"MTG.copy('"+d+"')",1)+'</div></div>';
  return h;
}
function segView(){
  var d=M.x,i=M.y,p=planFor(d),s=p.items[i];
  if(!s)return planView();
  var h='<div class="card"><div class="name">'+E(s.n)+'</div><div class="sub">'+E(s.t)+' · '+N(s.m||0)+' دقيقة</div></div>';
  h+='<div class="card"><div class="row">'+btn('اسم الفقرة',"MTG.segf('n')",1)+btn('المسؤول',"MTG.segf('w')",1)+'</div>'+
     '<div class="row" style="margin-top:8px">'+btn('التوقيت',"MTG.segf('t')",1)+btn('المدة',"MTG.segf('m')",1)+'</div></div>';
  h+='<div class="card"><div class="name">📎 ملفات الفقرة</div>'+((s.f||[]).map(function(f,j){
      return '<div class="row" style="padding:6px 0"><div class="grow"><b>'+E(f.n)+'</b><div class="sub" style="word-break:break-all">'+E(f.u)+'</div></div>'+
        '<a class="btn sec" style="padding:8px 10px;font-size:15px;text-decoration:none" href="'+E(f.u)+'" target="_blank" rel="noopener">فتح</a>'+
        '<button class="btn" style="padding:8px 10px;font-size:15px;background:#c0392b;color:#fff" onclick="MTG.delF('+j+')">حذف</button></div>';
    }).join('')||'<div class="sub">مفيش ملفات</div>')+
    '<div class="row" style="margin-top:8px">'+btn('+ ملف/لينك',"MTG.addF()",1)+'</div></div>';
  h+='<div class="card"><div class="row">'+btn('⬆️ فوق',"MTG.mv(-1)",1)+btn('⬇️ تحت',"MTG.mv(1)",1)+
     '<button class="btn" style="background:#c0392b;color:#fff;padding:9px 12px;font-size:16px" onclick="MTG.delSeg()">حذف</button></div></div>';
  return h;
}

/* ---------- المحطات ---------- */
function stList(){
  var t=nowISO();
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">محطات ٤٣</div><div class="sub" style="color:#3a3320">٥ محطات من صوم الميلاد للعيد</div></div>';
  h+=sts().slice().sort(function(a,b){return a.date<b.date?-1:1}).map(function(s){
    return '<div class="card" onclick="MTG.stx(\''+s.id+'\')"><div class="row"><div style="font-size:34px">'+s.ic+'</div>'+
      '<div class="grow"><div class="name">'+E(s.n)+'</div><div class="sub">محطة '+N(s.w)+' · '+dfmt(s.date)+(s.g?' · '+E(s.g):'')+'</div></div>'+
      (s.date<t?'<div class="sub">خلصت</div>':'<div class="sub">الجاية</div>')+'</div></div>';
  }).join('');
  return h;
}
function stView(){
  var s=st1(M.x);if(!s)return stList();
  var h='<div class="card" style="background:#f2c230"><div class="sub" style="color:#3a3320">محطة '+N(s.w)+' · '+dfmt(s.date)+'</div>'+
    '<div class="name" style="font-size:24px">'+s.ic+' '+E(s.n)+'</div>'+(s.g?'<div class="sub" style="color:#3a3320">ضيف: '+E(s.g)+'</div>':'')+'</div>';
  h+='<div class="card"><div class="name">📜 آية المحطة</div><div style="font-size:20px;line-height:1.9;margin:6px 0">'+(s.v?E(s.v):'<span class="sub">لسه مفيش آية</span>')+'</div>'+
     (s.vr?'<b>'+E(s.vr)+'</b>':'')+'<div class="row" style="margin-top:8px">'+btn('تعديل',"MTG.stf('v')",1)+'</div></div>';
  h+='<div class="card"><div class="name">🎤 العظة</div>'+
     (s.sm?'<div class="row" style="padding:6px 0"><div class="grow sub" style="word-break:break-all">'+E(s.sm)+'</div><a class="btn sec" style="padding:8px 10px;font-size:15px;text-decoration:none" href="'+E(s.sm)+'" target="_blank">فتح</a></div>':'<div class="sub">مفيش ملف عظة</div>')+
     '<div class="row" style="margin-top:8px">'+btn('إضافة/تغيير لينك',"MTG.stf('sm')",1)+'</div></div>';
  h+='<div class="card"><div class="name">❓ أسئلة المحطة</div>'+((s.q||[]).map(function(q,j){
      return '<div class="row" style="padding:5px 0"><div class="grow">'+E(q.q)+'</div><button class="btn" style="padding:6px 10px;font-size:14px;background:#c0392b;color:#fff" onclick="MTG.delQ('+j+')">حذف</button></div>';
    }).join('')||'<div class="sub">مفيش أسئلة</div>')+'<div class="row" style="margin-top:8px">'+btn('+ سؤال',"MTG.addQ()",1)+'</div></div>';
  h+='<div class="card"><div class="name">🎲 ألعاب المحطة</div>'+((s.gm||[]).map(function(g,j){
      return '<div class="row" style="padding:5px 0"><div class="grow">'+E(g)+'</div><button class="btn" style="padding:6px 10px;font-size:14px;background:#c0392b;color:#fff" onclick="MTG.delG('+j+')">حذف</button></div>';
    }).join('')||'<div class="sub">مفيش ألعاب</div>')+'<div class="row" style="margin-top:8px">'+btn('+ لعبة',"MTG.addG()",1)+'</div></div>';
  h+='<div class="card"><div class="name">📎 ملفات المحطة</div>'+((s.f||[]).map(function(f,j){
      return '<div class="row" style="padding:6px 0"><div class="grow"><b>'+E(f.n)+'</b><div class="sub" style="word-break:break-all">'+E(f.u)+'</div></div>'+
        '<a class="btn sec" style="padding:8px 10px;font-size:15px;text-decoration:none" href="'+E(f.u)+'" target="_blank">فتح</a>'+
        '<button class="btn" style="padding:8px 10px;font-size:15px;background:#c0392b;color:#fff" onclick="MTG.stDelF('+j+')">حذف</button></div>';
    }).join('')||'<div class="sub">مفيش ملفات</div>')+'<div class="row" style="margin-top:8px">'+btn('+ ملف/لينك',"MTG.stAddF()",1)+'</div></div>';
  return h;
}

/* ---------- المجموعات ---------- */
function grpList(){
  var d=nextFri();
  var r=GROUPS.map(function(g){return {id:g[0],n:g[1],p:gpts(g[0]),c:gmem(g[0]).length,a:attPct(g[0],d)}})
    .sort(function(a,b){return b.p-a.p});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">ترتيب المجموعات</div>'+
    '<div class="sub" style="color:#3a3320">بالنقاط · حضور '+dfmt(d)+'</div></div>';
  h+=r.map(function(g,i){
    return '<div class="card" onclick="MTG.grpx(\''+g.id+'\')"><div class="row">'+
      '<div style="font-size:26px;width:38px;text-align:center">'+(i===0?'🥇':i===1?'🥈':i===2?'🥉':String(i+1))+'</div>'+
      '<div class="grow"><div class="name">'+E(g.n)+'</div><div class="sub">'+N(g.c)+' مخدوم · حضور '+N(g.a)+'٪</div></div>'+
      '<div>'+tag(N(g.p)+' نقطة')+'</div></div></div>';
  }).join('');
  return h;
}
function grpView(){
  var id=M.x,g=GROUPS.filter(function(x){return x[0]===id})[0];if(!g)return grpList();
  var l=gmem(id),d=nextFri(),t=nowISO();
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:24px">'+E(g[1])+'</div>'+
    '<div class="sub" style="color:#3a3320">'+N(gpts(id))+' نقطة · '+N(l.length)+' مخدوم · حضور '+N(attPct(id,d))+'٪</div></div>';
  h+=l.length?l.map(function(m){
    var on=sess(t)[m.id]==='p';
    return '<div class="card"><div class="row"><div class="grow"><div class="name">'+E(m.name)+'</div>'+
      '<div class="sub">'+(m.phone?'📞 '+E(m.phone):'')+' · '+N(m.points||0)+' نقطة</div></div>'+
      tag(N(m.points||0))+'</div>'+
      '<div class="row" style="margin-top:8px">'+
      '<button class="btn sec" style="padding:8px 10px;font-size:15px" onclick="MTG.pt2(\''+m.id+'\',5)">+٥</button>'+
      '<button class="btn sec" style="padding:8px 10px;font-size:15px" onclick="MTG.pt2(\''+m.id+'\',-5)">-٥</button>'+
      '<button class="btn" style="padding:8px 10px;font-size:15px" onclick="MTG.card(\''+m.id+'\')">🎟️ الكارت</button>'+
      '<button class="btn" style="padding:8px 10px;font-size:15px;background:'+(on?'#2e7d32':'#1c1c1c')+'" onclick="MTG.tg(\''+m.id+'\',\''+t+'\')">'+(on?'حاضر ✓':'غايب')+'</button>'+
      '</div></div>';
  }).join(''):'<div class="card"><div class="sub">مفيش مخدومين في المجموعة. ضيفهم من «مخدوم جديد» أو من «توزيع المجموعات».</div></div>';
  return h;
}

/* ---------- الكارت والحضور ---------- */
function codeOf(m){
  var o=LD();o.codes=o.codes||{};
  if(!o.codes[m.id]){
    var used={};Object.keys(o.codes).forEach(function(k){used[o.codes[k]]=1});
    var c;do{c=String(Math.floor(1000+Math.random()*9000))}while(used[c]);
    o.codes[m.id]=c;SV(o);
  }
  return o.codes[m.id];
}
function qrSvg(t){
  try{if(typeof qrcode!=='function')return '';var q=qrcode(0,'M');q.addData(t);q.make();
    return q.createSvgTag({cellSize:5,margin:2,scalable:true})}catch(e){return ''}
}
function cardList(){
  var l=mem().slice().sort(function(a,b){return (a.name||'').localeCompare(b.name||'')});
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">كارت المخدوم</div>'+
    '<div class="sub" style="color:#3a3320">'+N(l.length)+' مخدوم · كود وQR وتسجيل حضور</div></div>';
  h+='<div class="row" style="margin-bottom:10px">'+btn('✅ حضور الجمعة',"MTG.att()")+btn('📷 مسح QR',"MTG.scan()",1)+'</div>';
  h+=l.length?l.map(function(m){
    return '<div class="card" onclick="MTG.card(\''+m.id+'\')"><div class="row"><div style="font-size:28px">🎟️</div>'+
      '<div class="grow"><div class="name">'+E(m.name)+'</div><div class="sub">'+E(gname(m))+(m.code?' · كود '+N(codeOf(m)):'')+'</div></div></div></div>';
  }).join(''):'<div class="card"><div class="sub">ضيف مخدومين من «مخدوم جديد» الأول.</div></div>';
  return h;
}
function cardView(){
  var m=mem().filter(function(x){return x.id===M.x})[0];if(!m)return cardList();
  var c=codeOf(m),t=nowISO(),on=sess(t)[m.id]==='p';
  var h='<div class="card" style="text-align:center">'+
    '<div class="sub">اجتماع القوي الأنبا موسى الأسود · ثانوي وشباب</div>'+
    '<div class="name" style="font-size:28px;margin:6px 0 2px">'+E(m.name)+'</div>'+
    '<div class="sub">'+E(gname(m))+'</div>'+
    '<div style="max-width:240px;margin:14px auto;background:#fff;padding:8px;border-radius:14px;border:1px solid #ddd">'+qrSvg('AM|'+c)+'</div>'+
    '<div style="font-size:30px;font-weight:800;letter-spacing:6px">'+N(c)+'</div><div class="sub">كود المخدوم</div></div>';
  h+='<div class="card"><div class="row"><div class="grow"><div class="name">حضور النهاردة</div><div class="sub">'+dfmt(t)+'</div></div>'+
     '<button class="btn" style="background:'+(on?'#2e7d32':'#1c1c1c')+'" onclick="MTG.tg(\''+m.id+'\',\''+t+'\')">'+(on?'حاضر ✓':'تسجيل حضور')+'</button></div>'+
     '<div class="row" style="margin-top:8px">'+btn('نسخ الكود',"MTG.copyCode('"+c+"')",1)+'</div></div>';
  return h;
}
function attView(){
  var d=M.x||nowISO(),l=mem(),ss=sess(d);
  var p=l.filter(function(m){return ss[m.id]==='p'}).length;
  var h='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">حضور '+dfmt(d)+'</div>'+
    '<div style="font-size:30px;font-weight:800">'+N(p)+' من '+N(l.length)+'</div></div>';
  h+='<div class="card"><div class="name">تسجيل بكود</div><div class="row" style="margin-top:6px">'+
     '<input id="cd" inputmode="numeric" placeholder="كود المخدوم" style="flex:1">'+btn('سجّل',"MTG.codeGo()")+'</div>'+
     '<div class="row" style="margin-top:8px">'+btn('📷 مسح QR',"MTG.scan()",1)+btn('‹ الجمعة اللي فاتت',"MTG.attDay(-7)",1)+'</div></div>';
  GROUPS.forEach(function(g){
    var ms=gmem(g[0]);if(!ms.length)return;
    h+='<div class="card"><div class="name">'+E(g[1])+' <span class="sub">'+N(ms.filter(function(m){return ss[m.id]==='p'}).length)+'/'+N(ms.length)+'</span></div>'+
      ms.map(function(m){
        var on=ss[m.id]==='p';
        return '<div class="row" style="padding:6px 0"><div class="grow">'+E(m.name)+'</div>'+
          '<button class="btn" style="padding:7px 12px;font-size:15px;background:'+(on?'#2e7d32':'#1c1c1c')+'" onclick="MTG.tg(\''+m.id+'\',\''+d+'\')">'+(on?'حاضر':'غايب')+'</button></div>';
      }).join('')+'</div>';
  });
  var noG=l.filter(function(m){return !GN[m.g]});
  if(noG.length){
    h+='<div class="card"><div class="name">بدون مجموعة</div>'+noG.map(function(m){
      var on=ss[m.id]==='p';
      return '<div class="row" style="padding:6px 0"><div class="grow">'+E(m.name)+'</div>'+
        '<button class="btn" style="padding:7px 12px;font-size:15px;background:'+(on?'#2e7d32':'#1c1c1c')+'" onclick="MTG.tg(\''+m.id+'\',\''+d+'\')">'+(on?'حاضر':'غايب')+'</button></div>';
    }).join('')+'</div>';
  }
  return h;
}
function scan(){
  if(!('BarcodeDetector' in window)){alert('المتصفح ده مش بيدعم قراءة QR. استخدم الكود بالأرقام.');return}
  var o=document.createElement('div');
  o.id='ovl';o.setAttribute('style','position:fixed;inset:0;background:#000;z-index:9999;display:flex;flex-direction:column');
  o.innerHTML='<div style="color:#fff;padding:12px;text-align:center;font-size:18px">وجّه الكاميرا على كارت المخدوم</div>'+
    '<video id="vv" playsinline muted style="flex:1;width:100%;object-fit:cover"></video>'+
    '<button class="btn" style="margin:12px" onclick="MTG.scanStop()">إلغاء</button>';
  document.body.appendChild(o);
  var det=new BarcodeDetector({formats:['qr_code']});
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}}).then(function(st){
    window.__st=st;var v=document.getElementById('vv');v.srcObject=st;v.play();var stop=false;
    function tick(){if(stop)return;det.detect(v).then(function(r){
      if(r&&r.length){stop=true;hit(r[0].rawValue||'');return}setTimeout(tick,400)
    }).catch(function(){setTimeout(tick,600)})}
    v.onloadeddata=function(){tick()};
  }).catch(function(){alert('مش قادر أفتح الكاميرا. اكتب الكود بالأرقام.');scanStop()});
}
function scanStop(){try{window.__st.getTracks().forEach(function(t){t.stop()})}catch(e){}
  var o=document.getElementById('ovl');if(o)o.remove()}
function hit(txt){
  var c=String(txt).replace(/^AM\|/,'').trim(),o=LD();
  var id=Object.keys(o.codes||{}).filter(function(k){return String(o.codes[k])===c})[0];
  scanStop();
  if(!id){alert('الكود ده مش لمخدوم عندك');return}
  var d=(M.s==='att')?(M.x||nowISO()):nowISO();
  setAtt(id,d,true);
  var m=mem().filter(function(x){return x.id===id})[0];
  alert('✅ تم تسجيل حضور '+(m?m.name:''));
  render();
}

/* ---------- التوجيه ---------- */
var TIT={plan:'خطة الجمعة',st:'محطات ٤٣',grp:'المجموعات',card:'الكارت والحضور',att:'الحضور'};
function body(){
  switch(M.s){
    case 'plan':return planView();
    case 'seg':return segView();
    case 'st':return stList();
    case 'stx':return stView();
    case 'grp':return grpList();
    case 'grpx':return grpView();
    case 'card':return cardList();
    case 'mcard':return cardView();
    case 'att':return attView();
    default:return hub();
  }
}
function title(){return TIT[M.s]||'منصة الاجتماع'}
function open(s,x,y){M.H.push({s:M.s,x:M.x,y:M.y});M.s=s;M.x=x==null?null:x;M.y=y==null?null:y;render();$('#main').scrollTop=0}
function backOne(){
  if(!M.H.length){M.s=null;M.x=null;M.y=null;render();return}
  var h=M.H.pop();M.s=h.s;M.x=h.x;M.y=h.y;render();
}

/* ---------- الواجهة العامة ---------- */
window.MTG={
  o:function(s,x){open(s,x)},
  back:function(){backOne()},
  hd:function(){if(M.s)backOne();else go('home')},
  shift:function(k){var d=dp(M.x||nextFri());d.setDate(d.getDate()+k);M.x=iso(d);render()},
  mine:function(f){M.y=f?'mine':null;render()},
  seg:function(d,i){open('seg',d,i)},
  segf:function(f){
    var d=M.x,i=M.y,p=planFor(d),it=p.items[i];if(!it)return;
    var lab=f==='n'?'اسم الفقرة':f==='w'?'اسم المسؤول':f==='t'?'التوقيت (مثال 6:30)':'المدة بالدقايق';
    var v=prompt(lab,f==='m'?String(it.m||0):(it[f]||''));if(v==null)return;
    it[f]=(f==='m')?(+v||0):v.trim();planSave(d,p);render();
  },
  addSeg:function(d){var p=planFor(d);p.tpl=false;p.items.push({id:Math.random().toString(36).slice(2,9),t:'',n:'فقرة جديدة',w:'',m:10,f:[]});planSave(d,p);render()},
  delSeg:function(){var d=M.x,i=M.y,p=planFor(d);if(!confirm('حذف الفقرة: '+p.items[i].n+'؟'))return;
    p.items.splice(i,1);planSave(d,p);M.H.pop();M.s='plan';M.y=null;render()},
  mv:function(k){var d=M.x,i=M.y,p=planFor(d),j=i+k;if(j<0||j>=p.items.length)return;
    var t=p.items[i];p.items[i]=p.items[j];p.items[j]=t;planSave(d,p);M.y=j;render()},
  addF:function(){var n=prompt('اسم الملف');if(!n)return;var u=prompt('اللينك');if(!u)return;
    var d=M.x,i=M.y,p=planFor(d);p.items[i].f=p.items[i].f||[];p.items[i].f.push({n:n.trim(),u:u.trim()});planSave(d,p);render()},
  delF:function(j){var d=M.x,i=M.y,p=planFor(d);p.items[i].f.splice(j,1);planSave(d,p);render()},
  copy:function(d){
    var p=planFor(d),st=sts().filter(function(s){return s.date===d})[0];
    var t='🗓️ خطة اجتماع الجمعة '+dfmt(d)+(st?'\n📶 '+st.n:'')+'\n\n',tot=0;
    p.items.forEach(function(i){t+='⏰ '+i.t+' — '+i.n+(i.w?' (مسؤول: '+i.w+')':'')+' · '+i.m+' دقيقة\n';tot+=(+i.m||0)});
    t+='\n⏳ الإجمالي: '+tot+' دقيقة';
    alert(cp(t)?'تم نسخ الخطة، الصقها في جروب الخدام':'مش قادر أنسخ');
  },
  stx:function(id){open('stx',id)},
  stf:function(f){
    var s=st1(M.x);if(!s)return;
    var lab=f==='v'?'نص الآية':f==='vr'?'مرجع الآية':f==='sm'?'لينك ملف العظة':'اسم الضيف';
    var v=prompt(lab,s[f]||'');if(v==null)return;
    stSave(s.id,function(x){x[f]=v.trim();return x});render();
  },
  addQ:function(){var q=prompt('السؤال');if(!q)return;stSave(M.x,function(x){x.q=x.q||[];x.q.push({q:q.trim()});return x});render()},
  delQ:function(j){stSave(M.x,function(x){x.q.splice(j,1);return x});render()},
  addG:function(){var g=prompt('اسم اللعبة أو التحدي');if(!g)return;stSave(M.x,function(x){x.gm=x.gm||[];x.gm.push(g.trim());return x});render()},
  delG:function(j){stSave(M.x,function(x){x.gm.splice(j,1);return x});render()},
  stAddF:function(){var n=prompt('اسم الملف');if(!n)return;var u=prompt('اللينك');if(!u)return;
    stSave(M.x,function(x){x.f=x.f||[];x.f.push({n:n.trim(),u:u.trim()});return x});render()},
  stDelF:function(j){stSave(M.x,function(x){x.f.splice(j,1);return x});render()},
  grpx:function(id){open('grpx',id)},
  pt2:function(id,k){var m=mem().filter(function(x){return x.id===id})[0];if(!m)return;
    m.points=(+m.points||0)+k;save();render()},
  tg:function(id,d){d=d||((M.s==='att')?(M.x||nowISO()):nowISO());
    setAtt(id,d,sess(d)[id]!=='p');render()},
  card:function(id){open('mcard',id)},
  copyCode:function(c){alert(cp(String(c))?'تم نسخ الكود':'مش قادر أنسخ')},
  att:function(){open('att',nowISO())},
  attDay:function(k){var d=new Date();d.setDate(d.getDate()+k);M.x=iso(d);render()},
  codeGo:function(){
    var el=document.getElementById('cd');if(!el)return;
    var c=String(el.value||'').replace(/\D/g,'');if(!c)return;
    var o=LD(),id=Object.keys(o.codes||{}).filter(function(k){return String(o.codes[k])===c})[0];
    if(!id){alert('مفيش مخدوم بالكود ده');return}
    var d=M.x||nowISO();setAtt(id,d,true);el.value='';
    var m=mem().filter(function(x){return x.id===id})[0];
    alert('✅ '+(m?m.name:''));render();
  },
  scan:scan,scanStop:scanStop
};

/* ---------- ربط المربع والتنقل ---------- */
try{
  var _vHome=vHome;
  vHome=function(){
    _vHome();
    var t=document.querySelector('.tiles');
    if(t&&!document.getElementById('mtgtile')){
      t.insertAdjacentHTML('beforeend','<button class="tile" id="mtgtile" onclick="go(\'mtg\')"><div class="emo" style="font-size:70px">🗓️</div><span>منصة الاجتماع</span></button>');
    }
  };
  var _render=render;
  render=function(){
    if(tab==='mtg'){
      var back=M.s?'<button class="ib" style="font-size:26px;font-weight:800" onclick="MTG.hd()">↩</button>':HOME;
      $('#hd').innerHTML='<span class="ib"></span><div class="t">'+E(title())+'</div>'+back;
      $('#nav').innerHTML='';
      $('#main').innerHTML=body();
      return;
    }
    _render();
  };
  var _go=go;
  go=function(t){M.s=null;M.x=null;M.y=null;M.H=[];_go(t)};
  try{
    if(!GN.df){GROUPS.push(['df','دبلومات فنية']);GN.df='دبلومات فنية';GL['دبلومات فنية']='df'}
    var SEED=[{"name": "استيفن جرجس", "g": "s1", "points": 20, "birthday": "", "phone": "01127635368", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "etPXwdlaLErdKQl9oFac"}, {"name": "بشاي اسامة بشري موسي", "g": "s1", "points": 10, "birthday": "2011-09-16", "phone": "01272854917", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "3JTI7cnugDi7tKfaQW0P"}, {"name": "بولا حسني صدقي", "g": "s1", "points": 30, "birthday": "2009-10-12", "phone": "01069381447", "parent": "01069381447", "addr": "منطقة الزينة", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "DJFV4RuKHEmomCeCd3G1"}, {"name": "بولا مبروك فرحات", "g": "s1", "points": 30, "birthday": "2011-10-01", "phone": "01202788469", "parent": "", "addr": "د.علاء", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "A8NyOG8A0BUlvOxiC4h1"}, {"name": "بيشوي فرج الله فرج بشري", "g": "s1", "points": 30, "birthday": "2009-09-12", "phone": "01283204270", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "CyQQ7GKdWR6pD3yUvZgT"}, {"name": "جورج صيام فوز", "g": "s1", "points": 20, "birthday": "", "phone": "", "parent": "01158206725", "addr": "", "email": "", "father": "", "notes": "", "qr": "zsqaoI0z63yuTaiKywJe"}, {"name": "سيف ابراهيم", "g": "s1", "points": 20, "birthday": "", "phone": "01228099202", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "Ou8BBTIkALc0mHIfJpPu"}, {"name": "شارلي عبدالملاك", "g": "s1", "points": 10, "birthday": "2011-04-14", "phone": "01143697416", "parent": "", "addr": "", "email": "", "father": "ابونا هيرمينا", "notes": "", "qr": "04I6jhT5Qkjzh8zeQSfr"}, {"name": "فانا ابراهيم", "g": "s1", "points": 20, "birthday": "2011-06-01", "phone": "01033298076", "parent": "", "addr": "منطقة أ. يوسف بعقوب", "email": "", "father": "ابونا نوفير", "notes": "", "qr": "is62gGlhvnPTTMjV1A1l"}, {"name": "فيلوباتير بيمن", "g": "s1", "points": 10, "birthday": "", "phone": "01144904507", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "DhLcPfkcAd2gcbf0JIJj"}, {"name": "كيرلس ابراهيم مشرقي", "g": "s1", "points": 30, "birthday": "2011-01-13", "phone": "01106242770", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "lH03LmzmxJNRNzgWvOho"}, {"name": "كيرلس بهاء", "g": "s1", "points": 10, "birthday": "", "phone": "01128486991", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "gp61rNelaNPzpZBj9ObX"}, {"name": "كيرلس سامي مندوه حليم", "g": "s1", "points": 10, "birthday": "2010-10-21", "phone": "01200252919", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "mSdHrrkkLlWjn90IxBef"}, {"name": "كيرلس ملاك", "g": "s1", "points": 10, "birthday": "", "phone": "", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "ESgbHeNZIQyR0UDC4FXm"}, {"name": "كيرلس هلال عبدالله ذكي", "g": "s1", "points": 10, "birthday": "2006-07-09", "phone": "01008709544", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "e3O8KbMaOPDN2yV7eu3o"}, {"name": "كيروس مدحت عايد ذكري", "g": "s1", "points": 30, "birthday": "2009-10-03", "phone": "0110948755", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "Hidd5VUB4twTjVxWrVNR"}, {"name": "مايكل شمعون ونس", "g": "s1", "points": 30, "birthday": "2010-11-03", "phone": "01060126538", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "yUbd5AvGMw45b5zFW3w0"}, {"name": "مينا أيمن", "g": "s1", "points": 30, "birthday": "2011-09-22", "phone": "01280910466", "parent": "", "addr": "", "email": "", "father": "ابونا هيرمينا", "notes": "", "qr": "VWpe0syBtpefUiAGeocp"}, {"name": "اريانوس ناجح", "g": "s2", "points": 10, "birthday": "", "phone": "01123845060", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "RChXokniXtvaUqGOZF2q"}, {"name": "امجد اسامة", "g": "s2", "points": 0, "birthday": "2010-03-01", "phone": "", "parent": "01127198298", "addr": "", "email": "", "father": "", "notes": "", "qr": "qBppJxUcUCy0YmBYgd7v"}, {"name": "انطونيوس وجيه", "g": "s2", "points": 10, "birthday": "", "phone": "01212763877", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "oYMoLhkQgPVJn3dh26sn"}, {"name": "بموا هاني ناجح ثابت", "g": "s2", "points": 20, "birthday": "2010-02-05", "phone": "", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "Sceqqn7SUjiWCVmvAZeJ"}, {"name": "بولا هاني ناجح ثابت", "g": "s2", "points": 30, "birthday": "2010-02-05", "phone": "01277446979", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "ngDZnU6LLFNRyCAdnQcb"}, {"name": "بيمن بدري", "g": "s2", "points": 20, "birthday": "2009-10-09", "phone": "01221317501", "parent": "", "addr": "", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "5sEOMkrkyqC3aapGK3uR"}, {"name": "بيمن بدري يعقوب شحاته", "g": "s2", "points": 30, "birthday": "2009-10-09", "phone": "01221317501", "parent": "01221317501", "addr": "منطقة د.علاء", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "Jt0YIaVm304qXYYduzc1"}, {"name": "جاستين مينا", "g": "s2", "points": 0, "birthday": "2010-06-10", "phone": "01032399821", "parent": "", "addr": "منطقة مارمرقس", "email": "", "father": "", "notes": "", "qr": "MzmkOJV9TUdr5sX5KJoZ"}, {"name": "روماني جرجس اميل", "g": "s2", "points": 30, "birthday": "2010-08-08", "phone": "01101857954", "parent": "", "addr": "غرب البلد", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "VDwGSRe0NJjqakO4yCc6"}, {"name": "روماني عيد", "g": "s2", "points": 0, "birthday": "2008-10-07", "phone": "01122979785", "parent": "", "addr": "", "email": "", "father": "ابونا افرايم عادل", "notes": "", "qr": "L8gDabXJJg1RpeNS4W9W"}, {"name": "رويس باشندي", "g": "s2", "points": 30, "birthday": "2006-04-16", "phone": "01553459743", "parent": "01278026288", "addr": "", "email": "royce4992@gmail.com", "father": "ابونا تيموثاوس", "notes": "", "qr": "dNSoIW6pMNkwj4polonL"}, {"name": "كيرلس اسامة", "g": "s2", "points": 20, "birthday": "", "phone": "01102325402", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "2dc1OideIs2oTB9UJTeg"}, {"name": "كيرلس اسامة غبريال فرح", "g": "s2", "points": 20, "birthday": "2009-10-03", "phone": "01225723705", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "xLVk7peT1JqmNpLUpu5q"}, {"name": "كيرلس اسامه", "g": "s2", "points": 0, "birthday": "", "phone": "01017622848", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "WRSfMvZTnDQEtDNTMLRO"}, {"name": "كيرلس بهاء مكرم", "g": "s2", "points": 10, "birthday": "", "phone": "01128487991", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "tiiOac3DZuAte2XS5JiO"}, {"name": "كيرلس روؤف", "g": "s2", "points": 30, "birthday": "2010-08-23", "phone": "01154046733", "parent": "", "addr": "", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "qGeOwXUrCENmV3DktpKo"}, {"name": "مينا يعقوب", "g": "s2", "points": 20, "birthday": "", "phone": "01275202834", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "uRyj9gtgCg4SQPIdUpVW"}, {"name": "ابانوب ابراهيم", "g": "s3", "points": 10, "birthday": "", "phone": "01018817201", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "tojbSAYJ8vBb1CBtD9I4"}, {"name": "ابانوب بطرس صبحي", "g": "s3", "points": 20, "birthday": "2009-06-07", "phone": "01066034870", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "FzgIqOMG78qMtZeWsUtL"}, {"name": "ابراهيم سيد يوسف فهيم", "g": "s3", "points": 20, "birthday": "2009-08-15", "phone": "01031389627", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "4vMXzdlq9AkybnxnfVn3"}, {"name": "اريانوس القمص يوليوس", "g": "s3", "points": 20, "birthday": "2009-02-26", "phone": "01141003783", "parent": "01016569929", "addr": "منطقة أ.يوسف يعقوب", "email": "", "father": "ابونا إنيانوس", "notes": "", "qr": "ilj61lVw7Ioy4eXBjEGV"}, {"name": "انطونيوس غطاس", "g": "s3", "points": 20, "birthday": "2009-08-16", "phone": "01227885237", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "6yaWQ9XbSW5Eta123yVw"}, {"name": "رامز راضي", "g": "s3", "points": 30, "birthday": "2009-01-15", "phone": "01153074879", "parent": "", "addr": "", "email": "", "father": "ابونا بموا", "notes": "", "qr": "WJnHoAgXIwMRzwPMZCOB"}, {"name": "روماني جرجس حنس", "g": "s3", "points": 30, "birthday": "2008-11-03", "phone": "01105519826", "parent": "01036708572", "addr": "", "email": "", "father": "ابونا هيرمينا", "notes": "", "qr": "HCzxqrro3z4d5xOuMkL7"}, {"name": "فادي حربي توما فريد", "g": "s3", "points": 30, "birthday": "2008-12-17", "phone": "01065293786", "parent": "", "addr": "مدرسة الطليعة", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "CDLlbJ4QVVkqLxC0Ujim"}, {"name": "كيرلس سامح", "g": "s3", "points": 10, "birthday": "", "phone": "01278239898", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "Atg4jbPkFMA0iBLq2kgk"}, {"name": "كيرلس وائل", "g": "s3", "points": 20, "birthday": "", "phone": "", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "81ZKb7guaDveJNjSwk5M"}, {"name": "ملاك حنا", "g": "s3", "points": 30, "birthday": "2008-11-18", "phone": "01286917094", "parent": "", "addr": "د. رابح", "email": "", "father": "", "notes": "", "qr": "7cWRljJYBwR7K9CUT13A"}, {"name": "ميخائيل حنس ثروت", "g": "s3", "points": 10, "birthday": "2008-06-10", "phone": "01158646716", "parent": "01158646716", "addr": "كنيسة الانبا يحنس", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "nKOeqXiQVV4mOthcBTVY"}, {"name": "فيلوباتير توفيق راشد", "g": "c1", "points": 10, "birthday": "2008-02-14", "phone": "01017223987", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "LAZAeIuEJNPlb9RC6HUz"}, {"name": "كيرلس روماني", "g": "c1", "points": 10, "birthday": "2008-08-03", "phone": "01129965778", "parent": "", "addr": "", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "VgTsxm1UZiEtCyaHwZ2n"}, {"name": "أنطونيوس راضي معزوز", "g": "c2", "points": 10, "birthday": "", "phone": "01144847250", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "DIFUjMIX9Vs8ycAuBHck"}, {"name": "بيشوي جرجس", "g": "c2", "points": 10, "birthday": "", "phone": "01126568741", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "RAh8rC3hOxHJMCsSIzau"}, {"name": "فرج بشري", "g": "c2", "points": 10, "birthday": "2008-02-21", "phone": "01033581754", "parent": "", "addr": "الصليبة", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "J2rd6SzLMxqzQCbYMmzn"}, {"name": "كيرلس القس هيرمينا", "g": "c2", "points": 10, "birthday": "2007-08-20", "phone": "01098923624", "parent": "", "addr": "أ. مدين", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "F2EBUhf4ir9Pmbo79fBe"}, {"name": "كيرلس مكاري شحات جرجس", "g": "c2", "points": 10, "birthday": "2007-10-31", "phone": "01159570945", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "opuODYEBaRfbpBBqLdwy"}, {"name": "توماس ظريف", "g": "c3", "points": 0, "birthday": "2006-10-23", "phone": "01129956450", "parent": "", "addr": "منطقة كوم ماريا", "email": "", "father": "", "notes": "", "qr": "vuOchSaKCRoYi298jWNM"}, {"name": "بيشوي باسم", "g": "c3", "points": 0, "birthday": "2006-03-01", "phone": "01065271735", "parent": "", "addr": "", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "0DdVmmAJNwP3hviPiIWo"}, {"name": "حنا مصري لابان", "g": "c3", "points": 0, "birthday": "2004-06-01", "phone": "01223129398", "parent": "01066986201", "addr": "د.ايهاب", "email": "", "father": "ابونا هيرمينا", "notes": "", "qr": "p0KekQdOENjT8GbmPCdC"}, {"name": "كيرلس عماد جرجس", "g": "c3", "points": 0, "birthday": "2005-11-05", "phone": "01113813373", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "va0zEtRFqaeN4ITvkHg6"}, {"name": "أنطونيوس لطيف", "g": "c4", "points": 30, "birthday": "2005-11-01", "phone": "01122538444", "parent": "", "addr": "منطقة الشحايتة", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "MA9HtJnU8qVBNYNijfAM"}, {"name": "ابانوب خيري يعقوب خله", "g": "c4", "points": 10, "birthday": "2005-10-01", "phone": "01017530629", "parent": "", "addr": "مدرسة السلام", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "Jk3y7daLGlv5r1oJNvtP"}, {"name": "ابانوب سعداوي فرحات", "g": "c4", "points": 30, "birthday": "2005-05-13", "phone": "01033557614", "parent": "", "addr": "منطقة د.علاء", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "LtFLAsPtkEULEWnxglCw"}, {"name": "اريانوس ناصف لبان حنا", "g": "c4", "points": 30, "birthday": "2006-03-23", "phone": "01145917642", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "cCO1ptGbq4nVo0EfoZcC"}, {"name": "بيتر فادي لكسان", "g": "c4", "points": 20, "birthday": "", "phone": "", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "g4WwsNpWkV2T4wsyny6p"}, {"name": "بيشوي بولس توفيق", "g": "c4", "points": 30, "birthday": "2005-12-01", "phone": "01112165210", "parent": "01096496025", "addr": "الخضرية", "email": "beshoybolestawfik@gmail.com", "father": "ابونا تيموثاوس", "notes": "", "qr": "8jzPrtruvRlCDPxouJe9"}, {"name": "ابرام سامي يوسف", "g": "df", "points": 20, "birthday": "2001-07-15", "phone": "01127859171", "parent": "01286163848", "addr": "قبلي القنطرة", "email": "", "father": "ابونا بموا", "notes": "", "qr": "X0EzlnutYQcUqTguHN76"}, {"name": "ابرام فرج", "g": "df", "points": 10, "birthday": "2005-07-01", "phone": "01224122591", "parent": "01006832760", "addr": "", "email": "", "father": "ابونا تيموثاوس", "notes": "تيم", "qr": "AAX8nu9CVUP6yOxIgBxw"}, {"name": "استيفن بهجت عزمي", "g": "df", "points": 10, "birthday": "2006-08-08", "phone": "01006405776", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "3GwdaoAxixP7GV5SQnf9"}, {"name": "بطرس مدين", "g": "df", "points": 30, "birthday": "2003-06-20", "phone": "01008558284", "parent": "", "addr": "أ.مدين", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "SMWjBv2xouMqkNgXoTJg"}, {"name": "بيشوي منصور", "g": "df", "points": 20, "birthday": "", "phone": "01126017569", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "lbRvwiTQo1wNYToOvJYH"}, {"name": "بيمن سيد", "g": "df", "points": 10, "birthday": "", "phone": "01110080328", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "jw5pSEUE8Db5SmS8BVGR"}, {"name": "روماني أيمن عاطف", "g": "df", "points": 30, "birthday": "2006-11-15", "phone": "01030265421", "parent": "", "addr": "", "email": "", "father": "ابونا فلتاوس", "notes": "", "qr": "4rEX68ifnHCaMsIS4vMd"}, {"name": "كيرلس عواد عرفان", "g": "df", "points": 20, "birthday": "2007-10-01", "phone": "01124066015", "parent": "", "addr": "غرب البلد", "email": "", "father": "ابونا بموا", "notes": "", "qr": "WBD76YjnJ5mpmkpnvZtM"}, {"name": "كيرلس وجيه صدقي", "g": "df", "points": 20, "birthday": "2003-10-26", "phone": "01158619306", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "TsTwrbADmzYxttYfFi7f"}, {"name": "مينا بحر", "g": "df", "points": 0, "birthday": "2002-03-03", "phone": "01116417425", "parent": "01282400106", "addr": "منطقة العمدة", "email": "", "father": "ابونا تيموثاوس", "notes": "", "qr": "mf9IbifnKiEo34eojNnw"}, {"name": "مينا مايكل", "g": "df", "points": 10, "birthday": "2006-10-21", "phone": "01147335925", "parent": "", "addr": "", "email": "", "father": "ابونا فلتاؤس", "notes": "", "qr": "XbYwA3tzEeBpkSCBtkgQ"}, {"name": "ابانوب بولس", "g": "gc", "points": 10, "birthday": "", "phone": "01112165160", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "eH3QP7xXtpbql5tyI09Q"}, {"name": "مينا ياسر", "g": "gc", "points": 10, "birthday": "", "phone": "01009462550", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "R6yZquwINMnUQMTWw96c"}, {"name": "ابانوب ابراهيم", "g": "s3", "points": 10, "birthday": "", "phone": "01118817021", "parent": "", "addr": "", "email": "", "father": "", "notes": "", "qr": "AYQ4cDDFlUR9C1imSq5Z"}];
    try{
      var NMAP={s1:'أولى ثانوي',s2:'ثاني ثانوي',s3:'ثالث ثانوي',c1:'أولى جامعي',c2:'ثاني جامعي',c3:'ثالث جامعي',c4:'رابع جامعي',df:'دبلومات فنية',gc:'خريجين كليات'};
      GROUPS.forEach(function(g){if(NMAP[g[0]]){g[1]=NMAP[g[0]];GN[g[0]]=NMAP[g[0]]}});
      Object.keys(NMAP).forEach(function(k){GL[NMAP[k]]=k});
    }catch(e){}
    function seedApply(force){
      var add=0;
      SEED.forEach(function(r){
        var nm=r.name;
        if(!force&&(S.members||[]).some(function(m){return (m.name||'').trim()===nm}))return;
        S.members.push({id:uid(),name:r.name,phone:r.phone||'',parent:r.parent||'',birthday:r.birthday||'',notes:r.notes||'',father:r.father||'',addr:r.addr||'',points:+r.points||0,g:r.g||'',email:r.email||'',qr:r.qr||''});
        add++;
      });
      if(add){save()}
      return add;
    }
    MTG.seed=function(){var n=seedApply();try{render()}catch(e){}alert('اتضاف '+N(n)+' مخدوم');};
    var _grpList=grpList;
    grpList=function(){return _grpList()+'<div style="padding:12px 4px"><button class="btn sec block" onclick="MTG.seed()">🔄 دمج قايمة المخدومين ('+N(SEED.length)+')</button></div><div style="height:110px"></div>'};
    function bootSeed(){try{if(!(S.members||[]).length){seedApply(1);render()}}catch(e){}}
    if(document.readyState==='complete'){setTimeout(bootSeed,200)}else{window.addEventListener('load',function(){setTimeout(bootSeed,200)})}
    setTimeout(bootSeed,1500);
  }catch(e){}

  /* ---- قايمة المخدومين: تعديل/حذف + تراجع ---- */
  try{
    vMemList=function(){
      var list=msorted().filter(function(m){return m.name.includes(q)});
      var html=list.map(function(m){
        var sub=(gOf(m)?'<b>'+GN[gOf(m)]+'</b> · ':'')+(esc(best(m))||'بدون رقم')+
          (m.birthday?' · 🎂 '+num(m.birthday.split('-').reverse().join('/')):'')+
          (m.points?' · ⭐ '+num(m.points):'')+(m.father?' · '+esc(m.father):'');
        return '<div class="card" style="padding:12px"><div class="row"><div class="grow" onclick="MTG.edit(\''+m.id+'\')" style="cursor:pointer">'+
          '<div class="name">'+esc(m.name)+'</div><div class="sub">'+sub+'</div></div></div>'+
          '<div class="row" style="margin-top:10px;gap:8px">'+
          '<button class="btn sec" style="flex:1;padding:13px;font-size:17px;font-weight:800" onclick="MTG.edit(\''+m.id+'\')">✏️ تعديل</button>'+
          '<button class="btn red" style="flex:1;padding:13px;font-size:17px;font-weight:800" onclick="MTG.del(\''+m.id+'\')">🗑 حذف</button>'+
          '</div></div>';
      }).join('');
      $('#mlist').innerHTML=html||'<div class="empty">'+(S.members.length?'لا نتائج':'اضغط + لإضافة مخدوم')+'</div>';
    };
    MTG.edit=function(id){
      var m=(S.members||[]).filter(function(x){return x.id===id})[0]||{name:'',phone:'',parent:'',birthday:'',notes:'',father:'',addr:'',points:0,email:'',qr:''};
      sheet('<h3>'+(id?'بيانات المخدوم':'مخدوم جديد')+'</h3>'+
        '<label>الاسم</label><input id="f_name" value="'+esc(m.name)+'">'+
        '<label>السنة / المجموعة</label>'+gSel('f_g',gOf(m))+
        '<label>رقم التليفون</label><input id="f_phone" type="tel" value="'+esc(m.phone)+'">'+
        '<label>رقم ولي الأمر</label><input id="f_parent" type="tel" value="'+esc(m.parent)+'">'+
        '<label>تاريخ الميلاد</label><input id="f_bd" type="date" value="'+esc(m.birthday)+'">'+
        '<label>أب الاعتراف</label><input id="f_father" value="'+esc(m.father)+'">'+
        '<label>العنوان</label><input id="f_addr" value="'+esc(m.addr)+'">'+
        '<label>الإيميل</label><input id="f_email" type="email" value="'+esc(m.email||'')+'">'+
        '<label>كود QR</label><input id="f_qr" value="'+esc(m.qr||'')+'">'+
        '<label>النقاط</label><input id="f_pts" type="number" inputmode="numeric" value="'+(m.points||0)+'">'+
        '<label>ملاحظات</label><textarea id="f_notes">'+esc(m.notes)+'</textarea>'+
        '<button class="btn block" style="padding:15px;font-size:18px" onclick="MTG.save(\''+(id||'')+'\')">💾 حفظ</button>'+
        (id?'<button class="btn sec block" onclick="sendCard(\''+id+'\')">📲 إرسال كارت المخدوم</button>':'')+
        (id?'<button class="btn red block" style="padding:15px;font-size:18px" onclick="MTG.del(\''+id+'\')">🗑 حذف المخدوم</button>':'')+
        '<button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.save=function(id){
      var name=$('#f_name').value.trim(); if(!name){toast('اكتب الاسم');return}
      var o={name:name,phone:$('#f_phone').value.trim(),parent:$('#f_parent').value.trim(),birthday:$('#f_bd').value,
        notes:$('#f_notes').value.trim(),father:$('#f_father').value.trim(),addr:$('#f_addr').value.trim(),
        email:$('#f_email').value.trim(),qr:$('#f_qr').value.trim(),points:parseInt($('#f_pts').value)||0};
      var gv=$('#f_g').value;
      if(id){var mm=S.members.filter(function(x){return x.id===id})[0];Object.assign(mm,o);if(gv)mm.g=gv;else delete mm.g}
      else{var nm=Object.assign({id:uid()},o);if(gv)nm.g=gv;S.members.push(nm)}
      save();closeSheet();render();toast('اتحفظ');
    };
    MTG.del=function(id){
      var m=(S.members||[]).filter(function(x){return x.id===id})[0]; if(!m)return;
      sheet('<h3>حذف '+esc(m.name)+'؟</h3><div class="sub">هيتمسح من القايمة وسجل الحضور والافتقاد. فيه تراجع بعد الحذف.</div>'+
        '<button class="btn red block" style="padding:15px;font-size:18px" onclick="MTG.del2(\''+id+'\')">أيوه احذف</button>'+
        '<button class="btn sec block" onclick="closeSheet()">لا</button>');
    };
    MTG.del2=function(id){
      var m=(S.members||[]).filter(function(x){return x.id===id})[0]; if(!m)return;
      var snap={m:JSON.parse(JSON.stringify(m)),att:{},follow:null};
      Object.keys(S.sessions||{}).forEach(function(d){if(S.sessions[d]&&S.sessions[d][id])snap.att[d]=S.sessions[d][id]});
      if(S.follow&&S.follow[id])snap.follow=JSON.parse(JSON.stringify(S.follow[id]));
      S.members=S.members.filter(function(x){return x.id!==id});
      Object.keys(S.sessions||{}).forEach(function(d){delete S.sessions[d][id]});
      if(S.follow)delete S.follow[id];
      save();closeSheet();render();
      var old=document.getElementById('undobar'); if(old)old.remove();
      var b=document.createElement('div'); b.id='undobar';
      b.style.cssText='position:fixed;bottom:104px;right:12px;left:12px;background:#2b2b2b;color:#fff;border-radius:14px;padding:12px 14px;display:flex;align-items:center;gap:10px;z-index:9999;font-size:16px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)';
      b.innerHTML='<div style="flex:1">اتمسح: '+esc(m.name)+'</div><button onclick="MTG.undo()" style="background:#f2c230;color:#111;border:0;border-radius:10px;padding:11px 16px;font-size:16px;font-weight:800">↩ تراجع</button>';
      document.body.appendChild(b);
      MTG.undo=function(){
        S.members.push(snap.m);
        Object.keys(snap.att).forEach(function(d){S.sessions[d]=S.sessions[d]||{};S.sessions[d][snap.m.id]=snap.att[d]});
        if(snap.follow){S.follow=S.follow||{};S.follow[snap.m.id]=snap.follow}
        save();render();var e=document.getElementById('undobar');if(e)e.remove();toast('رجعت القايمة زي ما كانت');
      };
      setTimeout(function(){var e=document.getElementById('undabar')||document.getElementById('undobar');if(e)e.remove()},12000);
    };
  }catch(e){}

  /* ================= دفعة ١: الحفظ · المسابقة · الافتقاد · المسؤولية · الدليل · آية الأسبوع · البحث ================= */
  try{
    function LDo(){return LD()}
    function save2(k,v){var o=LD();o[k]=v;SV(o)}
    function wkKey(d){var t=new Date(d.getTime());var day=(t.getDay()+6)%7;t.setDate(t.getDate()-day);return iso(t)}
    function hifzAll(){return LDo().hifz||{}}
    function hifzSet(w,id,on){var h=hifzAll();h[w]=h[w]||{};if(on)h[w][id]=1;else delete h[w][id];save2('hifz',h)}

    /* ---------- ١١ متابعة الحفظ ---------- */
    function hifzScr(){
      var w=wkKey(new Date()),h=hifzAll()[w]||{},ms=mem();
      var done=0;ms.forEach(function(m){if(h[m.id])done++});
      var pct=ms.length?Math.round(done/ms.length*100):0;
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">متابعة الحفظ · أسبوع '+N(1)+'</div>'+
        '<div class="sub" style="color:#3a3320">'+N(done)+' من '+N(ms.length)+' حفظوا هذا الأسبوع</div>'+bar(pct)+'</div>';
      h2+=GROUPS.filter(function(g){return gmem(g[0]).length}).map(function(g){
        var l=gmem(g[0]),d=0;l.forEach(function(m){if(h[m.id])d++});
        var p=l.length?Math.round(d/l.length*100):0;
        return '<div class="card"><div class="row"><div class="grow"><div class="name">'+E(g[1])+'</div><div class="sub">'+N(d)+' من '+N(l.length)+' · '+N(p)+'٪</div></div>'+tag(N(p)+'٪')+'</div>'+bar(p)+'</div>';
      }).join('');
      h2+='<div class="card"><div class="name">اللي حفظوا الأسبوع ده</div>'+
        ms.map(function(m){
          var on=!!h[m.id];
          return '<div class="row" style="padding:7px 0;border-bottom:1px solid #eee"><div class="grow"><div class="name" style="font-size:17px">'+E(m.name)+'</div><div class="sub">'+E(gname(m))+'</div></div>'+
            '<button class="btn'+(on?'':' sec')+'" style="padding:10px 16px;font-size:16px;font-weight:800" onclick="MTG.hifz(\''+m.id+'\')">'+(on?'✔ حفظ':'علّم حفظ')+'</button></div>';
        }).join('')+'</div><div style="height:110px"></div>';
      return h2;
    }
    MTG.hifz=function(id){var w=wkKey(new Date()),h=hifzAll()[w]||{};hifzSet(w,id,!h[id]);render()};

    /* ---------- ١٠ مسابقة الأسئلة ---------- */
    function quizScr(){
      var qs=LDo().quiz||[];
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">مسابقة الأسئلة</div><div class="sub" style="color:#3a3320">'+N(qs.length)+' سؤال · نقاط بتتضاف للمخدوم</div></div>';
      h2+='<button class="btn block" style="padding:15px;font-size:18px" onclick="MTG.qAdd()">➕ ضيف سؤال</button>';
      h2+=qs.length?'<button class="btn sec block" style="padding:15px;font-size:18px" onclick="MTG.qPlay(0)">▶️ ابدأ المسابقة</button>':
        '<div class="card"><div class="sub">مفيش أسئلة لسه. اضغط «ضيف سؤال» وتكتب السؤال والإجابة.</div></div>';
      h2+=qs.map(function(q,i){
        return '<div class="card"><div class="row"><div class="grow"><div class="name" style="font-size:17px">'+N(i+1)+'. '+E(q.q)+'</div><div class="sub">الإجابة: '+E(q.a)+'</div></div>'+
          '<button class="btn red" style="padding:8px 12px;font-size:15px" onclick="MTG.qDel('+i+')">حذف</button></div></div>';
      }).join('')+'<div style="height:110px"></div>';
      return h2;
    }
    MTG.qAdd=function(){
      sheet('<h3>سؤال جديد</h3><label>السؤال</label><input id="q_q"><label>الإجابة</label><input id="q_a">'+
        '<button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.qSave()">حفظ</button><button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.qSave=function(){
      var q=$('#q_q').value.trim(),a=$('#q_a').value.trim();
      if(!q){toast('اكتب السؤال');return}
      var o=LD();o.quiz=o.quiz||[];o.quiz.push({q:q,a:a});SV(o);closeSheet();render();toast('اتضاف');
    };
    MTG.qDel=function(i){var o=LD();o.quiz=(o.quiz||[]).filter(function(x,j){return j!==i});SV(o);render()};
    MTG.qPlay=function(i){
      var qs=LDo().quiz||[]; if(i>=qs.length){closeSheet();render();return}
      var q=qs[i];
      sheet('<h3>سؤال '+N(i+1)+' من '+N(qs.length)+'</h3><div class="card" style="background:#f2c230"><div class="name" style="font-size:20px;line-height:1.6">'+E(q.q)+'</div></div>'+
        '<button class="btn sec block" style="padding:14px;font-size:17px" onclick="MTG.qShow(\''+E(q.a).replace(/'/g,'')+'\','+i+')">👀 اظهر الإجابة</button>'+
        '<div class="sub" style="margin:12px 0 6px">مين جاوب صح؟ اضغط عليه وتاخد المجموعة نقطة</div>'+
        '<div style="max-height:40vh;overflow:auto">'+mem().map(function(m){
          return '<button class="btn sec block" style="margin-bottom:6px;padding:12px;font-size:16px;text-align:right" onclick="MTG.qAward(\''+m.id+'\','+(i+1)+')">'+E(m.name)+' · '+E(gname(m))+'</button>';
        }).join('')+'</div>'+
        '<button class="btn block" style="margin-top:10px" onclick="MTG.qPlay('+(i+1)+')">السؤال اللي بعده ⏭</button>');
    };
    MTG.qShow=function(a,i){toast('الإجابة: '+a);MTG.qPlay(i)};
    MTG.qAward=function(id,next){
      var m=mem().filter(function(x){return x.id===id})[0]; if(!m)return;
      m.points=(+m.points||0)+5; save();
      var o=LD();o.quizlog=o.quizlog||[];o.quizlog.push({d:nowISO(),id:id});SV(o);
      toast('+٥ لـ '+m.name); MTG.qPlay(next);
    };

    /* ---------- ١٣ الافتقاد ---------- */
    function lastDates(n){var ks=Object.keys(S.sessions||{}).sort().reverse();return ks.slice(0,n)}
    function fuScr(){
      var ds=lastDates(3);
      if(!ds.length)return '<div class="card"><div class="name">الافتقاد</div><div class="sub">لسه مفيش سجل حضور. سجّل حضور الجمعة الأول وبعدها هيظهرلك مين غاب.</div></div>';
      var absent=mem().filter(function(m){return ds.every(function(d){return (sess(d)[m.id]||'')!=='p'})});
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">مين غاب</div><div class="sub" style="color:#3a3320">غايب في آخر '+N(ds.length)+' اجتماعات · '+N(absent.length)+' مخدوم</div></div>';
      if(!absent.length)h2+='<div class="card"><div class="sub">🎉 مفيش حد غايب في آخر '+N(ds.length)+' اجتماعات</div></div>';
      h2+=absent.map(function(m){
        var msg='السلام عليكم '+m.name+'، افتقدناك في اجتماع الجمعة ووحشتنا. ربنا يباركك ونتشرف نشوفك الجمعة الجاية.';
        var wa=m.phone?('https://wa.me/2'+String(m.phone).replace(/^0/,'')+'?text='+encodeURIComponent(msg)):'';
        return '<div class="card"><div class="row"><div class="grow"><div class="name">'+E(m.name)+'</div><div class="sub">'+E(gname(m))+' · '+(m.phone?E(m.phone):'بدون رقم')+'</div></div></div>'+
          '<div class="row" style="margin-top:8px;gap:8px">'+
          (wa?'<a class="btn" style="flex:1;padding:12px;font-size:16px;text-align:center;text-decoration:none" href="'+wa+'" target="_blank">📲 رسالة واتساب</a>':'<div class="sub" style="flex:1">ضيف رقمه الأول</div>')+
          (m.phone?'<a class="btn sec" style="flex:1;padding:12px;font-size:16px;text-align:center;text-decoration:none" href="tel:'+E(m.phone)+'">📞 اتصل</a>':'')+
          '</div></div>';
      }).join('')+'<div style="height:110px"></div>';
      return h2;
    }

    /* ---------- ١٤ مين مسؤول عن مين ---------- */
    function respAll(){return LDo().resp||{}}
    function respScr(){
      var r=respAll();
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">مين مسؤول عن مين</div><div class="sub" style="color:#3a3320">حدد خادم لكل مخدوم وسجّل الزيارات والمكالمات</div></div>';
      h2+='<div class="card"><input id="resp_q" placeholder="🔍 بحث بالاسم" oninput="MTG.rq(this.value)" style="margin-bottom:0"></div>';
      h2+='<div id="rlist">'+respList('')+'</div><div style="height:110px"></div>';
      return h2;
    }
    MTG.rq=function(v){document.getElementById('rlist').innerHTML=respList(v)};
    function respList(q){
      var r=respAll();
      var list=mem().filter(function(m){return !q||m.name.indexOf(q)>=0});
      if(!list.length)return '<div class="card"><div class="sub">مفيش نتايج</div></div>';
      return list.map(function(m){
        var x=r[m.id]||{},log=x.log||[];
        return '<div class="card"><div class="row"><div class="grow"><div class="name">'+E(m.name)+'</div><div class="sub">'+E(gname(m))+' · المسؤول: '+(x.s?'<b>'+E(x.s)+'</b>':'<span style="color:#b00">مش محدد</span>')+(log.length?' · آخر زيارة: '+dfmt(log[log.length-1].d):'')+'</div></div></div>'+
          '<div class="row" style="margin-top:8px;gap:8px">'+
          '<button class="btn sec" style="flex:1;padding:12px;font-size:16px" onclick="MTG.rSet(\''+m.id+'\')">✏️ المسؤول</button>'+
          '<button class="btn sec" style="flex:1;padding:12px;font-size:16px" onclick="MTG.rLog(\''+m.id+'\')">📝 زيارة</button>'+
          (m.phone?'<a class="btn" style="flex:1;padding:12px;font-size:16px;text-align:center;text-decoration:none" href="tel:'+E(m.phone)+'">📞</a>':'')+
          '</div>'+(log.length?'<div class="sub" style="margin-top:6px">'+log.slice(-3).map(function(l){return dfmt(l.d)+(l.t?' · '+E(l.t):'')}).join('<br>')+'</div>':'')+'</div>';
      }).join('');
    }
    MTG.rSet=function(id){
      var m=mem().filter(function(x){return x.id===id})[0],x=respAll()[id]||{};
      sheet('<h3>المسؤول عن '+E(m.name)+'</h3><label>اسم الخادم المسؤول</label><input id="r_s" value="'+E(x.s||'')+'">'+
        '<button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.rSet2(\''+id+'\')">حفظ</button><button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.rSet2=function(id){
      var o=LD();o.resp=o.resp||{};o.resp[id]=o.resp[id]||{log:[]};o.resp[id].s=$('#r_s').value.trim();SV(o);closeSheet();render();toast('اتحفظ');
    };
    MTG.rLog=function(id){
      sheet('<h3>زيارة / مكالمة</h3><label>ملاحظة</label><input id="r_t" placeholder="اتصلت · زيارته في البيت ...">'+
        '<button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.rLog2(\''+id+'\')">سجّل النهاردة</button><button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.rLog2=function(id){
      var o=LD();o.resp=o.resp||{};o.resp[id]=o.resp[id]||{log:[]};o.resp[id].log=o.resp[id].log||[];
      o.resp[id].log.push({d:nowISO(),t:$('#r_t').value.trim()});SV(o);closeSheet();render();toast('اتسجل');
    };

    /* ---------- ١٦ دليل الخادم ---------- */
    function guideScr(){
      var parts=[
        ['إزاي تحضّر فقرة','١. اقرا نص الفقرة من الكتاب المقدس قبل الاجتماع بيومين.<br>٢. حدد هدف واحد بس للفقرة: إيه اللي عايز المخدوم يخرج بيه؟<br>٣. حضّر ٣ أسئلة مفتوحة تبدأ بـ«ليه» و«إزاي».<br>٤. جهّز مثال من حياة الشاب، مش من الكتب.<br>٥. اختار آية واحدة تتقال في الآخر.<br>٦. جهّز نشاط قصير لو الوقت طال.<br>٧. اسأل نفسك: هل الفقرة ١٥ دقيقة فعلًا؟'],
        ['إزاي تفتقد','١. ابدأ باللي غاب ٣ مرات ورا بعض.<br>٢. اتصل قبل ما تبعت رسالة.<br>٣. كلمة قصيرة: «وحشتنا» مش «ليه غبت».<br>٤. سجّل المكالمة في التطبيق في نفس اليوم.<br>٥. لو مش بيرد، بلّغ المسؤول عن المجموعة.<br>٦. الزيارة مرة كل شهر على الأقل لكل غايب.']
      ];
      return parts.map(function(p){
        return '<div class="card"><div class="name" style="font-size:20px">'+p[0]+'</div><div class="sub" style="line-height:2;font-size:16px">'+p[1]+'</div></div>';
      }).join('')+'<div class="card"><div class="name" style="font-size:18px">ملاحظة</div><div class="sub">الدليل ده نص عام مكتوب للتطبيق. لو عندكم دليل خدمة رسمي ابعته ونستبدله بيه.</div></div><div style="height:110px"></div>';
    }

    /* ---------- ٤٠ البحث السريع ---------- */
    function searchScr(){
      return '<div class="card"><input id="sq" placeholder="🔍 ابحث في المخدومين والمحطات وخطة الجمعة والأسئلة" oninput="MTG.search(this.value)" style="margin-bottom:0"></div><div id="sres"><div class="card"><div class="sub">اكتب أي حاجة للبحث</div></div></div><div style="height:110px"></div>';
    }
    MTG.search=function(q){
      q=(q||'').trim(); var out=[];
      if(q){
        mem().filter(function(m){return m.name.indexOf(q)>=0||(m.phone||'').indexOf(q)>=0||(m.father||'').indexOf(q)>=0}).slice(0,12).forEach(function(m){
          out.push({t:'مخدوم',n:m.name,s:gname(m)+(m.phone?' · '+m.phone:''),fn:"MTG.edit('"+m.id+"')"});
        });
        STA.filter(function(s){return (s.n||'').indexOf(q)>=0||(s.t||'').indexOf(q)>=0}).slice(0,8).forEach(function(s){
          out.push({t:'محطة',n:s.n,s:s.t||'',fn:"MTG.o('stx','"+s.id+"')"});
        });
        (planFor(nextFri()).items||[]).filter(function(i){return (i.t||'').indexOf(q)>=0||(i.w||'').indexOf(q)>=0}).forEach(function(i){
          out.push({t:'فقرة الجمعة',n:i.t,s:i.w||'',fn:"MTG.o('plan')"});
        });
        (LDo().quiz||[]).filter(function(x){return (x.q||'').indexOf(q)>=0||(x.a||'').indexOf(q)>=0}).slice(0,8).forEach(function(x){
          out.push({t:'سؤال',n:x.q,s:'الإجابة: '+x.a,fn:"MTG.o('quiz')"});
        });
      }
      document.getElementById('sres').innerHTML=out.length?out.map(function(r){
        return '<div class="card" onclick="'+r.fn+'"><div class="row"><div class="grow"><div class="name" style="font-size:17px">'+E(r.n)+'</div><div class="sub">'+r.t+(r.s?' · '+E(r.s):'')+'</div></div><span style="font-size:22px;color:#9aa6b5">‹</span></div></div>';
      }).join(''):'<div class="card"><div class="sub">'+(q?'مفيش نتايج':'اكتب أي حاجة للبحث')+'</div></div>';
    };

    /* ---------- ٣٦ آية الأسبوع ---------- */
    MTG.verseEdit=function(){
      var v=LDo().verse||{};
      sheet('<h3>آية الأسبوع</h3><label>الآية</label><textarea id="v_t" style="min-height:90px">'+E(v.text||'')+'</textarea>'+
        '<label>المرجع (مثلًا: مزمور ٢٣:١)</label><input id="v_r" value="'+E(v.ref||'')+'">'+
        '<button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.verseSave()">حفظ</button><button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.verseSave=function(){
      var t=$('#v_t').value.trim(),r=$('#v_r').value.trim();
      var o=LD();o.verse={text:t,ref:r};SV(o);closeSheet();try{vHome()}catch(e){}toast('اتحفظت');
    };

    /* ---- ربط الشاشات ---- */
    TIT.quiz='مسابقة الأسئلة'; TIT.hifz='متابعة الحفظ'; TIT.fu2='الافتقاد'; TIT.resp='مين مسؤول عن مين'; TIT.guide='دليل الخادم'; TIT.search='بحث سريع';
    var _bodyB1=body;
    body=function(){
      switch(M.s){
        case 'quiz':return quizScr();
        case 'hifz':return hifzScr();
        case 'fu2':return fuScr();
        case 'resp':return respScr();
        case 'guide':return guideScr();
        case 'search':return searchScr();
      }
      return _bodyB1();
    };
    var _hubB1=hub;
    hub=function(){
      var h=_hubB1();
      var X=[['hifz','📖','متابعة الحفظ'],['quiz','❓','مسابقة الأسئلة'],['fu2','📞','الافتقاد'],['resp','🤝','مسؤول عن مين'],['guide','📘','دليل الخادم'],['search','🔎','بحث سريع']];
      var extra='<div class="tiles" style="margin-top:4px">'+X.map(function(x){
        return '<button class="tile" onclick="MTG.o(\''+x[0]+'\')"><div class="emo" style="font-size:64px">'+x[1]+'</div><span>'+x[2]+'</span></button>';
      }).join('')+'</div>';
      var mark='<div class="sub" style="text-align:center;padding:10px">';
      return h.indexOf(mark)>-1?h.replace(mark, extra+mark):h+extra;
    };
    var _vHomeB1=vHome;
    vHome=function(){
      _vHomeB1();
      try{
        var m=$('#main'); if(!m||document.getElementById('vcard'))return;
        var v=LDo().verse||{};
        var c='<div class="card" id="vcard" style="margin:8px 0">'+
          (v.text?'<div class="sub" style="color:#8a7a3a">آية الأسبوع</div><div class="name" style="font-size:19px;line-height:1.8">'+E(v.text)+'</div>'+(v.ref?'<div class="sub">'+E(v.ref)+'</div>':'')+
            '<button class="btn sec block" style="margin-top:8px" onclick="MTG.verseEdit()">✏️ تعديل الآية</button>'
          :'<div class="sub">مفيش آية للأسبوع ده</div><button class="btn sec block" style="margin-top:8px" onclick="MTG.verseEdit()">➕ ضيف آية الأسبوع</button>')+'</div>';
        var t=m.querySelector('.tiles');
        if(t)t.insertAdjacentHTML('beforebegin',c); else m.insertAdjacentHTML('afterbegin',c);
      }catch(e){}
    };
  }catch(e){}
  /* ================= ترانيم وألحان ================= */
  try{
    var STITLES=["أجمل خدام", "الهنا عظيم", "الرب قريب", "إلى متى", "باب السماء مفتوح", "بالأحضان الأبوية", "هارمي كل اتكالي عليك", "فرحان بيك", "كل يوم تحت صليبك", "ما أحلى ساعة الصلاة", "متعولش الهم", "مش ممكن يرتاح قلبك", "وفيما أظنه لا يستجيب", "سامحني يا سيدي", "من الأعماق", "يا سائح للقاء يسوع", "حيث قادني", "يا صاحب الحنان", "أيها الفخاري"];

    function idb(cb){try{var r=indexedDB.open('mtg-songs',1);r.onupgradeneeded=function(){r.result.createObjectStore('a')};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}catch(e){cb(null)}}
    function idbPut(k,blob,cb){idb(function(db){if(!db)return cb&&cb(false);try{var tx=db.transaction('a','readwrite');tx.objectStore('a').put(blob,k);tx.oncomplete=function(){cb&&cb(true)};tx.onerror=function(){cb&&cb(false)}}catch(e){cb&&cb(false)}})}
    function idbGet(k,cb){idb(function(db){if(!db)return cb(null);try{var tx=db.transaction('a','readonly'),rq=tx.objectStore('a').get(k);rq.onsuccess=function(){cb(rq.result||null)};rq.onerror=function(){cb(null)}}catch(e){cb(null)}})}
    var HYMNS=[{"t": "أجمل خدام", "m": "evening-fall-piano", "s": [["قرار", ["أجمل خُدام", "ياما خلوا خُطاة", "يرجعوا مع ربنا متصالحين", "دايماً يا كنيستي", "ولاَّدة ومليانة يا غالية", "برعاة صالحين"]], ["مقطع 1", ["أبونا بيشوي كامل ده عظيم", "وأبونا ميخائيل إبراهيم", "حُب ورعاية خِدمة وتعليم", "ورعاة كتير كده زيهم"]], ["مقطع 2", ["حبيب جرجس خادم الإنجيل", "آفا كيرلس صلاة صبح وليل", "والبابا شنودة مالوهشي مثيل", "آباءنا شاكرين فضلُهم"]], ["مقطع 3", ["رعاة خدموا المسيح", "سهروا بصحيح", "على القطيع", "وعملوا كتير عشان", "مفيش خروف واحد يضيع", "وفتحوا حُضنهم", "من قبل بابهم للجميع"]], ["مقطع 4", ["رعاة علشان راحتنا", "حبوا يبقوا تعبانين", "تعب مش بس يوم", "ولا شُهور لكن سنين", "رعاة ليهم مكانة", "ف قلبنا ومِتكرَّمين"]], ["مقطع 1", ["أبونا بيشوي كامل ده عظيم", "وأبونا ميخائيل إبراهيم", "حُب ورعاية خِدمة وتعليم", "ورعاة كتير كده زيهم"]], ["مقطع 2", ["حبيب جرجس خادم الإنجيل", "آفا كيرلس صلاة صبح وليل", "والبابا شنودة مالوهشي مثيل", "آباءنا شاكرين فضلُهم"]], ["مقطع 5", ["رعاة كتير قوي", "أسماءهم إحنا ماقُلناهاش", "خدمتهم في الخفاء", "لكن مابتروحشي ببلاش", "دي لو كوباية ميه", "ربنا مابينساهاش"]], ["مقطع 6", ["رعاة خدموا ببلاش", "إنجيل معاش سيرة تدوم", "ولا خدموا نفسهم", "ولا كانوا عثرة لناس في يوم", "هانحيا بالإيمان", "إللي عاشوه", "ومن الموت نقوم"]], ["مقطع 1", ["أبونا بيشوي كامل ده عظيم", "وأبونا ميخائيل إبراهيم", "حُب ورعاية خِدمة وتعليم", "ورعاة كتير كده زيهم"]], ["مقطع 2", ["حبيب جرجس خادم الإنجيل", "آفا كيرلس صلاة صبح وليل", "والبابا شنودة مالوهشي مثيل", "آباءنا شاكرين فضلُهم"]], ["قرار", ["أجمل خُدام", "ياما خلوا خُطاة", "يرجعوا مع ربنا متصالحين", "دايماً يا كنيستي", "ولاَّدة ومليانة يا غالية", "برعاة صالحين"]]]}, {"t": "الهنا عظيم", "m": "bittersweet", "s": [["مقطع 1", ["إلهنا عظيم إلهنا أمين", "وحافظ عهده سنين وسنين", "بيطعم شعبه في بريَّة", "ويطلق أسرى ومسبيين", "إله دانيآل ورب داود", "بنؤمن إنه ما زال موجود", "ينجِّي عبيدُه حسب وعدُه", "من سيف جُليات وجُبّ أُسود"]], ["قرار", ["يا إلهنا الصالح شكرًا ليك", "مهما بنشكر مش ها نوفِّيك", "دي مراحمك جيل ورا جيل", "وأمانتك ثابتة وما بتزول", "أعمالك تشهد لك وتقول", "يا رب ما لكش مثيل"]], ["مقطع 2", ["في قلب السجن ووسط الضيق", "بتيجي بقوة يا أوفى صديق", "وإن وقف البحر قصاد شعبك", "تِشُقّه وتِعمل مِنُّه طريق", "ما في أبواب ولا أسوار", "أمامك تِقوى يا جبَّار", "وإن اضطهدوا في مرة ولادك", "نشوفك وسط أتون النار"]], ["مقطع 3", ["إله آبائنا وأجدادنا", "عهودك لينا ولولادنا", "يا فادي من الحفرة حياتنا", "وواعدنا للسما ها تاخدنا", "بنعلن إن إيماننا فيك", "وإن يوم أنكرنا وصاح الدِّيك", "بنظرة حُبّ تدوِّبنا", "ونرجع تاني بتوبة إليك"]]]}, {"t": "الرب قريب", "m": "dreamer", "s": [["قرار", ["الرَبُّ قَرِيبٌ لِمَنْ يَدْعُوهْ", "لَيْسَ بَعِيدًا كَمَا زَعَمُوْا", "لَيْسَ غَرِيبًا عَنْ كُلِّ مَا قَاسُوهْ", "فَهُوَ الذِيْ دَعَا جَمِيعَ المُتْعَبِيْن", "لِيُرِيْحَهُمْ مِنْ حِمْلٍ ثَقِيلْ", "لِيَمْسَح دَمْعَةً عَنْ كُلِّ قَلْبٍ حَزِيْن"]], ["مقطع 1", ["أوَ لَمْ يَعِيشَ هَارِبَاً", "أمَا تَأَلَّمَ مُجَرَّبَاً", "أوَ لَمْ يَقُومَ وَاهِبَاً لَنَا الحَيَاةْ", "كَانَ مُحِبَّ العَشَّارِينْ", "مُلَازِمَاً لِصَيَّادِينْ", "سَاتِرَاً لِخَاطِئِينْ", "مِثْلِيْ أَنَا"]], ["مقطع 2", ["كَانَ يُجَاوِبُ سَائِلَاً", "والخَيْرَ يَصْنَعُ جَائِلَاً", "وَذَاقَ المَوْتَ حَامِلَاً خِزْيَ الخُطَاهْ", "وَأَمَامَ قَبْرٍ بَاكِيَاً", "فِيْ لَيْلَةِ مَوْتِهِ جَاثِيَاً", "رَأيْتُهُ يَعْرَقُ دَامِيَاً مِنَ الآلَامْ"]], ["مقطع 3", ["فَكَيْفَ لَا أَثِقُ بِهِ..؟!", "أَشُكُّ فِيْ حُبِّهِ..؟!", "رَبِّي الَذِيْ أَحَبَّنِيْ إِلَى المَمَاتْ"]]]}, {"t": "إلى متى", "m": "reawakening", "s": [["مقطع 1", ["إلى متى يا رب تنساني كل النسيان؟", "إلى متى تحجب وجهك عني", "إلى متى أجعل هموما في نفسي", "وحزنا في قلبي كل يوم؟"]], ["مقطع 2", ["يرتفع عدوي علي", "إلى متى يرتفع عدوي علي"]], ["مقطع 3", ["انظر واستجب لي يا رب وإلهي", "أنر عيني لئلا أنام نوم الموت"]], ["مقطع 4", ["لئلا يقول عدوي: قد قويت عليه", "لئلا يهتف مضايقي بأني تزعزت"]]]}, {"t": "باب السماء مفتوح", "m": "evening-fall-piano", "s": [["قرار", ["باب السماء مفتوح", "الرب سامعه ينادينى", "وانا شايفه قبالى", "بيقول لى اصبر يا ابنى"]], ["مقطع 1", ["(صابر على الآلام", "فى عالم ساده الظلام)2", "اسندنى امنحنى سلام", "مين لى غيرك يحمينى"]], ["مقطع 2", ["(عابر وادى الدموع", "ناظر ليك يا يسوع)2", "وبيقول امتى الرجوع", "الى السما حاتودينى"]], ["مقطع 3", ["(أنا جيت اليك يا رب", "صرخت بنادى من القلب)2", "إشتدت على الحرب", "ربى انت اللى تقوينى"]], ["مقطع 4", ["(ابليس وجنوده ضدى", "اهواله واخطارة حولى)2", "وجه سهامه لصدرى", "ربى انت قوى تحمينى"]], ["مقطع 5", ["(أنا رايح للحبيب", "ومعاه القلب يطيب)2", "مفيش بكاء ونحيب", "لما أوصل وتلاقينى"]], ["مقطع 6", ["(ها شوف حبيب الروح", "وأتأمل فى الجروح)2", "انسى البكاء والنوح", "واسمع صوته يعزيني"]]]}, {"t": "بالأحضان الأبوية", "m": "bittersweet", "s": [["مقطع 1", ["(بالأحضان الأبويَّة", "قلبك بينادي عليَّ)2", "أرجع واتمتع برضاك", "عني هناك في المحبوب", "واسمع لنداء الغفران", "بالإيمان جاي أتوب"]], ["قرار", ["(راجع للآب الحنان", "واثق إن أنا ليَّ مكان)2", "(بذنوبي أنا راجع", "بدموعي أنا راجع)2", "(واثق إن أنا ليَّ مكان)2"]], ["مقطع 2", ["(جايلك بخطايا سنيني", "عمري اللي انقضى", "في أنيني)2", "دُقت مرار البُعد قاسيت", "واتمنيت أرجع ليك", "عُدت لنفسي بدمعي بكيت", "عند البيت صارخ ليك"]]]}, {"t": "هارمي كل اتكالي عليك", "m": "dreamer", "s": [["قرار", ["(هارمي كل اتكالي عليك", "وعلى كلامك هارمي الشبكة", "كل حياتي ملك إيديك", "إيد مين غيرك تدي البركة)2"]], ["مقطع 1", ["أنا سلمتك كل حياتي", "وبقول دايمًا تبقى مشيئتك", "أصل أنا حتى بقلبي الخاطي", "جربت حنانك وعرفتك"]], ["مقطع 2", ["كلي يقين إن إنت معايا", "واثق في اللي بتختاره ليا", "ما إنت في ضعفي بتبقى حماية", "وطريق الخير ترسمه ليا"]], ["مقطع 3", ["قلبي بيصرخ لك وينادي", "إنك تقبل تدخل بيتي", "وإن كنت أنا بعتك في الماضي", "بارك إنت عمري الآتي"]]]}, {"t": "فرحان بيك", "m": "reawakening", "s": [["مقطع 1", ["(فرحان بيك وأنا ماشي معاك", "في طريقك أنا بستناك", "ولو إنت اديتني الحرية", "أنا بختار أفضل وياك)2"]], ["قرار", ["ياللي مراحمك دي أبدية", "شايلاني بعطف وحنية", "وأنا ماسواش أبداً وبقولك", "نعمتك دي يا رب غنية", "الأعمى بيشوف النور", "والمزدرى م الناس مقبول", "والخاطي لما بيتألم", "ترفعه بإيدك على طول"]], ["مقطع 2", ["(وقت الخطر إنت معلمني", "أفضل ثابت فيك مع إني", "لما بشوف الموجة بتعلى", "روحي يا ربي بتهرب مني)2"]], ["مقطع 3", ["(كل ما اشوف صورتي المكسورة", "وعيوبي جوايا محفورة", "ألاقيك بتجمل وبترسم", "بتشكلني في أجمل صورة)2"]], ["مقطع 4", ["(في الضيقة وجدتلي المخرج", "ووعدتني م الحزن راح اخرج", "دي مراحمك قوية يا ربي", "الصعب ده قدامها بيفرج)2"]]]}, {"t": "كل يوم تحت صليبك", "m": "evening-fall-piano", "s": [["مقطع 1", ["(كل يوم تحت صليبك", "كنت بافكّر دايمًا فيك", "يا ربي وأجيلك", "من غير خوف زيّ أبويا", "عن أسراري وعن حكاياتي", "هناك باحكيلك)2", "كنت كتير يا ربي بافكّر", "من دلوقتي وحتى أما أكبر", "إني لا يمكن يوم هاتغيَّر", "وأنسى صليبك", "كنت في قلبي دايمًا أصلّي", "يفضل حبك فيَّ تملّي", "ومافيش حاجة في يوم تمنعني", "إني أجيلك وأفضل أحكيلك"]], ["مقطع 2", ["(وأما كبِرت ناديتك تاني", "بس لقيت في إيديَّ يا ربي", "قيود منعاني", "حزن وخوف مالي كياني", "سجن خطية وحب وشهوة", "عالم فاني)2", "وبقيت تاني يا ربي بافكّر", "إمتى أرجع لك وإزّاي هاقدر", "أقعد زي ما كنت صغيَّر", "تحت صليبك", "وبقيت تاني في قلبي باصلّي", "إنك تغفر لي وتخلّي شهوة قلبي", "وروحي تملّي إني أجيلك", "وأفضل أحكيلك"]], ["مقطع 3", ["وأما رجعت لقيتك حاني", "باعترافات من عمق القلب", "ندم جواني", "مسحت دموعي جددت كياني", "بين أحضان الآب في الروح فرح يملاني", "وإزاي بقى يا رب هاكافئك", "على غفرانك وعلى رعايتك", "هاخد كاسك وانشر اسمك", "في انجيلك", "اديني قوة يا ربي ابشر", "بروعة موتك إللي يحرر", "قوة دمك إللي يبرر لما أجيلك", "وأفضل أحكيلك"]]]}, {"t": "ما أحلى ساعة الصلاة", "m": "bittersweet", "s": [["قرار", ["(ما أحلى ساعة الصلاة", "لما أقف قدام الله", "لا أشعر بأحد سواه", "ما أحلى ساعة الصلاة)2"]], ["مقطع 1", ["فيها القلب بيتكلم", "فيها حياتي بتتسلم", "فيها روحي بتتقدم", "ما أحلى ساعة الصلاة"]], ["مقطع 2", ["فيها فرح وفيها دموع", "فيها حرارة وفيها خشوع", "فيها توبة وفيها رجوع", "ما أحلى ساعة الصلاة"]], ["مقطع 3", ["قبل النوم باشكر الله", "طول الليل نفسي فاكراه", "أستيقظ وأنا وياه", "ما أحلى ساعة الصلاة"]], ["مقطع 4", ["هي أجمل أوقاتي", "وأسعد لحظة في حياتي", "بها تتحل ضيقاتي", "ما أحلى ساعة الصلاة"]]]}, {"t": "متعولش الهم", "m": "dreamer", "s": [["قرار", ["(ما تعولش الهم وما تخافشي", "ربنا موجود", "دا إلهك حيّ ما بينامشي", "وما لُهش حدود)2"]], ["مقطع 1", ["اطّمّن روح", "لطبيب الروح", "دا الباب مفتوح", "بابه مِش مسدود", "قول لي تخاف ليه", "متشال في عينيه", "منقوش في إيديه", "شعرك معدود", "ربنا موجود"]], ["مقطع 2", ["يا سلام يا هَناك", "طول ما هو وياك", "وإيديه سانداك", "وعليك بيسود", "خلّيه مسؤول", "عنك على طول", "الهم يزول", "والفرْح يعود", "ربنا موجود"]], ["مقطع 3", ["لو ماسك فيه", "ومسلّم ليه", "عمرك وعليه", "على طول مسنود", "تهدم أسوار", "وتعدي بحار", "لا يهمك نار", "ولا جب أسود", "ربنا موجود"]], ["مقطع 4", ["بتقاسي كتير ليك رب كبير", "كل دا للخير ودا شيء مقصود", "دا ها يشفي آلام وها يدي سلام", "مش بس كلام دي آيات ووعود", "ربنا موجود"]]]}, {"t": "مش ممكن يرتاح قلبك", "m": "reawakening", "s": [["مقطع 1", ["مش ممكن يرتاح قلبك", "وانت بعيد عن ربك", "لو ربحت العالم كله", "مش ها يريَّح قلبك", "كل العالم باطل", "كله قبض الريح", "يا اللي عايز يرتاح قلبك", "تعال للمسيح"]], ["مقطع 2", ["مهما تعمر في الدنيا", "بكرة لا بد تموت", "اوعى الفرصة تضيع منك", "اوعى الفرصة تفوت", "اسمع صوت إلهك تعال للمسيح", "قول له ارحمني أنا الخاطي", "في لحظة تستريح"]], ["مقطع 3", ["وانت مسافر ع الأبدية", "لا بد تكون وياك", "تذكرة السفر مختومة", "بدم يسوع مولاك", "خدها منه الآن", "لا يفوت الأوان", "ترجع تندم وتضيع منك", "فرصة الغفران"]], ["مقطع 4", ["وانت يا اللي في كورة بعيدة", "بعد ما كنت أمير", "ترجع تشتهي الخرنوب", "اللي بتاكله الخنازير", "كل العالم باطل", "كله أنين ودموع", "مش ممكن يشبع قلبك", "غير الرب يسوع"]], ["مقطع 5", ["فكر العدو يشغلني ويهيج الأشرار", "لكن حبيبي إيده تسندني من ورا الستار", "يجيني يسوع البار ينسيني المرار", "أسمع صوته يعزيني وأرنم على القيثار"]], ["مقطع 6", ["وإن نسيوني كل الناس", "يسوع مش راح ينساني", "اللي أعطاني الخلاص", "ومات علشاني", "عن قريب هايجيني", "للسما يوديني", "أفرح لما أشوف رؤياه", "وينسيني أنيني"]]]}, {"t": "وفيما أظنه لا يستجيب", "m": "evening-fall-piano", "s": [["قرار", ["وفيما أظُنُّهُ لا يَسْتَجِيبْ", "يُرَتِّبُ أمراً عجيباً .. رهيبْ", "يَحِلُّ قيودي ويُطْفي اللهيبْ", "بيَدِهِ، فيَصْنَعُ عهداً جديدْ", "يَظَلُّ أميناً وديعاً قريبْ", "فيُخْجِلُ قلبي بِحُبِّه العجيبْ", "وحينَ يَطُولُ الليلُ الرَّهيبْ", "أراهُ يُضِيءُ أمامي الطريقْ", "ويَفْتَح أمامي باباً جديدْ", "فكَيْفَ أظُنُّهُ لا يَسْتَجِيبْ", "فكَيْفَ أظُنُّهُ لا يَسْتَجِيبْ"]], ["مقطع 1", ["يُزَلْزِلُ أسوارَ سِجْني العتيدْ", "ويُعْطِي لنَفْسي سلاماً عجيبْ", "ويَسْكُبُ زَيْتاً وماءً وخَمْراً", "يُضَمِّدُ جُرْحي إلى أنْ يَطِيبْ", "رأيْتُهُ يَنْظُر مِن فَوْقِ الصَّليب", "ويَرْقُب رُجوعي لهُ مِن بعيدْ", "ودَمُهُ كَنَبْعٍ، شِفاءً وحُبَّاً", "حياةً وبِرَّاً لِمَن يُريدْ", "فكَيْفَ أظُنُّهُ لا يَسْتَجِيبْ", "فكَيْفَ أظُنُّهُ لا يَسْتَجِيبْ"]], ["مقطع 2", ["يُطَمْئنُ خَوْفي، يُنِيرُ السَّبيلْ", "لهُ سُلْطانٌ علَى المُسْتَحيلْ", "يُكَفْكِفُ دَمْعِي ويَرْفَعُ حِمْلِي", "علَى كَتِفَيْهِ، بِطُولِ المَسِيرْ", "نَظَرْتُ إليهِ بِعَيْنِ العَبيدْ", "فمَالَ إليَّ كأبٍ رَحِيمْ", "يَهْرَعُ لِعَوْنِي، ويَعْرِفُ وَجَعِي", "ويَدْعُوني ابْناً بينَ البَنِين", "فكَيْفَ أظُنُّهُ لا يَسْتَجِيبْ", "فكَيْفَ أظُنُّهُ لا يَسْتَجِيبْ"]]]}, {"t": "سامحني يا سيدي", "m": "bittersweet", "s": [["مقطع 1", ["(سامحني يا سيد أنا خاطي", "آتي بصلاتي وطلباتي", "فهل ستغفر ليَّ الذنوب؟)2"]], ["مقطع 2", ["(لمسة يد الرب قوية تصنع الأعمال", "تحققها سريعاً غنية تحمل الجبال)2"]], ["قرار", ["(إذاً قل لي لماذا أنت تفعل كل هذا؟", "تحتمل عني يا ربي هذا العناء", "تمشي معي وكأن خلّي تسير ويكأن ظلي", "قبل أن أشعر بتعبي تعطي الدواء)2"]], ["مقطع 3", ["أنت الغافر الرحيم يا ربّي خذني ليك", "خدني ليك ولحضنِكَ الدافئ", "فلماذا يا ربي أفعل كل هذا بك وأنت", "بسعة صدرك تقيمني؟"]]]}, {"t": "من الأعماق", "m": "dreamer", "s": [["مقطع 1", ["(من الأعماق صرخت إليك ياربُّ اسمع صوتي", "لتكن أذناك مصغيتين إلى صوت تضرعي)2"]], ["مقطع 2", ["(إن كنت لآثام راصدًا يارب", "من يثبت لأن من عندك المغفرة)2"]], ["مقطع 3", ["(من أجل اسمك صبرت لك يارب)2", "(تمسكت نفسي بناموسك)2", "انتظرت نفسي الرب محرس الصبح إلى الليل", "من محرس الصبح"]], ["مقطع 4", ["(فلينتظر إسرائيل الرب لأن الرحمة من عند الرب)2", "(وعظيمٌ هو خلاصه وهو يفتدي إسرائيل من كل آثامه)2", "(هللويا)4"]]]}, {"t": "يا سائح للقاء يسوع", "m": "reawakening", "s": [["مقطع 1", ["يا سائح للقاء يسوع", "لا يهمك عطش ولا جوع", "طعامك خبز الحياة", "ويرويك ماء الينبوع"]], ["مقطع 2", ["يا سائح اترك ما فات", "واسلك في الطريق بثبات", "وإن كان في الطريق آلامات", "اذكر مَنْ في حبك مات"]], ["مقطع 3", ["البوق يضرب بعد قليل", "بالفرح وصوت التهليل", "حفلة عظيمة على السحاب", "والسهران يلبس إكليل"]], ["مقطع 4", ["راح يعد لك مكان", "مشغول بيك بقاله زمان", "قلبه متشوق إليك", "سعدك لو لقاك سهران"]], ["مقطع 5", ["يا وديعة المسيح", "يا ساكنة وسط الصخور", "لا تخافي من خطر", "حاميكي صخر الدهور"]], ["مقطع 6", ["تخت سليمان أنتِ", "حولكِ ستون جبار", "كلهم حاملين سيوف", "يحرسونك ليل ونهار"]]]}, {"t": "حيث قادني", "m": "evening-fall-piano", "s": [["مقطع 1", ["(حيث قادني أسير)3", "أمشي معه دومًا كل حين"]], ["مقطع 2", ["(ولو قادني للصلب)3", "أمشي معه دومًا كل حين"]], ["مقطع 3", ["(ولو إلى جثسيماني)3", "أمشي معه دومًا كل حين"]], ["مقطع 4", ["في حرب أم سلام", "أمشي معه دومًا كل حين"]], ["مقطع 5", ["في شدة أو ضيق", "أمشي معه دومًا كل حين"]], ["مقطع 6", ["صحة أم سقام", "أمشي معه دومًا كل حين"]], ["مقطع 7", ["ضربت أو أهنت", "أمشي معه دومًا كل حين"]], ["مقطع 8", ["سجنت أو رجمت", "أمشي معه دومًا كل حين"]], ["مقطع 9", ["(سيقودني للظفر)3", "أمشي معه دومًا كل حين"]], ["مقطع 10", ["(ويأخذني للمجد)3", "أمشي معه دومًا كل حين"]], ["مقطع 11", ["(ربي اجذبني وراءك)3", "أمشي معك دومًا كل حين"]]]}, {"t": "يا صاحب الحنان", "m": "bittersweet", "s": [["مقطع 1", ["يا صاحب الحنان", "يا ملجأ نفسي", "أنت هو الضمان", "في وسط غربتي", "(أحتاج إليك)2", "أحتاج منك قوة لترفعني", "(أنت وحدك)2", "أنت تعين ضعفي وترحمني", "(يا سيدي إني أريد العمق فيك", "فاروني وأحيني", "إني أريد نور حبِّك", "يسطع في داخلي)2"]], ["قرار", ["يا صاحب الحنان", "ها صرختي إليك", "إني إليك راجعٌ", "راجعٌ إليك", "(راجعٌ لحضنك", "راجعٌ لدربك", "أنا راجعٌ لنورك", "يا صاحب الحنان)2"]], ["مقطع 2", ["يا صاحب الحنان", "يا نبعَ قوتي", "أنت وسط الأحزان", "تعزي مهجتي", "(أتوق إليك)2", "أتوق أن تحيا فيَّ يا مالكي", "(أنت بروحك)2", "أنت تقود عمري ورحلتي", "(يا سيدي غير بروحك حياتي", "واملكن إرادتي", "المس فؤادي وحواسي", "بل وكل دنيتي)2"]]]}, {"t": "أيها الفخاري", "m": "dreamer", "s": [["قرار", ["(أيها الفخاري الأَعظم", "أنا كالخزفِ بين يديك", "عُدْ واصنعني وعاءً آخر", "مثلما يحسن في عينيك)2"]], ["مقطع 1", ["(أخضعُ ذاتي دون عنادِ", "لأصابعك تُشكل فيَّ", "إن أتوجع لن أتراجع", "فأنا اشتقتُ لعملك فيَّ)2"]], ["مقطع 2", ["(آتي إليك بكل فسادي", "ثقتي في نعمتك ويديك", "لا لليأس ولا للماضي", "قلبي اتجه الآن إليك)2"]]]}];
    function songsGet(){
      var o=LD(),s=o.songs;
      if(!s||!s.length){
        s=HYMNS.map(function(h){return {t:h.t,sec:h.s,mu:h.m,l:'',a:''}});
        o.songs=s;SV(o);
      }else if(!s[0].sec){
        s=HYMNS.map(function(h,i){return {t:h.t,sec:h.s,mu:h.m,l:(s[i]&&s[i].l)||'',a:(s[i]&&s[i].a)||''}});
        o.songs=s;SV(o);
      }
      return s;
    }
    function songsSave(list){var o=LD();o.songs=list;SV(o)}
    function songsScr(){
      var l=songsGet(),q2=(LD().sq2||'');
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">ترانيم وألحان</div><div class="sub" style="color:#3a3320">'+N(l.length)+' ترنيمة · كل واحدة بكلماتها وصوتها</div></div>';
      h2+='<div class="card"><input id="sq2" placeholder="🔍 ابحث باسم الترنيمة" value="'+E(q2)+'" oninput="MTG.sq(this.value)" style="margin-bottom:0"></div>';
      var list=l.map(function(s,i){return {s:s,i:i}}).filter(function(x){return !q2||x.s.t.indexOf(q2)>=0});
      h2+='<div class="card">'+list.map(function(x){
        var s=x.s;
        return '<div class="row" style="padding:9px 0;border-bottom:1px solid #eee" onclick="MTG.song('+x.i+')"><div class="grow"><div class="name" style="font-size:17px">'+E(s.t)+'</div>'+
          '<div class="sub">'+((s.sec&&s.sec.length)||s.l?'✔ كلمات':'مفيش كلمات')+(s.a?' · 🔊 صوت':' · بدون صوت')+'</div></div><span style="font-size:22px;color:#9aa6b5">‹</span></div>';
      }).join('')+'</div><div class="card"><div class="sub" style="font-size:13px">الموسيقى: Kevin MacLeod (incompetech.com) - CC BY 3.0</div></div><div style="height:110px"></div>';
      return h2;
    }
    MTG.sq=function(v){var o=LD();o.sq2=v;SV(o);render()};
    function songView(i){
      var l=songsGet(),s=l[i]; if(!s)return '';
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">'+E(s.t)+'</div></div>';
      h2+='<div class="card"><div class="row" style="gap:8px">'+
        '<button class="btn" style="flex:1;padding:13px;font-size:16px" onclick="MTG.songLyr('+i+')">✏️ '+(s.l?'عدّل الكلمات':'ضيف كلمات')+'</button>'+
        '<button class="btn sec" style="flex:1;padding:13px;font-size:16px" onclick="MTG.songAud('+i+')">🎵 '+(s.a?'تغيير الصوت':'ضيف صوت')+'</button></div></div>';
      if(!s.a&&s.mu){s.a='music/'+s.mu+'.mp3';songsSave(songsGet().map(function(z,j){return j===i?Object.assign(z,{a:s.a}):z}))}
      h2+='<div class="card" id="audbox">'+(s.a?'<audio id="aud" controls preload="metadata" style="width:100%"></audio>':'<div class="sub">مفيش صوت مضاف للترنيمة دي لسه.</div>')+'</div>';
      var body2='';
      if(s.sec&&s.sec.length){body2=s.sec.map(function(x){return '<div style="margin:10px 0"><div class="sub" style="color:#8a7a3a;font-weight:800">'+E(x[0])+'</div><div style="white-space:pre-wrap;line-height:2.1;font-size:17px">'+E((x[1]||[]).join('\n'))+'</div></div>'}).join('')}
      else if(s.l){body2='<div style="white-space:pre-wrap;line-height:2.1;font-size:17px">'+E(s.l)+'</div>'}
      h2+='<div class="card"><div class="sub" style="color:#8a7a3a">الكلمات</div>'+body2+'</div>';
      h2+='<div class="card"><button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.present(\'song\','+i+')">📺 وضع العرض (شاشة كبيرة)</button></div>';
      h2+='<div class="card"><div class="sub" style="font-size:13px">موسيقى خلفية: Kevin MacLeod (incompetech.com) - CC BY 3.0</div></div>';
      h2+='<div style="height:110px"></div>';
      if(s.a){
        setTimeout(function(){
          var au=document.getElementById('aud'); if(!au)return;
          if(s.a.indexOf('idb:')===0){idbGet(s.a.slice(4),function(b){if(b){try{au.src=URL.createObjectURL(b)}catch(e){}}})}
          else au.src=s.a;
        },60);
      }
      return h2;
    }
    MTG.song=function(i){M.x=i;M.s='song';render()};
    MTG.songLyr=function(i){
      var l=songsGet(),s=l[i];
      sheet('<h3>كلمات: '+E(s.t)+'</h3><textarea id="s_l" style="min-height:180px">'+E(s.l||'')+'</textarea>'+
        '<button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.songLyr2('+i+')">حفظ</button><button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.songLyr2=function(i){var l=songsGet();l[i].l=$('#s_l').value;songsSave(l);closeSheet();render();toast('اتحفظت')};
    MTG.songAud=function(i){
      var l=songsGet(),s=l[i];
      sheet('<h3>صوت: '+E(s.t)+'</h3>'+
        '<label>ملف صوت من الموبايل (mp3/m4a)</label><input id="s_f" type="file" accept="audio/*">'+
        '<label>أو رابط صوت</label><input id="s_u" value="'+(s.a&&s.a.indexOf('idb:')!==0?E(s.a):'')+'">'+
        '<button class="btn block" style="padding:14px;font-size:17px" onclick="MTG.songAud2('+i+')">حفظ</button>'+
        (s.a?'<button class="btn red block" onclick="MTG.songAudDel('+i+')">شيل الصوت</button>':'')+
        '<button class="btn sec block" onclick="closeSheet()">إلغاء</button>');
    };
    MTG.songAud2=function(i){
      var l=songsGet(),f=$('#s_f').files[0],u=$('#s_u').value.trim();
      if(f){
        idbPut('song'+i,f,function(ok){
          if(ok){l[i].a='idb:'+i;songsSave(l);closeSheet();render();toast('الصوت اتحفظ على الجهاز')}
          else toast('مش قادر أحفظ الملف');
        });
      }else if(u){l[i].a=u;songsSave(l);closeSheet();render();toast('اتحفظ')}
      else toast('اختار ملف أو اكتب رابط');
    };
    MTG.songAudDel=function(i){var l=songsGet();l[i].a='';songsSave(l);closeSheet();render()};
    TIT.songs='ترانيم وألحان';
    var _bodyB1b=body;
    body=function(){ if(M.s==='songs')return songsScr(); if(M.s==='song')return songView(M.x); return _bodyB1b(); };
    var _hubB1b=hub;
    hub=function(){
      var h=_hubB1b();
      if(h.indexOf('ترانيم')>-1)return h;
      var extra='<div class="tiles" style="margin-top:4px"><button class="tile" onclick="MTG.o(\'songs\')"><div class="emo" style="font-size:64px">🎵</div><span>ترانيم وألحان</span></button></div>';
      var mark='<div class="sub" style="text-align:center;padding:10px">';
      return h.indexOf(mark)>-1?h.replace(mark, extra+mark):h+extra;
    };
  }catch(e){}

  /* ================= وضع العرض (بروجيكتور) ================= */
  try{
    function pLines(){
      var v=(LD().verse||{});
      return v.text?String(v.text).split(/\n+/).filter(function(x){return x.trim()}):[];
    }
    MTG.present=function(kind,i){
      var lines=[],ttl='';
      if(kind==='song'){var s=(LD().songs||[])[i];if(!s)return;if(s.sec&&s.sec.length){s.sec.forEach(function(x){lines.push('— '+x[0]+' —');(x[1]||[]).forEach(function(L){if(L.trim())lines.push(L)})})}else{lines=String(s.l||'').split(/\n+/).filter(function(x){return x.trim()})}ttl=s.t}
      else if(kind==='plan'){
        var p=planFor(nextFri());lines=p.items.map(function(x){return x.t+(x.w?' · '+x.w:'')+(x.m?' · '+x.m+' د':'');});ttl='خطة الجمعة';
      }else{lines=pLines();ttl='آية الأسبوع'}
      if(!lines.length){toast('مفيش محتوى للعرض — ضيف كلمات أو آية الأول');return}
      MTG.pOpen(lines,ttl);
    };
    MTG.pOpen=function(lines,ttl){
      var old=document.getElementById('pres'); if(old)old.remove();
      MTG.pL=lines; MTG.pi=0;
      var d=document.createElement('div'); d.id='pres';
      d.style.cssText='position:fixed;inset:0;background:#0d0d0d;color:#fff;z-index:99999;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:4vw;text-align:center;direction:rtl';
      d.innerHTML='<div id="pres_txt" style="font-size:clamp(28px,7vw,90px);font-weight:800;line-height:1.6;max-width:95%"></div>'+
        '<div id="pres_bar" style="position:absolute;bottom:0;left:0;right:0;display:flex;gap:10px;justify-content:center;padding:10px;opacity:.25;transition:opacity .3s">'+
        '<button onclick="event.stopPropagation();MTG.pMove(-1)" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:20px">‹</button>'+
        '<button onclick="event.stopPropagation();MTG.pMove(1)" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:20px">›</button>'+
        '<button onclick="event.stopPropagation();MTG.pFull()" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:18px">⛶ شاشة كاملة</button>'+
        '<button onclick="event.stopPropagation();MTG.pClose()" style="background:#222;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:18px">✕</button></div>'+
        '<div id="pres_ttl" style="position:absolute;top:10px;right:14px;font-size:14px;opacity:.45"></div>';
      document.body.appendChild(d);
      document.getElementById('pres_ttl').textContent=ttl||'';
      d.addEventListener('click',function(){MTG.pMove(1)});
      document.addEventListener('keydown',MTG.pKey);
      var bar=document.getElementById('pres_bar');
      setTimeout(function(){if(bar)bar.style.opacity='0'},3000);
      d.addEventListener('mousemove',function(){bar.style.opacity='.6';clearTimeout(MTG.pT);MTG.pT=setTimeout(function(){bar.style.opacity='0'},2500)});
      MTG.pDraw();
    };
    MTG.pKey=function(e){
      if(!document.getElementById('pres'))return;
      if(e.key==='ArrowLeft'||e.key==='ArrowUp'){MTG.pMove(-1);e.preventDefault()}
      else if(e.key===' '||e.key==='ArrowRight'||e.key==='ArrowDown'||e.key==='Enter'){MTG.pMove(1);e.preventDefault()}
      else if(e.key==='Escape'){MTG.pClose()}
    };
    MTG.pMove=function(n){MTG.pi=Math.max(0,Math.min(MTG.pL.length-1,MTG.pi+n));MTG.pDraw()};
    MTG.pDraw=function(){
      var t=document.getElementById('pres_txt'); if(!t)return;
      t.textContent=MTG.pL[MTG.pi]||'';
      var n=document.getElementById('pres_ttl');
      if(n)n.textContent=(MTG.pTtlName||'')+' · '+N(MTG.pi+1)+'/'+N(MTG.pL.length);
    };
    MTG.pFull=function(){var d=document.getElementById('pres');if(!d)return;if(document.fullscreenElement){document.exitFullscreen()}else if(d.requestFullscreen){d.requestFullscreen().catch(function(){})}};
    MTG.pClose=function(){var d=document.getElementById('pres');if(d)d.remove();document.removeEventListener('keydown',MTG.pKey);try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}};
    MTG.presentScr=function(){
      var v=(LD().verse||{}),songs=songsGet();
      var h2='<div class="card" style="background:#f2c230"><div class="name" style="font-size:22px">وضع العرض</div><div class="sub" style="color:#3a3320">كلمات كبيرة على الشاشة كلها — للموبايل والبروجيكتور</div></div>';
      h2+='<div class="card"><div class="name" style="font-size:18px">آية الأسبوع</div><div class="sub">'+(v.text?E(String(v.text).slice(0,60)):'مفيش آية متحددة')+'</div>'+
        '<button class="btn block" style="margin-top:8px;padding:13px;font-size:16px" onclick="MTG.present(\'verse\')">▶️ اعرض الآية</button></div>';
      h2+='<div class="card"><div class="name" style="font-size:18px">خطة الجمعة</div><div class="sub">'+dfmt(nextFri())+'</div>'+
        '<button class="btn block" style="margin-top:8px;padding:13px;font-size:16px" onclick="MTG.present(\'plan\')">▶️ اعرض الخطة</button></div>';
      var withL=songs.map(function(s,i){return {s:s,i:i}}).filter(function(x){return x.s.l});
      h2+='<div class="card"><div class="name" style="font-size:18px">ترنيمة</div>'+
        (withL.length?withL.map(function(x){return '<button class="btn sec block" style="margin-top:6px;padding:12px;font-size:16px;text-align:right" onclick="MTG.present(\'song\','+x.i+')">🎵 '+E(x.s.t)+'</button>'}).join(''):'<div class="sub">مفيش ترانيم بكلمات لسه. ضيف كلمات من شاشة «ترانيم وألحان».</div>')+'</div>';
      h2+='<div class="card"><div class="sub">على اللاب: الأسهم أو المسافة للتقليب، Esc للخروج.</div></div><div style="height:110px"></div>';
      return h2;
    };
    TIT.pres='وضع العرض';
    var _bodyB1c=body;
    body=function(){ if(M.s==='pres')return MTG.presentScr(); return _bodyB1c(); };
    var _hubB1c=hub;
    hub=function(){
      var h=_hubB1c();
      var extra='<div class="tiles" style="margin-top:4px"><button class="tile" onclick="MTG.o(\'pres\')"><div class="emo" style="font-size:64px">📺</div><span>وضع العرض</span></button></div>';
      var mark='<div class="sub" style="text-align:center;padding:10px">';
      return h.indexOf(mark)>-1?h.replace(mark, extra+mark):h+extra;
    };
    try{ if((location.hash||'').indexOf('present')>-1){ setTimeout(function(){MTG.present('verse')},600) } }catch(e){}
  }catch(e){}
  try{render()}catch(e){}
}catch(e){}
})();
