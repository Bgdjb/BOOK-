/* BOOK STUDIO — non-destructive runtime health checks */
(()=>{'use strict';
const $=s=>document.querySelector(s);
function mount(){
 const host=$('#view-studio');if(!host||$('#studioHealth'))return;
 const panel=document.createElement('section');panel.id='studioHealth';panel.className='panel studio-health';
 panel.innerHTML='<div class="panel-head"><div><h3>🩺 فحص سلامة BOOK STUDIO</h3><p class="muted">اختبارات تشخيصية لا تغيّر كتبك أو ملفاتك.</p></div><button id="runStudioHealth" class="btn btn-secondary" type="button">تشغيل الفحص</button></div><div id="studioHealthResults" class="health-results"><p class="muted">اضغط تشغيل الفحص لعرض حالة المكونات الأساسية.</p></div>';
 const notice=host.querySelector('.notice');(notice||host).insertAdjacentElement('afterend',panel);
 $('#runStudioHealth').addEventListener('click',run);
}
async function run(){
 const out=$('#studioHealthResults');out.replaceChildren();
 const checks=[];
 const add=(name,ok,detail)=>checks.push({name,ok,detail});
 add('محرر الصفحات',!!document.querySelector('#editablePage[contenteditable="true"]'),'وجود مساحة كتابة قابلة للتحرير');
 add('أزرار الحفظ والتصدير',!!document.querySelector('#saveBookBtn')&&!!document.querySelector('#exportBtn'),'الحفظ المحلي وتصدير الطباعة');
 add('إدارة الصفحات',!!document.querySelector('#pageManager'),'إضافة ونسخ وحذف وترتيب الصفحات');
 add('مكتبة المراجع',!!document.querySelector('#fileInput')&&!!document.querySelector('#referenceList'),'اختيار ملفات وعرض المراجع');
 add('استوديو التصميم',!!document.querySelector('#bookDesignStudio')||!!document.querySelector('#manualStudio'),'واجهة التصميم المتقدمة');
 add('صانع المذكرات',!!document.querySelector('#aiMaker')&&!!document.querySelector('#aiGenerate'),'واجهة إنشاء المذكرات بالذكاء الاصطناعي');
 add('الإنترنت',navigator.onLine,'الاتصال مطلوب لبعض خدمات AI وOCR؛ الوظائف المحلية تبقى متاحة');
 add('تصدير PDF',typeof window.print==='function','يعتمد التصدير الحالي على نافذة الطباعة وحفظ PDF من المتصفح');
 try{
  if(!('indexedDB'in window))throw Error('IndexedDB غير متاح');
  const db=await new Promise((resolve,reject)=>{const q=indexedDB.open('book-genius-db');q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)});
  const hasRefs=db.objectStoreNames.contains('refs'),hasBooks=db.objectStoreNames.contains('books');
  add('قاعدة البيانات المحلية',hasRefs&&hasBooks,'مخازن الكتب والمراجع '+(hasRefs&&hasBooks?'موجودة':'غير مكتملة'));
  db.close();
 }catch(e){add('قاعدة البيانات المحلية',false,e.message||'تعذر فتح قاعدة البيانات')}
 try{const reg='serviceWorker'in navigator?await navigator.serviceWorker.getRegistration():null;add('التشغيل كتطبيق PWA',!!reg,reg?'Service Worker مسجل':'لم يتم العثور على Service Worker؛ افتح التطبيق عبر HTTPS وأعد التحميل')}catch(e){add('التشغيل كتطبيق PWA',false,e.message)}
 checks.forEach(c=>{const row=document.createElement('div');row.className='health-row';const mark=document.createElement('b');mark.className=c.ok?'health-ok':'health-warn';mark.textContent=c.ok?'✓':'!';const body=document.createElement('div');const title=document.createElement('strong');title.textContent=c.name;const detail=document.createElement('small');detail.textContent=c.detail;body.append(title,detail);row.append(mark,body);out.append(row)});
 const passed=checks.filter(x=>x.ok).length,summary=document.createElement('p');summary.className='health-summary';summary.textContent='اجتاز '+passed+' من '+checks.length+' فحوصات. هذه فحوصات سلامة أساسية وليست اختبارًا شاملًا لكل سلوك أو لكل جهاز.';out.prepend(summary);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,650));else setTimeout(mount,650);
})();