/* حضور الأسبوع: كود أسبوعي + صفحة A4 للطباعة + موضوع وتاريخ الأسبوع + تراجع عن أي تسجيل.
   ملف إضافي فقط، مش بيغيّر أي شاشة موجودة. */
(function(){
'use strict';
if(window.__att2)return;window.__att2=1;
var WK='att.weeks.v1', CFG='att.cfg.v1', LOG='att.log.v1';
var SECRET='anba-moses-door-2026';
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
var AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var ARD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function fmt(s){if(!s)return '';var p=String(s).split('-');var d=new Date(+p[0],+p[1]-1,+p[2]);if(isNaN(d))return s;return ARD[d.getDay()]+' '+num(d.getDate())+' '+AR[d.getMonth()]+' '+num(d.getFullYear())}
/* أسبوع ISO */
function isoWeek(d){
  var t=new Date(d.getFullYear(),d.getMonth(),d.getDate());
  var day=(t.getDay()+6)%7;t.setDate(t.getDate()-day+3);
  var first=new Date(t.getFullYear(),0,4);
  var fday=(first.getDay()+6)%7;first.setDate(first.getDate()-fday+3);
  var wk=1+Math.round((t-first)/604800000);
  return {y:t.getFullYear(),w:wk,key:t.getFullYear()+'-W'+('0'+wk).slice(-2)};
}
function weekRange(d){
  var t=new Date(d.getFullYear(),d.getMonth(),d.getDate());
  var day=(t.getDay()+6)%7;var mon=new Date(t);mon.setDate(t.getDate()-day);
  var sun=new Date(mon);sun.setDate(mon.getDate()+6);
  return {mon:mon,sun:sun};
}
function nextMeeting(from){
  var d=new Date(from.getFullYear(),from.getMonth(),from.getDate());
  var add=(5-d.getDay()+7)%7; /* الجمعة = 5 */
  d.setDate(d.getDate()+add);
  return d;
}
function cfg(){var c=jget(CFG,{});return c}
function weekCfg(key){var c=cfg();return c[key]||{}}
function setWeekCfg(key,o){var c=cfg();c[key]=Object.assign(weekCfg(key),o);jset(CFG,c)}

/* التوكن: أول ٦ حروف من SHA-256 للسر + مفتاح الأسبوع */
function b32(buf){
  var s='',b=new Uint8Array(buf);
  for(var i=0;i<b.length;i++)s+=('0'+b[i].toString(16)).slice(-2);
  return s;
}
function token(key){
  if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(SECRET+key)).then(function(h){
      return b32(h).slice(0,8).toUpperCase();
    });
  }
  return Promise.resolve('00000000');
}

/* ===== نافذة التسجيل: الجمعة من ٥ لـ٧ مساءً بس ===== */
var WIN_FROM=18, WIN_TO=19;
function winOK(d){d=d||new Date();var h=d.getHours()+d.getMinutes()/60;return d.getDay()===5&&h>=WIN_FROM&&h<WIN_TO}
function winMsg(){return 'الكود مش شغال دلوقتي، التسجيل من ٦ لـ٧ يوم الجمعة'}
function winLine(){return 'التسجيل من ٦ لـ٧ مساءً يوم الجمعة بس'}

