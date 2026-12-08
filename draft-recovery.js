/* BOOK STUDIO — crash-safe editor draft recovery */
(()=>{'use strict';
const DRAFT_KEY='book-studio-editor-draft';
const $=s=>document.querySelector(s);
let timer=null,started=false,busy=false;
const clone=value=>JSON.parse(JSON.stringify(value));
function message(text){if(typeof status==='function')status(text)}
async function saveDraft(){
 if(busy||!db||!Array.isArray(pages)||!$('#editablePage'))return;
 busy=true;
 try{
  if(typeof capturePage==='function')capturePage();
  const draft={
   id:DRAFT_KEY,
   title:$('#bookTitle')?.value||'كتابي الجديد',
   style:$('#pageStyle')?.value||'clean',
   pages:clone(pages),
   activePage:Number(activePage)||0,
   bookId:Number($('#saveBookBtn')?.dataset.id)||null,
   savedAt:new Date().toISOString()
  };
  await put('settings',draft);
  message('تم الحفظ التلقائي للمسودة على هذا الجهاز ✓');
 }catch(error){
  console.warn('BOOK draft autosave failed',error);
  message('تعذر الحفظ التلقائي؛ احفظ مشروعك يدوياً');
 }finally{busy=false}
}
function scheduleSave(){
 if(timer)clearTimeout(timer);
 timer=setTimeout(()=>{timer=null;saveDraft()},900);
}
async function restoreDraft(){
 try{
  const settings=await all('settings');
  const draft=settings.find(item=>item.id===DRAFT_KEY);
  if(!draft||!Array.isArray(draft.pages)||!draft.pages.length)return;
  if(draft.bookId){
   const books=await all('books');
   const saved=books.find(book=>Number(book.id)===Number(draft.bookId));
   if(saved&&new Date(saved.updatedAt||0)>=new Date(draft.savedAt||0)){
    await del('settings',DRAFT_KEY);
    return;
   }
  }
  const when=new Date(draft.savedAt).toLocaleString('ar-EG');
  const restore=window.confirm('وجدت مسودة محفوظة تلقائياً بتاريخ '+when+'. هل تريد استعادتها؟');
  if(!restore)return;
  pages=clone(draft.pages);
  activePage=Math.min(Math.max(0,Number(draft.activePage)||0),pages.length-1);
  if($('#bookTitle'))$('#bookTitle').value=draft.title||'كتاب مسترد';
  if($('#pageStyle'))$('#pageStyle').value=draft.style||'clean';
  if($('#saveBookBtn')){
   if(draft.bookId)$('#saveBookBtn').dataset.id=String(draft.bookId);
   else delete $('#saveBookBtn').dataset.id;
  }
  if(typeof renderPages==='function')renderPages();
  message('تم استرداد المسودة. راجعها ثم احفظ المشروع ✓');
 }catch(error){console.warn('BOOK draft recovery failed',error)}
}
function init(){
 if(started||!db)return;
 started=true;
 restoreDraft();
 const editor=$('#editablePage'),title=$('#bookTitle'),style=$('#pageStyle');
 editor?.addEventListener('input',scheduleSave);
 title?.addEventListener('input',scheduleSave);
 style?.addEventListener('change',scheduleSave);
 document.addEventListener('click',event=>{
  if(event.target.closest('#addPageBtn,#blankPageBtn,#pageNav,.bk-page-action,[data-page-action]'))scheduleSave();
 });
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveDraft()});
 window.addEventListener('pagehide',()=>saveDraft());
}
window.addEventListener('book-studio-ready',init,{once:true});
if(typeof db!=='undefined'&&db)init();
})();