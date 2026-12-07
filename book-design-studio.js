(()=>{'use strict';
const $=s=>document.querySelector(s);
let coverImageData='',styleImageData='';
let palette=[],visualFeatures={},aiAnalysis=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mount(){
 const editor=$('#view-editor');if(!editor||$('#bookDesignStudio'))return;
 const panel=document.createElement('section');panel.id='bookDesignStudio';panel.className='design-studio panel';
 panel.innerHTML=`
 <div class="panel-head"><div><h3>🎨 استوديو تصميم الغلاف والفريمات والمحتوى</h3><p class="muted">ثلاثة مسارات مستقلة للتصميم + ذاكرة ألوان تتعلم من مراجعك.</p></div></div>
 <div class="design-mode-row">
  <button type="button" class="btn btn-secondary" data-mode="cover">📕 تصميم غلاف</button>
  <button type="button" class="btn btn-secondary" data-mode="frame">▣ فريم فقط</button>
  <button type="button" class="btn btn-secondary" data-mode="content">📄 تصميم المضمون</button>
 </div>
 <div class="content-template-tools"><label>قالب صفحة المضمون<select id="contentTemplate" class="title-input"><option value="lesson">شرح درس</option><option value="summary">ملخص سريع</option><option value="quiz">أسئلة وتدريبات</option><option value="vocabulary">مصطلحات وتعريفات</option><option value="comparison">مقارنة وجدول</option><option value="steps">خطوات حل</option></select></label><button id="createContentPage" class="btn btn-secondary" type="button">إنشاء صفحة بالقالب</button></div><div class="design-cover-tools">
  <label>عنوان الغلاف<input id="coverTitle" class="title-input" value="عنوان الكتاب"></label>
  <label>العنوان الفرعي<input id="coverSubtitle" class="title-input" placeholder="المادة أو وصف الكتاب"></label>
  <label>اسم المؤلف<input id="coverAuthor" class="title-input" placeholder="إعداد: ..."></label>
  <label>نمط الغلاف<select id="coverPreset" class="title-input"><option value="midnight">ليلي أنيق</option><option value="academic">أكاديمي</option><option value="comic">كوميك تعليمي</option><option value="minimal">Minimal</option><option value="geometry">هندسي</option></select></label>
  <label class="file-label btn btn-secondary">إضافة صورة للغلاف<input id="coverImage" type="file" accept="image/png,image/jpeg,image/webp"></label>
  <button id="createCover" class="btn btn-primary" type="button">إنشاء / تحديث الغلاف</button>
 </div>
 <div class="design-reference-tools">
  <h4>🧠 ذاكرة التصميم — حلّل مرجعاً من Pinterest أو Canva</h4>
  <label>مصدر المرجع<select id="styleSourcePlatform" class="title-input"><option value="pinterest">Pinterest</option><option value="canva">Canva</option><option value="adobe_express">Adobe Express</option><option value="figma">Figma</option><option value="other">مصدر آخر</option></select></label>
  <label>رابط المرجع (اختياري)<input id="styleSourceUrl" class="title-input" type="url" placeholder="رابط التصميم أو الـPin"></label>
  <p class="muted">نزّل صورة تملك حق استخدامها أو لديك إذن بها، ثم ارفعها هنا. BOOK يستخرج لوحة الألوان ويخزن تفضيلات التصميم على جهازك.</p>
  <label class="file-label btn btn-secondary">اختيار صورة مرجعية<input id="styleReferenceImage" type="file" accept="image/png,image/jpeg,image/webp"></label>
  <label>ملاحظاتك عن التصميم<textarea id="styleReferenceNotes" class="notes" placeholder="مثلاً: عنوان كبير، مساحة بيضاء، لونان أساسيان، رسومات بسيطة..."></textarea></label>
  <div id="stylePalette" class="style-palette"><span class="muted">ارفع صورة لتحليل ألوانها.</span></div>
  <div class="design-mode-row"><button id="analyzeStyle" class="btn btn-primary" type="button">تحليل الألوان</button><button id="analyzeStyleAI" class="btn btn-primary" type="button">تحليل ذكي بالذكاء الاصطناعي</button><button id="applyPalette" class="btn btn-secondary" type="button" disabled>تطبيق الألوان على الصفحة</button><button id="saveLearnedStyle" class="btn btn-secondary" type="button" disabled>حفظ في ذاكرة التصميم</button></div>
  <div id="styleAIResult" class="style-ai-result muted">التحليل الذكي يقرأ التكوين والهرمية والخطوط والمساحات، ويحتاج مفتاح Gemini المحفوظ في الاستوديو.</div><div id="styleMemoryList" class="style-memory-list"></div><small class="muted">اضغط على أي نمط محفوظ لتطبيق لوحة ألوانه على الصفحة الحالية.</small>
  <p id="designStudioStatus" class="muted" role="status"></p>
 </div>`;
 const heading=editor.querySelector('.section-heading');heading.insertAdjacentElement('afterend',panel);
 panel.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>createMode(b.dataset.mode)));
 $('#createContentPage').addEventListener('click',()=>createMode('content'));
 $('#coverImage').addEventListener('change',e=>readImage(e.target.files[0],v=>{coverImageData=v;$('#designStudioStatus').textContent='صورة الغلاف جاهزة.'}));
 $('#styleReferenceImage').addEventListener('change',e=>{readImage(e.target.files[0],v=>{styleImageData=v;$('#designStudioStatus').textContent='الصورة المرجعية جاهزة للتحليل.'})});
 $('#createCover').addEventListener('click',makeCover);
 $('#analyzeStyle').addEventListener('click',analyzeReference);
 $('#analyzeStyleAI').addEventListener('click',analyzeWithAI);
 $('#applyPalette').addEventListener('click',applyColors);
 $('#saveLearnedStyle').addEventListener('click',saveStyle);
 renderMemory();document.querySelector('[data-view="editor"]')?.addEventListener('click',()=>setTimeout(renderMemory,180));
}
function readImage(file,done){if(!file)return;if(file.size>8*1024*1024){$('#designStudioStatus').textContent='الصورة أكبر من 8 ميجابايت. اختر صورة أصغر.';return}const r=new FileReader();r.onload=()=>done(String(r.result));r.onerror=()=>$('#designStudioStatus').textContent='تعذرت قراءة الصورة.';r.readAsDataURL(file)}
function createMode(mode){
 if(typeof capturePage==='function')capturePage();
 if(mode==='cover'){makeCover();return}
 if(mode==='frame'){pages.push({mode:'frame',html:'<p><br></p>',design:{frame:$('#frameStyle')?.value==='none'?'double':($('#frameStyle')?.value||'double'),frameColor:$('#frameColor')?.value||'#315b59',pageSize:$('#pageSize')?.value||'a4'}})}
 else {const templates={
 lesson:'<div class="content-kicker">LESSON</div><h1>عنوان الدرس</h1><p>اكتب تمهيداً بسيطاً يوضح فكرة الدرس.</p><h2>الفكرة الأساسية</h2><blockquote><p>ضع القاعدة أو المعلومة المهمة هنا.</p></blockquote><h2>شرح خطوة بخطوة</h2><ol><li>الخطوة الأولى</li><li>الخطوة الثانية</li><li>مثال تطبيقي</li></ol><h2>مثال محلول</h2><p>السؤال: ...</p><p>الحل: ...</p><h2>تدرّب بنفسك</h2><p>اكتب سؤالاً قصيراً للتطبيق.</p>',
 summary:'<div class="content-kicker">QUICK NOTES</div><h1>ملخص الدرس</h1><h2>أهم الأفكار</h2><ul><li>الفكرة الأولى</li><li>الفكرة الثانية</li><li>الفكرة الثالثة</li></ul><blockquote><p>تذكّر: اكتب أهم قاعدة في سطر واحد.</p></blockquote><h2>قبل الامتحان</h2><p>أهم النقاط التي يجب مراجعتها...</p>',
 quiz:'<div class="content-kicker">PRACTICE</div><h1>تدريبات وأسئلة</h1><h2>اختر الإجابة الصحيحة</h2><ol><li>السؤال الأول: ...</li><li>السؤال الثاني: ...</li></ol><h2>علّل / اشرح</h2><p>1- ...</p><p>2- ...</p><h2>الإجابات النموذجية</h2><p>اكتب الإجابة مع خطوات التفكير.</p>',
 vocabulary:'<div class="content-kicker">KEY TERMS</div><h1>مصطلحات وتعريفات</h1><table><tbody><tr><th>المصطلح</th><th>التعريف</th></tr><tr><td>مصطلح 1</td><td>اكتب التعريف</td></tr><tr><td>مصطلح 2</td><td>اكتب التعريف</td></tr><tr><td>مصطلح 3</td><td>اكتب التعريف</td></tr></tbody></table><h2>مثال على الاستخدام</h2><p>...</p>',
 comparison:'<div class="content-kicker">COMPARE</div><h1>مقارنة بين مفهومين</h1><table><tbody><tr><th>وجه المقارنة</th><th>المفهوم الأول</th><th>المفهوم الثاني</th></tr><tr><td>التعريف</td><td>...</td><td>...</td></tr><tr><td>الخصائص</td><td>...</td><td>...</td></tr><tr><td>مثال</td><td>...</td><td>...</td></tr></tbody></table><h2>الخلاصة</h2><p>ما أهم فرق بينهما؟</p>',
 steps:'<div class="content-kicker">STEP BY STEP</div><h1>طريقة الحل</h1><ol><li><b>افهم المطلوب:</b> اكتب المعطيات.</li><li><b>اختر القانون:</b> حدد القاعدة المناسبة.</li><li><b>طبّق:</b> عوّض ورتّب الخطوات.</li><li><b>راجع:</b> تحقق من النتيجة والوحدة.</li></ol><blockquote><p>خطأ شائع: اكتب هنا أكثر خطأ يجب تجنبه.</p></blockquote>'
};const chosen=$('#contentTemplate')?.value||'lesson';pages.push({mode:'content',html:templates[chosen]||templates.lesson,design:{frame:$('#frameStyle')?.value||'simple',frameColor:$('#frameColor')?.value||'#315b59',pageSize:$('#pageSize')?.value||'a4'}});}
 activePage=pages.length-1;renderPages();$('#designStudioStatus').textContent=mode==='frame'?'تم إنشاء صفحة فريم فقط.': 'تم إنشاء صفحة للمحتوى.';
}
function makeCover(){
 if(typeof capturePage==='function')capturePage();
 const title=$('#coverTitle').value.trim()||'عنوان الكتاب',sub=$('#coverSubtitle').value.trim(),author=$('#coverAuthor').value.trim(),preset=$('#coverPreset').value;
 const themes={midnight:'linear-gradient(145deg,#101827,#263b5b 55%,#735c8c)',academic:'linear-gradient(145deg,#f4ead7,#d8e5dc)',comic:'linear-gradient(145deg,#f6d44b,#f08c52 55%,#e65f71)',minimal:'linear-gradient(145deg,#f7f7f4,#dfe7e7)',geometry:'linear-gradient(145deg,#142e36,#267c79 55%,#e0aa54)'};
 const dark=preset==='midnight'||preset==='geometry',color=dark?'#fff':'#172033';
 const image=coverImageData&&coverImageData.startsWith('data:image/')?'<img class="book-cover-image" src="'+coverImageData+'" alt="صورة الغلاف">':'';
 const html='<div class="book-cover cover-'+preset+'" style="--cover-bg:'+themes[preset]+';--cover-ink:'+color+'">'+image+'<div class="cover-orbit"></div><div class="cover-kicker">BOOK GENIUS • '+(sub?'EDUCATION':'LEARNING')+'</div><div class="cover-title">'+esc(title)+'</div><div class="cover-subtitle">'+esc(sub)+'</div><div class="cover-author">'+esc(author)+'</div><div class="cover-footer">LEARN • CREATE • GROW</div></div>';
 const current=pages[activePage];
 if(current&&current.mode==='cover'){current.html=html;current.design={...(current.design||{}),frame:'none',pageSize:$('#pageSize')?.value||'a4'}}
 else {pages.push({mode:'cover',html,design:{frame:'none',pageSize:$('#pageSize')?.value||'a4'}});activePage=pages.length-1}
 renderPages();$('#designStudioStatus').textContent='تم إنشاء الغلاف. يمكنك تعديل النص داخل الصفحة ثم حفظ الكتاب.';
}
function analyzeReference(){
 if(!styleImageData||!styleImageData.startsWith('data:image/')){$('#designStudioStatus').textContent='ارفع صورة مرجعية أولاً.';return}
 const img=new Image();img.onload=()=>{
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});canvas.width=48;canvas.height=48;ctx.drawImage(img,0,0,48,48);
  const data=ctx.getImageData(0,0,48,48).data,buckets=new Map();let totalLuma=0,totalSat=0,white=0,minLuma=255,maxLuma=0,edges=0,prev=0,count=0;
  for(let i=0;i<data.length;i+=4){
   const rr=data[i],gg=data[i+1],bb=data[i+2],r=Math.round(rr/32)*32,g=Math.round(gg/32)*32,b=Math.round(bb/32)*32,k=[Math.min(255,r),Math.min(255,g),Math.min(255,b)].map(x=>x.toString(16).padStart(2,'0')).join('');
   const l=.2126*rr+.7152*gg+.0722*bb,mx=Math.max(rr,gg,bb),mn=Math.min(rr,gg,bb);
   buckets.set('#'+k,(buckets.get('#'+k)||0)+1);totalLuma+=l;totalSat+=mx?((mx-mn)/mx):0;if(l>235)white++;minLuma=Math.min(minLuma,l);maxLuma=Math.max(maxLuma,l);if(count%48!==0&&Math.abs(l-prev)>35)edges++;prev=l;count++;
  }
  visualFeatures={aspectRatio:(img.naturalWidth/img.naturalHeight).toFixed(2),brightness:Math.round(totalLuma/count),saturation:Math.round(totalSat/count*100),whiteSpace:Math.round(white/count*100),contrast:Math.round(maxLuma-minLuma),edgeDensity:Math.round(edges/count*100)};
  palette=[...buckets.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);canvas.width=0;canvas.height=0;
  const metrics=document.createElement('small');metrics.className='style-metrics';metrics.textContent='الأبعاد '+visualFeatures.aspectRatio+' • السطوع '+visualFeatures.brightness+'/255 • التشبع '+visualFeatures.saturation+'% • المساحات الفاتحة '+visualFeatures.whiteSpace+'% • التباين '+visualFeatures.contrast;
  $('#stylePalette').replaceChildren(metrics);palette.forEach(c=>{const sw=document.createElement('button');sw.type='button';sw.className='palette-swatch';sw.style.background=c;sw.title=c;sw.addEventListener('click',()=>{if($('#frameColor'))$('#frameColor').value=c});$('#stylePalette').append(sw)});
  $('#applyPalette').disabled=false;$('#saveLearnedStyle').disabled=false;$('#designStudioStatus').textContent='تم تحليل لوحة الألوان والسطوع والتشبع والمساحات الفاتحة والتباين. هذا تحليل بصري مساعد وليس تدريباً لنموذج جديد.';
 };img.onerror=()=>$('#designStudioStatus').textContent='تعذر تحليل الصورة.';img.src=styleImageData;
}
async function analyzeWithAI(){
 if(!styleImageData||!styleImageData.startsWith('data:image/')){$('#designStudioStatus').textContent='ارفع صورة مرجعية أولاً.';return}
 const key=sessionStorage.getItem('book_gemini_key');
 if(!key){$('#designStudioStatus').textContent='افتح صانع المذكرات في محرر الكتب واحفظ مفتاح Gemini في الجلسة أولاً.';return}
 const btn=$('#analyzeStyleAI');btn.disabled=true;$('#designStudioStatus').textContent='جارٍ إرسال الصورة إلى Gemini لتحليل التكوين والتصميم...';
 try{
  const match=styleImageData.match(/^data:(image[/][a-zA-Z0-9.+-]+);base64,(.+)$/);if(!match)throw new Error('صيغة الصورة غير مدعومة.');
  const prompt='حلل هذه الصورة المرجعية بصرياً من أجل إنشاء تصميم تعليمي أصلي، ولا تنسخها. أعد JSON صالحاً فقط بهذه الحقول: visualStyle (وصف عام)، layout (توزيع العناصر)، hierarchy (ترتيب العناوين والمعلومات)، typography (خصائص الخطوط دون تخمين اسم خط غير واضح)، palette (3 إلى 6 ألوان hex)، whitespace (المساحات الفارغة)، imageTreatment (طريقة استخدام الصور والرسوم)، reusableRules (مصفوفة قواعد عامة قابلة لإعادة الاستخدام)، coverIdea (اقتراح غلاف أصلي)، interiorIdea (اقتراح صفحة داخلية أصلية). لا تستنتج هوية المصمم أو صاحب الصورة. لا تكرر نصوصاً أو شعارات محمية. اكتب بالعربية.';
  const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt},{inline_data:{mime_type:match[1],data:match[2]}}]}],generationConfig:{temperature:0.2,responseMimeType:'application/json'}})});
  const data=await response.json();if(!response.ok)throw new Error(data.error?.message||'تعذر الاتصال بـ Gemini');
  const raw=data.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')||'';const clean=raw.trim().replace(/^`{3}(?:json)?\s*/i,'').replace(/\s*`{3}$/,'');aiAnalysis=JSON.parse(clean);
  $('#styleAIResult').textContent=JSON.stringify(aiAnalysis,null,2);$('#saveLearnedStyle').disabled=false;$('#designStudioStatus').textContent='اكتمل التحليل الذكي. احفظ النمط في ذاكرة التصميم لاستخدامه في إنشاء المذكرات.';
 }catch(e){$('#designStudioStatus').textContent='تعذر التحليل الذكي: '+(e.message||'خطأ غير معروف')}
 finally{btn.disabled=false}
}
function applyColors(){if(!palette.length)return;const chosen=palette[0];if($('#frameColor'))$('#frameColor').value=chosen;if($('#frameStyle'))$('#frameStyle').value='simple';const p=pages[activePage];if(p){p.design={...(p.design||{}),frame:'simple',frameColor:chosen};renderPages()}$('#designStudioStatus').textContent='تم تطبيق اللون الأساسي على إطار الصفحة الحالية.'}
async function saveStyle(){
 try{const settings=await all('settings'),old=settings.find(x=>x.id===21)||{id:21,styles:[]};old.styles=old.styles||[];old.styles.push({id:Date.now(),name:'مرجع تصميم '+(old.styles.length+1),palette:[...palette],features:{...visualFeatures},aiAnalysis,source:$('#styleSourcePlatform')?.value||'other',sourceUrl:$('#styleSourceUrl')?.value.trim()||'',notes:$('#styleReferenceNotes').value.trim(),createdAt:new Date().toISOString()});await put('settings',old);$('#designStudioStatus').textContent='تم حفظ خصائص المرجع في ذاكرة التصميم المحلية.';renderMemory()}catch(e){$('#designStudioStatus').textContent='تعذر حفظ ذاكرة التصميم: '+e.message}
}
async function renderMemory(){try{const settings=await all('settings'),data=settings.find(x=>x.id===21),host=$('#styleMemoryList');if(!host)return;host.replaceChildren();(data?.styles||[]).slice(-8).reverse().forEach(item=>{const row=document.createElement('div');row.className='style-memory-row';row.addEventListener('click',()=>{palette=item.palette||[];if(palette.length){if($('#frameColor'))$('#frameColor').value=palette[0];if($('#frameStyle'))$('#frameStyle').value='simple';if(pages[activePage]){pages[activePage].design={...(pages[activePage].design||{}),frame:'simple',frameColor:palette[0]};renderPages()}$('#designStudioStatus').textContent='تم تطبيق لوحة الألوان المحفوظة.'}});const title=document.createElement('b');title.textContent=item.name;const notes=document.createElement('small');notes.textContent=item.notes||'لوحة ألوان محفوظة';const sw=document.createElement('div');sw.className='style-memory-swatches';(item.palette||[]).forEach(c=>{const s=document.createElement('i');s.style.background=c;sw.append(s)});row.append(title,notes,sw);host.append(row)})}catch(e){}}
function init(){mount()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();