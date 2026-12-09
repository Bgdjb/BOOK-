(()=>{'use strict';
const $=s=>document.querySelector(s);
const csvParse=input=>{
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<input.length;i++){const c=input[i],n=input[i+1];
  if(quoted){if(c==='"'&&n==='"'){cell+='"';i++}else if(c==='"')quoted=false;else cell+=c}
  else if(c==='"'&&cell==='')quoted=true;
  else if(c===','){row.push(cell);cell=''}
  else if(c==='\\n'){row.push(cell);rows.push(row);row=[];cell=''}
  else if(c==='\\r'){if(n==='\\n')i++;row.push(cell);rows.push(row);row=[];cell=''}
  else cell+=c;
 }
 if(quoted)throw new Error('يوجد اقتباس مزدوج غير مغلق في CSV');
 if(cell!==''||row.length){row.push(cell);rows.push(row)}
 return rows;
};
const api={csvParse,decodeBase64:s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))};
if(typeof window!=='undefined')window.MemoFreeTools=api;
function mount(){
 const nav=$('.tabs'),connect=$('#view-connect');if(!nav||!connect||$('#view-tools'))return;
 const tab=document.createElement('button');tab.className='tab';tab.dataset.view='tools';tab.textContent='الأدوات المجانية';nav.append(tab);
 const view=document.createElement('section');view.id='view-tools';view.className='view hidden';
 view.innerHTML='<div class="section-heading"><h2>الأدوات المجانية</h2><p class="muted">تعمل محلياً دون حساب أو مفتاح API.</p></div><div class="memo-tools-grid">'+
 '<article class="memo-tool-card"><h3>عدّاد النصوص</h3><textarea id="mtText" rows="5" placeholder="اكتب النص"></textarea><output id="mtStats" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>تنظيف النص</h3><textarea id="mtClean" rows="5" placeholder="الصق النص"></textarea><button id="mtCleanRun" type="button">تنظيف المسافات والأسطر</button><textarea id="mtCleanOut" rows="5" readonly></textarea></article>'+
 '<article class="memo-tool-card"><h3>مدقق JSON</h3><textarea id="mtJson" rows="5" placeholder="{}"></textarea><button id="mtJsonRun" type="button">تحقق ونسّق</button><output id="mtJsonOut" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>Base64 و URL</h3><textarea id="mtEncode" rows="4" placeholder="النص"></textarea><button id="mtBase64" type="button">تحويل Base64</button><button id="mtDecode" type="button">فك Base64</button><button id="mtUrl" type="button">ترميز URL</button><output id="mtEncodeOut" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>تحويل CSV إلى JSON</h3><textarea id="mtCsv" rows="4" placeholder="name,subject&#10;Ali,Math"></textarea><button id="mtCsvRun" type="button">تحويل</button><output id="mtCsvOut" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>تنظيم الأسطر</h3><textarea id="mtLines" rows="5" placeholder="كل عنصر في سطر"></textarea><button id="mtUnique" type="button">حذف المكرر</button><button id="mtSort" type="button">ترتيب أبجدي</button><textarea id="mtLinesOut" rows="5" readonly></textarea></article>'+
 '<article class="memo-tool-card"><h3>مقارنة نصين</h3><textarea id="mtCompareA" rows="3" placeholder="النص الأول"></textarea><textarea id="mtCompareB" rows="3" placeholder="النص الثاني"></textarea><button id="mtCompare" type="button">قارن</button><output id="mtCompareOut" class="memo-tool-output"></output></article>'+
 '<article class="memo-tool-card"><h3>فحص تباين الألوان</h3><label>لون النص<input id="mtFg" type="color" value="#ffffff"></label><label>لون الخلفية<input id="mtBg" type="color" value="#101827"></label><output id="mtContrastOut" class="memo-tool-output">نسبة التباين ستظهر هنا.</output></article></div>';
 connect.insertAdjacentElement('afterend',view);
 tab.onclick=()=>{document.querySelectorAll('.view').forEach(x=>x.classList.toggle('hidden',x!==view));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===tab))};
 $('#mtText').oninput=()=>{const v=$('#mtText').value,w=v.trim()?v.trim().split(/\\s+/u).length:0;$('#mtStats').textContent='الكلمات: '+w+' | الحروف: '+[...v].length+' | الأسطر: '+(v?v.split('\\n').length:0)};
 $('#mtCleanRun').onclick=()=>{$('#mtCleanOut').value=$('#mtClean').value.replace(/\\r/g,'').split('\\n').map(x=>x.trim().replace(/\\s+/g,' ')).filter(Boolean).join('\\n')};
 $('#mtJsonRun').onclick=()=>{try{$('#mtJsonOut').textContent=JSON.stringify(JSON.parse($('#mtJson').value),null,2)}catch(e){$('#mtJsonOut').textContent='JSON غير صالح: '+e.message}};
 $('#mtBase64').onclick=()=>{try{$('#mtEncodeOut').textContent=btoa(unescape(encodeURIComponent($('#mtEncode').value)))}catch(e){$('#mtEncodeOut').textContent=e.message}};
 $('#mtDecode').onclick=()=>{try{$('#mtEncodeOut').textContent=api.decodeBase64($('#mtEncode').value.trim())}catch(e){$('#mtEncodeOut').textContent='تعذر فك Base64: '+e.message}};
 $('#mtUrl').onclick=()=>{$('#mtEncodeOut').textContent=encodeURIComponent($('#mtEncode').value)};
 $('#mtCsvRun').onclick=()=>{try{const rows=csvParse($('#mtCsv').value);if(rows.length<2)throw new Error('أدخل صف عناوين وصف بيانات على الأقل');const heads=rows.shift();$('#mtCsvOut').textContent=JSON.stringify(rows.filter(r=>r.some(v=>v!=='')).map(r=>Object.fromEntries(heads.map((h,i)=>[h,r[i]??'']))),null,2)}catch(e){$('#mtCsvOut').textContent='تعذر التحويل: '+e.message}};
 $('#mtUnique').onclick=()=>{$('#mtLinesOut').value=[...new Set($('#mtLines').value.split(/\\r?\\n/).map(x=>x.trim()).filter(Boolean))].join('\\n')};
 $('#mtSort').onclick=()=>{$('#mtLinesOut').value=$('#mtLines').value.split(/\\r?\\n/).map(x=>x.trim()).filter(Boolean).sort((a,b)=>a.localeCompare(b,'ar')).join('\\n')};
 $('#mtCompare').onclick=()=>{const a=$('#mtCompareA').value,b=$('#mtCompareB').value;$('#mtCompareOut').textContent=a===b?'النصان متطابقان تماماً.':'يوجد اختلاف بين النصين. طول الأول: '+[...a].length+' حرفاً؛ طول الثاني: '+[...b].length+' حرفاً.'};
 const luminance=hex=>{const rgb=hex.match(/[a-f0-9]{2}/gi).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]};
 const contrast=()=>{const x=luminance($('#mtFg').value),y=luminance($('#mtBg').value),ratio=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);$('#mtContrastOut').textContent='نسبة التباين: '+ratio.toFixed(2)+':1 — '+(ratio>=7?'ممتاز (AAA للنص العادي)':ratio>=4.5?'جيد (AA للنص العادي)':ratio>=3?'مناسب للنص الكبير فقط':'ضعيف؛ اختر ألواناً أوضح')};
 $('#mtFg').oninput=contrast;$('#mtBg').oninput=contrast;contrast();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();