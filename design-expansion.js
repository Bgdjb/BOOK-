(()=>{'use strict';
const $=s=>document.querySelector(s);
const templates=[
['flash','بطاقات مراجعة','<div class="bk-template bk-flash"><span class="bk-tag">FLASH CARDS</span><h1>بطاقات المراجعة</h1><section><h2>السؤال</h2><p>اكتب السؤال هنا...</p></section><section><h2>الإجابة</h2><p>اكتب الإجابة المختصرة هنا...</p></section><p class="bk-note">تذكّر: راجع البطاقة ثم حاول استرجاع الإجابة دون النظر.</p></div>'],
['formula','ورقة قوانين','<div class="bk-template bk-formula"><span class="bk-tag">FORMULA SHEET</span><h1>ورقة القوانين</h1><h2>القانون الأساسي</h2><blockquote><p>اكتب القانون هنا</p></blockquote><h2>معاني الرموز</h2><ul><li>الرمز الأول = ...</li><li>الرمز الثاني = ...</li></ul><h2>مثال سريع</h2><p>المعطيات: ...</p><p>التطبيق: ...</p></div>'],
['check','قائمة مراجعة','<div class="bk-template bk-check"><span class="bk-tag">CHECKLIST</span><h1>قائمة المراجعة</h1><ul><li>□ فهمت الفكرة الرئيسية</li><li>□ حفظت التعريفات</li><li>□ حللت مثالاً</li><li>□ راجعت الأخطاء الشائعة</li><li>□ اختبرت نفسي</li></ul><blockquote><p>الموضوع الذي يحتاج مراجعة إضافية: ...</p></blockquote></div>'],
['two','صفحة بعمودين','<div class="bk-template bk-columns"><div><h2>الشرح الأساسي</h2><p>اكتب الفكرة والشرح هنا...</p><h2>التفاصيل</h2><p>أضف التفاصيل والأمثلة...</p></div><div><h2>ملاحظات مهمة</h2><ul><li>ملاحظة أولى</li><li>ملاحظة ثانية</li></ul><h2>تدريب</h2><p>اكتب سؤالاً للتطبيق...</p></div></div>'],
['timeline','خط زمني','<div class="bk-template bk-timeline"><span class="bk-tag">TIMELINE</span><h1>التسلسل الزمني</h1><ol><li><b>البداية</b><p>الحدث الأول وتاريخه.</p></li><li><b>التطور</b><p>الحدث الثاني وتاريخه.</p></li><li><b>النتيجة</b><p>ما الذي حدث في النهاية؟</p></li></ol></div>'],
['case','دراسة حالة','<div class="bk-template bk-case"><span class="bk-tag">CASE STUDY</span><h1>دراسة حالة</h1><h2>المشكلة</h2><p>صف الحالة أو السؤال.</p><h2>المعطيات</h2><ul><li>المعطى الأول</li><li>المعطى الثاني</li></ul><h2>التحليل</h2><p>اربط المعلومات بالقواعد.</p><h2>الاستنتاج</h2><blockquote><p>اكتب النتيجة النهائية.</p></blockquote></div>'],
['reading','قراءة وتحليل','<div class="bk-template bk-reading"><span class="bk-tag">READ & ANALYZE</span><h1>قطعة قراءة وتحليل</h1><blockquote><p>ضع القطعة هنا...</p></blockquote><h2>المفردات</h2><p>كلمة — معنى — مثال.</p><h2>الفكرة الرئيسية</h2><p>...</p><h2>أسئلة الفهم</h2><ol><li>...</li><li>...</li></ol></div>'],
['exam','نموذج امتحان','<div class="bk-template bk-exam"><span class="bk-tag">EXAM PAPER</span><h1>نموذج امتحان</h1><p>الاسم: .................... الصف: ............</p><hr><h2>السؤال الأول: اختر الإجابة الصحيحة</h2><ol><li>................................</li><li>................................</li></ol><h2>السؤال الثاني: علّل</h2><p>1- ................................</p><p>2- ................................</p><h2>السؤال الثالث: سؤال مقالي</h2><p>................................</p></div>']
];
function addPage(html,mode){if(typeof capturePage==='function')capturePage();pages.push({mode:mode||'content',html,design:{frame:$('#frameStyle')?.value||'simple',frameColor:$('#frameColor')?.value||'#315b59',pageSize:$('#pageSize')?.value||'a4'}});activePage=pages.length-1;renderPages();$('#designStudioStatus').textContent='تم إنشاء الصفحة الجديدة. عدّل النصوص والعناصر بحرية.'}
function button(label,fn){const b=document.createElement('button');b.type='button';b.className='btn btn-secondary';b.textContent=label;b.onclick=fn;return b}
function mount(){const host=$('#bookDesignStudio');if(!host||$('#bookDesignExpansion'))return;
const panel=document.createElement('div');panel.id='bookDesignExpansion';panel.className='bk-expansion';
const title=document.createElement('h4');title.textContent='✨ معرض قوالب إضافية — صفحات جاهزة قابلة للتعديل';
const desc=document.createElement('p');desc.className='muted';desc.textContent='اختر نوع الصفحة وسيتم إنشاء صفحة جديدة داخل كتابك، ويمكنك تغيير كل النصوص والتنسيقات.';
const gallery=document.createElement('div');gallery.className='bk-template-gallery';
templates.forEach(([id,name,html])=>gallery.append(button('＋ '+name,()=>addPage(html,'content'))));
const layoutTitle=document.createElement('h4');layoutTitle.textContent='🧩 أدوات تخطيط الصفحة';
const layout=document.createElement('div');layout.className='bk-layout-actions';
layout.append(button('إضافة صندوق معلومة',()=>{const p=$('#editablePage');if(p){p.insertAdjacentHTML('beforeend','<blockquote class="bk-callout"><b>معلومة مهمة</b><p>اكتب المعلومة هنا...</p></blockquote>');capturePage()}}));
layout.append(button('إضافة تحذير / تنبيه',()=>{const p=$('#editablePage');if(p){p.insertAdjacentHTML('beforeend','<div class="bk-warning"><b>انتبه!</b><p>اكتب الخطأ الشائع أو التنبيه هنا.</p></div>');capturePage()}}));
layout.append(button('إضافة عنوان فرعي مزخرف',()=>{const p=$('#editablePage');if(p){p.insertAdjacentHTML('beforeend','<h2 class="bk-heading">عنوان القسم الجديد</h2><p>اكتب الشرح هنا...</p>');capturePage()}}));
layout.append(button('إضافة فاصل أنيق',()=>{const p=$('#editablePage');if(p){p.insertAdjacentHTML('beforeend','<hr class="bk-divider">');capturePage()}}));
layout.append(button('إضافة مساحة ملاحظات',()=>{const p=$('#editablePage');if(p){p.insertAdjacentHTML('beforeend','<div class="bk-notes"><b>ملاحظاتك</b><p>................................................................</p><p>................................................................</p></div>');capturePage()}}));
panel.append(title,desc,gallery,layoutTitle,layout);
host.append(panel);
const preset=$('#coverPreset');if(preset){[['editorial','تحريري فاخر'],['neon','نيون تقني'],['botanical','طبيعي ونباتي'],['blueprint','مخطط هندسي'],['sports','رياضي حماسي'],['vintage','كلاسيكي'],['luxury','ذهبي فاخر']].forEach(([v,t])=>{if(![...preset.options].some(o=>o.value===v)){const o=document.createElement('option');o.value=v;o.textContent=t;preset.append(o)}})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,250));else setTimeout(mount,250);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="editor"]'))setTimeout(mount,250)});
})();