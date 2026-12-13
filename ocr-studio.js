(()=>{'use strict';
const $=s=>document.querySelector(s);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function mount(){
 const library=$('#view-library');if(!library||$('#ocrStudio'))return;
 const panel=el('section','panel ocr-studio');panel.id='ocrStudio';
 const head=el('div','panel-head');head.append(el('h3','', '🔎 استوديو تفريغ الصور وPDF'));
 const settings=el('div','ocr-settings');
 const langLabel=el('label','','لغة التعرّف');const lang=document.createElement('select');lang.id='ocrLanguage';[['ara+eng','العربية والإنجليزية'],['ara','العربية فقط'],['eng','الإنجليزية فقط']].forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;lang.append(o)});langLabel.append(lang);
 const modeLabel=el('label','','طريقة قراءة PDF');const mode=document.createElement('select');mode.id='ocrMode';[['smart','ذكي: النص أولاً ثم OCR للصفحات المصوّرة'],['scan','OCR لكل الصفحات المصوّرة والنصية']].forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;mode.append(o)});modeLabel.append(mode);
 settings.append(langLabel,modeLabel);
 const actions=el('div','ocr-actions');const batch=el('button','btn btn-primary','تفريغ كل المراجع غير المقروءة');batch.type='button';
 const copy=el('button','btn btn-secondary','نسخ آخر نص');copy.type='button';const download=el('button','btn btn-secondary','تنزيل TXT');download.type='button';
 const status=el('p','muted','يمكنك تفريغ صورة منفردة من زر «استخراج النص» بجوار المرجع.');status.id='ocrStudioStatus';
 const output=document.createElement('textarea');output.id='ocrStudioOutput';output.className='notes';output.rows=9;output.placeholder='سيظهر النص المستخرج هنا...';
 actions.append(batch,copy,download);panel.append(head,settings,actions,status,output);
 const zone=$('#dropZone');zone.insertAdjacentElement('afterend',panel);
 lang.addEventListener('change',()=>{window.bookOCRLanguage=lang.value});
 batch.onclick=async()=>{
  if(typeof db==='undefined'||typeof all!=='function'){status.textContent='تعذر الوصول إلى مكتبة الملفات.';return}
  window.bookOCRLanguage=lang.value;window.bookOCRForce=mode.value==='scan';batch.disabled=true;let done=0,combined=[];
  try{const refs=await all('refs');const pending=refs.filter(r=>!r.text);
   if(!pending.length){status.textContent='كل المراجع لديها نص مستخرج بالفعل.';return}
   for(const ref of pending){try{status.textContent='جارٍ تفريغ '+ref.name+' ('+(done+1)+'/'+pending.length+')';let text='';
    if(ref.type==='application/pdf'||ref.name.toLowerCase().endsWith('.pdf'))text=await extractPDF(ref);
    else if((ref.type||'').startsWith('image/'))text=await extractImage(ref);
    else if(ref.name.toLowerCase().endsWith('.docx'))text=await extractWord(ref);
    else text=await ref.blob.text();
    await updateRef(ref.id,{text,extractedAt:new Date().toISOString()});combined.push('===== '+ref.name+' =====\n'+text);done++;
   }catch(err){combined.push('===== '+ref.name+' =====\n[تعذر الاستخراج: '+(err.message||'خطأ')+']')}}
   output.value=combined.join('\n\n');status.textContent='انتهى التفريغ: '+done+' ملف من '+pending.length+'. راجع النص قبل استخدامه في المذكرة.';
   if(typeof renderRefs==='function')await renderRefs();
  }finally{window.bookOCRForce=false;batch.disabled=false}
 };
 copy.onclick=async()=>{if(!output.value)return;try{await navigator.clipboard.writeText(output.value);status.textContent='تم نسخ النص.'}catch(e){output.focus();output.select();status.textContent='حدد النص وانسخه يدوياً.'}};
 download.onclick=()=>{if(!output.value)return;const blob=new Blob([output.value],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BOOK-extracted-text.txt';a.click();URL.revokeObjectURL(url)};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,400));else setTimeout(mount,400);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="library"]'))setTimeout(mount,250)});
})();