(()=>{'use strict';
const $=s=>document.querySelector(s);
function mount(){
 const nav=$('.tabs'),connect=$('#view-connect');if(!nav||!connect||$('#view-tools'))return;
 const tab=document.createElement('button');tab.className='tab';tab.dataset.view='tools';tab.textContent='الأدوات المجانية';nav.append(tab);
 const view=document.createElement('section');view.id='view-tools';view.className='view hidden';
 view.innerHTML='<div class="section-heading"><h2>الأدوات المجانية</h2><p class="muted">تعمل محلياً دون حساب أو مفتاح API.</p></div><div class="memo-tools-grid">'+
 '<article class="memo-tool-card"><h3>عدّاد النصوص</h3><textarea id="mtText" rows="5" placeholder="اكتب النص"></textarea><output id="mtStats" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>تنظيف النص</h3><textarea id="mtClean" rows="5" placeholder="الصق النص"></textarea><button id="mtCleanRun" type="button">تنظيف المسافات والأسطر</button><textarea id="mtCleanOut" rows="5" readonly></textarea></article>'+
 '<article class="memo-tool-card"><h3>مدقق JSON</h3><textarea id="mtJson" rows="5" placeholder="{}"></textarea><button id="mtJsonRun" type="button">تحقق ونسّق</button><output id="mtJsonOut" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>Base64 / URL</h3><textarea id="mtEncode" rows="4" placeholder="النص"></textarea><button id="mtBase64" type="button">تحويل Base64</button><button id="mtUrl" type="button">ترميز URL</button><output id="mtEncodeOut" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>تحويل CSV إلى JSON</h3><textarea id="mtCsv" rows="4" placeholder="name,subject&#10;Ali,Math"></textarea><button id="mtCsvRun" type="button">تحويل</button><output id="mtCsvOut" class="memo-tool-output"></output></article></div>';
 connect.insertAdjacentElement('afterend',view);
 tab.onclick=()=>{document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hidden',x!==view));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===tab))};
 $('#mtText').oninput=()=>{const v=$('#mtText').value,w=v.trim()?v.trim().split(/\s+/u).length:0;$('#mtStats').textContent='الكلمات: '+w+' | الحروف: '+[...v].length+' | الأسطر: '+(v?v.split('\n').length:0)};
 $('#mtCleanRun').onclick=()=>{$('#mtCleanOut').value=$('#mtClean').value.replace(/\r/g,'').split('\n').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean).join('\n')};
 $('#mtJsonRun').onclick=()=>{try{$('#mtJsonOut').textContent=JSON.stringify(JSON.parse($('#mtJson').value),null,2)}catch(e){$('#mtJsonOut').textContent='JSON غير صالح: '+e.message}};
 $('#mtBase64').onclick=()=>{try{$('#mtEncodeOut').textContent=btoa(unescape(encodeURIComponent($('#mtEncode').value)))}catch(e){$('#mtEncodeOut').textContent=e.message}};
 $('#mtUrl').onclick=()=>{$('#mtEncodeOut').textContent=encodeURIComponent($('#mtEncode').value)};
 $('#mtCsvRun').onclick=()=>{try{const rows=$('#mtCsv').value.trim().split('\n').map(x=>x.split(',')),heads=rows.shift();$('#mtCsvOut').textContent=JSON.stringify(rows.map(r=>Object.fromEntries(heads.map((h,i)=>[h,r[i]||'']))),null,2)}catch(e){$('#mtCsvOut').textContent=e.message}};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();