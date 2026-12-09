'use strict';
(function(root){
  function createNoteRecord(input, now=Date.now(), id){
    const title=String(input?.title||'').trim();
    const content=String(input?.content||'');
    if(!title) throw new Error('عنوان المذكرة مطلوب');
    if(title.length>160) throw new Error('عنوان المذكرة أطول من الحد المسموح');
    if(!content.trim()) throw new Error('اكتب محتوى المذكرة أولاً');
    if(content.length>500000) throw new Error('المذكرة أكبر من 500 ألف حرف');
    const generated=id||(root.crypto?.randomUUID?.()||('note-'+now+'-'+Math.random().toString(36).slice(2)));
    return {id:generated,title,content,createdAt:now,updatedAt:now};
  }
  function searchNotes(notes, query){
    const q=String(query||'').trim().toLocaleLowerCase();
    if(!q) return [...notes].sort((a,b)=>b.updatedAt-a.updatedAt);
    return notes.filter(n=>(n.title+'\n'+n.content).toLocaleLowerCase().includes(q)).sort((a,b)=>b.updatedAt-a.updatedAt);
  }
  const api={createNoteRecord,searchNotes};
  root.MEMONotes=api;
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
