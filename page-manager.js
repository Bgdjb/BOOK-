/* BOOK STUDIO — multi-page manager */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const clone=value=>JSON.parse(JSON.stringify(value??{}));
function mount(){
 const list=$('#pageNav'),aside=list?.parentElement;
 if(!list||!aside||$('#pageManager'))return;
 const panel=document.createElement('section');panel.id='pageManager';panel.className='page-manager';
 panel.innerHTML='<div class="page-manager-title"><b>إدارة الصفحات</b><span id="pageManagerCount">0 صفحة</span></div><div class="page-manager-grid"><button type="button" data-page-action="after">＋ بعد الحالية</button><button type="button" data-page-action="duplicate">▣ نسخ الصفحة</button><button type="button" data-page-action="delete">× حذف الصفحة</button><button type="button" data-page-action="up">↑ تحريك لأعلى</button><button type="button" data-page-action="down">↓ تحريك لأسفل</button><button type="button" data-page-action="first">⇤ إلى البداية</button><button type="button" data-page-action="last">⇥ إلى النهاية</button></div><p class="page-manager-hint" id="pageManagerHint" role="status">اختَر صفحة ثم استخدم أدوات الإدارة. احفظ الكتاب بعد التعديل.</p>';
 list.insertAdjacentElement('afterend',panel);
 const hint=$('#pageManagerHint');
 function refresh(){const count=Array.isArray(pages)?pages.length:0;$('#pageManagerCount').textContent=count+' صفحة';panel.querySelectorAll('button').forEach(b=>{const a=b.dataset.pageAction;b.disabled=(a==='delete'&&count<=1)||(a==='up'&&activePage<=0)||(a==='down'&&activePage>=count-1)||(a==='first'&&activePage<=0)||(a==='last'&&activePage>=count-1)});}
 function rerender(message){renderPages();refresh();if(hint)hint.textContent=message||'تم تحديث الصفحات. اضغط «حفظ» لحفظ التغييرات.';}
 panel.addEventListener('click',e=>{
  const btn=e.target.closest('[data-page-action]');if(!btn||btn.disabled)return;
  if(typeof capturePage==='function')capturePage();
  const action=btn.dataset.pageAction,count=pages.length;
  if(action==='after'){pages.splice(activePage+1,0,{html:'<h1>عنوان جديد</h1><p>اكتب محتوى الصفحة هنا...</p>'});activePage++;}
  else if(action==='duplicate'){pages.splice(activePage+1,0,clone(pages[activePage]));activePage++;}
  else if(action==='delete'){if(count<=1)return;if(!confirm('حذف الصفحة الحالية؟'))return;pages.splice(activePage,1);activePage=Math.min(activePage,pages.length-1);}
  else if(action==='up'&&activePage>0){[pages[activePage-1],pages[activePage]]=[pages[activePage],pages[activePage-1]];activePage--;}
  else if(action==='down'&&activePage<count-1){[pages[activePage+1],pages[activePage]]=[pages[activePage],pages[activePage+1]];activePage++;}
  else if(action==='first'&&activePage>0){const p=pages.splice(activePage,1)[0];pages.unshift(p);activePage=0;}
  else if(action==='last'&&activePage<count-1){const p=pages.splice(activePage,1)[0];pages.push(p);activePage=pages.length-1;}
  rerender('تم تنفيذ العملية. راجع الصفحات ثم اضغط «حفظ».');
 });
 const base=window.renderPages;
 if(typeof base==='function'&&!base.__pageManagerWrapped){const wrapped=function(){base.apply(this,arguments);refresh()};wrapped.__pageManagerWrapped=true;window.renderPages=wrapped;}
 refresh();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,500));else setTimeout(mount,500);
})();