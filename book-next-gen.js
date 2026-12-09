/* BOOK STUDIO — Next Gen workspace, deep local search, and active-recall learning */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function ready(){for(let i=0;i<80;i++){if(typeof all==='function'&&typeof put==='function'){try{await all('settings');return true}catch(e){}}await wait(150)}return false}
function deviceMode(){
 const bar=$('.top-actions');if(!bar||$('#bookDeviceMode'))return;
 const wrap=el('label','bk-device-switch');wrap.id='bookDeviceMode';wrap.append(el('span','', 'واجهة العمل'));
 const select=el('select','bk-device-select');select.setAttribute('aria-label','اختيار واجهة الهاتف أو الكمبيوتر');
 [['auto','تلقائي'],['phone','هاتف'],['desktop','كمبيوتر']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;select.append(o)});
 let saved='auto';try{saved=localStorage.getItem('book-device-mode')||'auto'}catch(e){}
 select.value=saved;document.documentElement.dataset.bookDevice=saved;
 select.addEventListener('change',()=>{document.documentElement.dataset.bookDevice=select.value;try{localStorage.setItem('book-device-mode',select.value)}catch(e){}});
 wrap.append(select);bar.insertBefore(wrap,bar.firstChild);
}
function deepSearch(){
 const lib=$('#view-library');if(!lib||$('#bkDeepSearch'))return;
 const panel=el('section','bk-next-panel');panel.id='bkDeepSearch';
 const head=el('div','bk-next-head');head.append(el('div','bk-kicker','BOOK DEEP SEARCH'),el('h3','','بحث عميق داخل كل مراجعك'),el('p','bk-muted','ابحث عبر النصوص المستخرجة، مع شروط دقيقة ومقتطفات واسم المصدر. البحث محلي ولا يرسل ملفاتك للخارج.'));
 const row=el('div','bk-deep-row');const q=el('input','bk-deep-query');q.type='search';q.placeholder='اكتب سؤالاً أو عدة كلمات أو عبارة بين علامتي اقتباس';
 const mode=el('select','bk-deep-mode');[['all','كل الكلمات'],['any','أي كلمة'],['exact','عبارة مطابقة']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;mode.append(o)});
 const run=el('button','btn btn-primary','بحث عميق');run.type='button';row.append(q,mode,run);
 const status=el('p','bk-muted','');status.setAttribute('aria-live','polite');
 const results=el('div','bk-deep-results');results.append(el('p','bk-muted','سيظهر هنا موضع كل نتيجة ومقتطفها.'));
 panel.append(head,row,status,results);
 const first=lib.querySelector('.knowledge-panel')||lib.querySelector('.panel');lib.insertBefore(panel,first||null);
 async function search(){
  const query=q.value.trim();results.innerHTML='';
  if(query.length<2){status.textContent='اكتب حرفين على الأقل.';return}
  status.textContent='أفحص النصوص المحفوظة…';
  try{
   const refs=await all('refs'),terms=(query.match(/"[^"]+"|\S+/g)||[]).map(x=>x.replace(/^"|"$/g,'').toLocaleLowerCase()).filter(Boolean);
   const found=[];
   for(const ref of refs){if(!ref.text)continue;const text=String(ref.text),low=text.toLocaleLowerCase();let positions=[];
    if(mode.value==='exact'){let p=low.indexOf(query.toLocaleLowerCase());if(p>=0)positions.push(p)}
    else {const hits=terms.map(t=>low.indexOf(t));if(mode.value==='all'&&hits.every(p=>p>=0))positions.push(Math.min(...hits));else if(mode.value==='any'){hits.filter(p=>p>=0).forEach(p=>positions.push(p))}}
    if(!positions.length)continue;
    const pos=Math.min(...positions),start=Math.max(0,pos-240),end=Math.min(text.length,pos+Math.max(query.length,terms[0]?.length||0)+360);
    found.push({ref,pos,snippet:text.slice(start,end).replace(/\s+/g,' ').trim(),score:positions.length+(low.startsWith(query.toLowerCase())?2:0)});
   }
   found.sort((a,b)=>b.score-a.score);
   status.textContent='تم العثور على '+found.length+' نتيجة في '+new Set(found.map(x=>x.ref.id)).size+' مرجع.';
   if(!found.length){results.append(el('p','bk-muted','لا توجد نتائج. تأكد من استخراج نصوص الملفات أولاً.'));return}
   found.slice(0,40).forEach(hit=>{const card=el('article','bk-deep-result');card.append(el('b','',hit.ref.name),el('p','', 'موضع تقريبي: حرف '+(hit.pos+1)),el('p','bk-deep-snippet','…'+hit.snippet+'…'));
    const btn=el('button','mini-btn','عرض المرجع في المكتبة');btn.type='button';btn.onclick=()=>{const target=[...$('#referenceList').children].find(x=>x.textContent.includes(hit.ref.name));target?.scrollIntoView({behavior:'smooth',block:'center'})};card.append(btn);results.append(card)});
  }catch(e){status.textContent='تعذر البحث: '+(e.message||'خطأ غير معروف')}
 }
 run.addEventListener('click',search);q.addEventListener('keydown',e=>{if(e.key==='Enter')search()});
}
function learningStudio(){
 const view=$('#view-learning');if(!view||$('#bkLearningEngine'))return;
 const panel=el('section','bk-next-panel');panel.id='bkLearningEngine';
 const head=el('div','bk-next-head');head.append(el('div','bk-kicker','BOOK LEARNING ENGINE'),el('h3','','مختبر الفهم والاسترجاع'),el('p','bk-muted','أنشئ أسئلة استرجاع من فقرات مراجعك، اختبر نفسك، ثم قيّم صعوبة كل بطاقة لتحديد موعد مراجعتها.'));
 const actions=el('div','bk-learn-actions');const build=el('button','btn btn-primary','إنشاء جلسة من المراجع');build.type='button';const reset=el('button','btn btn-secondary','إعادة ضبط الجلسة');reset.type='button';actions.append(build,reset);
 const progress=el('p','bk-muted','لم تبدأ جلسة بعد.');const host=el('div','bk-learn-cardhost');host.append(el('p','bk-muted','اختر إنشاء جلسة لبدء الاسترجاع النشط.'));
 panel.append(head,actions,progress,host);
 const cardsHost=$('#flashcardHost');if(cardsHost?.parentElement)cardsHost.parentElement.append(panel);else view.append(panel);
 let deck=[],index=0,showAnswer=false;
 async function makeDeck(){
  const refs=await all('refs'),items=[];
  refs.filter(r=>r.text).forEach(ref=>{
   const chunks=String(ref.text).split(/(?<=[.!؟?])\s+|\n+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(x=>x.length>=55&&x.length<=420);
   chunks.slice(0,100).forEach((sentence,i)=>{if(items.length>=80)return;const words=sentence.split(/\s+/);if(words.length<9)return;const key=words.slice(0,Math.min(5,words.length-3)).join(' ');items.push({id:String(ref.id)+'-'+i,source:ref.name,question:'اشرح الفكرة التالية بكلماتك: '+key+'…',answer:sentence,level:0,due:Date.now()})});
  });
  const settings=await all('settings'),old=settings.find(x=>x.id===74)?.studyProgress||{};
  deck=items.filter(c=>!old[c.id]||old[c.id].due<=Date.now()).slice(0,30);index=0;showAnswer=false;render();
 }
 function render(){
  host.innerHTML='';if(!deck.length){host.append(el('p','bk-muted','لا توجد بطاقات جاهزة للمراجعة. أضف مراجع واستخرج نصوصها أولاً.'));progress.textContent='الجلسة فارغة.';return}
  const c=deck[index];progress.textContent='البطاقة '+(index+1)+' من '+deck.length+' · المصدر: '+c.source;
  const card=el('article','bk-study-card');card.append(el('span','bk-kicker','استرجاع نشط'),el('h4','',c.question));
  if(showAnswer)card.append(el('p','bk-study-answer',c.answer),el('small','bk-muted','المصدر: '+c.source));
  const reveal=el('button','btn btn-secondary',showAnswer?'الإجابة ظاهرة':'اكشف الإجابة');reveal.type='button';reveal.onclick=()=>{showAnswer=true;render()};card.append(reveal);
  if(showAnswer){const ratings=el('div','bk-rating');[['again','أعد قريباً'],['hard','صعب'],['good','عرفتها']].forEach(([v,t])=>{const b=el('button','mini-btn',t);b.type='button';b.onclick=()=>rate(c,v);ratings.append(b)});card.append(ratings)}
  host.append(card);
 }
 async function rate(card,rating){
  const settings=await all('settings'),s=settings.find(x=>x.id===74)||{id:74,studyProgress:{}},map=s.studyProgress||{};
  const days=rating==='again'?0:rating==='hard'?1:rating==='good'?3:1;
  map[card.id]={rating,due:Date.now()+days*86400000,source:card.source,updatedAt:new Date().toISOString()};
  await put('settings',{...s,studyProgress:map});index++;showAnswer=false;
  if(index>=deck.length){deck=[];host.innerHTML='';host.append(el('p','bk-study-done','انتهت الجلسة! تم حفظ تقييمات المراجعة على جهازك.'));progress.textContent='أحسنت. أنشئ جلسة أخرى عند الاستعداد.'}else render();
 }
 build.onclick=makeDeck;reset.onclick=()=>{deck=[];index=0;showAnswer=false;host.innerHTML='';host.append(el('p','bk-muted','تمت إعادة ضبط العرض.'));progress.textContent='لم تبدأ جلسة بعد.'};
}
async function mount(){deviceMode();if(await ready()){deepSearch();learningStudio()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,500));else setTimeout(mount,500);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="library"],[data-view="learning"]'))setTimeout(()=>{deepSearch();learningStudio()},350)});
})();