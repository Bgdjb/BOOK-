(()=>{'use strict';
const $=s=>document.querySelector(s);
const page=()=>$('#editablePage');
const current=()=>typeof pages!=='undefined'?pages[typeof activePage==='number'?activePage:0]:null;
const save=()=>{if(typeof capturePage==='function')capturePage()};
const insert=h=>{if(!page())return;page().focus();document.execCommand('insertHTML',false,h);save()};
const cmd=(c,v)=>{if(!page())return;page().focus();document.execCommand(c,false,v||null);save()};
const addPage=h=>{if(typeof pages==='undefined')return;save();pages.push({html:h||'<p><br></p>',design:{frame:$('#frameStyle')?.value||'simple',frameColor:$('#frameColor')?.value||'#315b59',pageSize:$('#pageSize')?.value||'a4'}});activePage=pages.length-1;renderPages()};
const setFrame=v=>{const x=$('#frameStyle');if(x){x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}))}};
const setFont=v=>{const x=$('#fontFamily');if(!x)return;let o=[...x.options].find(y=>y.value===v);if(!o){o=document.createElement('option');o.value=v;o.textContent=v;x.add(o)}x.value=v;x.dispatchEvent(new Event('change',{bubbles:true}))};
const setDesign=o=>{const p=current();if(p)p.design={...(p.design||{}),...o};if(o.background&&page())page().style.background=o.background;if(o.color&&page())page().style.color=o.color;if(o.backgroundImage&&page())page().style.backgroundImage=o.backgroundImage;save()};
const callout=(t,b,c)=>'<aside class="bk100-callout '+(c||'')+'"><b>'+t+'</b><p>'+b+'</p></aside>';
const groups=[
['تنسيق النص',[
['غامق','cmd','bold'],['مائل','cmd','italic'],['تحته خط','cmd','underline'],['يتوسطه خط','cmd','strikeThrough'],['نص مرتفع','cmd','superscript'],['نص منخفض','cmd','subscript'],['محاذاة يمين','cmd','justifyRight'],['محاذاة وسط','cmd','justifyCenter'],['محاذاة يسار','cmd','justifyLeft'],['ضبط النص','cmd','justifyFull']]],
['إضافة محتوى',[
['عنوان رئيسي','html','<h1>عنوان رئيسي</h1><p><br></p>'],['عنوان فرعي','html','<h2>عنوان فرعي</h2><p><br></p>'],['عنوان صغير','html','<h3>عنوان صغير</h3><p><br></p>'],['قائمة نقطية','cmd','insertUnorderedList'],['قائمة مرقمة','cmd','insertOrderedList'],['مربع معلومة','html',callout('معلومة مهمة','اكتب المعلومة الأساسية هنا.')],['مربع تنبيه','html',callout('تنبيه','اكتب التنبيه هنا.','warning')],['اقتباس بارز','html','<blockquote class="bk100-quote">اكتب قاعدة أو اقتباساً مهماً هنا.</blockquote>'],['مساحة ملاحظات','html',callout('ملاحظاتي','................................................<br>................................................','note')],['فاصل زخرفي','html','<hr class="bk100-divider"><p><br></p>']]],
['الرسوم التوضيحية',[
['مخطط ثلاث خطوات','html','<section class="bk100-graphic"><h2>خطوات العمل</h2><div class="bk100-flow"><span>١ · ابدأ</span><span>٢ · نفّذ</span><span>٣ · راجع</span></div></section>'],['دورة من أربع مراحل','html','<section class="bk100-graphic"><h2>دورة التعلّم</h2><div class="bk100-cycle"><b>افهم</b><b>اربط</b><b>طبّق</b><b>راجع</b></div></section>'],['خط زمني','html','<section class="bk100-graphic"><h2>الخط الزمني</h2><ol><li>البداية</li><li>التطور</li><li>النتيجة</li></ol></section>'],['هرم المعرفة','html','<section class="bk100-graphic"><h2>هرم المعرفة</h2><div class="bk100-pyramid"><b>الفكرة الرئيسية</b><b>الأفكار الداعمة</b><b>الأمثلة والتفاصيل</b></div></section>'],['مقارنة بين مفهومين','html','<table class="bk100-table"><tr><th>وجه المقارنة</th><th>المفهوم الأول</th><th>المفهوم الثاني</th></tr><tr><td>التعريف</td><td>...</td><td>...</td></tr><tr><td>الخصائص</td><td>...</td><td>...</td></tr></table>'],['تقسيم عمودين','html','<div class="bk100-columns"><section><h3>الجانب الأول</h3><p>...</p></section><section><h3>الجانب الثاني</h3><p>...</p></section></div>'],['تقسيم ثلاثة أعمدة','html','<div class="bk100-columns three"><section><h3>١</h3><p>...</p></section><section><h3>٢</h3><p>...</p></section><section><h3>٣</h3><p>...</p></section></div>'],['ثلاث بطاقات','html','<div class="bk100-cards"><section><b>الفكرة ١</b><p>شرح مختصر</p></section><section><b>الفكرة ٢</b><p>شرح مختصر</p></section><section><b>الفكرة ٣</b><p>شرح مختصر</p></section></div>'],['صندوق قانون','html','<div class="bk100-formula" dir="ltr">a² + b² = c²</div>'],['بطاقة مصطلح','html','<section class="bk100-term"><small>مصطلح مهم</small><h2>اكتب المصطلح</h2><p>التعريف المبسط والمثال.</p></section>']]],
['إدارة الصفحات',[
['صفحة جديدة','page','new'],['نسخ الصفحة','page','duplicate'],['حذف الصفحة','page','delete'],['نقل الصفحة للأعلى','page','up'],['نقل الصفحة للأسفل','page','down'],['الانتقال لأول صفحة','page','first'],['الانتقال لآخر صفحة','page','last'],['صفحة فارغة','page','blank'],['إنشاء غلاف','click','createCover'],['إضافة فهرس','page','toc']]],
['خلفيات الصفحات',[
['خلفية بيضاء','bg','#ffffff'],['خلفية كريمية','bg','#fff8e8'],['خلفية داكنة','bg','#172338'],['تدرج أزرق','bg','linear-gradient(135deg,#f5f9ff,#dbeafe)'],['تدرج أخضر','bg','linear-gradient(135deg,#f4fbf7,#d8eee3)'],['خلفية شبكة','pattern','grid'],['خلفية نقاط','pattern','dots'],['خلفية بنفسجية','bg','#f4efff'],['خلفية وردية','bg','#fff0f3'],['خلفية رمادية','bg','#f1f3f5']]],
['الإطارات والهوية',[
['إطار بسيط','frame','simple'],['إطار مزدوج','frame','double'],['إطار كلاسيكي','frame','classic'],['إطار مودرن','frame','modern'],['إطار مزخرف','frame','ornate'],['لون إطار ذهبي','color','#bd914c'],['لون إطار أخضر','color','#347a68'],['لون إطار أزرق','color','#3476a8'],['إضافة علامة مائية','watermark','set'],['إزالة العلامة المائية','watermark','clear']]],
['الخطوط',[
['خط Cairo','font','Cairo'],['خط Tajawal','font','Tajawal'],['خط Almarai','font','Almarai'],['خط IBM Plex Arabic','font','IBM Plex Sans Arabic'],['خط Amiri','font','Amiri'],['خط Noto Sans Arabic','font','Noto Sans Arabic'],['خط Arial','font','Arial'],['خط Georgia','font','Georgia'],['خط Merriweather','font','Merriweather'],['خط Montserrat','font','Montserrat']]],
['حجم النص والفقرة',[
['حجم 16','size','16px'],['حجم 18','size','18px'],['حجم 20','size','20px'],['حجم 24','size','24px'],['تباعد 1.5','line','1.5'],['تباعد 1.8','line','1.8'],['تباعد 2','line','2'],['تباعد 2.2','line','2.2'],['اتجاه من اليمين','direction','rtl'],['إزالة تنسيق التحديد','cmd','removeFormat']]],
['الصور والعناصر',[
['إدراج صورة','click','addImageBtn'],['مربع نص','click','addTextBox'],['إضافة شكل','click','addShape'],['إدراج جدول','click','addTable'],['ملصق نجمة','html','<div class="bk100-sticker">✦</div>'],['شريط عنوان','html','<div class="bk100-banner">✦ عنوان القسم ✦</div>'],['مكان صورة توضيحية','html','<div class="bk100-image-slot">＋ ضع الصورة هنا</div>'],['تدوير العنصر المحدد','object','rotate'],['تدوير حواف العنصر','object','round'],['حذف العنصر المحدد','click','deleteObject']]],
['أدوات التعلّم',[
['أهداف الدرس','html','<h2>أهداف التعلّم</h2><ul><li>أن تفهم الفكرة الأساسية</li><li>أن تفسر المفاهيم</li><li>أن تطبق ما تعلمته</li></ul>'],['مصطلحات الدرس','html','<h2>مصطلحات مهمة</h2><dl><dt>المصطلح الأول</dt><dd>التعريف...</dd><dt>المصطلح الثاني</dt><dd>التعريف...</dd></dl>'],['اختبار قصير','html','<h2>اختبر نفسك</h2><ol><li>السؤال الأول: ...</li><li>السؤال الثاني: ...</li><li>السؤال الثالث: ...</li></ol>'],['نموذج إجابة','html','<h2>نموذج الإجابة</h2><ol><li>الإجابة الأولى مع التعليل.</li><li>الإجابة الثانية مع الخطوات.</li></ol>'],['قائمة مراجعة','html','<h2>قائمة المراجعة</h2><p>☐ فهمت التعريفات</p><p>☐ راجعت القوانين</p><p>☐ حللت الأمثلة</p>'],['ملخص الدرس','html','<h2>ملخص الدرس</h2><ul><li>الفكرة الأساسية...</li><li>أهم قاعدة...</li><li>ما يجب تذكره...</li></ul>'],['مثال محلول','html','<section class="bk100-example"><b>مثال محلول</b><p>السؤال: ...</p><p>المعطيات: ...</p><p>خطوات الحل: ...</p><p>الإجابة: ...</p></section>'],['أخطاء شائعة','html',callout('أخطاء شائعة','١. الخطأ الأول وسببه.<br>٢. الخطأ الثاني وطريقة تجنبه.','warning')],['بطاقة سؤال وإجابة','html','<div class="bk100-flash"><b>سؤال</b><p>اكتب السؤال هنا...</p><hr><b>الإجابة</b><p>اكتب الإجابة هنا...</p></div>'],['نشاط تطبيقي','html','<section class="bk100-example"><h2>نشاط تطبيقي</h2><p>طبّق ما تعلمته على المثال التالي...</p><p>المطلوب: ...</p></section>']]],
['الحفظ والمراجعة',[
['حفظ الكتاب','click','saveBookBtn'],['تصدير PDF','click','exportBtn'],['عدّ الكلمات','stat','words'],['عدّ العناوين','stat','headings'],['البحث في الصفحة','stat','find'],['إخفاء أو إظهار قائمة الصفحات','page','togglePages'],['ملء الشاشة','page','fullscreen'],['تكبير الصفحة','page','zoomIn'],['تصغير الصفحة','page','zoomOut'],['تذكير بمراجعة المذكرة','stat','review']]]
];
const registeredToolCount=groups.reduce((n,g)=>n+g[1].length,0);if(registeredToolCount!==100)throw new Error('BOOK tool catalog must contain exactly 100 actions; found '+registeredToolCount);
function act(kind,arg){
 if(kind==='cmd')return cmd(arg);
 if(kind==='html')return insert(arg);
 if(kind==='bg')return setDesign({background:arg,backgroundImage:'none',color:arg==='#172338'?'#f3f6ff':'#172033'});
 if(kind==='pattern')return setDesign(arg==='grid'?{background:'#fff',backgroundImage:'linear-gradient(#dce5f0 1px,transparent 1px),linear-gradient(90deg,#dce5f0 1px,transparent 1px)',backgroundSize:'22px 22px',color:'#172033'}:{background:'#fff',backgroundImage:'radial-gradient(#c8d4e2 1px,transparent 1px)',backgroundSize:'16px 16px',color:'#172033'});
 if(kind==='frame')return setFrame(arg);
 if(kind==='color'){const x=$('#frameColor');if(x){x.value=arg;x.dispatchEvent(new Event('input',{bubbles:true}))}return}
 if(kind==='font')return setFont(arg);
 if(kind==='size'){if(page()){page().style.fontSize=arg;save()}return}
 if(kind==='line'){if(page()){page().style.lineHeight=arg;save()}return}
 if(kind==='direction'){if(page())page().dir=arg;save();return}
 if(kind==='click')return $('#'+arg)?.click();
 if(kind==='watermark'){const x=$('#watermarkText');if(!x)return;if(arg==='set'){const v=prompt('نص العلامة المائية','BOOK STUDIO');if(v===null)return;x.value=v}else x.value='';x.dispatchEvent(new Event('input',{bubbles:true}));return}
 if(kind==='object'){const x=$('.selected-object');if(!x){alert('حدد صورة أو عنصراً أولاً.');return}x.style.transform=arg==='rotate'?'rotate(5deg)':'';if(arg==='round')x.style.borderRadius='18px';save();return}
 if(kind==='stat'){const text=page()?.innerText||'';if(arg==='words')alert('عدد الكلمات التقريبي: '+(text.trim().match(/\S+/g)||[]).length);else if(arg==='headings')alert('عدد العناوين: '+(page()?.querySelectorAll('h1,h2,h3').length||0));else if(arg==='find'){const q=prompt('كلمة للبحث');if(q)alert('عدد مرات الظهور: '+(text.split(q).length-1))}else alert('احفظ الكتاب ثم راجع ترتيب الصفحات والمصادر قبل التصدير.');return}
 if(kind==='page'){
  let i=typeof activePage==='number'?activePage:0;
  if(arg==='new')return $('#addPageBtn')?.click();
  if(arg==='blank')return $('#blankPageBtn')?.click();
  if(arg==='duplicate'){save();pages.splice(i+1,0,JSON.parse(JSON.stringify(pages[i])));activePage=i+1;return renderPages()}
  if(arg==='delete'){if(pages.length>1&&confirm('حذف الصفحة الحالية؟')){pages.splice(i,1);activePage=Math.max(0,i-1);renderPages()}return}
  if(arg==='up'&&i>0){save();[pages[i-1],pages[i]]=[pages[i],pages[i-1]];activePage=i-1;return renderPages()}
  if(arg==='down'&&i<pages.length-1){save();[pages[i+1],pages[i]]=[pages[i],pages[i+1]];activePage=i+1;return renderPages()}
  if(arg==='first'||arg==='last'){save();activePage=arg==='first'?0:pages.length-1;return renderPages()}
  if(arg==='toc')return addPage('<h1>فهرس المذكرة</h1><ol><li>مقدمة</li><li>الدرس الأول</li><li>الدرس الثاني</li><li>التدريبات والمراجعة</li></ol>');
  if(arg==='togglePages')return $('.editor-layout')?.classList.toggle('bk-hide-pages');
  if(arg==='fullscreen'){const e=$('#view-editor');if(!document.fullscreenElement)e?.requestFullscreen?.();else document.exitFullscreen?.();return}
  if(arg==='zoomIn'||arg==='zoomOut'){const p=page();if(p){const z=Math.max(.7,Math.min(1.3,(Number(p.dataset.bkZoom)||1)+(arg==='zoomIn'?.1:-.1)));p.dataset.bkZoom=z;p.style.zoom=z}return}
 }
}
function mount(){
 const ribbon=$('#bkOfficeRibbon');if(!ribbon||$('#bk100Tab'))return;
 const tabs=ribbon.querySelector('.bk-ribbon-tabs'),panels=ribbon.querySelector('.bk-ribbon-panels');if(!tabs||!panels)return;
 const tab=document.createElement('button');tab.type='button';tab.id='bk100Tab';tab.className='bk-ribbon-tab';tab.textContent='✦ 100 أداة';tab.setAttribute('role','tab');tab.setAttribute('aria-selected','false');tabs.append(tab);
 const panel=document.createElement('div');panel.className='bk-ribbon-panel bk100-library';panel.dataset.ribbonPanel='bk100';panel.hidden=true;panels.append(panel);
 const head=document.createElement('div');head.className='bk100-head';const search=document.createElement('input');search.type='search';search.placeholder='ابحث عن أداة بالاسم...';search.setAttribute('aria-label','ابحث عن أداة');const count=document.createElement('span');head.append(search,count);panel.append(head);
 const total=groups.reduce((n,g)=>n+g[1].length,0);count.textContent=total+' أداة';
 groups.forEach((g,idx)=>{const d=document.createElement('details');d.className='bk100-group';d.open=idx===0;const s=document.createElement('summary');s.textContent=g[0]+' · '+g[1].length;d.append(s);const grid=document.createElement('div');grid.className='bk100-grid';g[1].forEach(item=>{const b=document.createElement('button');b.type='button';b.className='bk100-button';b.textContent=item[0];b.dataset.search=(g[0]+' '+item[0]).toLowerCase();b.onclick=()=>{try{act(item[1],item[2]);const m=$('#saveMessage');if(m)m.textContent='تم تنفيذ «'+item[0]+'». احفظ المشروع للاحتفاظ بالتغييرات.'}catch(e){console.error(e);const m=$('#saveMessage');if(m)m.textContent='تعذر تنفيذ الأداة: '+item[0]}};grid.append(b)});d.append(grid);panel.append(d)});
 search.oninput=()=>{const q=search.value.trim().toLowerCase();let n=0;panel.querySelectorAll('.bk100-group').forEach(d=>{let k=0;d.querySelectorAll('.bk100-button').forEach(b=>{const ok=!q||b.dataset.search.includes(q);b.hidden=!ok;if(ok)k++});d.hidden=!k;if(q)d.open=true;n+=k});count.textContent=n+' نتيجة من '+total};
 tab.onclick=()=>{tabs.querySelectorAll('[role=tab]').forEach(t=>t.setAttribute('aria-selected',String(t===tab)));panels.querySelectorAll('[data-ribbon-panel]').forEach(p=>p.hidden=p!==panel)};
 const fonts=$('#fontFamily');if(fonts){['Tajawal','Almarai','IBM Plex Sans Arabic','Amiri','Noto Sans Arabic','Noto Naskh Arabic','Readex Pro','Alexandria','Changa','El Messiri','Mada','Rubik','Lemonada','Baloo Bhaijaan 2','Scheherazade New','Inter','Lato','Merriweather','Montserrat','Poppins','Roboto','Oswald'].forEach(f=>{if(![...fonts.options].some(o=>o.value===f)){const o=document.createElement('option');o.value=f;o.textContent=f;fonts.append(o)}})}
 if(!document.querySelector('link[data-bk100-fonts]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.bk100Fonts='1';l.href='https://fonts.googleapis.com/css2?family=Almarai:wght@400;700&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Inter:wght@400;600;700&family=Alexandria:wght@400;600;700&family=Lato:wght@400;700&family=Lemonada:wght@400;700&family=Mada:wght@400;700&family=Merriweather:wght@400;700&family=Montserrat:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&family=Noto+Sans+Arabic:wght@400;700&family=Oswald:wght@400;700&family=Poppins:wght@400;600;700&family=Readex+Pro:wght@400;700&family=Roboto:wght@400;700&family=Rubik:wght@400;700&family=Scheherazade+New:wght@400;700&family=Tajawal:wght@400;700&display=swap';document.head.append(l)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,850));else setTimeout(mount,850);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="editor"]'))setTimeout(mount,250)});
})();