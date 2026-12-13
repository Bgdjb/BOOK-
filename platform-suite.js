/* BOOK GENIUS — first-run onboarding, sharing and personal workspace */
(()=>{'use strict';
const $=s=>document.querySelector(s), STORE='book_platform_prefs_v1', SEEN='book_first_run_v1';
const stages=['روضة الأطفال','المرحلة الابتدائية','المرحلة الإعدادية','المرحلة الثانوية','البكالوريا','الجامعة','التعليم المفتوح والكبار','التدريب المهني'];
const subjects=['اللغة العربية','اللغة الإنجليزية','لغة أجنبية ثانية','الرياضيات','الفيزياء','الكيمياء','الأحياء','العلوم','الدراسات الاجتماعية','التاريخ','الجغرافيا','الفلسفة والمنطق','علم النفس والاجتماع','الحاسب والبرمجة','التربية الدينية','الفنون والتصميم','إدارة الأعمال','مهارات الحياة','مواد جامعية','أخرى'];
const defaults={accent:'#1d6b54',accent2:'#c36b45',bg:'#f3f0e8',panel:'#fffcf5',text:'#202a25',width:'wide',density:'comfortable',scale:100,stage:'المرحلة الثانوية',subjects:['الرياضيات','الفيزياء','الكيمياء','اللغة العربية','اللغة الإنجليزية'],customSubjects:[]};
const read=()=>{try{const v={...defaults,...JSON.parse(localStorage.getItem(STORE)||'{}')};if(v.bg==='#0c1320'&&v.panel==='#141f30'&&v.accent==='#9bd4c5'&&v.accent2==='#e4bb77'){Object.assign(v,{bg:defaults.bg,panel:defaults.panel,accent:defaults.accent,accent2:defaults.accent2,text:defaults.text})}return v}catch{return {...defaults}}};
const save=v=>{localStorage.setItem(STORE,JSON.stringify(v));apply(v)};
function apply(v){const r=document.documentElement.style;r.setProperty('--accent',v.accent);r.setProperty('--accent2',v.accent2);r.setProperty('--bg',v.bg);r.setProperty('--panel',v.panel);r.setProperty('--text',v.text);r.setProperty('--bk-ui-scale',(Number(v.scale)||100)/100);document.body.classList.toggle('bk-compact',v.density==='compact');document.body.classList.toggle('bk-wide',v.width==='wide');}
function panel(){if($('#view-settings'))return;const nav=$('.tabs');if(nav){const b=document.createElement('button');b.className='tab';b.dataset.view='settings';b.textContent='⚙️ الإعدادات والهوية';nav.append(b)}
const sec=document.createElement('section');sec.id='view-settings';sec.className='view hidden';sec.innerHTML=`
<div class="section-heading"><div><p class="eyebrow">YOUR BOOK WORKSPACE</p><h2>إعدادات MEMO والهوية البصرية</h2><p class="muted">غيّر ألوان التطبيق واتساعه وطريقة عرض القوائم، وحدد المراحل والمواد التي تعمل عليها.</p></div><button id="bkExportBrief" class="btn btn-secondary">تصدير ملف تطوير التطبيق</button></div>
<div class="bk-settings-grid">
<section class="panel"><h3>🎨 الهوية البصرية</h3><div class="bk-color-grid">
<label>اللون الأساسي<input id="bkAccent" type="color"></label><label>لون الإبراز<input id="bkAccent2" type="color"></label><label>خلفية التطبيق<input id="bkBg" type="color"></label><label>لون القوائم والبطاقات<input id="bkPanel" type="color"></label><label>لون النص<input id="bkText" type="color"></label></div>
<div class="bk-setting-row"><label>اتساع مساحة العمل<select id="bkWidth"><option value="wide">واسعة</option><option value="standard">قياسية</option></select></label><label>كثافة القوائم<select id="bkDensity"><option value="comfortable">مريحة</option><option value="compact">مضغوطة</option></select></label></div>
<label class="bk-range">حجم الواجهة <output id="bkScaleOut"></output><input id="bkScale" type="range" min="85" max="120" step="5"></label>
<div class="bk-actions"><button id="bkSaveLook" class="btn btn-primary">حفظ الهوية</button><button id="bkResetLook" class="btn btn-secondary">استعادة الافتراضي</button></div><p class="muted">الإعدادات تطبق على الواجهة، أما تصميم الصفحات داخل الكتاب فيظل قابلاً للتخصيص من المحرر.</p></section>
<section class="panel"><h3>🎓 نطاق التعلّم</h3><label>المرحلة أو الفئة العمرية<select id="bkStage"></select></label><h4>المواد والمجالات</h4><div id="bkSubjects" class="bk-subjects"></div><label>أضف مادة أو مجالاً جديداً<input id="bkCustomSubject" placeholder="مثلاً: الإحصاء أو التمريض"></label><button id="bkAddSubject" class="btn btn-secondary">＋ إضافة المجال</button><div class="bk-actions"><button id="bkSaveScope" class="btn btn-primary">حفظ نطاق التعلّم</button></div><p class="muted">هذا يوسّع إعدادات التصنيف والتخصيص. لا يعني أن مناهج كل دولة أو كل مرحلة أُضيفت تلقائياً؛ يلزم إدخال مصادر ومناهج موثوقة لكل نظام تعليمي.</p></section>
<section class="panel"><h3>📦 المساحة والاستقبال</h3><button id="bkShowKeyGuide" class="btn btn-secondary">📘 إعادة فتح دليل مفتاح الذكاء الاصطناعي</button><div id="bkStorageInfo" class="bk-storage-info">جارٍ فحص مساحة المتصفح…</div><button id="bkRequestStorage" class="btn btn-secondary">طلب الاحتفاظ بالتخزين</button><p class="muted">حجم الملفات الذي يقبله المتصفح لا يساوي المساحة التي يستطيع حفظها. هذه الشاشة تعرض السعة الفعلية وتساعدك على إدارتها؛ لا يمكن لصفحة ويب زيادة مساحة الهاتف أو تجاوز حد المتصفح. الملفات الكبيرة جداً تحتاج تخزيناً سحابياً أو معالجة مجزأة.</p></section>
<section class="panel"><h3>📤 مشاركة التطبيق</h3><p class="muted">شارك رابط BOOK GENIUS مباشرة من قائمة مشاركة الهاتف، أو انسخ الرابط إذا لم يدعم المتصفح المشاركة.</p><button id="bkShareApp" class="btn btn-primary">مشاركة التطبيق</button> <button id="bkCopyApp" class="btn btn-secondary">نسخ الرابط</button><p id="bkShareStatus" class="muted" role="status"></p></section>
</div>`;
$('#view-editor')?.parentElement?.append(sec);
const v=read();['Accent','Accent2','Bg','Panel','Text'].forEach(k=>$('#bk'+k).value=v[k.toLowerCase()]||v[k]||defaults[k.toLowerCase()] );$('#bkWidth').value=v.width;$('#bkDensity').value=v.density;$('#bkScale').value=v.scale;$('#bkScaleOut').textContent=v.scale+'%';$('#bkStage').innerHTML=stages.map(x=>'<option>'+x+'</option>').join('');$('#bkStage').value=v.stage;
renderSubjects(v);
$('#bkScale').oninput=()=>$('#bkScaleOut').textContent=$('#bkScale').value+'%';
$('#bkSaveLook').onclick=()=>{const n=read();n.accent=$('#bkAccent').value;n.accent2=$('#bkAccent2').value;n.bg=$('#bkBg').value;n.panel=$('#bkPanel').value;n.text=$('#bkText').value;n.width=$('#bkWidth').value;n.density=$('#bkDensity').value;n.scale=Number($('#bkScale').value);save(n);toast('تم حفظ الهوية البصرية وتطبيقها.')};
$('#bkResetLook').onclick=()=>{save({...defaults});location.reload()};
$('#bkSaveScope').onclick=()=>{const n=read();n.stage=$('#bkStage').value;n.subjects=[...$('#bkSubjects').querySelectorAll('input:checked')].map(x=>x.value);save(n);toast('تم حفظ المرحلة والمواد.')};
$('#bkAddSubject').onclick=()=>{const x=$('#bkCustomSubject').value.trim();if(!x)return;const n=read();n.customSubjects=[...new Set([...(n.customSubjects||[]),x])];renderSubjects(n);$('#bkCustomSubject').value=''};
$('#bkShowKeyGuide').onclick=()=>welcome(true);$('#bkShareApp').onclick=share;$('#bkCopyApp').onclick=async()=>{await navigator.clipboard?.writeText(location.href);$('#bkShareStatus').textContent='تم نسخ رابط التطبيق إذا كان المتصفح يسمح بذلك.'};
$('#bkRequestStorage').onclick=async()=>{try{const ok=await navigator.storage?.persist?.();$('#bkStorageInfo').textContent=ok?'وافق المتصفح على طلب الاحتفاظ بالتخزين.':'المتصفح لم يمنح تخزيناً دائماً؛ صدّر نسخة احتياطية دورياً.';storage()}catch{storage()}};
$('#bkExportBrief').onclick=exportBrief;storage();
}
function renderSubjects(v){const host=$('#bkSubjects');if(!host)return;host.innerHTML=[...subjects,...(v.customSubjects||[])].map(s=>'<label class="bk-check"><input type="checkbox" value="'+s.replace(/"/g,'&quot;')+'" '+(v.subjects.includes(s)?'checked':'')+'> '+s+'</label>').join('')}
function toast(s){const n=document.createElement('p');n.className='bk-toast';n.textContent=s;$('#view-settings')?.prepend(n);setTimeout(()=>n.remove(),3500)}
async function storage(){const host=$('#bkStorageInfo');if(!host)return;try{const e=await navigator.storage?.estimate?.();if(!e){host.textContent='تفاصيل المساحة غير متاحة في هذا المتصفح.';return}const f=n=>(n/1024/1024/1024).toFixed(2)+' GB';host.textContent='المستخدم: '+f(e.usage||0)+' — السعة المقدّرة: '+f(e.quota||0)+' — المتبقي التقريبي: '+f(Math.max(0,(e.quota||0)-(e.usage||0)));}catch{host.textContent='تعذر قراءة مساحة التخزين.'}}
async function share(){const data={title:'MEMO',text:'استوديو عربي للتعلّم وتأليف الكتب والتصميم.',url:location.href};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);$('#bkShareStatus').textContent='المشاركة غير مدعومة هنا؛ تم نسخ الرابط.'}}catch(e){if(e.name!=='AbortError')$('#bkShareStatus').textContent='لم تتم المشاركة. يمكنك نسخ الرابط يدوياً.'}}
function exportBrief(){const brief=`MEMO — PRODUCT DEVELOPMENT BRIEF
Current live app: ${location.href}
Repository: https://github.com/Bgdjb/BOOK-
Language: Arabic-first RTL; mobile-first PWA; free/low-cost preference.

VISION
An extensible learning, book-authoring and visual-design workspace for all ages, education stages, subjects and skill domains.

EXISTING CAPABILITIES TO PRESERVE
Local-first PWA; reference library (PDF/DOCX/images/text); OCR; multi-page editor; frames, watermarks, typography, tables, images; AI provider hub (Gemini/OpenRouter/Pollinations/custom endpoint); multi-source study-book drafts; visual reference analysis; camera import; task recovery; Academy; local backup and storage tools.

REQUIRED PRODUCT DIRECTIONS
1. Secure API onboarding: first-run explanation, provider-specific key creation instructions, test connection, clear quota/cost warnings, never commit secrets or ask users to paste keys into chats. Prefer server-side secret storage for production. No fake key generator.
2. First-run welcome and searchable in-app handbook.
3. Native app sharing and shareable exported book/project outputs.
4. Configurable education profiles: age band, stage, country/curriculum, grade, subject, language, accessibility needs; user-defined subjects and domains.
5. Full visual identity settings: colors, typography, spacing, density, navigation arrangement, workspace width, editor layout, page themes; live preview and reset/import/export themes.
6. Storage manager: accurate browser quota estimates, chunked import/export, large-file streaming, optional cloud storage; never promise impossible device capacity.
7. Design expansion: reusable design systems, cover/frame/content templates, grids, components, reusable blocks, brand kits, layers, alignment guides, responsive previews, asset licensing metadata.
8. Novel differentiators: source-traceable knowledge graph; explain-then-check workflow; adaptive visual grammar; automatic consistency linting across book; curriculum coverage heatmap; citation confidence panel; version branching and visual diff; reusable "design recipes"; project handoff package for other AI tools.
9. Every control must have a working action, tests, error states, mobile accessibility, offline behavior where possible.
10. Integrations only through authorized APIs/OAuth and user permission. No scraping restricted services or copying copyrighted designs.

IMPLEMENTATION PRIORITIES
P0 key onboarding + theme/profile preferences + share + documentation.
P1 full editor design system + book/project export bundle + storage resilience.
P2 curriculum packs and subject taxonomies with source attribution.
P3 secure backend job queue and provider routing with quotas, logs and user-owned keys.
P4 authorized integrations, collaboration and advanced design features.

IMPORTANT LIMITS
A static GitHub Pages PWA cannot securely hide long-lived provider keys or keep browser fetches running after app closure. Real background jobs require a deployed backend. Browser quota cannot be increased by changing an input accept attribute. Each curriculum needs verified source material and jurisdiction selection.
`;
const blob=new Blob([brief],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BOOK-GENIUS-AI-DEVELOPMENT-BRIEF.txt';a.click();URL.revokeObjectURL(url);}
function welcome(force=false){if((localStorage.getItem(SEEN)&&!force)||$('#bkWelcome'))return;const m=document.createElement('div');m.id='bkWelcome';m.className='bk-welcome-backdrop';m.innerHTML='<section class="bk-welcome" role="dialog" aria-modal="true" aria-labelledby="bkWelcomeTitle"><span class="bk-welcome-mark">B</span><p class="eyebrow">WELCOME TO MEMO</p><h2 id="bkWelcomeTitle">خلّي MEMO على طريقتك</h2><p>تقدر تستخدم المكتبة والمحرر والتصميم بدون مفتاح. لإنشاء محتوى بالذكاء الاصطناعي، اختَر مزوداً وأنشئ مفتاح API من موقعه الرسمي ثم أضفه داخل مركز الذكاء الاصطناعي.</p><div class="bk-welcome-steps"><b>إعداد مفتاح Gemini لأول مرة</b><ol><li>افتح Google AI Studio من الزر أدناه وسجّل الدخول بحسابك.</li><li>افتح صفحة API keys ثم اختر إنشاء مفتاح جديد.</li><li>انسخ المفتاح بنفسك وارجع إلى BOOK.</li><li>افتح محرر الكتب ثم مركز الذكاء الاصطناعي، اختر Gemini والصق المفتاح واضغط تنفيذ لاختبار الاتصال.</li></ol><small>قد تتطلب الخدمة حساباً مؤهلاً، وتختلف الحدود والتكلفة حسب البلد والحساب والنموذج. لا تشارك المفتاح مع أي شخص ولا تضعه في مستودع GitHub. يمكنك أيضاً استخدام OpenRouter بعد إنشاء مفتاح من حسابك هناك، مع اختيار نموذج متاح وحدوده موضحة داخل الخدمة.</small></div><div class="bk-welcome-actions"><a class="btn btn-primary" href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer">فتح Google AI Studio</a><button id="bkWelcomeSettings" class="btn btn-secondary">تخصيص التطبيق</button><button id="bkWelcomeClose" class="btn btn-quiet">ابدأ بدون مفتاح</button></div></section>';document.body.append(m);$('#bkWelcomeClose').onclick=()=>{localStorage.setItem(SEEN,'1');m.remove()};$('#bkWelcomeSettings').onclick=()=>{localStorage.setItem(SEEN,'1');m.remove();document.querySelector('[data-view="settings"]')?.click()}}
function init(){apply(read());panel();document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b&&b.dataset.view==='settings'){setTimeout(storage,100)}});welcome()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,500));else setTimeout(init,500);
})();