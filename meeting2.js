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
    var SEED=[["استيفن جرجس", "s1", 20, ""], ["بشاي اسامة بشري موسي", "s1", 10, "2011-09-16"], ["بولا حسني صدقي", "s1", 30, "2009-10-12"], ["بولا مبروك فرحات", "s1", 30, "2011-10-01"], ["بيشوي فرج الله فرج بشري", "s1", 30, "2009-09-12"], ["جورج صيام فوز", "s1", 20, ""], ["سيف ابراهيم", "s1", 20, ""], ["شارلي عبدالملاك", "s1", 10, "2011-04-14"], ["فانا ابراهيم", "s1", 20, "2011-06-01"], ["فيلوباتير بيمن", "s1", 10, ""], ["كيرلس ابراهيم مشرقي", "s1", 30, "2011-01-13"], ["كيرلس بهاء", "s1", 10, ""], ["كيرلس سامي مندوه حليم", "s1", 10, "2010-10-21"], ["كيرلس ملاك", "s1", 10, ""], ["كيرلس هلال عبدالله ذكي", "s1", 10, "2006-07-09"], ["كيروس مدحت عايد ذكري", "s1", 30, "2009-10-03"], ["مايكل شمعون ونس", "s1", 30, "2010-11-03"], ["مينا أيمن", "s1", 30, "2011-09-22"], ["اريانوس ناجح", "s2", 10, ""], ["امجد اسامة", "s2", 0, "2010-03-01"], ["انطونيوس وجيه", "s2", 10, ""], ["بموا هاني ناجح ثابت", "s2", 20, "2010-02-05"], ["بولا هاني ناجح ثابت", "s2", 30, "2010-02-05"], ["بيمن بدري", "s2", 20, "2009-10-09"], ["بيمن بدري يعقوب شحاته", "s2", 30, "2009-10-09"], ["جاستين مينا", "s2", 0, "2010-06-10"], ["روماني جرجس اميل", "s2", 30, "2010-08-08"], ["روماني عيد", "s2", 0, "2008-10-07"], ["رويس باشندي", "s2", 30, "2006-04-16"], ["كيرلس اسامة", "s2", 20, ""], ["كيرلس اسامة غبريال فرح", "s2", 20, "2009-10-03"], ["كيرلس اسامه", "s2", 0, ""], ["كيرلس بهاء مكرم", "s2", 10, ""], ["كيرلس روؤف", "s2", 30, "2010-08-23"], ["مينا يعقوب", "s2", 20, ""], ["ابانوب ابراهيم", "s3", 10, ""], ["ابانوب ابراهيم 2", "s3", 10, ""], ["ابانوب بطرس صبحي", "s3", 20, "2009-06-07"], ["ابراهيم سيد يوسف فهيم", "s3", 20, "2009-08-15"], ["اريانوس القمص يوليوس", "s3", 20, "2009-02-26"], ["انطونيوس غطاس", "s3", 20, "2009-08-16"], ["رامز راضي", "s3", 30, "2009-01-15"], ["روماني جرجس حنس", "s3", 30, "2008-11-03"], ["فادي حربي توما فريد", "s3", 30, "2008-12-17"], ["كيرلس سامح", "s3", 10, ""], ["كيرلس وائل", "s3", 20, ""], ["ملاك حنا", "s3", 30, "2008-11-18"], ["ميخائيل حنس ثروت", "s3", 10, "2008-06-10"], ["فيلوباتير توفيق راشد", "c1", 10, "2008-02-14"], ["كيرلس روماني", "c1", 10, "2008-08-03"], ["أنطونيوس راضي معزوز", "c2", 10, ""], ["بيشوي جرجس", "c2", 10, ""], ["فرج بشري", "c2", 10, "2008-02-21"], ["كيرلس القس هيرمينا", "c2", 10, "2007-08-20"], ["كيرلس مكاري شحات جرجس", "c2", 10, "2007-10-31"], ["توماس ظريف", "c3", 0, "2006-10-23"], ["بيشوي باسم", "c3", 0, "2006-03-01"], ["حنا مصري لابان", "c3", 0, "2004-06-01"], ["كيرلس عماد جرجس", "c3", 0, "2005-11-05"], ["أنطونيوس لطيف", "c4", 30, "2005-11-01"], ["ابانوب خيري يعقوب خله", "c4", 10, "2005-10-01"], ["ابانوب سعداوي فرحات", "c4", 30, "2005-05-13"], ["اريانوس ناصف لبان حنا", "c4", 30, "2006-03-23"], ["بيتر فادي لكسان", "c4", 20, ""], ["بيشوي بولس توفيق", "c4", 30, "2005-12-01"], ["ابرام سامي يوسف", "df", 20, "2001-07-15"], ["ابرام فرج", "df", 10, "2005-07-01"], ["استيفن بهجت عزمي", "df", 10, "2006-08-08"], ["بطرس مدين", "df", 30, "2003-06-20"], ["بيشوي منصور", "df", 20, ""], ["بيمن سيد", "df", 10, ""], ["روماني أيمن عاطف", "df", 30, "2006-11-15"], ["كيرلس عواد عرفان", "df", 20, "2007-10-01"], ["كيرلس وجيه صدقي", "df", 20, "2003-10-26"], ["مينا بحر", "df", 0, "2002-03-03"], ["مينا مايكل", "df", 10, "2006-10-21"], ["ابانوب بولس", "gc", 10, ""], ["مينا ياسر", "gc", 10, ""]];
    try{
      var NMAP={s1:'أولى ثانوي',s2:'ثاني ثانوي',s3:'ثالث ثانوي',c1:'أولى جامعي',c2:'ثاني جامعي',c3:'ثالث جامعي',c4:'رابع جامعي',df:'دبلومات فنية',gc:'خريجين كليات'};
      GROUPS.forEach(function(g){if(NMAP[g[0]]){g[1]=NMAP[g[0]];GN[g[0]]=NMAP[g[0]]}});
      Object.keys(NMAP).forEach(function(k){GL[NMAP[k]]=k});
      var _card=card;
      card=function(){return String(_card.apply(null,arguments)).replace(/\/19\d\d/g,'').replace(/\/00\d\d/g,'')};
    }catch(e){}
    function seedApply(){
      var add=0;
      SEED.forEach(function(r){
        var nm=r[0];
        if((S.members||[]).some(function(m){return (m.name||'').trim()===nm}))return;
        S.members.push({id:uid(),name:nm,phone:'',parent:'',birthday:(r[3]?('1900-'+String(r[3]).slice(5)):''),notes:'',father:'',addr:'',points:+r[2]||0,g:r[1]||''});
        add++;
      });
      if(add){save()}
      return add;
    }
    MTG.seed=function(){var n=seedApply();try{render()}catch(e){}alert('اتضاف '+N(n)+' مخدوم');};
    var _grpList=grpList;
    grpList=function(){return _grpList()+'<div style="padding:12px 4px"><button class="btn sec block" onclick="MTG.seed()">🔄 دمج قايمة المخدومين ('+N(SEED.length)+')</button></div><div style="height:110px"></div>'};
    function bootSeed(){try{if(!(S.members||[]).length){seedApply();render()}}catch(e){}}
    if(document.readyState==='complete'){setTimeout(bootSeed,200)}else{window.addEventListener('load',function(){setTimeout(bootSeed,200)})}
    setTimeout(bootSeed,1500);
  }catch(e){}
  try{render()}catch(e){}
}catch(e){}
})();
