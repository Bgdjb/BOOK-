/* BOOK STUDIO — Global command center and keyboard shortcuts */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const commands=[
 {title:'افتح الاستوديو',group:'التنقل',terms:'الرئيسية المشاريع',run:()=>go('studio')},
 {title:'افتح مكتبة التعلّم والمراجع',group:'التنقل',terms:'ملفات pdf صور مصادر',run:()=>go('library')},
 {title:'افتح محرر الكتب',group:'التنقل',terms:'كتابة تصميم صفحات word',run:()=>go('editor')},
 {title:'افتح استوديو التعلّم',group:'التنقل',terms:'بطاقات مراجعة اختبار',run:()=>go('learning')},
 {title:'افتح مخطط الفيديو',group:'التنقل',terms:'مشاهد سيناريو فيديو',run:()=>go('motion')},
 {title:'افتح BOOK Connect',group:'التنقل',terms:'canva pinterest صور مصادر خارجية',run:()=>go('connect')},
 {title:'افتح أكاديمية BOOK',group:'التنقل',terms:'شرح دروس تعليم مساعدة',run:()=>go('academy')},
 {title:'افتح الجهاز والتخزين',group:'التنقل',terms:'نسخ احتياطي استعادة مساحة drive',run:()=>go('device')},
 {title:'ابدأ كتاباً جديداً',group:'الكتب',terms:'مشروع جديد إنشاء',run:()=>click('#newBookBtn')},
 {title:'حفظ الكتاب الحالي',group:'الكتب',terms:'حفظ تخزين',run:()=>click('#saveBookBtn')},
 {title:'تصدير الكتاب PDF',group:'الكتب',terms:'طباعة تنزيل pdf',run:()=>click('#exportBtn')},
 {title:'إضافة صفحة جديدة',group:'الكتب',terms:'صفحة إدراج',run:()=>click('#addPageBtn')},
 {title:'تراجع',group:'التحرير',terms:'undo رجوع',run:()=>click('#undoBtn')},
 {title:'إعادة',group:'التحرير',terms:'redo تكرار',run:()=>click('#redoBtn')},
 {title:'بحث عميق في المراجع',group:'البحث',terms:'بحث نص مصدر اقتباس',run:()=>{go('library');setTimeout(()=>{$('#bkDeepSearch input')?.focus()},80)}},
 {title:'إنشاء بطاقات مراجعة',group:'التعلّم',terms:'flashcards ذاكرة',run:()=>{go('learning');click('#makeCardsBtn')}},
 {title:'تبديل المظهر الفاتح والداكن',group:'الإعدادات',terms:'theme وضع ليلي',run:()=>click('#themeToggle')}
];
let overlay=null,input=null,list=null,status=null,active=0,filtered=[];
function go(view){const tab=$('.tabs [data-view="'+view+'"]');if(tab){tab.click();return}const old=$('.tabs [data-view="studio"]');old?.click()}
function click(sel){const node=$(sel);if(node){node.click();return true}announce('الأداة غير متاحة في هذا القسم حالياً.');return false}
function announce(message){if(status)status.textContent=message}
function close(){if(!overlay)return;document.removeEventListener('keydown',onDialogKey);overlay.remove();overlay=null;input=null;list=null;status=null}
function render(){
 const q=input.value.trim().toLocaleLowerCase('ar');
 filtered=commands.filter(c=>(c.title+' '+c.group+' '+c.terms).toLocaleLowerCase('ar').includes(q));
 active=Math.min(active,Math.max(0,filtered.length-1));list.replaceChildren();
 if(!filtered.length){list.append(make('p','bk-command-empty','لا توجد أوامر مطابقة. جرّب كلمة أخرى.'));return}
 let last='';
 filtered.forEach((c,i)=>{
  if(c.group!==last){last=c.group;list.append(make('div','bk-command-group',last))}
  const b=make('button','bk-command-item'+(i===active?' is-active':''),c.title);b.type='button';b.setAttribute('role','option');b.setAttribute('aria-selected',i===active?'true':'false');
  b.addEventListener('mouseenter',()=>{active=i;render()});
  b.addEventListener('click',()=>{const fn=c.run;close();fn()});list.append(b);
 });
}
function open(){
 if(overlay){input.focus();return}
 overlay=make('div','bk-command-overlay');overlay.id='bkCommandOverlay';
 const dialog=make('section','bk-command-dialog');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','bkCommandTitle');
 const top=make('div','bk-command-top');const heading=make('div','bk-command-heading');heading.append(make('strong','','مركز أوامر BOOK'),make('span','','انتقل للأدوات ونفّذ الأوامر بسرعة'));
 const closeBtn=make('button','bk-command-close','إغلاق ×');closeBtn.type='button';closeBtn.addEventListener('click',close);top.append(heading,closeBtn);
 const title=make('h2','bk-visually-hidden','مركز أوامر BOOK');title.id='bkCommandTitle';
 input=make('input','bk-command-search');input.type='search';input.placeholder='ابحث عن أداة أو اكتب أمراً...';input.setAttribute('aria-label','ابحث في أوامر BOOK');
 list=make('div','bk-command-list');list.id='bkCommandList';list.setAttribute('role','listbox');
 const foot=make('div','bk-command-foot');foot.append(make('span','','↑ ↓ للتنقل'),make('span','','Enter للتنفيذ'),make('span','','Esc للإغلاق'));
 status=make('p','bk-command-status','');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 dialog.append(title,top,input,list,foot,status);overlay.append(dialog);
 overlay.addEventListener('pointerdown',e=>{if(e.target===overlay)close()});
 input.addEventListener('input',()=>{active=0;render()});
 document.addEventListener('keydown',onDialogKey);render();input.focus();
}
function onDialogKey(e){
 if(e.key==='Escape'){e.preventDefault();close();return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(filtered.length){active=(active+(e.key==='ArrowDown'?1:-1)+filtered.length)%filtered.length;render();list.querySelectorAll('.bk-command-item')[active]?.scrollIntoView({block:'nearest'})}return}
 if(e.key==='Enter'){e.preventDefault();const c=filtered[active];if(c){const fn=c.run;close();fn()}}
}
function init(){
 const bar=$('.top-actions');if(!bar||$('#bkCommandOpen'))return;
 const trigger=make('button','btn btn-command-open','⌕ الأوامر');trigger.id='bkCommandOpen';trigger.type='button';trigger.title='افتح مركز الأوامر (Ctrl أو ⌘ + K)';trigger.addEventListener('click',open);bar.insertBefore(trigger,bar.firstChild);
 document.addEventListener('keydown',e=>{
  const mod=e.ctrlKey||e.metaKey;
  if(mod&&e.key.toLowerCase()==='k'){e.preventDefault();open();return}
  if(mod&&e.key.toLowerCase()==='s'&&!$('#view-editor')?.classList.contains('hidden')&&$('#saveBookBtn')){e.preventDefault();click('#saveBookBtn');return}
  if(mod&&e.shiftKey&&e.key.toLowerCase()==='n'&&!$('#view-editor')?.classList.contains('hidden')){e.preventDefault();click('#addPageBtn')}
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
