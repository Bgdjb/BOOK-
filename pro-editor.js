/* BOOK GENIUS Pro Editor — additive extension */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const page=()=>$('#editablePage');
const defaults=()=>({frame:'none',frameColor:'#315b59',watermark:'',wmOpacity:12,wmAngle:-32,wmColor:'#24364b',wmSize:48,pageSize:'a4'});
let imageInput;
function current(){return pages[activePage]||(pages[activePage]={html:'<p></p>'});}
function readControls(){
 const p=current();
 p.design={frame:$('#frameStyle')?.value||p.design?.frame||'none',frameColor:$('#frameColor')?.value||p.design?.frameColor||'#315b59',watermark:$('#watermarkText')?.value??p.design?.watermark??'',wmOpacity:Number($('#watermarkOpacity')?.value??p.design?.wmOpacity??12),wmAngle:Number($('#watermarkAngle')?.value??p.design?.wmAngle??-32),wmColor:$('#watermarkColor')?.value||p.design?.wmColor||'#24364b',wmSize:Number($('#watermarkSize')?.value??p.design?.wmSize??48),pageSize:$('#pageSize')?.value||p.design?.pageSize||'a4'});
}
function applyDesign(){
 const el=page(); if(!el)return;
 const d={...defaults(),...(current().design||{})};
 el.dataset.frame=d.frame;el.dataset.watermark=d.watermark;
 el.style.setProperty('--frame-color',d.frameColor);
 el.style.setProperty('--wm-opacity',String(d.wmOpacity/100));
 el.style.setProperty('--wm-angle',d.wmAngle+'deg');
 el.style.setProperty('--wm-color',d.wmColor);
 el.style.setProperty('--wm-size',d.wmSize+'px');
 el.classList.remove('page-a4','page-a5','page-letter','page-square');
 el.classList.add('page-'+d.pageSize);
 for(const [id,v] of Object.entries({frameStyle:d.frame,frameColor:d.frameColor,watermarkText:d.watermark,watermarkOpacity:d.wmOpacity,watermarkAngle:d.wmAngle,watermarkColor:d.wmColor,watermarkSize:d.wmSize,pageSize:d.pageSize})){const c=$('#'+id);if(c&&document.activeElement!==c)c.value=v}
}
const baseRender=renderPages;
renderPages=function(){baseRender();applyDesign()};
const baseCapture=capturePage;
capturePage=function(){baseCapture();readControls()};
function setMarkup(markup){const el=page();el.focus();document.execCommand('insertHTML',false,markup);capturePage()}
function insertImage(file){
 if(!file)return;
 if(file.size>10*1024*1024){alert('حجم الصورة أكبر من 10 ميجابايت. قلّل حجمها قبل إضافتها حتى لا يتضخم ملف الكتاب.');return}
 const reader=new FileReader();reader.onload=()=>setMarkup('<img class="design-object design-image" alt="صورة داخل الكتاب" src="'+String(reader.result).replace(/"/g,'&quot;')+'">');reader.readAsDataURL(file);
}
function addPageBlank(){capturePage();pages.push({html:'<p><br></p>',design:defaults()});activePage=pages.length-1;renderPages()}
function setup(){
 const editor=$('#editablePage');if(!editor||!$('#frameStyle'))return;
 const controls=['frameStyle','frameColor','watermarkText','watermarkOpacity','watermarkAngle','watermarkColor','watermarkSize','pageSize'];
 controls.forEach(id=>$('#'+id)?.addEventListener('input',()=>{readControls();applyDesign();capturePage()}));
 $('#watermarkAll')?.addEventListener('change',e=>{readControls();if(e.target.checked){pages.forEach(p=>p.design={...(p.design||defaults()),watermark:$('#watermarkText').value,wmOpacity:Number($('#watermarkOpacity').value),wmAngle:Number($('#watermarkAngle').value),wmColor:$('#watermarkColor').value,wmSize:Number($('#watermarkSize').value)});status('تم تطبيق العلامة المائية على كل الصفحات.')}});
 $('#blankPageBtn')?.addEventListener('click',addPageBlank);
 $('#addTextBox')?.addEventListener('click',()=>setMarkup('<div class="design-object" contenteditable="true" style="border:1px dashed #8a9aaa;padding:12px;margin:12px 0">اكتب النص هنا</div><p><br></p>'));
 $('#addShape')?.addEventListener('click',()=>setMarkup('<div class="design-object design-shape" contenteditable="true">عنصر تصميم</div><p><br></p>'));
 $('#addTable')?.addEventListener('click',()=>setMarkup('<table class="design-table"><tbody><tr><th>العنوان 1</th><th>العنوان 2</th></tr><tr><td>اكتب هنا</td><td>اكتب هنا</td></tr><tr><td>اكتب هنا</td><td>اكتب هنا</td></tr></tbody></table><p><br></p>'));
 $('#addImageBtn')?.addEventListener('click',()=>imageInput.click());
 imageInput=document.createElement('input');imageInput.type='file';imageInput.accept='image/*';imageInput.hidden=true;imageInput.addEventListener('change',e=>{insertImage(e.target.files[0]);e.target.value=''});document.body.append(imageInput);
 $('#fontFamily')?.addEventListener('change',e=>{page().focus();document.execCommand('fontName',false,e.target.value);capturePage()});
 $('#alignText')?.addEventListener('change',e=>{page().focus();document.execCommand(e.target.value,false,null);capturePage()});
 $('#undoBtn')?.addEventListener('click',()=>{page().focus();document.execCommand('undo')});
 $('#redoBtn')?.addEventListener('click',()=>{page().focus();document.execCommand('redo')});
 const exportButton=$('#exportBtn');
 exportButton.onclick=()=>{capturePage();const canvas=$('#pageCanvas');canvas.innerHTML='';pages.forEach(p=>{const el=document.createElement('article');el.className='paper '+($('#pageStyle').value||'clean')+' page-'+(p.design?.pageSize||'a4');el.innerHTML=p.html;const d={...defaults(),...(p.design||{})};el.dataset.frame=d.frame;el.dataset.watermark=d.watermark;el.style.setProperty('--frame-color',d.frameColor);el.style.setProperty('--wm-opacity',String(d.wmOpacity/100));el.style.setProperty('--wm-angle',d.wmAngle+'deg');el.style.setProperty('--wm-color',d.wmColor);el.style.setProperty('--wm-size',d.wmSize+'px');canvas.append(el)});window.print();setTimeout(()=>{renderPages()},500)};
 applyDesign();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
