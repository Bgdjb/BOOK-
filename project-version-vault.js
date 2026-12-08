/* BOOK STUDIO — Project Version Vault
 * Local, bounded version history for editable books. No network or API key required.
 */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const STORE_ID=93,MAX_VERSIONS=15,MAX_BYTES=1200000;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const cleanHtml=html=>{
 const doc=new DOMParser().parseFromString(String(html||''),'text/html');
 const allowed=new Set(['H1','H2','H3','H4','P','DIV','SPAN','B','STRONG','I','EM','U','S','UL','OL','LI','BR','BLOCKQUOTE','TABLE','THEAD','TBODY','TR','TH','TD','HR','SUB','SUP']);
 doc.querySelectorAll('script,style,iframe,object,embed,form,link,meta,svg,math').forEach(n=>n.remove());
 doc.body.querySelectorAll('*').forEach(n=>{
  if(!allowed.has(n.tagName)){n.replaceWith(...n.childNodes);return}
  [...n.attributes].forEach(a=>{if(!['colspan','rowspan','dir','lang','class','style'].includes(a.name.toLowerCase())||/^on/i.test(a.name))n.removeAttribute(a.name)});
  if(n.hasAttribute('style')){const safe=[...n.style].filter(k=>['text-align','font-weight','font-style','text-decoration','color','background-color','font-size','line-height'].includes(k));const vals=safe.map(k=>k+':'+n.style.getPropertyValue(k)).join(';');n.setAttribute('style',vals)}
 });
 return doc.body.innerHTML;
};
const bytes=s=>new Blob([s]).size;
const fmt=t=>new Date(t).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'});
const note=t=>{const n=$('#bkVaultStatus');if(n)n.textContent=t;if(typeof status==='function')status(t)};
async function getVault(){const rows=await all('settings');return rows.find(x=>x.id===STORE_ID)||{id:STORE_ID,versions:[]}}
async function putVault(v){await put('settings',v)}
function snapshot(label){
 if(typeof pages==='undefined'||!Array.isArray(pages))throw Error('محرر الصفحات لم يجهز بعد.');
 if(typeof capturePage==='function')capturePage();
 const ps=pages.map(p=>({html:cleanHtml(p.html),design:p.design||{},lineHeight:p.lineHeight||''}));
 return {id:'v'+Date.now()+'-'+Math.random().toString(36).slice(2,7),label:String(label||'نسخة محفوظة').slice(0,70),title:($('#bookTitle')?.value||'كتاب بدون عنوان').trim(),style:$('#pageStyle')?.value||'clean',pages:ps,createdAt:new Date().toISOString()};
}
async function saveVersion(label){
 const v=await getVault(),entry=snapshot(label);
 const size=bytes(JSON.stringify(entry));
 if(size>MAX_BYTES)throw Error('حجم هذه النسخة أكبر من 1.2 ميجابايت. قلّل الصور أو العناصر المضمنة ثم حاول مجدداً.');
 v.versions=[entry,...(v.versions||[])].slice(0,MAX_VERSIONS);
 await putVault(v);dirty=false;render();note('تم حفظ نسخة: '+entry.label+' ✓');
}
function pageText(version){return (version.pages||[]).map(p=>{const d=new DOMParser().parseFromString(p.html||'','text/html');return d.body.textContent||''}).join('\n').replace(/\s+/g,' ').trim()}
function compare(a,b){
 const x=pageText(a),y=pageText(b),words=s=>new Set(s.split(/\s+/).filter(Boolean)),ax=words(x),by=words(y);
 let added=0,removed=0;for(const w of by)if(!ax.has(w))added++;for(const w of ax)if(!by.has(w))removed++;
 return {added,removed,oldPages:a.pages.length,newPages:b.pages.length,oldChars:x.length,newChars:y.length};
}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
async function render(){
 const host=$('#bkVaultList');if(!host)return;const v=await getVault(),items=v.versions||[];host.replaceChildren();
 $('#bkVaultCount').textContent=items.length+' / '+MAX_VERSIONS+' نسخة';
 if(!items.length){host.append(el('p','bk-vault-empty','لسه مفيش إصدارات محفوظة. احفظ أول نسخة قبل التعديلات الكبيرة.'));return}
 items.forEach((item,i)=>{
  const card=el('article','bk-vault-item'),meta=el('div','bk-vault-meta');
  meta.append(el('b','',item.label||'نسخة محفوظة'),el('small','',fmt(item.createdAt)+' · '+(item.pages?.length||0)+' صفحة · '+(item.title||'كتاب')));
  const actions=el('div','bk-vault-buttons');
  const restore=el('button','mini-btn','استعادة');restore.type='button';restore.dataset.vaultAction='restore';restore.dataset.id=item.id;
  const remove=el('button','mini-btn','حذف');remove.type='button';remove.dataset.vaultAction='delete';remove.dataset.id=item.id;
  actions.append(restore,remove);card.append(meta,actions);host.append(card);
  if(i===0&&items[1]){
   const result=compare(items[1],item),summary=el('p','bk-vault-diff','مقارنة بآخر نسخة أقدم: '+result.newPages+' صفحة مقابل '+result.oldPages+' · '+result.added+' كلمات جديدة تقريباً · '+result.removed+' كلمات لم تعد موجودة.');
   host.append(summary);
  }
 });
}
let dirty=false,timer;
async function handleAction(e){
 const b=e.target.closest('[data-vault-action]');if(!b)return;
 try{
  const v=await getVault(),i=v.versions.findIndex(x=>x.id===b.dataset.id);if(i<0)return;
  if(b.dataset.vaultAction==='delete'){
   if(!confirm('حذف هذا الإصدار المحفوظ؟'))return;
   v.versions.splice(i,1);await putVault(v);await render();note('تم حذف الإصدار.');
  }else{
   if(!confirm('استعادة هذا الإصدار؟ سيتم استبدال محتوى المحرر الحالي. احفظ أي تعديلات مهمة أولاً.'))return;
   const item=v.versions[i];pages=item.pages.map(p=>({html:cleanHtml(p.html),design:p.design||{},lineHeight:p.lineHeight||''}));
   if(typeof activePage!=='undefined')activePage=0;
   $('#bookTitle').value=item.title||'كتاب مسترد';$('#pageStyle').value=item.style||'clean';
   if($('#saveBookBtn'))delete $('#saveBookBtn').dataset.id;
   if(typeof renderPages==='function')renderPages();
   dirty=false;note('تمت استعادة الإصدار. اضغط «حفظ» لحفظه ككتاب حالي.');
  }
 }catch(err){note('تعذر تنفيذ العملية: '+err.message)}
}
function mount(){
 const editor=$('#view-editor');if(!editor||$('#bkProjectVault'))return;
 const panel=el('section','bk-vault-panel');panel.id='bkProjectVault';
 const head=el('div','bk-vault-head'),copy=el('div');
 copy.append(el('b','','🕘 سجل إصدارات المشروع'),el('small','','احفظ نقاط رجوع قبل التعديلات الكبيرة، وقارن النسخ واستعد أي إصدار.'));
 const count=el('span','bk-vault-count','0 / '+MAX_VERSIONS+' نسخة');count.id='bkVaultCount';head.append(copy,count);
 const controls=el('div','bk-vault-controls'),input=el('input');input.id='bkVaultLabel';input.maxLength=70;input.placeholder='اسم النسخة، مثال: قبل تعديل الغلاف';input.setAttribute('aria-label','اسم النسخة');
 const save=el('button','btn btn-primary','＋ حفظ إصدار الآن');save.type='button';save.onclick=async()=>{try{await saveVersion(input.value.trim()||'نسخة يدوية');input.value=''}catch(e){note('تعذر الحفظ: '+e.message)}};
 const refresh=el('button','btn btn-secondary','تحديث السجل');refresh.type='button';refresh.onclick=render;controls.append(input,save,refresh);
 const status=el('p','bk-vault-status','الحفظ محلي على هذا الجهاز فقط. لا يتم رفع محتوى الكتاب إلى أي خادم.');status.id='bkVaultStatus';
 const list=el('div','bk-vault-list');list.id='bkVaultList';
 panel.append(head,controls,status,list);
 const publisher=$('#bkPublishingTools');if(publisher)publisher.insertAdjacentElement('afterend',panel);else editor.append(panel);
 panel.addEventListener('click',handleAction);
 editor.addEventListener('input',e=>{if(!e.target.closest('#bkProjectVault'))dirty=true});
 editor.addEventListener('change',e=>{if(!e.target.closest('#bkProjectVault'))dirty=true});
 editor.addEventListener('click',e=>{if(!e.target.closest('#bkProjectVault')&&e.target.closest('button'))dirty=true});
 timer=setInterval(async()=>{if(!dirty||!document.querySelector('#view-editor:not(.hidden)'))return;try{await saveVersion('حفظ تلقائي')}catch(e){note('تخطّي الحفظ التلقائي: '+e.message)}},180000);
 render();
}
async function init(){for(let i=0;i<100;i++){if(typeof all==='function'&&typeof put==='function'&&typeof pages!=='undefined'){try{await all('settings');mount();return}catch(e){}}await wait(150)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,850));else setTimeout(init,850);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="editor"],[data-go="editor"]'))setTimeout(()=>{if(!$('#bkProjectVault'))mount()},350)});
window.addEventListener('beforeunload',()=>clearInterval(timer));
})();