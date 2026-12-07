/* BOOK GENIUS — free local knowledge search and book quality audit */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function mount(){
 const library=$('#view-library'),editor=$('#view-editor');
 if(!library||!editor||$('#knowledgeSearch'))return;
 const search=document.createElement('section');search.className='knowledge-panel';search.id='knowledgeSearch';
 search.innerHTML='<div class="knowledge-head"><div><span class="knowledge-kicker">LOCAL KNOWLEDGE ENGINE</span><h3>🔎 ابحث داخل مراجعك</h3><p>بحث مجاني يعمل على النصوص التي استخرجتها وحفظتها في مكتبتك، دون إرسالها إلى أي خادم.</p></div></div><div class="knowledge-search-row"><input id="knowledgeQuery" type="search" placeholder="اكتب كلمة أو قاعدة أو مصطلحاً..."><button id="knowledgeSearchBtn" type="button">ابحث في مكتبتي</button></div><p id="knowledgeStatus" class="knowledge-status" role="status" aria-live="polite"></p><div id="knowledgeResults" class="knowledge-results"><p class="knowledge-empty">اكتب كلمة للبحث داخل المراجع المستخرجة.</p></div>';
 const refPanel=library.querySelector('.panel');library.insertBefore(search,refPanel);
 const audit=document.createElement('section');audit.className='knowledge-panel audit-panel';audit.id='bookAudit';
 audit.innerHTML='<div class="knowledge-head"><div><span class="knowledge-kicker">BOOK QUALITY CHECK</span><h3>🧪 فحص جودة الكتاب</h3><p>فحص محلي مجاني للصفحات قبل التصدير: المحتوى الناقص، العناوين، التكرار، وطول الصفحات.</p></div></div><button id="runBookAudit" type="button">افحص الكتاب الحالي</button><div id="bookAuditResults" class="knowledge-results"><p class="knowledge-empty">افتح المحرر واضغط الفحص لمراجعة كتابك.</p></div>';
 const toolbar=editor.querySelector('.editor-toolbar');toolbar?.insertAdjacentElement('afterend',audit);
 $('#knowledgeSearchBtn').addEventListener('click',searchRefs);
 $('#knowledgeQuery').addEventListener('keydown',e=>{if(e.key==='Enter')searchRefs()});
 $('#runBookAudit').addEventListener('click',auditBook);
}
async function searchRefs(){
 const query=$('#knowledgeQuery').value.trim(),status=$('#knowledgeStatus'),host=$('#knowledgeResults');
 host.innerHTML='';
 if(query.length<2){status.textContent='اكتب حرفين على الأقل لبدء البحث.';return}
 status.textContent='جارٍ البحث في النصوص المحفوظة محلياً...';
 try{
  const refs=await all('refs'),terms=query.toLocaleLowerCase().split(/\s+/).filter(Boolean),results=[];
  for(const ref of refs){
   if(!ref.text)continue;
   const text=String(ref.text),lower=text.toLocaleLowerCase();
   let pos=lower.indexOf(query.toLocaleLowerCase());
   if(pos<0){const matched=terms.filter(t=>lower.includes(t));if(!matched.length)continue;pos=lower.indexOf(matched[0]);}
   const start=Math.max(0,pos-190),end=Math.min(text.length,pos+query.length+260);
   results.push({name:ref.name,text:text.slice(start,end).replace(/\s+/g,' ').trim(),pos,full:text});
  }
  if(!results.length){status.textContent='لم أجد نتائج. تأكد أنك استخرجت نص المرجع أولاً.';host.append(el('p','knowledge-empty','لا توجد نتائج مطابقة.'));return}
  status.textContent='تم العثور على '+results.length+' مرجع يحتوي على نتائج.';
  results.slice(0,25).forEach((r,i)=>{
   const card=el('article','knowledge-result'),title=el('b','',r.name),snippet=el('p','knowledge-snippet','…'+r.text+'…'),actions=el('div','knowledge-actions');
   const insert=el('button','knowledge-insert','إضافة المقتطف مع اسم المصدر إلى الكتاب');
   insert.addEventListener('click',()=>{
    if(typeof showView==='function')showView('editor');
    const page=$('#editablePage');if(!page)return;
    page.focus();
    const safe='<blockquote><p>'+esc(r.text)+'</p><small>المصدر: '+esc(r.name)+'</small></blockquote><p></p>';
    document.execCommand('insertHTML',false,safe);
    if(typeof capturePage==='function')capturePage();
    const msg=$('#saveMessage');if(msg)msg.textContent='أُضيف المقتطف مع اسم المرجع. احفظ الكتاب لتثبيت التعديل.';
   });
   actions.append(insert);card.append(title,snippet,actions);host.append(card);
  });
 }catch(e){status.textContent='تعذر البحث: '+(e.message||'خطأ غير معروف')}
}
function auditBook(){
 const host=$('#bookAuditResults');host.innerHTML='';
 if(typeof capturePage==='function')capturePage();
 if(!Array.isArray(pages)||!pages.length){host.append(el('p','knowledge-empty','لا توجد صفحات لفحصها.'));return}
 const issues=[],seen=new Map();let words=0,empty=0,withoutHeading=0,short=0;
 pages.forEach((p,i)=>{
  const doc=new DOMParser().parseFromString(p.html||'','text/html'),text=(doc.body.textContent||'').replace(/\s+/g,' ').trim();
  const count=(text.match(/[\p{L}\p{N}]+/gu)||[]).length;words+=count;
  if(count<12){empty++;issues.push({type:'warning',text:'الصفحة '+(i+1)+' محتواها قليل جداً ('+count+' كلمة تقريباً).'});}
  if(!doc.querySelector('h1,h2,h3')){withoutHeading++;issues.push({type:'warning',text:'الصفحة '+(i+1)+' لا تحتوي على عنوان واضح.'});}
  if(count>420){short++;issues.push({type:'info',text:'الصفحة '+(i+1)+' طويلة نسبياً ('+count+' كلمة)؛ راجع ازدحامها.'});}
  [...doc.querySelectorAll('p,li')].forEach(node=>{
   const t=node.textContent.replace(/\s+/g,' ').trim().toLocaleLowerCase();
   if(t.length<35)return;
   if(seen.has(t))issues.push({type:'warning',text:'نص مكرر في الصفحتين '+seen.get(t)+' و'+(i+1)+'.'});
   else seen.set(t,i+1);
  });
 });
 const summary=el('div','audit-summary');
 summary.innerHTML='<span><b>'+pages.length+'</b> صفحة</span><span><b>'+words+'</b> كلمة تقريباً</span><span><b>'+issues.length+'</b> ملاحظة</span>';
 host.append(summary);
 if(!issues.length){host.append(el('p','audit-good','ممتاز! لم تظهر مشكلات واضحة في الفحص الأولي. ما زالت المراجعة العلمية واللغوية البشرية ضرورية.'));return}
 issues.forEach(item=>host.append(el('p','audit-'+item.type,item.text)));
 host.append(el('p','knowledge-footnote','هذا فحص آلي أولي للتنسيق والنص فقط؛ لا يثبت صحة المعلومات أو مطابقتها للمنهج.'));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();