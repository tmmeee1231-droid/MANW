(()=>{"use strict";
const KEY="manw_diagnostic_log_v1",MAX=100;
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return[]}};
const save=a=>{try{localStorage.setItem(KEY,JSON.stringify(a.slice(-MAX)))}catch{}};
function explain(message,source="") {
 const s=String(message||"").toLowerCase();
 if(/failed to fetch|networkerror|load failed|err_internet|timeout|timed out|aborterror/.test(s))return ["مشكلة اتصال بالشبكة أو الخادم","تأكد من الإنترنت وحالة الخادم، ثم جرّب مجدداً."];
 if(/401|403|unauthorized|forbidden|api.?key|invalid.?key/.test(s))return ["مفتاح API أو صلاحيات غير صحيحة","راجع المفتاح والصلاحيات وإعدادات الخادم."];
 if(/429|quota|rate.?limit|resource_exhausted/.test(s))return ["تم بلوغ حد الاستخدام أو الطلبات","انتظر قليلاً أو راجع حصة الخدمة."];
 if(/speech|tts|text.?to.?speech|synthesis|نطق|صوت/.test(s))return ["مشكلة في خدمة تحويل النص إلى صوت","تأكد من تثبيت محرك تحويل النص إلى كلام وحزمة الصوت، واختر صوتاً عربياً من إعدادات أندرويد."];
 if(/microphone|permission|notallowed|audio.?capture|speech.?recognition/.test(s))return ["صلاحية الميكروفون أو خدمة التعرف على الكلام","راجع إذن الميكروفون وخدمة التعرف على الكلام في إعدادات الهاتف."];
 if(/image|photo|canvas|decode|file|صور|صورة/.test(s))return ["مشكلة في معالجة صورة أو ملف","تأكد من سلامة الملف وصيغته ومساحة التخزين."];
 if(/syntaxerror|referenceerror|typeerror|is not a function|null|undefined/.test(s))return ["خطأ برمجي داخل التطبيق","قد يكون هناك عنصر أو مكتبة غير محمّلة؛ راجع تفاصيل الخطأ واسم الملف والسطر."];
 if(/http 5\d\d| 5\d\d|internal server/.test(s))return ["عطل مؤقت في الخادم","راجع سجلات الخادم وحالة الخدمة ثم أعد المحاولة."];
 if(/http 4\d\d/.test(s))return ["الخادم رفض الطلب","راجع البيانات المرسلة والصلاحيات وإعدادات واجهة API."];
 return ["سبب غير محدد تلقائياً","افتح التفاصيل وانسخ رسالة الخطأ لفحصها."];
}
function report(message,source="التطبيق",details=""){
 const a=read(),m=String(message||"خطأ غير معروف"),[cause,fix]=explain(m,source);
 a.push({id:Date.now()+Math.random(),time:new Date().toLocaleString("ar-EG"),message:m,source,cause,fix,details:String(details||"").slice(0,5000)});
 save(a);renderBadge();
}
window.MANW_DIAG={report,list:read,clear:()=>{save([]);render()}};
function renderBadge(){const b=document.getElementById("manwDiagCount");if(b)b.textContent=read().length?String(read().length):""}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function render(){
 const list=read(),host=document.getElementById("manwDiagList");if(!host)return;
 host.innerHTML=list.length?list.slice().reverse().map(x=>'<article class="manw-diag-item"><b>'+esc(x.cause)+'</b><small>'+esc(x.time)+' · '+esc(x.source)+'</small><p>'+esc(x.message)+'</p><p class="manw-diag-fix">الحل المقترح: '+esc(x.fix)+'</p><details><summary>تفاصيل الخطأ</summary><pre>'+esc(x.details||"لا توجد تفاصيل إضافية")+'</pre></details></article>').join(""):'<p class="manw-diag-empty">لا توجد أعطال مسجلة حالياً ✓</p>';
 renderBadge();
}
function mount(){
 if(document.getElementById("manwDiagButton"))return;
 const style=document.createElement("style");style.textContent='#manwDiagButton{position:fixed;left:12px;bottom:105px;z-index:30;background:#16070b;color:#ff5367;border:1px solid #b51b32;border-radius:5px;padding:9px 12px;font:700 12px system-ui;box-shadow:0 0 16px #f13}#manwDiagCount{background:#f23;color:#fff;border-radius:20px;padding:1px 5px;margin-inline-start:4px}#manwDiagPanel{display:none;position:fixed;inset:0;z-index:40;background:#000d;padding:14px;align-items:center;justify-content:center}#manwDiagPanel.open{display:flex}#manwDiagPanel .manw-diag-box{width:min(100%,620px);max-height:85dvh;overflow:auto;background:#080b0c;border:1px solid #e21b35;padding:16px;color:#f5f5f5;font:14px system-ui}#manwDiagPanel h2{margin:0 0 12px;color:#ff4058}#manwDiagPanel button{background:#19070b;color:#fff;border:1px solid #8e1b2d;border-radius:4px;padding:9px;margin:4px}#manwDiagList{display:grid;gap:10px}.manw-diag-item{border:1px solid #51202a;padding:10px;background:#0d1011}.manw-diag-item small{display:block;color:#aaa;margin-top:5px}.manw-diag-item p{overflow-wrap:anywhere}.manw-diag-fix{color:#ff9aa6}.manw-diag-item pre{white-space:pre-wrap;overflow-wrap:anywhere;color:#ccc}.manw-diag-empty{color:#8f9}';
 document.head.append(style);
 const b=document.createElement("button");b.id="manwDiagButton";b.innerHTML='⚠ تشخيص الأعطال <span id="manwDiagCount"></span>';b.onclick=()=>{document.getElementById("manwDiagPanel").classList.add("open");render()};document.body.append(b);
 const p=document.createElement("div");p.id="manwDiagPanel";p.innerHTML='<div class="manw-diag-box"><h2>⚠ تشخيص أعطال MANW</h2><p>يسجل التطبيق الأخطاء ويعرض سبباً محتملاً وخطوات فحص. التشخيص آلي وقد يحتاج مراجعة السجلات.</p><div id="manwDiagList"></div><div style="margin-top:12px"><button id="manwDiagCopy">نسخ تقرير الأعطال</button><button id="manwDiagClear">مسح السجل</button><button id="manwDiagClose">إغلاق</button></div></div>';document.body.append(p);
 document.getElementById("manwDiagClose").onclick=()=>p.classList.remove("open");
 document.getElementById("manwDiagClear").onclick=()=>{if(confirm("تمسح كل سجل الأعطال؟"))window.MANW_DIAG.clear()};
 document.getElementById("manwDiagCopy").onclick=()=>{const t=JSON.stringify(read(),null,2);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(()=>alert("تم نسخ تقرير الأعطال")).catch(()=>prompt("انسخ التقرير:",t));else prompt("انسخ التقرير:",t)};
 render();
}
window.addEventListener("error",e=>report(e.message||"خطأ JavaScript",e.filename||"JavaScript",e.error?.stack||("السطر: "+e.lineno)));
window.addEventListener("unhandledrejection",e=>{const r=e.reason;report(r?.message||r||"Promise rejection","عملية غير مكتملة",r?.stack||"")});
const originalFetch=window.fetch.bind(window);
window.fetch=async(...args)=>{const url=String(args[0]?.url||args[0]||"");try{const res=await originalFetch(...args);if(!res.ok)report("HTTP "+res.status+" "+res.statusText,url);return res}catch(e){report(e?.message||e,"اتصال الشبكة: "+url,e?.stack||"");throw e}};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();