/* ===== لوحة الأسبوع داخل شاشة الحضور ===== */
function panel(){
  try{
    var m=document.getElementById('main');if(!m)return;
    if(!document.getElementById('alist')){var ow=document.getElementById('attwk');if(ow)ow.remove();return}
    if(m.querySelector('#attwk'))return;
    var d=new Date();
    var key=isoWeek(d).key;
    var wc=weekCfg(key);
    var date=wc.date||ymd(nextMeeting(d));
    var topic=wc.topic||'';
    if(!topic&&key===isoWeek(new Date()).key){topic='إشارة قوية';setWeekCfg(key,{topic:topic,date:date})}
    var div=document.createElement('div');
    div.id='attwk';
    div.className='card';
    div.innerHTML='<div style="display:flex;align-items:center;gap:8px"><div style="flex:1"><div class="sub">أسبوع '+esc(key)+'</div>'+
      '<div class="name" style="font-size:19px">'+(topic?esc(topic):'مفيش موضوع للأسبوع')+'</div>'+
      '<div class="sub">'+esc(fmt(date))+'</div></div>'+
      '<button id="attwkedit" style="padding:11px 14px;border-radius:12px;border:1.5px solid #d9c98a;background:#fffdf0;font:bold 14px inherit">✏️</button></div>'+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button id="attwkqr" style="flex:1;padding:13px;border-radius:12px;border:0;background:#2b2410;color:#f2c230;font:bold 15px inherit">📲 كود الباب</button>'+
      '<button id="attwkpdf" style="flex:1;padding:13px;border-radius:12px;border:1.5px solid #d9c98a;background:#fffdf0;font:bold 15px inherit">🖨️ PDF للطباعة</button></div>';
    var first=m.firstChild;
    if(first)m.insertBefore(div,first);else m.appendChild(div);
    document.getElementById('attwkedit').onclick=function(){editWeek(key,date,topic)};
    document.getElementById('attwkqr').onclick=function(){screen(key,date,topic)};
    document.getElementById('attwkpdf').onclick=function(){window.ATT2.print(key,date,topic)};
  }catch(e){}
}
function editWeek(key,date,topic){
  var html='<h3>أسبوع '+esc(key)+'</h3>'+
    '<label>موضوع الأسبوع</label><input id="aw_t" value="'+esc(topic)+'" placeholder="مثال: إشارة قوية">'+
    '<label>تاريخ الاجتماع</label><input id="aw_d" type="date" value="'+esc(date)+'">'+
    '<button class="btn block" onclick="ATT2.saveWeek(\''+key+'\')">حفظ</button>'+
    '<button class="btn sec block" onclick="closeSheet()">إلغاء</button>';
  if(typeof sheet==='function')sheet(html);else{alert('no sheet')}
}
window.ATT2={
  saveWeek:function(key){
    var t=(document.getElementById('aw_t')||{}).value||'';
    var d=(document.getElementById('aw_d')||{}).value||'';
    setWeekCfg(key,{topic:t.trim(),date:d});
    try{closeSheet()}catch(e){}
    var p=document.getElementById('attwk');if(p)p.remove();
    panel();
    try{toast('اتحفظ ✓')}catch(e){}
  },
  screen:screen,print:function(k,d,t){return window.ATT2.print(k,d,t)},panel:panel,
  undo:function(id,date){
    if(!confirm('ترجّع تسجيل الحضور ده لـ«لم يُسجل»؟'))return;
    try{
      var S=window.S||null;
      var ss=(S&&S.sessions&&S.sessions[date])||null;
      if(ss&&ss[id]!==undefined){delete ss[id];if(typeof save==='function')save()}
      var lg=jget(LOG,[]);lg.push({at:new Date().toISOString(),member:id,date:date,by:'الخادم',act:'undo'});
      jset(LOG,lg.slice(-500));
      if(typeof toast==='function')toast('اتشال التسجيل ✓');
      if(typeof vAtt==='function')vAtt();
    }catch(e){}
  }
};

