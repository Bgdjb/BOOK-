/* BOOK GENIUS — automatic study-book creator (user-owned Gemini API key) */
(()=>{
'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ui=`
<section class="ai-maker" id="aiMaker">
 <h3>✨ صانع المذكرات التلقائي</h3>
 <p>اكتب فكرتك وحدد الصف، وسيُنشئ الذكاء الاصطناعي مسودة مذكرة مقسّمة إلى صفحات قابلة للتعديل.</p>
 <div class="ai-grid">
  <label>اسم المذكرة<input id="aiTitle" placeholder="مثال: English Grammar Master"></label>
  <label>المادة<input id="aiSubject" placeholder="مثال: اللغة الإنجليزية"></label>
  <label>الصف الدراسي<input id="aiGrade" placeholder="مثال: الثالث الثانوي المصري"></label>
  <label>عدد الصفحات التقريبي<select id="aiPages"><option value="4">4 صفحات</option><option value="8" selected>8 صفحات</option><option value="12">12 صفحة</option><option value="16">16 صفحة</option></select></label>
  <label>ستايل التصميم<select id="aiStyle"><option value="modern">حديث وملوّن</option><option value="academic">أكاديمي منظم</option><option value="minimal">بسيط وأنيق</option><option value="comic">تعليمي كوميك</option></select></label>
  <label>لغة الشرح<select id="aiLanguage"><option value="Arabic with English examples">عربي مع أمثلة إنجليزية</option><option value="Arabic">العربية</option><option value="English">الإنجليزية</option><option value="Arabic and English">عربي وإنجليزي</option></select></label>
  <label class="wide">اكتب أو امْلِ وصف المذكرة بالتفصيل<textarea id="aiPrompt" placeholder="اتكلم براحتك أو اكتب: عايز الشرح يبقى بسيط وبالعامية المصرية، وكل قاعدة تتشرح بفكرة مبتكرة، وأمثلة من الحياة، وأسئلة متدرجة..."></textarea><span class="ai-note">اكتب بطريقتك الطبيعية كل التفاصيل: أسلوب الشرح، شكل الصفحات، الألوان، الأمثلة، طريقة عرض القواعد، مستوى الصعوبة، ونوع الأسئلة. مش لازم تستخدم مصطلحات تقنية.</span><button class="btn btn-secondary" id="aiDictate" type="button">🎙️ اكتب بصوتك</button></label>
  <label class="wide ai-ref-check"><input type="checkbox" id="aiUseRefs" checked> استخدم المراجع التي أحددها من مكتبتي</label>
  <section class="ai-source-picker wide" id="aiSourcePickerPanel">
   <div class="ai-source-picker-head"><b>اختيار المصادر</b><span id="aiSourceCount">جارٍ تحميل المراجع...</span></div>
   <div class="ai-source-picker-actions"><button type="button" class="btn btn-secondary" id="aiSelectAllSources">اختيار الكل · Mix</button><button type="button" class="btn btn-secondary" id="aiClearSources">إلغاء الكل</button><button type="button" class="btn btn-secondary" id="aiRefreshSources">تحديث القائمة</button></div>
   <div id="aiSourceList" class="ai-source-list" aria-live="polite"></div>
   <small class="ai-note">اختر مرجعاً أو عدة مراجع لدمجها في مذكرة واحدة. ملفات PDF والصور يجب تفريغها أولاً. الروابط المكتوبة لا تُقرأ تلقائياً؛ فعّل بحث Google لمحاولة الوصول إلى معلومات الويب.</small>
  </section>
  <div class="wide ai-key-row"><label>مفتاح Gemini API الخاص بك<input id="aiKey" type="password" autocomplete="off" placeholder="الصق مفتاح Google AI Studio هنا"></label><button class="btn btn-secondary" id="aiKeyToggle" type="button">إظهار</button><small class="ai-note">مفتاح Gemini هو رمز سري يسمح للتطبيق بطلب خدمات الذكاء الاصطناعي من Google. أنشئ مفتاحك من <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>، ولا تشاركه مع أحد أو تضعه في GitHub. سيُحفظ في جلسة المتصفح فقط.</small></div>
 </div>
 <section class="ai-multi-source">
  <h4>🔎 مصادر متعددة للمذكرة</h4>
  <p class="ai-note">اجمع مراجع مكتبتك مع ملاحظاتك وروابطك. عند تفعيل البحث، قد يستخدم Gemini بحث Google؛ راجع المصادر قبل اعتماد المحتوى.</p>
  <label>ملاحظات أو نصوص من مصادر إضافية<textarea id="aiExtraSources" rows="4" placeholder="الصق مقتطفات من كتاب أو شرح أو ملاحظاتك هنا. اكتب اسم المصدر قبل كل مقتطف."></textarea></label>
  <label>روابط المراجع (رابط في كل سطر)<textarea id="aiSourceUrls" rows="3" placeholder="https://example.com/reference"></textarea></label>
  <label class="ai-ref-check"><input type="checkbox" id="aiUseWeb"> استخدم بحث Google لتدعيم المعلومات وإظهار روابط المصادر (قد يخضع لحدود أو رسوم المزود)</label>
  <div id="aiSourcesOutput" class="ai-sources-output" aria-live="polite"></div>
  <div id="aiSearchSuggestions" class="ai-search-suggestions"></div>
 </section>
 <div class="ai-actions"><button class="ai-primary" id="aiGenerate">أنشئ المذكرة تلقائياً ✦</button><button class="btn btn-secondary" id="aiSaveKey" type="button">حفظ المفتاح لهذه الجلسة</button></div>
 <div class="ai-progress" id="aiProgress" role="status" aria-live="polite"></div>
 <p class="ai-note">الذكاء الاصطناعي يحتاج اتصال إنترنت ومفتاح API من Google AI Studio. المفتاح يُحفظ في ذاكرة الجلسة فقط ولا يُرسل إلا إلى Google. راجع شروط وحدود الاستخدام لدى Google؛ قد تُطبق حدود أو رسوم حسب حسابك. لا تضع بيانات شخصية أو ملفات لا تملك حق استخدامها.</p>
</section>`;
const DRAFT_KEY='book_ai_maker_draft_v1';
function saveMakerDraft(){try{const ids=['aiTitle','aiSubject','aiGrade','aiPages','aiStyle','aiLanguage','aiPrompt','aiExtraSources','aiSourceUrls','aiUseWeb','aiUseRefs'];const v={};ids.forEach(id=>{const e=$('#'+id);if(e)v[id]=e.type==='checkbox'?e.checked:e.value});localStorage.setItem(DRAFT_KEY,JSON.stringify(v))}catch{}}
function restoreMakerDraft(){try{const v=JSON.parse(localStorage.getItem(DRAFT_KEY)||'{}');Object.entries(v).forEach(([id,value])=>{const e=$('#'+id);if(e){if(e.type==='checkbox')e.checked=!!value;else e.value=value}})}catch{}}
function mountQuickMemo(){
  const studio=$('#view-studio'),anchor=studio?.querySelector('.section-heading');
  if(!studio||!anchor||$('#bkQuickMemo'))return;
  anchor.insertAdjacentHTML('afterend',`<section class="panel bk-quick-memo" id="bkQuickMemo"><div class="panel-head"><h3>✍️ أنشئ مذكرة بالكتابة فقط</h3><span class="counter">وصف واحد يكفي</span></div><p class="ai-note">اكتب ما تريد أن تحتويه المذكرة، وسيحوّله BOOK إلى صفحات منظمة قابلة للتعديل والحفظ والتصدير.</p><textarea id="bkQuickMemoPrompt" class="notes" rows="5" placeholder="مثال: اعمل مذكرة كيمياء للصف الثالث الثانوي عن الاتزان الكيميائي، اشرح من الصفر بالعامية المصرية، مع أمثلة محلولة ورسومات وصفحات مراجعة وأسئلة بإجاباتها..."></textarea><div class="bk-quick-memo-actions"><button id="bkQuickMemoGenerate" class="btn btn-primary" type="button">أنشئ المذكرة من الوصف ✦</button><small>يتطلب مفتاح Gemini API شخصياً واتصال إنترنت. لا تضع المفتاح في GitHub.</small></div></section>`);
  $('#bkQuickMemoPrompt').value=localStorage.getItem('book_quick_memo_prompt_v1')||'';
  $('#bkQuickMemoPrompt').addEventListener('input',()=>{try{localStorage.setItem('book_quick_memo_prompt_v1',$('#bkQuickMemoPrompt').value)}catch{}});
  $('#bkQuickMemoGenerate').onclick=()=>{
    const prompt=$('#bkQuickMemoPrompt').value.trim();
    if(!prompt){progress('اكتب وصف المذكرة أولاً.');$('#bkQuickMemoPrompt').focus();return}
    $('#aiPrompt').value=prompt;
    if(!$('#aiTitle').value.trim())$('#aiTitle').value='مذكرة تعليمية';
    saveMakerDraft();
    if(typeof showView==='function')showView('editor');
    $('#aiMaker')?.scrollIntoView({behavior:'smooth',block:'start'});
    const key=$('#aiKey')?.value.trim()||sessionStorage.getItem('book_gemini_key');
    if(!key){progress('احفظ مفتاح Gemini مرة واحدة من إعدادات صانع المذكرات، ثم اضغط إنشاء مرة أخرى.');$('#aiKey')?.focus();return}
    generate();
  };
}
function mount(){const editor=$('#view-editor');if(!editor||$('#aiMaker'))return;const heading=editor.querySelector('.section-heading');if(!heading)return;heading.insertAdjacentHTML('afterend',ui);restoreMakerDraft();mountQuickMemo();$('#aiMaker').addEventListener('input',saveMakerDraft);$('#aiMaker').addEventListener('change',saveMakerDraft);$('#aiKey').value=sessionStorage.getItem('book_gemini_key')||'';$('#aiKeyToggle').onclick=()=>$('#aiKey').type=$('#aiKey').type==='password'?'text':'password';$('#aiSaveKey').onclick=()=>{const k=$('#aiKey').value.trim();if(!k){alert('أدخل مفتاح Gemini أولاً');return}sessionStorage.setItem('book_gemini_key',k);progress('تم حفظ المفتاح في الجلسة الحالية فقط.');};$('#aiGenerate').onclick=generate;$('#aiSelectAllSources').onclick=()=>setSourceChecks(true);$('#aiClearSources').onclick=()=>setSourceChecks(false);$('#aiRefreshSources').onclick=renderSourcePicker;renderSourcePicker();setupDictation();}
async function renderSourcePicker(){
 const host=$('#aiSourceList');if(!host||typeof all!=='function')return;if(typeof db==='undefined'){setTimeout(renderSourcePicker,700);return}
 try{
  const refs=await all('refs');host.replaceChildren();
  const usable=refs.filter(r=>typeof r.text==='string'&&r.text.trim());
  if(!usable.length){host.textContent='لا توجد مراجع مفرّغة بعد. ارفع ملفاتك من مكتبة التعلّم ثم استخرج النص.';$('#aiSourceCount').textContent='0 مرجع جاهز';return}
  usable.forEach((r,i)=>{
   const label=document.createElement('label');label.className='ai-source-item';
   const cb=document.createElement('input');cb.type='checkbox';cb.checked=true;cb.dataset.sourceId=String(r.id);
   const info=document.createElement('span');info.className='ai-source-info';
   const name=document.createElement('b');name.textContent=r.name||('مرجع '+(i+1));
   const meta=document.createElement('small');meta.textContent=(r.type||'ملف')+' · '+Math.max(1,Math.round(r.text.length/1000))+' ألف حرف تقريباً';
   info.append(name,meta);label.append(cb,info);host.append(label);
  });
  updateSourceCount();host.querySelectorAll('input').forEach(x=>x.addEventListener('change',updateSourceCount));
 }catch(e){host.textContent='تعذر تحميل المراجع من التخزين المحلي.';$('#aiSourceCount').textContent='تعذر التحميل'}
}
function setSourceChecks(value){$('#aiSourceList')?.querySelectorAll('input[type=checkbox]').forEach(x=>x.checked=value);updateSourceCount()}
function updateSourceCount(){const list=$('#aiSourceList');if(!list)return;const total=list.querySelectorAll('input').length,selected=list.querySelectorAll('input:checked').length;$('#aiSourceCount').textContent=selected+' من '+total+' مراجع مختارة'}
function setupDictation(){
 const btn=$('#aiDictate'),box=$('#aiPrompt');
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){btn.disabled=true;btn.title='الإملاء الصوتي غير مدعوم في هذا المتصفح';btn.textContent='الإملاء الصوتي غير متاح في هذا المتصفح';return;}
 let rec=null,listening=false;
 btn.onclick=()=>{
  if(listening){rec?.stop();return;}
  rec=new SR();rec.lang='ar-EG';rec.continuous=true;rec.interimResults=true;let finalText='';
  rec.onstart=()=>{listening=true;btn.textContent='⏹ إيقاف الإملاء';progress('اتكلم الآن؛ كلامك هيظهر في مربع الوصف...');};
  rec.onresult=e=>{let interim='';for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)finalText+=t+' ';else interim+=t;}box.value=(box.value.trim()?box.value.trim()+' ':'')+finalText+interim;};
  rec.onerror=e=>progress('تعذر الإملاء الصوتي: '+e.error+'. يمكنك الكتابة بدلاً منه.');
  rec.onend=()=>{listening=false;btn.textContent='🎙️ اكتب بصوتك';progress('تم إدراج الإملاء في الوصف. راجعه وعدّله قبل إنشاء المذكرة.');};
  try{rec.start();}catch(e){progress('تعذر بدء الميكروفون. تحقق من إذن المتصفح.');}
 };
}
async function loadVisualStyleProfile(){
 try{
  const db=await new Promise((resolve,reject)=>{const req=indexedDB.open('book-visual-memory',1);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
  if(!db.objectStoreNames.contains('profiles')){db.close();return null;}
  const value=await new Promise((resolve,reject)=>{const req=db.transaction('profiles').objectStore('profiles').get('latest');req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);});
  db.close();return value;
 }catch{return null}
}
function progress(s){const p=$('#aiProgress');if(p)p.textContent=s;if(typeof status==='function')status(s)}
function makePrompt(refText,styleText){
 const title=$('#aiTitle').value.trim(),subject=$('#aiSubject').value.trim(),grade=$('#aiGrade').value.trim(),goal=$('#aiPrompt').value.trim(),n=$('#aiPages').value,style=$('#aiStyle').value,lang=$('#aiLanguage').value;
 return `أنت مؤلف مذكرات تعليمية ومصمم مناهج محترف. أنشئ مسودة مذكرة تعليمية عربية احترافية كاملة وفق البيانات:
العنوان: ${title||'مذكرة تعليمية'}. المادة: ${subject||'غير محددة'}. الصف: ${grade||'غير محدد'}. عدد الصفحات المستهدف: ${n}. اللغة: ${lang}. هوية التصميم: ${style}. تعليمات المستخدم التفصيلية (يجب اتباعها بدقة، وهي المرجع الأول لاختيارات الأسلوب والتصميم): ${goal||'أنشئ مذكرة تأسيسية منظمة وممتعة مع شرح وأمثلة وتدريبات.'}
تعامل مع وصف المستخدم باعتباره brief إبداعياً وتعليمياً كاملاً: استخرج منه أسلوب اللغة واللهجة، نبرة الشرح، طريقة التدريس، شكل الأمثلة، الهوية البصرية، الألوان، كثافة النص، توزيع العناصر، أنواع الرسومات، وطريقة بناء الأسئلة. إذا طلب المستخدم أسلوباً معيناً فطبّق خصائصه العامة دون تقليد عمل محمي حرفياً. لا تتجاهل أي تفصيل مذكور؛ وإذا تعارضت التعليمات فالأولوية لآخر تعليمات صريحة للمستخدم. قواعد المحتوى: اشرح من الأساس إلى المتقدم تدريجياً، لا تخترع حقائق أو قواعد أو مراجع، وميّز أي معلومة تحتاج مراجعة. استخدم أمثلة محلولة وخطوات واضحة، ملخصات، أخطاء شائعة، تدريبات متنوعة، اختباراً قصيراً وإجابات نموذجية في صفحات منفصلة. اجعل كل صفحة مركزة وغير مزدحمة، واستخدم عناوين قصيرة ومربعات تذكّر وأمثلة.
استخدم المراجع المرفقة للاستئناس بالمعلومات والأسلوب فقط؛ لا تنسخ نصوصاً طويلة أو صفحات أو تصميماً محمياً، ولا تنسب معلومات غير موجودة للمراجع. عند تعارض المرجع مع المعرفة العامة، نبّه إلى ذلك بدلاً من التخمين.
أعد النتيجة JSON صالحاً فقط دون Markdown أو أي كلام خارجه، بالشكل:
{"title":"عنوان المذكرة","pages":[{"heading":"عنوان الصفحة","blocks":[{"type":"paragraph","text":"نص واضح"},{"type":"callout","text":"معلومة مهمة"},{"type":"list","items":["عنصر 1","عنصر 2"]},{"type":"question","text":"سؤال تدريبي"},{"type":"table","rows":[["رأس 1","رأس 2"],["قيمة 1","قيمة 2"]]}]}]}
أنشئ بين 4 و${n} صفحات محتوى، مع مقدمة وخطة/فهرس وشرح وتدريبات ومراجعة وإجابات. لا تستخدم HTML. اجعل النص دقيقاً ومناسباً للمرحلة الدراسية.
قواعد التصميم المستفادة من صور المراجع التي حللها المستخدم (استخدمها كقواعد عامة لتصميم أصلي، ولا تنسخ أي تصميم):
${styleText||'لا توجد أنماط محفوظة بعد.'}

مقتطفات من مكتبة المراجع:
${refText||'لم يحدد المستخدم مراجع.'}`;
}
function pageHtml(p){
 const blocks=Array.isArray(p.blocks)?p.blocks:[];
 let h='<h1>'+esc(p.heading||'درس جديد')+'</h1>';
 for(const b of blocks){
  if(b.type==='list'&&Array.isArray(b.items))h+='<ul>'+b.items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  else if(b.type==='table'&&Array.isArray(b.rows))h+='<table><tbody>'+b.rows.map((r,i)=>'<tr>'+r.map(c=>i===0?'<th>'+esc(c)+'</th>':'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  else if(b.type==='callout')h+='<blockquote><p>'+esc(b.text)+'</p></blockquote>';
  else if(b.type==='question')h+='<h3>تدريب</h3><p>'+esc(b.text)+'</p>';
  else h+='<p>'+esc(b.text||'')+'</p>';
 }
 return h;
}
async function generate(){
 const key=$('#aiKey').value.trim()||sessionStorage.getItem('book_gemini_key');
 if(!key){progress('أدخل مفتاح Gemini API أولاً.');return}
 const btn=$('#aiGenerate');btn.disabled=true;
 try{
  progress('أجهّز المراجع وأرسل طلب إنشاء المذكرة...');
  let refText='',styleText='';
  const manualSourceText=$('#aiExtraSources')?.value.trim()||'';
  const enteredUrls=($('#aiSourceUrls')?.value||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).filter(x=>{try{return new URL(x).protocol==='https:'}catch{return false}});
  const useWebSearch=!!$('#aiUseWeb')?.checked;
  const savedSettings=await all('settings');
  const styleMemory=savedSettings.find(x=>x.id===21);
  styleText=(styleMemory?.styles||[]).slice(-6).map((x,i)=>'نمط '+(i+1)+': '+JSON.stringify({source:x.source,palette:x.palette,features:x.features,analysis:x.aiAnalysis,notes:x.notes})).join('\\n');
  const visualProfile=await loadVisualStyleProfile();
  if(visualProfile)styleText+='\\n\\n[دليل التصميم المستخلص من مختبر الصور — استخدمه كإرشادات اختيارية أصلية، ولا تنسخ أي مرجع]\\n'+JSON.stringify({summary:visualProfile.summary,palette:visualProfile.palette,layout:visualProfile.layout,rules:visualProfile.rules,coverIdeas:visualProfile.coverIdeas,frameIdeas:visualProfile.frameIdeas}).slice(0,9000);
  if($('#aiUseRefs').checked&&typeof all==='function'){
   const refs=await all('refs');const selected=new Set([...($('#aiSourceList')?.querySelectorAll('input:checked')||[])].map(x=>Number(x.dataset.sourceId)));refText=refs.filter(r=>r.text&&selected.has(Number(r.id))).map(r=>'[مرجع محلي: '+r.name+']\n'+r.text.slice(0,14000)).join('\n\n').slice(0,65000);
  }
  if(manualSourceText)refText+='\n\n[ملاحظات ومقتطفات إضافية أدخلها المستخدم]\n'+manualSourceText.slice(0,22000);
  if(enteredUrls.length)refText+='\n\n[روابط مرجعية أدخلها المستخدم؛ لا تعتبرها مصادر تم التحقق منها إلا إذا ظهرت ضمن بيانات الاستشهاد]\n'+enteredUrls.join('\n');
  const prompt=makePrompt(refText,styleText);
  progress(useWebSearch?'الذكاء الاصطناعي يبحث ويقارن المصادر ثم يكتب المذكرة...':'الذكاء الاصطناعي يكتب المحتوى من المراجع المختارة...');
  const requestBody={contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:useWebSearch?1:0.55,responseMimeType:'application/json'}};
  if(useWebSearch)requestBody.tools=[{google_search:{}}];
  await window.BookTasks?.begin('إنشاء مذكرة: '+($('#aiTitle').value||'مذكرة تعليمية'));
  const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(requestBody)});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error?.message||'تعذر الاتصال بخدمة Gemini');
  const candidate=data.candidates?.[0]||{};
  const raw=candidate.content?.parts?.map(p=>p.text||'').join('')||'';
  const clean=raw.replace(/^\s*\x60\x60\x60(?:json)?/i,'').replace(/\x60\x60\x60\s*$/,'').trim();
  let result;try{result=JSON.parse(clean)}catch(parseError){const first=clean.indexOf('{'),last=clean.lastIndexOf('}');if(first<0||last<=first)throw new Error('ردّ الذكاء الاصطناعي لم يكن بصيغة مذكرة صالحة. جرّب وصفاً أقصر.');result=JSON.parse(clean.slice(first,last+1))}
  const grounding=candidate.groundingMetadata||candidate.grounding_metadata||{};
  const groundedSources=(grounding.groundingChunks||grounding.grounding_chunks||[]).map(item=>item.web||item.retrievedContext||item.retrieved_context||null).filter(Boolean).map(item=>({title:item.title||item.uri||'مصدر على الإنترنت',url:item.uri||item.sourceUri||item.source_uri||''})).filter(item=>{try{return new URL(item.url).protocol==='https:'}catch{return false}});
  const uniqueSources=[...new Map(groundedSources.map(s=>[s.url,s])).values()];
  const suggestions=grounding.searchEntryPoint?.renderedContent||grounding.search_entry_point?.rendered_content||'';
  const sourceHost=$('#aiSourcesOutput'),suggestionHost=$('#aiSearchSuggestions');
  if(sourceHost){sourceHost.replaceChildren();if(uniqueSources.length){const title=document.createElement('b');title.textContent='مصادر البحث التي أعادها Gemini';sourceHost.append(title);uniqueSources.forEach(s=>{const link=document.createElement('a');link.href=s.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=s.title;sourceHost.append(link)})}else{sourceHost.textContent=useWebSearch?'لم تُرجع الخدمة بيانات استشهاد قابلة للعرض لهذه المحاولة.':'لم يتم تشغيل البحث على الإنترنت؛ أضيفت المراجع المحلية والنصوص التي أدخلتها فقط.'}}
  if(suggestionHost){suggestionHost.replaceChildren();if(suggestions){const wrap=document.createElement('div');wrap.className='google-search-suggestions';wrap.innerHTML=suggestions;suggestionHost.append(wrap)}}
  if(!Array.isArray(result.pages)||!result.pages.length)throw new Error('النتيجة لا تحتوي على صفحات صالحة. جرّب طلباً أوضح.');
  if(typeof pages==='undefined'||typeof renderPages!=='function')throw new Error('محرر الصفحات غير جاهز. أعد تحميل التطبيق.');
  const referencesPage=uniqueSources.length?{html:'<h1>المصادر والمراجع</h1><p>روابط الاستشهاد التي أعادها البحث لهذه المسودة:</p><ol>'+uniqueSources.map(s=>'<li><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+'</a></li>').join('')+'</ol>',design:{frame:'simple',frameColor:'#315b59',pageSize:'a4'}}:null;
  pages=[{html:'<h1>'+esc(result.title||$('#aiTitle').value||'مذكرة تعليمية')+'</h1><p>مذكرة تعليمية تم إنشاؤها بمساعدة الذكاء الاصطناعي.</p><p>المادة: '+esc($('#aiSubject').value)+' — الصف: '+esc($('#aiGrade').value)+'</p><h2>رحلة التعلّم</h2><p>ابدأ بالشرح، ثم طبّق ما تعلمته في التدريبات والمراجعة.</p>',design:{frame:'simple',frameColor:'#315b59',pageSize:'a4'}},...result.pages.map(p=>({html:pageHtml(p),design:{frame:'simple',frameColor:'#315b59',pageSize:'a4'}})),...(referencesPage?[referencesPage]:[])];
  activePage=0;$('#bookTitle').value=result.title||$('#aiTitle').value||'مذكرة تعليمية';$('#pageStyle').value=$('#aiStyle').value==='minimal'?'clean':$('#aiStyle').value==='academic'?'study':'modern';
  delete $('#saveBookBtn').dataset.id;window.__bookPendingIdentity=window.BookIdentityEngine?.getActiveId?.()||null;renderPages();if(typeof saveBook==='function')await saveBook();await del('settings','book-studio-editor-draft');await window.BookTasks?.complete({kind:'memo',title:result.title||$('#aiTitle').value||'مذكرة تعليمية',subject:$('#aiSubject').value,grade:$('#aiGrade').value,style:$('#aiStyle').value,pages:result.pages});progress('اكتملت المذكرة وحُفظت تلقائياً في مشاريعك: '+pages.length+' صفحات. '+(uniqueSources.length?'أُضيفت '+uniqueSources.length+' مصادر موثقة. ':'')+'يمكنك تعديلها أو تصديرها PDF.');document.querySelector('.editor-toolbar')?.scrollIntoView({behavior:'smooth',block:'start'});
 }catch(e){console.error(e);await window.BookTasks?.fail(e.message||'تعذر إنشاء المذكرة');progress('لم يكتمل الإنشاء: '+(e.message||'خطأ غير معروف')+'. تأكد من المفتاح والإنترنت وحاول مجدداً.');}
 finally{btn.disabled=false}
}
window.addEventListener('book:restore-task',event=>{const r=event.detail;if(!r||r.kind!=='memo'||!Array.isArray(r.pages))return;pages=[{html:'<h1>'+esc(r.title||'مذكرة تعليمية')+'</h1><p>تمت استعادة مسودة محفوظة.</p>',design:{frame:'simple',frameColor:'#315b59',pageSize:'a4'}},...r.pages.map(p=>({html:pageHtml(p),design:{frame:'simple',frameColor:'#315b59',pageSize:'a4'}}))];activePage=0;$('#bookTitle').value=r.title||'مذكرة تعليمية';if($('#aiSubject'))$('#aiSubject').value=r.subject||'';if($('#aiGrade'))$('#aiGrade').value=r.grade||'';renderPages();progress('تمت استعادة آخر نتيجة محفوظة. راجعها واحفظ الكتاب.');});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
