/* BOOK STUDIO — modular AI provider hub (bring-your-own-key; keys stay in sessionStorage) */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='book_ai_hub_v1';
const providers={
 gemini:{label:'Gemini',kind:'text',free:'نص: تتوفر مستويات مجانية محدودة لبعض النماذج؛ راجع حدود حسابك.',keyLabel:'مفتاح Google AI Studio',model:'gemini-2.5-flash'},
 openrouter:{label:'OpenRouter Free',kind:'text',free:'النماذج المجانية محدودة بالطلبات والتوفر؛ اختر openrouter/free.',keyLabel:'مفتاح OpenRouter',model:'openrouter/free'},
 omniroute:{label:'OmniRoute',kind:'text',free:'بوابة محلية أو مستضافة تجمع مزودين موصولين بك. تحتاج تشغيل خادم OmniRoute وربط مزود واحد على الأقل وإنشاء مفتاح من لوحة API Keys.',keyLabel:'مفتاح OmniRoute من Dashboard → API Keys',model:'auto'},\n arena:{label:'Arena API',kind:'text',free:'بوابة نماذج متوافقة مع OpenAI. الاستخدام مرتبط برصيد وحدود حسابك؛ coding-router-preview مخصص لأدوات البرمجة.',keyLabel:'مفتاح Arena API من صفحة Keys',model:'coding-router-preview'},
 pollinations:{label:'Pollinations',kind:'both',free:'يتطلب مفتاحًا؛ الإتاحة والحدود والنماذج قد تتغير.',keyLabel:'مفتاح Pollinations Pay المؤقت (sk_)',model:'openai/gpt-5.4-nano'},
 custom:{label:'مزود متوافق مع OpenAI',kind:'text',free:'قد يكون مجانيًا أو مدفوعًا حسب المزود.',keyLabel:'مفتاح المزود',model:''}
};
const state=()=>{try{return JSON.parse(sessionStorage.getItem(KEY)||'{}')}catch{return {}}};
const save=(v)=>sessionStorage.setItem(KEY,JSON.stringify(v));
function mount(){
 const editor=$('#view-editor');if(!editor||$('#aiProviderHub'))return;
 const host=document.createElement('section');host.id='aiProviderHub';host.className='panel ai-provider-hub';
 host.innerHTML=`
 <div class="panel-head"><div><h3>🧠 مركز الذكاء الاصطناعي الموحّد</h3><p class="muted">اختَر مزودًا، أضف مفتاحك بنفسك، واستخدم الأدوات من مكان واحد. المفاتيح تبقى في جلسة المتصفح ولا تُضمّن في ملفات التطبيق.</p></div></div>
 <div class="aih-grid">
  <label>المزود<select id="aihProvider"><option value="gemini">Gemini — كتابة</option><option value="openrouter">OpenRouter — نماذج مجانية للنص</option><option value="omniroute">OmniRoute — توجيه ذكي بين النماذج</option><option value="arena">Arena API — توجيه وتحليل البرمجة</option><option value="pollinations">Pollinations — نص وصور</option><option value="custom">مزود متوافق مع OpenAI</option></select></label>
  <label>اسم النموذج<input id="aihModel" value="gemini-2.5-flash" autocomplete="off"></label>
  <label class="aih-wide">مفتاح API<input id="aihKey" type="password" autocomplete="off" placeholder="أدخل مفتاحك هنا"></label>
  <label class="aih-wide" id="aihBaseWrap" hidden>عنوان API متوافق<input id="aihBase" type="url" placeholder="https://api.example.com/v1"></label>
  <p class="aih-wide aih-note" id="aihOmniHelp" hidden>للتشغيل على نفس الجهاز: http://localhost:20128/v1 — وللسيرفر الخارجي استخدم عنوان HTTPS. يجب أن يكون خادم OmniRoute متاحًا من نفس المتصفح وأن يسمح بطلبات CORS.</p>
 </div>
 <p class="aih-note" id="aihProviderNote"></p>
 <div class="aih-tabs"><button type="button" class="btn btn-secondary" data-aih-mode="text">✍️ كتابة وتلخيص</button><button type="button" class="btn btn-secondary" data-aih-mode="image">🖼️ توليد صورة</button><button type="button" class="btn btn-secondary" data-aih-mode="pdf">📄 PDF والطباعة</button></div>
 <label class="aih-wide">وصف الطلب<textarea id="aihPrompt" rows="4" placeholder="مثال: اكتب شرحًا منظمًا عن قوانين نيوتن مع أمثلة وأسئلة..."></textarea></label>
 <div class="aih-actions"><button type="button" class="btn btn-primary" id="aihRun">تنفيذ</button><button type="button" class="btn btn-secondary" id="aihTest">اختبار الاتصال</button><button type="button" class="btn btn-secondary" id="aihSave">حفظ إعدادات الجلسة</button><button type="button" class="btn btn-secondary" id="aihClear">مسح مفاتيح الجلسة</button></div>
 <div id="aihStatus" class="aih-status" role="status" aria-live="polite">جاهز. اختر أداة ومزودًا.</div>
 <div id="aihResult" class="aih-result"></div>
 <p class="aih-warning">تنبيه أمان: Arena API قد تخصم من رصيد حسابك؛ راجع الأسعار والحدود قبل الاستخدام. مفاتيح المتصفح ليست مخزناً آمناً تماماً حتى لو حُفظت في sessionStorage؛ لا تستخدم جهازاً مشتركاً ولا تضع مفتاحاً سرياً في ملفات GitHub. لا توجد خدمة تضمن استخداماً مجانياً أو غير محدود. راجع الناتج قبل اعتماده.</p>`;
 const before=editor.querySelector('#aiMaker')||editor.querySelector('.section-heading');
 (before||editor.firstChild).insertAdjacentElement(before?'afterend':'afterbegin',host);
 const cfg=state();
 $('#aihPrompt').value=localStorage.getItem('book_ai_hub_prompt_v1')||'';$('#aihPrompt').addEventListener('input',()=>localStorage.setItem('book_ai_hub_prompt_v1',$('#aihPrompt').value));
 $('#aihProvider').value=cfg.provider||'gemini';$('#aihKey').value=cfg.key||'';$('#aihModel').value=cfg.model||providers[cfg.provider||'gemini'].model;$('#aihBase').value=cfg.base||(cfg.provider==='omniroute'?'http://localhost:20128/v1':cfg.provider==='arena'?'https://api.arena.ai/v1':'');
 updateProvider();
 $('#aihProvider').addEventListener('change',()=>{const p=$('#aihProvider').value;$('#aihModel').value=providers[p].model;$('#aihBase').value=p==='omniroute'?'http://localhost:20128/v1':p==='arena'?'https://api.arena.ai/v1':'';updateProvider()});
 $('#aihSave').onclick=()=>{const v=read();save(v);status('تم حفظ الإعدادات في ذاكرة الجلسة الحالية فقط.')};
 $('#aihClear').onclick=()=>{sessionStorage.removeItem(KEY);$('#aihKey').value='';$('#aihBase').value='';status('تم مسح مفاتيح مركز الذكاء الاصطناعي من الجلسة الحالية.')};
 host.querySelectorAll('[data-aih-mode]').forEach(b=>b.onclick=()=>{const mode=b.dataset.aihMode;host.dataset.mode=mode;host.querySelectorAll('[data-aih-mode]').forEach(x=>x.classList.toggle('active',x===b));if($('#aihProvider').value==='pollinations')$('#aihModel').value=mode==='image'?'black-forest-labs/flux.1-schnell':'openai/gpt-5.4-nano';$('#aihRun').textContent=mode==='pdf'?'فتح إعدادات PDF والطباعة':mode==='image'?'إنشاء صورة':'إنشاء نص';});
 host.querySelector('[data-aih-mode="text"]').click();
 $('#aihRun').onclick=run;
 $('#aihTest').onclick=testConnection;
}
function read(){return {provider:$('#aihProvider').value,key:$('#aihKey').value.trim(),model:$('#aihModel').value.trim(),base:$('#aihBase').value.trim()}}
function status(t){const el=$('#aihStatus');if(el)el.textContent=t}
function updateProvider(){const p=$('#aihProvider').value,info=providers[p];$('#aihProviderNote').textContent=info.free+(p==='pollinations'?' استخدم مفتاحًا مؤقتًا صادرًا بعد موافقة Pollinations Pay (OAuth)، وليس مفتاح حساب إداري طويل الأجل.':'' );$('#aihBaseWrap').hidden=!['custom','omniroute','arena'].includes(p);$('#aihOmniHelp').hidden=p!=='omniroute';$('#aihTest').hidden=!['omniroute','arena'].includes(p);$('#aihModel').placeholder=info.model||'اسم النموذج';}
function apiBase(c){let base=(c.base||'').trim();while(base.endsWith('/'))base=base.slice(0,-1);if(!base)throw Error('أدخل عنوان خادم OmniRoute أولاً.');let u;try{u=new URL(base)}catch{throw Error('عنوان الخادم غير صالح.')}const local=['localhost','127.0.0.1','[::1]'].includes(u.hostname);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&local))throw Error('استخدم HTTPS للسيرفر الخارجي. HTTP مسموح فقط على localhost.');if(u.username||u.password||u.search||u.hash)throw Error('احذف بيانات الدخول أو معاملات الرابط من عنوان الخادم.');while(u.pathname.endsWith('/'))u.pathname=u.pathname.slice(0,-1);if(!u.pathname.endsWith('/v1'))u.pathname+='/v1';return u.toString().replace(/\/$/,'')}
async function testConnection(){const c=read(),btn=$('#aihTest');btn.disabled=true;try{if(!['omniroute','arena'].includes(c.provider))throw Error('اختر OmniRoute أو Arena API لاختبار الاتصال.');if(!c.key)throw Error(c.provider==='arena'?'أدخل مفتاح Arena API من صفحة Keys.':'أدخل مفتاح OmniRoute من Dashboard → API Keys.');const base=c.provider==='arena'?'https://api.arena.ai/v1':apiBase(c);status('جارٍ اختبار '+(c.provider==='arena'?'Arena API':'خادم OmniRoute')+' وقراءة النماذج المتاحة...');const r=await fetch(base+'/models',{headers:{'Authorization':'Bearer '+c.key}});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error?.message||('فشل الاتصال ('+r.status+'). تحقق من الخادم والمفتاح وCORS.'));const models=Array.isArray(d.data)?d.data.map(x=>x.id).filter(Boolean):[];const box=document.createElement('div'),title=document.createElement('b'),list=document.createElement('p');title.textContent='تم الاتصال بخادم OmniRoute بنجاح ✓';list.textContent=models.length?'النماذج التي يعرضها مفتاحك: '+models.slice(0,12).join('، ')+(models.length>12?' …':''):'تم الوصول إلى /models، لكن الخادم لم يعرض قائمة نماذج.';box.append(title,list);$('#aihResult').replaceChildren(box);status('الاتصال ناجح. '+(c.provider==='arena'?'يمكنك استخدام coding-router-preview أو نموذج متاح من حسابك.':'يمكنك استخدام auto أو auto/coding أو اختيار نموذج ظاهر في القائمة.'))}catch(e){status('تعذر الاتصال: '+(e.message||'خطأ غير معروف'))}finally{btn.disabled=false}}
function currentText(){return $('#aihPrompt').value.trim()}
function addText(text){if(!Array.isArray(pages)||typeof renderPages!=='function'){status('المحرر غير جاهز. افتح صفحة التحرير أولًا.');return}
 const p=pages[activePage||0];if(!p)return;
 const safe=esc(text).split(/\n{2,}/).map(x=>'<p>'+x.replace(/\n/g,'<br>')+'</p>').join('');
 p.html=(p.html||'')+'<section class="ai-generated-content"><h2>محتوى مولّد بالذكاء الاصطناعي</h2>'+safe+'</section>';
 renderPages();status('أُضيف النص إلى الصفحة الحالية. راجعه ثم احفظ الكتاب.');
}
async function chat(c,prompt){
 if(!c.key)throw Error('أدخل مفتاح API الخاص بالمزود.');
 if(c.provider==='gemini'){
  const url='https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(c.model||'gemini-2.5-flash')+':generateContent?key='+encodeURIComponent(c.key);
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
  const d=await r.json();if(!r.ok)throw Error(d.error?.message||'تعذر الاتصال بـ Gemini');return d.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('\n')||'لم يُرجع النموذج نصًا.';
 }
 let base,model=c.model;
 if(c.provider==='openrouter'){base='https://openrouter.ai/api/v1';model=model||'openrouter/free'}
 else if(c.provider==='pollinations'){base='https://gen.pollinations.ai/v1';model=model||'openai'}
 else if(c.provider==='omniroute'){base=apiBase(c);model=model||'auto'}\n else if(c.provider==='arena'){base='https://api.arena.ai/v1';model=model||'coding-router-preview'}
 else {base=c.base.replace(/\/$/,'');if(!/^https:\/\//i.test(base))throw Error('عنوان API يجب أن يبدأ بـ https://');}
 const r=await fetch(base+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.key},body:JSON.stringify({model,messages:[{role:'user',content:prompt}],temperature:0.7})});
 const d=await r.json();if(!r.ok)throw Error(d.error?.message||'تعذر الاتصال بمزود الذكاء الاصطناعي');return d.choices?.[0]?.message?.content||'لم يُرجع النموذج نصًا.';
}
async function image(c,prompt){
 if(c.provider!=='pollinations')throw Error('توليد الصور المباشر متاح حاليًا عبر Pollinations في هذه النسخة. يمكن إضافة مزود صور آخر عبر واجهته الرسمية لاحقًا.');
 if(!c.key)throw Error('أدخل مفتاح Pollinations API أولًا.');
 const url='https://gen.pollinations.ai/image/'+encodeURIComponent(prompt)+'?model='+encodeURIComponent(c.model||'flux')+'&width=1024&height=1024&nologo=true';
 const r=await fetch(url,{headers:{'Authorization':'Bearer '+c.key}});
 if(!r.ok){let msg='فشل توليد الصورة ('+r.status+').';try{const d=await r.json();msg=d.error||d.message||msg}catch{}throw Error(msg)}
 const blob=await r.blob();if(!blob.type.startsWith('image/'))throw Error('الخدمة لم تُرجع ملف صورة.');
 const data=await new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(blob)});
 if(!Array.isArray(pages)||!pages[activePage||0])throw Error('افتح محرر الصفحات أولًا.');
 const p=pages[activePage||0];p.html=(p.html||'')+'<figure class="ai-generated-image"><img src="'+data+'" alt="'+esc(prompt)+'"><figcaption>صورة مولّدة بمساعدة الذكاء الاصطناعي</figcaption></figure>';
 renderPages();return {message:'تم إدراج الصورة داخل الصفحة الحالية. احفظ الكتاب للاحتفاظ بها.',data,prompt};
}
async function run(){
 const mode=$('#aiProviderHub').dataset.mode||'text',prompt=currentText(),c=read();if(mode!=='pdf'&&!prompt){status('اكتب وصفًا أو طلبًا أولًا.');return}
 const btn=$('#aihRun');btn.disabled=true;$('#aihResult').replaceChildren();
 try{
  if(mode==='pdf'){if(typeof renderPages!=='function'||!$('#exportBtn'))throw Error('أداة تصدير PDF غير متاحة.');$('#exportBtn').click();status('تم فتح نافذة التصدير الحالية. اختر «حفظ كملف PDF» من خيارات الطباعة.');return}
  if(mode==='image'){await window.BookTasks?.begin('توليد صورة');status('جارٍ طلب الصورة من مزود الصور...');const result=await image(c,prompt);await window.BookTasks?.complete({kind:'image',title:'صورة مولّدة',data:result.data,prompt:result.prompt});status(result.message);return}
  await window.BookTasks?.begin('توليد نص');status('جارٍ الاتصال بالمزود وإنشاء المحتوى...');const result=await chat(c,prompt);await window.BookTasks?.complete({kind:'text',title:'نص مولّد',text:result});
  const box=document.createElement('div'),pre=document.createElement('pre');pre.textContent=result;box.append(pre);
  const add=document.createElement('button');add.type='button';add.className='btn btn-secondary';add.textContent='إضافة الناتج إلى الصفحة الحالية';add.onclick=()=>addText(result);box.append(add);$('#aihResult').append(box);status('اكتمل توليد النص. راجعه قبل إضافته إلى كتابك.');
 }catch(e){console.error(e);await window.BookTasks?.fail(e.message||'تعذر التنفيذ');status('تعذر التنفيذ: '+(e.message||'خطأ غير معروف'))}
 finally{btn.disabled=false}
}
window.addEventListener('book:restore-task',event=>{const r=event.detail;if(!r)return;if(r.kind==='image'&&r.data&&Array.isArray(pages)&&pages[activePage||0]){const p=pages[activePage||0];p.html=(p.html||'')+'<figure class="ai-generated-image"><img src="'+r.data+'" alt="'+esc(r.prompt||'صورة محفوظة')+'"><figcaption>صورة محفوظة من مهمة سابقة</figcaption></figure>';renderPages();status('تمت استعادة الصورة. احفظ الكتاب للاحتفاظ بها.')}else if(r.kind==='text'&&r.text){const box=document.createElement('div'),pre=document.createElement('pre');pre.textContent=r.text;box.append(pre);$('#aihResult')?.append(box);status('تمت استعادة النص المولّد.')}});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,750));else setTimeout(mount,750);
})();