/* ===== شاشة كود الأسبوع ===== */
function screen(key,date,topic){
  var hd=document.getElementById('hd');
  if(hd)hd.innerHTML='<button class="ib" style="font-size:26px;font-weight:900" onclick="vAtt()">\u2190</button><div class="t" style="font-size:15px">كود الباب</div><span class="ib"></span>';
  var m=document.getElementById('main');if(!m)return;
  m.innerHTML='<div class="card" style="text-align:center"><div class="sub">جاري تجهيز الكود…</div></div>';
  token(key).then(function(tk){
    var _dd=(date&&String(date).length>=10)?new Date(+String(date).slice(0,4),+String(date).slice(5,7)-1,+String(date).slice(8,10)):new Date();
    var r=weekRange(_dd);
    var url=location.origin+location.pathname+'member.html?w='+tk;
    var qr='';
    try{if(window.qrcode){var q=qrcode(0,'M');q.addData(url);q.make();qr=q.createSvgTag(6,4)}}catch(e){}
    if(!winOK()){
      m.innerHTML='<div class="card" style="text-align:center;background:#fff5f5;border:2px solid #e0b4b4">'+
        '<div class="name" style="font-size:21px;color:#a11">⛔ الكود مش شغال دلوقتي</div>'+
        '<div class="sub" style="font-size:17px;margin-top:8px">التسجيل من ٦ لـ٧ يوم الجمعة</div>'+
        '<div class="sub" style="margin-top:10px">'+esc(fmt(date))+' · أسبوع '+esc(key)+'</div></div>'+
        '<div class="card" style="text-align:center"><div class="sub">الكود بيشتغل يوم الاجتماع من ٦ لـ٧ مساءً بس، وقبل ٦ أو بعد ٧ بيترفض.</div></div>'+
        '<button onclick="ATT2.print(\''+esc(key)+'\',\''+esc(date)+'\',\''+esc(topic).replace(/'/g,"\\'")+'\')" style="width:100%;padding:15px;border-radius:14px;border:1.5px solid #d9c98a;background:#fffdf0;font:bold 16px inherit">🖨️ نزّل PDF للطباعة</button>';
      m.scrollTop=0;return;
    }
    m.innerHTML='<div class="card" style="text-align:center;background:#f2c230">'+
      '<div class="name" style="font-size:22px">'+(topic?esc(topic):'حضور الأسبوع')+'</div>'+
      '<div class="sub">'+esc(fmt(date))+' · أسبوع '+esc(key)+'</div></div>'+
      '<div class="card" style="text-align:center">'+(qr||'<div class="sub">QR مش متاح</div>')+
      '<div class="name" style="font-size:28px;letter-spacing:3px;direction:ltr">'+esc(tk)+'</div>'+
      '<div class="sub">'+esc(winLine())+'</div></div>'+
      '<button onclick="ATT2.big(\''+esc(tk)+'\',\''+esc(date)+'\',\''+esc(topic).replace(/'/g,"\\'")+'\')" style="width:100%;padding:15px;border-radius:14px;border:0;background:#2b2410;color:#f2c230;font:bold 17px inherit;margin-bottom:10px">🖥️ اعرضه على الشاشة</button>'+
      '<button onclick="ATT2.print(\''+esc(key)+'\',\''+esc(date)+'\',\''+esc(topic).replace(/'/g,"\\'")+'\')" style="width:100%;padding:15px;border-radius:14px;border:1.5px solid #d9c98a;background:#fffdf0;font:bold 16px inherit">🖨️ نزّل PDF للطباعة</button>'+
      '<div class="sub" style="text-align:center;margin-top:12px">الكود بيتغير لوحده كل أسبوع، وأي كود أسبوع فات بيترفض.</div>';
    m.scrollTop=0;
  });
}
window.ATT2.big=function(tk,date,topic){
  var o=document.createElement('div');
  o.id='attbig';
  o.setAttribute('style','position:fixed;inset:0;z-index:100006;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl;padding:16px');
  var url=location.origin+location.pathname+'member.html?w='+tk;
  var qr='';try{if(window.qrcode){var q=qrcode(0,'M');q.addData(url);q.make();qr=q.createSvgTag(10,6)}}catch(e){}
  o.innerHTML='<div style="font:bold 26px inherit;text-align:center">'+(topic?esc(topic):'حضور الأسبوع')+'</div>'+
    '<div style="font:bold 18px inherit;color:#666;margin:6px 0 10px">'+esc(fmt(date))+'</div>'+
    '<div style="width:100%;max-width:78vh">'+(qr||'')+'</div>'+
    '<div style="font:bold 34px monospace;letter-spacing:4px;direction:ltr;margin-top:8px">'+esc(tk)+'</div>'+
    '<div style="font:bold 17px inherit;color:#666;margin-top:8px">صوّر الكود وسجّل حضورك</div>'+
    '<button onclick="document.getElementById(\'attbig\').remove()" style="margin-top:14px;padding:12px 22px;border-radius:12px;border:0;background:#2b2410;color:#f2c230;font:bold 16px inherit">✕ قفل</button>';
  document.body.appendChild(o);
};

/* ===== صفحة A4 للطباعة ===== */
window.ATT2.print=function(key,date,topic){
  var tk='',_tk=null;
  token(key).then(function(t){
    var url=location.origin+location.pathname+'member.html?w='+t;
    var qr='';try{if(window.qrcode){var q=qrcode(0,'M');q.addData(url);q.make();qr=q.createSvgTag(9,6)}}catch(e){}
    var w=window.open('','_blank');
    if(!w){try{toast('المتصفح منع فتح صفحة الطباعة')}catch(e){}return}
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+esc(topic||'حضور')+'</title>'+
      '<style>@page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0;font-family:"Amiri","Noto Naskh Arabic",Tahoma,Arial,sans-serif;color:#14202e}'+
      '.sheet{width:186mm;height:273mm;margin:0 auto;border:3px solid #c9a227;border-radius:6mm;padding:10mm;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center}'+
      '.logo{width:34mm;height:34mm;border-radius:50%;object-fit:cover}'+
      'h1{font-size:30pt;margin:4mm 0 1mm}h2{font-size:20pt;margin:0;color:#7a1f1f}h3{font-size:26pt;margin:3mm 0 0}'+
      '.qr svg{width:96mm;height:96mm}'+
      '.tk{font:bold 22pt monospace;letter-spacing:3mm;direction:ltr;margin-top:3mm}'+
      '.foot{font-size:16pt;line-height:1.7}.sub{font-size:13pt;color:#555}'+
      '</style></head><body onload="setTimeout(function(){window.print()},350)">'+
      '<div class="sheet"><div><img class="logo" src="'+location.origin+location.pathname+'icon-192.png" alt="">'+
      '<h1>كنيسة السيدة العذراء مريم</h1><h2>دير ابو حنس</h2><div class="sub">اجتماع الأنبا موسى للشباب</div></div>'+
      '<div><h3>'+esc(topic||'حضور الأسبوع')+'</h3><div class="sub">'+esc(fmt(date))+' · أسبوع '+esc(key)+'</div></div>'+
      '<div class="qr">'+qr+'</div>'+
      '<div><div class="tk">'+esc(t)+'</div><div class="foot">صوّر الكود وسجّل حضورك</div>'+
      '<div class="foot" style="margin-top:2mm">التسجيل من ٦ لـ٧ مساءً يوم الجمعة بس</div><div class="sub">الكود بيترفض قبل ٦ وبعد ٧، وبيتغير لوحده كل أسبوع</div></div></div></body></html>');
    w.document.close();
  });
};

/* ===== زر تراجع على كارت كل مخدوم + لوحة الأسبوع ===== */
var T=null;
function tick(){
  try{
    var m=document.getElementById('main');
    if(m&&m.querySelector('#alist')&&!m.querySelector('#attwk'))panel();
    var list=document.getElementById('alist');
    if(list){
      var date=(typeof date!=='undefined')?date:null;
      [].forEach.call(list.querySelectorAll('.card'),function(c){
        var nameEl=c.querySelector('.name');if(!nameEl)return;
        var nm=(nameEl.textContent||'').trim();
        var marked=c.querySelector('.seg button.p,.seg button.a,.seg button.e');
        var has=[].some.call(c.querySelectorAll('.seg button'),function(b){return b.className});
        if(!has){var old=c.querySelector('.attundo');if(old)old.remove();return}
        if(c.querySelector('.attundo'))return;
        var b=document.createElement('button');
        b.className='attundo';
        b.textContent='↩ تراجع عن التسجيل';
        b.setAttribute('style','width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1.5px solid #e0b4b4;background:#fff5f5;color:#a11;font:bold 14px inherit');
        b.onclick=function(){
          try{
            var S2=window.S;var mm=S2.members.filter(function(x){return String(x.name).trim()===nm})[0];
            if(mm&&window.ATT2)ATT2.undo(mm.id,date);
          }catch(e){}
        };
        c.appendChild(b);
      });
    }
  }catch(e){}
}
try{setInterval(tick,1200);setTimeout(tick,1500)}catch(e){}
})();
