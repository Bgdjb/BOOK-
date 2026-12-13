(()=>{'use strict';
const $=s=>document.querySelector(s), page=()=>$('#editablePage');
let activeTab='word',selected=null,helpOpen=false;
const help={
bold:'يحوّل النص المحدد إلى خط عريض. حدّد النص أولاً ثم اضغط الزر.',
italic:'يجعل النص المحدد مائلاً لإبراز مصطلح أو ملاحظة.',
underline:'يضع خطاً أسفل النص المحدد.',
strike:'يشطب النص المحدد دون حذفه.',
sup:'يرفع النص المحدد قليلاً؛ مناسب للأسس.',
sub:'يخفض النص المحدد؛ مناسب للصيغ الكيميائية.',
font:'يغيّر نوع الخط للنص المحدد. اختر خطاً يدعم العربية.',
size:'يغيّر حجم النص المحدد. اكتب رقماً بالنقاط مثل 16 أو 24.',
color:'يغيّر لون النص المحدد.',
highlight:'يضيف لون تمييز خلف النص المحدد.',
align:'يضبط محاذاة الفقرة التي يوجد فيها المؤشر.',
rtl:'يضبط اتجاه الفقرة من اليمين إلى اليسار.',
ltr:'يضبط اتجاه الفقرة من اليسار إلى اليمين.',
undo:'يتراجع عن آخر تعديل في محرر النص.',
redo:'يعيد آخر تعديل تم التراجع عنه.',
bullet:'ينشئ قائمة نقطية من الفقرات المحددة.',
number:'ينشئ قائمة مرقمة.',
indent:'يزيد إزاحة الفقرة.',
outdent:'يقلل إزاحة الفقرة.',
quote:'يحوّل الفقرة إلى اقتباس بارز.',
rule:'يضيف خطاً فاصلاً عند موضع المؤشر.',
pagebreak:'يضيف فاصل صفحة للطباعة.',
table:'ينشئ جدولاً قابلاً للتحرير بعد تحديد عدد الصفوف والأعمدة.',
link:'يضيف رابطاً للنص المحدد بعد إدخال عنوان URL.',
image:'يضيف صورة من جهازك إلى الصفحة.',
callout:'يضيف مربع معلومة جاهزاً قابلاً للتحرير.',
heading:'يحوّل الفقرة إلى عنوان من المستوى المختار.',
columns:'يقسم مساحة النص المحددة إلى عمودين.',
bg:'يغيّر خلفية صفحة المستند الحالية ويحفظ اختيارها مع المشروع.',
border:'يغيّر نمط إطار الصفحة.',
duplicate:'ينسخ العنصر المحدد.',
delete:'يحذف العنصر المحدد فقط بعد اختياره.',
opacity:'يتحكم في شفافية العنصر المحدد.',
shadow:'يضيف أو يزيل ظلاً للعنصر المحدد.',
radius:'ينعّم زوايا العنصر المحدد.',
stroke:'يحدد سماكة إطار العنصر المحدد.',
filter:'يعدّل السطوع والتشبع والتباين والتمويه للعنصر المحدد.',
rotate:'يدير العنصر المحدد بالدرجات.',
flip:'يعكس العنصر المحدد أفقياً.',bg:'يغيّر خلفية الصفحة الحالية ويحفظ اللون ضمن إعدادات الصفحة.',border:'يغيّر نمط إطار الصفحة الحالية ويحفظ الاختيار ضمن إعداداتها.',saturation:'يزيد أو يقلل تشبع ألوان العنصر المحدد.',contrast:'يزيد أو يقلل التباين بين المناطق الفاتحة والداكنة.',blur:'يضيف تمويهاً تدريجياً للعنصر المحدد.',
front:'ينقل العنصر المحدد أمام العناصر الأخرى.',
back:'ينقل العنصر المحدد خلف العناصر الأخرى.',
width:'يغيّر عرض العنصر المحدد كنسبة من الصفحة.',
fit:'يضبط الصورة المحددة داخل حدود الصفحة دون قص.',
reset:'يزيل تأثيرات التصميم عن العنصر المحدد.',
shape:'يضيف شكلاً قابلاً للتعديل إلى الصفحة.',
text:'يضيف مربع نص قابل للتحرير.',
cover:'يفتح أداة تصميم الغلاف الموجودة في MEMO.',
template:'ينشئ صفحة محتوى جاهزة من قوالب MEMO.'
};
const tool=(id,label,kind='button',extra={})=>({id,label,kind,...extra});
const word=[
tool('bold','عريض','cmd',{cmd:'bold'}),tool('italic','مائل','cmd',{cmd:'italic'}),tool('underline','تسطير','cmd',{cmd:'underline'}),tool('strike','يتوسطه خط','cmd',{cmd:'strikeThrough'}),tool('sup','مرتفع','cmd',{cmd:'superscript'}),tool('sub','منخفض','cmd',{cmd:'subscript'}),
tool('font','نوع الخط','select',{options:['Arial','Tahoma','Cairo','Georgia','Times New Roman']}),tool('size','حجم الخط','number',{value:16,min:8,max:96}),tool('color','لون النص','color'),tool('highlight','تمييز','color',{value:'#fff09a'}),
tool('heading','نمط الفقرة','select',{options:['عادي','عنوان 1','عنوان 2','عنوان 3']}),tool('align','محاذاة','select',{options:['يمين','وسط','يسار','ضبط']}),tool('rtl','اتجاه RTL','cmd',{cmd:'justifyRight'}),tool('ltr','اتجاه LTR','cmd',{cmd:'justifyLeft'}),
tool('bullet','قائمة نقطية','cmd',{cmd:'insertUnorderedList'}),tool('number','قائمة مرقمة','cmd',{cmd:'insertOrderedList'}),tool('indent','زيادة المسافة','cmd',{cmd:'indent'}),tool('outdent','تقليل المسافة','cmd',{cmd:'outdent'}),tool('quote','اقتباس','cmd',{cmd:'formatBlock',value:'blockquote'}),
tool('undo','تراجع','cmd',{cmd:'undo'}),tool('redo','إعادة','cmd',{cmd:'redo'}),tool('rule','خط فاصل'),tool('pagebreak','فاصل صفحة'),tool('table','إدراج جدول'),tool('link','إدراج رابط'),tool('image','إدراج صورة'),tool('callout','مربع معلومة'),tool('columns','عمودان')
];
const photoshop=[
tool('select','العنصر المحدد','info'),tool('opacity','الشفافية','range',{min:10,max:100,value:100}),tool('width','العرض %','range',{min:10,max:100,value:90}),tool('rotate','الدوران','range',{min:-180,max:180,value:0}),tool('radius','استدارة الحواف','range',{min:0,max:80,value:0}),tool('stroke','سُمك الحد','range',{min:0,max:16,value:0}),tool('shadow','ظل','toggle'),tool('filter','السطوع','range',{min:50,max:160,value:100}),tool('saturation','التشبع','range',{min:0,max:200,value:100}),tool('contrast','التباين','range',{min:50,max:180,value:100}),tool('blur','تمويه','range',{min:0,max:12,value:0}),tool('flip','عكس أفقي'),tool('fit','ملاءمة الصورة'),tool('bg','خلفية الصفحة'),tool('border','إطار الصفحة'),tool('front','للأمام'),tool('back','للخلف'),tool('duplicate','تكرار'),tool('delete','حذف'),tool('reset','إزالة التأثيرات'),tool('shape','إضافة شكل'),tool('text','إضافة نص'),tool('cover','تصميم الغلاف'),tool('template','قوالب المضمون')
];
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function preserve(){try{if(typeof capturePage==='function')capturePage()}catch{}}
function selection(){const s=getSelection();if(!s||!s.rangeCount||s.isCollapsed)return null;return s.getRangeAt(0)}
function exec(cmd,val=null){const p=page();if(!p)return;p.focus();document.execCommand(cmd,false,val);preserve()}
function control(t){
 const wrap=el('label','memo-tool');wrap.dataset.help=t.id;wrap.title=help[t.id]||t.label;
 const cap=el('span','memo-tool-label',t.label);wrap.append(cap);
 let input;
 if(t.kind==='select'){input=el('select','');t.options.forEach((v,i)=>{const o=el('option','',v);o.value=v;input.append(o)})}
 else if(t.kind==='number'||t.kind==='range'){input=el('input','');input.type=t.kind==='range'?'range':'number';input.min=t.min??0;input.max=t.max??100;input.value=t.value??(t.kind==='range'?100:16)}
 else if(t.kind==='color'){input=el('input','');input.type='color';input.value=t.value||'#345b70'}
 else if(t.kind==='toggle'){input=el('input','');input.type='checkbox'}
 else if(t.kind==='info'){input=el('small','memo-selected-info','لم يتم اختيار عنصر')}
 else {input=el('button','memo-tool-button',t.label);input.type='button';input.textContent=t.label}
 if(t.kind!=='button')wrap.append(input);
 if(t.kind==='button')wrap.append(input);
 input.dataset.tool=t.id;wrap.dataset.tool=t.id;
 return wrap;
}
function buildPanel(id,title,tools){
 const panel=el('section','memo-pro-panel');panel.dataset.panel=id;
 const head=el('div','memo-pro-panel-head');head.append(el('h3','',title),el('small','','اختَر الأداة ثم اقرأ شرحها أسفل الشريط'));panel.append(head);
 const grid=el('div','memo-pro-grid');tools.forEach(t=>grid.append(control(t)));panel.append(grid);return panel;
}
function mount(){
 const editor=$('#view-editor');if(!editor||$('#memoProSuite'))return;
 const root=el('section','memo-pro-suite panel');root.id='memoProSuite';
 const head=el('div','memo-pro-head');head.append(el('div','','MEMO CREATIVE WORKSPACE'),el('p','muted','مساحة تحرير متقدمة: أدوات مستندات شبيهة بـ Word وأدوات تصميم عناصر شبيهة بـ Photoshop.'));
 const tabs=el('div','memo-pro-tabs');[['word','محرر المستندات — Word'],['photoshop','استوديو التصميم — Photoshop'],['guide','كتاب التعليمات']].forEach(([id,label])=>{const b=el('button','memo-pro-tab',label);b.type='button';b.dataset.tab=id;b.onclick=()=>show(id);tabs.append(b)});
 const panels=el('div','memo-pro-panels');panels.append(buildPanel('word','أدوات المستندات والتنسيق',word),buildPanel('photoshop','أدوات الصور والعناصر والتأثيرات',photoshop));
 const guide=el('section','memo-pro-panel');guide.dataset.panel='guide';guide.append(el('h3','','دليل استخدام أدوات MEMO'));
 const guideSearch=el('input','memo-guide-search');guideSearch.placeholder='ابحث عن أداة مثل الشفافية أو الجدول';guideSearch.type='search';guide.append(guideSearch);
 const guideList=el('div','memo-guide-list');const all=[...word,...photoshop];all.forEach(t=>{const d=el('details','memo-guide-item');const s=el('summary','',t.label);d.append(s,el('p','',help[t.id]||'استخدم هذه الأداة بعد تحديد العنصر أو موضع الكتابة.'));guideList.append(d)});guide.append(guideList);panels.append(guide);
 const helpbar=el('div','memo-tool-help');helpbar.setAttribute('aria-live','polite');helpbar.textContent='اضغط على أي أداة لعرض شرح استخدامها هنا، أو افتح كتاب التعليمات لقراءة جميع الشروحات.';
 root.append(head,tabs,panels,helpbar);
 const anchor=$('#bkOfficeRibbon')||editor.querySelector('.section-heading');anchor.insertAdjacentElement('afterend',root);
 root.addEventListener('click',e=>{const t=e.target.closest('[data-tool]');if(!t)return;const id=t.dataset.tool;helpbar.textContent=help[id]||'اختر العنصر أو النص أولاً ثم استخدم الأداة.';run(id,t)});
 root.addEventListener('input',e=>{const t=e.target.closest('[data-tool]');if(!t)return;const id=t.dataset.tool;if(['opacity','width','rotate','radius','stroke','filter','saturation','contrast','blur'].includes(id))applyObjectValue(id,+t.value)});
 root.addEventListener('change',e=>{const t=e.target.closest('[data-tool]');if(!t)return;const id=t.dataset.tool;if(id==='font')exec('fontName',t.value);else if(id==='size')exec('fontSize',Math.max(1,Math.min(7,Math.round(+t.value/6))));else if(id==='color')exec('foreColor',t.value);else if(id==='highlight')exec('hiliteColor',t.value);else if(id==='heading'){const v={'عادي':'<p>','عنوان 1':'<h1>','عنوان 2':'<h2>','عنوان 3':'<h3>'}[t.value];exec('formatBlock',v)}else if(id==='align')exec(({يمين:'justifyRight',وسط:'justifyCenter',يسار:'justifyLeft',ضبط:'justifyFull'})[t.value]);});
 guideSearch.addEventListener('input',()=>{const q=guideSearch.value.trim().toLowerCase();guideList.querySelectorAll('.memo-guide-item').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(q))});
 const baseRender=window.renderPages;if(typeof baseRender==='function'&&!baseRender.__memoCreativeWrapped){const wrapped=function(){baseRender.apply(this,arguments);applyPageDesign()};wrapped.__memoCreativeWrapped=true;window.renderPages=wrapped}
 show('word');editor.addEventListener('click',e=>{const target=e.target.closest('#editablePage img,#editablePage .design-object,#editablePage table,#editablePage .design-shape');if(target){selected=target;updateSelected()}});
 editor.addEventListener('click',e=>{if(e.target.closest('[data-view="editor"]'))setTimeout(()=>{if(!$('#memoProSuite'))mount()},150)});
}
function show(id){activeTab=id;$('#memoProSuite')?.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));$('#memoProSuite')?.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==id)}
function updateSelected(){const info=$('#memoProSuite [data-tool="select"]');if(info)info.textContent=selected?(selected.tagName.toLowerCase()+' — تم التحديد'):'لم يتم اختيار عنصر'}
function applyObjectValue(id,v){if(!selected||!page()?.contains(selected))return;const st=selected.style;if(id==='opacity')st.opacity=v/100;if(id==='width'){st.width=v+'%';st.maxWidth='100%'}if(id==='rotate')st.transform='rotate('+v+'deg)';if(id==='radius')st.borderRadius=v+'px';if(id==='stroke')st.border= v? v+'px solid #345b70':'none';if(['filter','saturation','contrast','blur'].includes(id)){const state=selected.dataset.memoFilters?JSON.parse(selected.dataset.memoFilters):{brightness:100,saturate:100,contrast:100,blur:0};state[id==='filter'?'brightness':id==='saturation'?'saturate':id==='contrast'?'contrast':'blur']=v;selected.dataset.memoFilters=JSON.stringify(state);st.filter='brightness('+state.brightness+'%) saturate('+state.saturate+'%) contrast('+state.contrast+'%) blur('+state.blur+'px)'}preserve()}
function run(id,control){
 const p=page();if(!p)return;
 if(id==='select'){updateSelected();return}
 if(id==='rtl'||id==='ltr'){exec('formatBlock','<div>');page().style.direction=id==='rtl'?'rtl':'ltr';preserve();return}
 if(id==='bold'||id==='italic'||id==='underline'||id==='strike'||id==='sup'||id==='sub'||id==='bullet'||id==='number'||id==='indent'||id==='outdent'||id==='undo'||id==='redo'||id==='quote'){const map={strike:'strikeThrough',sup:'superscript',sub:'subscript',bullet:'insertUnorderedList',number:'insertOrderedList',quote:'formatBlock'};exec(map[id]||id,id==='quote'?'blockquote':null);return}
 if(id==='font'||id==='size'||id==='color'||id==='highlight'||id==='heading'||id==='align')return;
 if(id==='rule'){exec('insertHorizontalRule');return}
 if(id==='pagebreak'){exec('insertHTML','<div class="memo-page-break" style="break-after:page;border-top:2px dashed #9aa4ad;margin:20px 0;padding:8px;text-align:center;color:#657">فاصل صفحة</div>');return}
 if(id==='table'){const r=Math.max(1,Math.min(12,Number(prompt('عدد الصفوف؟','3'))||3)),c=Math.max(1,Math.min(8,Number(prompt('عدد الأعمدة؟','3'))||3));let h='<table class="memo-inserted-table"><tbody>';for(let y=0;y<r;y++){h+='<tr>';for(let x=0;x<c;x++)h+=(y===0?'<th>عنوان</th>':'<td>اكتب هنا</td>');h+='</tr>'}h+='</tbody></table><p><br></p>';exec('insertHTML',h);return}
 if(id==='link'){const url=prompt('أدخل الرابط الذي يبدأ بـ https://');if(url&&/^https?:\/\//i.test(url))exec('createLink',url);return}
 if(id==='image'){const input=el('input','');input.type='file';input.accept='image/*';input.onchange=()=>{const f=input.files[0];if(!f)return;if(f.size>8*1024*1024){alert('اختر صورة أقل من 8 ميجابايت');return}const rd=new FileReader();rd.onload=()=>exec('insertHTML','<img src="'+rd.result+'" alt="صورة داخل المستند" style="max-width:100%;height:auto">');rd.readAsDataURL(f)};input.click();return}
 if(id==='callout'){exec('insertHTML','<aside class="memo-callout" contenteditable="true" style="border-right:5px solid #c49a46;background:#fff6db;padding:16px;margin:16px 0;border-radius:10px"><b>معلومة مهمة</b><p>اكتب المعلومة هنا...</p></aside><p><br></p>');return}
 if(id==='columns'){exec('insertHTML','<div style="columns:2;column-gap:28px"><p>العمود الأول...</p><p>العمود الثاني...</p></div><p><br></p>');return}
 if(id==='bg'){const c=prompt('أدخل لون خلفية الصفحة بصيغة HEX','#ffffff');if(c&&/^#[0-9a-f]{6}$/i.test(c)){const d=pages[activePage];d.design={...(d.design||{}),canvasBg:c};applyPageDesign();preserve()}return}
 if(id==='border'){const v=prompt('نمط الإطار: solid أو double أو dashed أو dotted','double');if(v&&['solid','double','dashed','dotted'].includes(v)){const d=pages[activePage];d.design={...(d.design||{}),customBorder:v};applyPageDesign();preserve()}return}
 if(id==='shadow'){if(!selected)return;selected.style.boxShadow=selected.style.boxShadow?'':'0 8px 24px #0003';preserve();return}
 if(id==='flip'){if(!selected)return;selected.style.transform=(selected.style.transform||'')+' scaleX(-1)';preserve();return}
 if(id==='fit'){if(!selected||selected.tagName!=='IMG')return;selected.style.objectFit='contain';selected.style.maxHeight='480px';return}
 if(id==='front'||id==='back'){if(!selected)return;if(id==='front')selected.parentNode.append(selected);else selected.parentNode.insertBefore(selected,selected.parentNode.firstChild);preserve();return}
 if(id==='duplicate'){if(!selected)return;const clone=selected.cloneNode(true);selected.after(clone);selected=clone;preserve();updateSelected();return}
 if(id==='delete'){if(!selected)return;selected.remove();selected=null;preserve();updateSelected();return}
 if(id==='reset'){if(!selected)return;selected.removeAttribute('style');delete selected.dataset.memoFilters;preserve();return}
 if(id==='shape'){exec('insertHTML','<div class="memo-shape" contenteditable="true" style="width:65%;padding:28px;margin:14px auto;text-align:center;border:3px solid #287b79;border-radius:18px;background:#e4f3ef">شكل قابل للتحرير</div><p><br></p>');return}
 if(id==='text'){exec('insertHTML','<div contenteditable="true" style="border:1px dashed #789;padding:14px;margin:12px 0">اكتب النص هنا</div><p><br></p>');return}
 if(id==='cover'){const b=$('#createCover');if(b)b.click();else alert('افتح استوديو تصميم الغلاف من قسم التصميم.');return}
 if(id==='template'){const b=$('#createContentPage');if(b)b.click();return}
}
function applyPageDesign(){const p=page(),d=(typeof pages!=='undefined'&&typeof activePage!=='undefined'?(pages[activePage]?.design||{}):{});if(!p)return;p.style.background=d.canvasBg||'';p.style.borderStyle=d.customBorder||''}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,350));else setTimeout(mount,350);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="editor"]'))setTimeout(mount,350)});
window.addEventListener('book-studio-ready',()=>setTimeout(mount,350));
})();