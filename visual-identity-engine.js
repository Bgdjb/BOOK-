/* BOOK STUDIO — Visual Identity Engine
 * Local-first visual systems, workspace arrangement and per-project identity binding.
 */
(() => {
  'use strict';
  const KEY = 'book_visual_identity_engine_v1';
  const DEFAULTS = [
    {id:'book-default',name:'MEMO — Editorial Atelier',colors:{bg:'#101820',panel:'#192831',panel2:'#243943',text:'#f4f1e9',muted:'#a9b8b5',accent:'#e2a66f',accent2:'#78b7a6',line:'#344b53'},density:'comfortable',scale:100,radius:14,font:'Cairo',nav:['studio','library','editor','learning','motion','connect'],editor:['editor-toolbar','format-toolbar','pro-tools','pro-hint','editor-layout','saveMessage'],tools:[],hiddenNav:[],hiddenEditor:[],sidebar:'right'},
    {id:'academic-blue',name:'أكاديمي أزرق',colors:{bg:'#0d1728',panel:'#14233b',panel2:'#1d3453',text:'#eef5ff',muted:'#a9bad0',accent:'#70b7ff',accent2:'#f0c66e',line:'#314967'},density:'comfortable',scale:100,radius:14,font:'Cairo',nav:['studio','library','editor','learning','motion','connect'],editor:['editor-toolbar','format-toolbar','pro-tools','pro-hint','editor-layout','saveMessage'],tools:[],hiddenNav:[],hiddenEditor:[],sidebar:'right'},
    {id:'editorial-warm',name:'تحريري دافئ',colors:{bg:'#211b19',panel:'#302724',panel2:'#443630',text:'#fff7ee',muted:'#c8b5a7',accent:'#e9b77d',accent2:'#a9c9b5',line:'#57463d'},density:'comfortable',scale:100,radius:10,font:'Georgia',nav:['studio','library','editor','learning','motion','connect'],editor:['editor-toolbar','format-toolbar','pro-tools','pro-hint','editor-layout','saveMessage'],tools:[],hiddenNav:[],hiddenEditor:[],sidebar:'right'},
    {id:'minimal-light',name:'بسيط فاتح',colors:{bg:'#eef2f7',panel:'#ffffff',panel2:'#e5ebf3',text:'#172033',muted:'#617086',accent:'#315fbd',accent2:'#b47735',line:'#d4dce7'},density:'compact',scale:96,radius:12,font:'Tahoma',nav:['studio','library','editor','learning','motion','connect'],editor:['editor-toolbar','format-toolbar','pro-tools','pro-hint','editor-layout','saveMessage'],tools:[],hiddenNav:[],hiddenEditor:[],sidebar:'right'}
  ];
  let state = {activeId:'book-default',profiles:DEFAULTS.map(x=>structuredClone(x)),projectId:null};
  const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const clone = x => JSON.parse(JSON.stringify(x));
  function load(){try{const raw=JSON.parse(localStorage.getItem(KEY)||'null');if(raw&&Array.isArray(raw.profiles)&&raw.profiles.length){state={...state,...raw};state.profiles=raw.profiles;const base=state.profiles.find(p=>p.id==='book-default');if(base&&(base.colors?.bg==='#0c1320'&&base.colors?.accent==='#9bd4c5'||base.colors?.bg==='#f3f0e8'&&base.colors?.accent==='#1d6b54')){base.name=DEFAULTS[0].name;base.colors=clone(DEFAULTS[0].colors);base.radius=DEFAULTS[0].radius;}}}catch(e){console.warn('Identity settings could not be read',e)}}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify({activeId:state.activeId,profiles:state.profiles,projectId:state.projectId}));}catch(e){announce('مساحة التخزين غير كافية لحفظ إعدادات الهوية.');}}
  function active(){return state.profiles.find(p=>p.id===state.activeId)||state.profiles[0]||DEFAULTS[0]}
  function announce(msg){const el=$('#bkIdentityStatus');if(el)el.textContent=msg;}
  function apply(){
    const p=active(), root=document.documentElement, c=p.colors||{};
    Object.entries({bg:'--bg',panel:'--panel',panel2:'--panel2',text:'--text',muted:'--muted',accent:'--accent',accent2:'--accent2',line:'--line'}).forEach(([k,v])=>{if(c[k])root.style.setProperty(v,c[k])});
    root.style.setProperty('--radius',(Number.isFinite(Number(p.radius))?Number(p.radius):18)+'px');
    root.style.setProperty('--ui-font-size',String(16*(Number(p.scale)||100)/100)+'px');
    root.style.setProperty('--ui-scale',String((Number(p.scale)||100)/100));
    root.style.setProperty('--ui-font',p.font||'Cairo');
    root.dataset.density=p.density||'comfortable';
    root.dataset.identity=p.id;
    const tabs=$$('.tabs .tab'), navOrder=p.nav||[];
    navOrder.forEach(id=>{const el=$('.tabs .tab[data-view="'+id+'"]');if(el)$('.tabs').append(el)});
    tabs.forEach(el=>el.classList.toggle('bk-identity-hidden',(p.hiddenNav||[]).includes(el.dataset.view)));
    const editor=$('#view-editor');
    if(editor){
      const selectors={'editor-toolbar':'.editor-toolbar','format-toolbar':'.format-toolbar','pro-tools':'.pro-tools','pro-hint':'.pro-hint','editor-layout':'.editor-layout','saveMessage':'#saveMessage'};
      (p.editor||[]).forEach(key=>{const el=$(selectors[key],editor);if(el)editor.append(el)});
      Object.entries(selectors).forEach(([key,sel])=>{const el=$(sel,editor);if(el)el.classList.toggle('bk-identity-hidden',(p.hiddenEditor||[]).includes(key))});
      const tools=$$('.pro-tools .tool-group',editor), toolOrder=p.tools||[];
      tools.forEach((el,i)=>{if(!el.dataset.identityTool)el.dataset.identityTool=String(i)});
      toolOrder.forEach(id=>{const el=tools.find(x=>x.dataset.identityTool===String(id));if(el)el.parentElement.append(el)});
      tools.forEach(el=>el.classList.toggle('bk-identity-hidden',(p.hiddenTools||[]).includes(el.dataset.identityTool)));
      editor.classList.toggle('bk-sidebar-left',p.sidebar==='left');
    }
    const meta=$('meta[name="theme-color"]');if(meta&&c.bg)meta.content=c.bg;
    const label=$('#bkIdentityActiveName');if(label)label.textContent=p.name;
    document.dispatchEvent(new CustomEvent('book:identity-applied',{detail:{id:p.id,name:p.name}}));
  }
  function move(arr,index,delta){const n=index+delta;if(n<0||n>=arr.length)return;[arr[index],arr[n]]=[arr[n],arr[index]];}
  function createModal(){
    if($('#bkIdentityModal'))return $('#bkIdentityModal');
    const modal=document.createElement('section');modal.id='bkIdentityModal';modal.className='bk-identity-modal hidden';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','bkIdentityTitle');
    modal.innerHTML=`
      <div class="bk-identity-backdrop" data-close></div><div class="bk-identity-dialog">
      <header class="bk-identity-head"><div><small>BOOK STUDIO / CREATIVE LAB</small><h2 id="bkIdentityTitle">محرك الهوية البصرية</h2><p>تحكّم في الألوان والقوائم وترتيب أدوات المحرر وشكل مساحة العمل.</p></div><button type="button" class="bk-identity-close" data-close aria-label="إغلاق">×</button></header>
      <div class="bk-identity-body"><aside class="bk-identity-sidebar"><label>الهويات المحفوظة<select id="bkIdentitySelect"></select></label><div class="bk-identity-actions"><button id="bkIdentityNew" type="button">＋ هوية جديدة</button><button id="bkIdentityDuplicate" type="button">نسخ</button><button id="bkIdentityRename" type="button">إعادة تسمية</button><button id="bkIdentityDelete" type="button">حذف</button></div><p class="bk-identity-note">كل هوية تحفظ إعداداتها على هذا الجهاز. ويمكن ربط هوية مختلفة بكل مشروع.</p><button id="bkIdentityUseProject" class="primary" type="button">تعيين للمشروع الحالي</button><p id="bkIdentityStatus" role="status" aria-live="polite"></p></aside>
      <div class="bk-identity-settings">
      <section class="bk-identity-section"><h3>🎨 لوحة الألوان</h3><div class="bk-color-grid">
      <label>الخلفية<input type="color" data-color="bg"></label><label>البطاقات<input type="color" data-color="panel"></label><label>سطح ثانوي<input type="color" data-color="panel2"></label><label>النص<input type="color" data-color="text"></label><label>النص الهادئ<input type="color" data-color="muted"></label><label>اللون الأساسي<input type="color" data-color="accent"></label><label>لون مساعد<input type="color" data-color="accent2"></label><label>الحدود<input type="color" data-color="line"></label></div></section>
      <section class="bk-identity-section"><h3>⚙️ شكل الواجهة</h3><div class="bk-identity-controls"><label>كثافة الواجهة<select id="bkIdentityDensity"><option value="compact">مضغوط</option><option value="comfortable">مريح</option><option value="spacious">واسع</option></select></label><label>حجم الواجهة <input id="bkIdentityScale" type="range" min="85" max="115" step="1"></label><label>استدارة العناصر <input id="bkIdentityRadius" type="range" min="0" max="28" step="1"></label><label>الخط<select id="bkIdentityFont"><option>Cairo</option><option>Tahoma</option><option>Arial</option><option>Georgia</option><option>'Times New Roman'</option></select></label><label>مكان قائمة الصفحات<select id="bkIdentitySidebar"><option value="right">يمين</option><option value="left">يسار</option></select></label></div></section>
      <section class="bk-identity-section"><h3>🧭 ترتيب وإظهار القوائم</h3><p>غيّر ترتيب الأقسام أو أخفِ ما لا تحتاجه. الترتيب ينعكس مباشرة في شريط التنقل.</p><div id="bkIdentityNavList" class="bk-sort-list"></div></section>
      <section class="bk-identity-section"><h3>🧰 ترتيب أدوات المحرر</h3><p>رتّب مجموعات الأدوات وأخفِ المجموعات التي لا تستخدمها.</p><div id="bkIdentityEditorList" class="bk-sort-list"></div></section>
      <section class="bk-identity-section"><h3>🧩 ترتيب مساحات المحرر</h3><p>رتّب شريط الكتاب، أدوات التنسيق، الأدوات المتقدمة، وقائمة الصفحات.</p><div id="bkIdentitySectionsList" class="bk-sort-list"></div></section>
      </div></div><footer class="bk-identity-footer"><span id="bkIdentityActiveName"></span><button id="bkIdentityReset" type="button">استعادة الهوية الأصلية</button><button id="bkIdentitySave" class="primary" type="button">حفظ الهوية</button></footer></div>`;
    document.body.append(modal);
    modal.addEventListener('click',e=>{if(e.target.matches('[data-close]'))closeModal()});
    $('#bkIdentityClose',modal)?.addEventListener('click',closeModal);
    $('#bkIdentitySelect',modal).addEventListener('change',e=>{state.activeId=e.target.value;persist();apply();if(state.projectId)document.dispatchEvent(new CustomEvent('book:identity-project-change',{detail:{projectId:state.projectId,identityId:state.activeId}}));renderModal()});
    $('#bkIdentitySave',modal).onclick=()=>{persist();apply();announce('تم حفظ الهوية بنجاح ✓')};
    $('#bkIdentityReset',modal).onclick=()=>{const base=clone(DEFAULTS[0]);const i=state.profiles.findIndex(x=>x.id===state.activeId);if(i>=0)state.profiles[i]=base;else state.profiles.unshift(base);state.activeId=base.id;persist();apply();renderModal();announce('تمت استعادة الهوية الأصلية')};
    $('#bkIdentityNew',modal).onclick=()=>{const name=prompt('اسم الهوية الجديدة:','هويتي الجديدة');if(!name)return;const p=clone(active());p.id='identity-'+Date.now().toString(36);p.name=name.trim().slice(0,50);state.profiles.push(p);state.activeId=p.id;persist();apply();renderModal();announce('تم إنشاء هوية جديدة')};
    $('#bkIdentityDuplicate',modal).onclick=()=>{const p=clone(active());p.id='identity-'+Date.now().toString(36);p.name=p.name+' — نسخة';state.profiles.push(p);state.activeId=p.id;persist();apply();renderModal();announce('تم نسخ الهوية')};
    $('#bkIdentityRename',modal).onclick=()=>{const name=prompt('الاسم الجديد:',active().name);if(!name)return;active().name=name.trim().slice(0,50);persist();renderModal();announce('تم تغيير اسم الهوية')};
    $('#bkIdentityDelete',modal).onclick=()=>{if(state.profiles.length<2)return announce('لا يمكن حذف آخر هوية محفوظة');if(!confirm('حذف الهوية المحددة؟'))return;state.profiles=state.profiles.filter(p=>p.id!==state.activeId);state.activeId=state.profiles[0].id;persist();apply();renderModal();announce('تم حذف الهوية')};
    $('#bkIdentityUseProject',modal).onclick=()=>{const id=state.projectId;if(!id)return announce('افتح مشروعاً محفوظاً أولاً، ثم عيّن الهوية له.');document.dispatchEvent(new CustomEvent('book:identity-project-change',{detail:{projectId:id,identityId:state.activeId}}));announce('تم تعيين الهوية للمشروع الحالي؛ احفظ المشروع لتثبيت الاختيار.')};
    ['input','change'].forEach(type=>modal.addEventListener(type,e=>{const t=e.target,p=active();if(t.dataset.color){p.colors[t.dataset.color]=t.value;apply();persist()}else if(t.id==='bkIdentityDensity')p.density=t.value;else if(t.id==='bkIdentityScale')p.scale=Number(t.value);else if(t.id==='bkIdentityRadius')p.radius=Number(t.value);else if(t.id==='bkIdentityFont')p.font=t.value;else if(t.id==='bkIdentitySidebar')p.sidebar=t.value;else return;apply();persist()}));
    return modal;
  }
  const NAV=[['studio','الاستوديو'],['library','مكتبة التعلّم'],['editor','محرر الكتب'],['learning','التعلّم'],['motion','الفيديو'],['connect','MEMO Connect']];
  const SECTIONS=[['editor-toolbar','شريط المشروع'],['format-toolbar','تنسيق النص'],['pro-tools','الأدوات المتقدمة'],['pro-hint','ملاحظات المحرر'],['editor-layout','مساحة الصفحات'],['saveMessage','حالة الحفظ']];
  function listRow(label,up,down,checked,change){const row=document.createElement('div');row.className='bk-sort-row';const title=document.createElement('span');title.textContent=label;const actions=document.createElement('div');const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=checked;toggle.setAttribute('aria-label','إظهار '+label);toggle.onchange=()=>change(toggle.checked);const u=document.createElement('button');u.type='button';u.textContent='↑';u.disabled=!up;u.onclick=()=>moveRow(-1);const d=document.createElement('button');d.type='button';d.textContent='↓';d.disabled=!down;d.onclick=()=>moveRow(1);function moveRow(delta){change(null,delta)}actions.append(toggle,u,d);row.append(title,actions);return row}
  function reorderList(container,items,labeler,hidden,onChange){container.innerHTML='';items.forEach((item,i)=>{const row=listRow(labeler(item),i>0,i<items.length-1,!hidden.includes(item), (checked,delta)=>{if(delta){move(items,i,delta);onChange();renderModal()}else{const set=new Set(hidden);checked?set.delete(item):set.add(item);hidden.splice(0,hidden.length,...set);onChange()}});container.append(row)})}
  function renderModal(){
    const m=createModal(),p=active();$('#bkIdentitySelect',m).innerHTML=state.profiles.map(x=>'<option value="'+escapeAttr(x.id)+'">'+escapeHtml(x.name)+'</option>').join('');$('#bkIdentitySelect',m).value=p.id;
    $$('[data-color]',m).forEach(x=>x.value=p.colors[x.dataset.color]||'#888888');
    $('#bkIdentityDensity',m).value=p.density||'comfortable';$('#bkIdentityScale',m).value=p.scale||100;$('#bkIdentityRadius',m).value=p.radius??18;$('#bkIdentityFont',m).value=p.font||'Cairo';$('#bkIdentitySidebar',m).value=p.sidebar||'right';
    const nav=p.nav||NAV.map(x=>x[0]);reorderList($('#bkIdentityNavList',m),nav,id=>NAV.find(x=>x[0]===id)?.[1]||id,p.hiddenNav||(p.hiddenNav=[]),()=>{p.nav=nav;persist();apply()});
    const groups=$$('.pro-tools .tool-group');groups.forEach((el,i)=>{if(!el.dataset.identityTool)el.dataset.identityTool=String(i)});const toolOrder=groups.map(el=>el.dataset.identityTool);if(!p.tools||p.tools.length!==groups.length)p.tools=toolOrder.slice();
    const hiddenTools=p.hiddenTools||(p.hiddenTools=[]);reorderList($('#bkIdentityEditorList',m),p.tools,id=>{const el=groups.find(x=>x.dataset.identityTool===String(id));return el?.querySelector('label')?.textContent?.trim().slice(0,35)||('مجموعة أدوات '+(Number(id)+1))},hiddenTools,()=>{persist();apply()});
    const sectionOrder=p.editor||SECTIONS.map(x=>x[0]);reorderList($('#bkIdentitySectionsList',m),sectionOrder,id=>SECTIONS.find(x=>x[0]===id)?.[1]||id,p.hiddenEditor||(p.hiddenEditor=[]),()=>{p.editor=sectionOrder;persist();apply()});
    $('#bkIdentityActiveName',m).textContent='الهوية النشطة: '+p.name;
  }
  function escapeHtml(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
  function escapeAttr(s){return escapeHtml(s).replace(/'/g,'&#39;')}
  function openModal(){const m=createModal();renderModal();m.classList.remove('hidden');document.body.classList.add('bk-identity-open')}
  function closeModal(){const m=$('#bkIdentityModal');if(m)m.classList.add('hidden');document.body.classList.remove('bk-identity-open')}
  function addLauncher(){
    const top=$('.top-actions');if(top&&!$('#bkIdentityOpen')){const b=document.createElement('button');b.id='bkIdentityOpen';b.type='button';b.className='btn btn-quiet';b.textContent='🎨 الهوية';b.onclick=openModal;top.insertBefore(b,$('#themeToggle'));}
    const editorHead=$('#view-editor .section-heading');if(editorHead&&!$('#bkIdentityQuick')){const b=document.createElement('button');b.id='bkIdentityQuick';b.type='button';b.className='btn btn-secondary';b.textContent='تخصيص المحرر';b.onclick=openModal;editorHead.append(b);}
  }
  function activate(id){if(id&&state.profiles.some(p=>p.id===id)){state.activeId=id;persist();apply();}}
  function setProject(id){state.projectId=id||null;persist();}
  function init(){
    load();if(!state.profiles.some(p=>p.id===state.activeId))state.activeId=state.profiles[0].id;
    addLauncher();apply();
    document.addEventListener('book:project-open',e=>{setProject(e.detail?.id);if(e.detail?.identityId)activate(e.detail.identityId)});
    document.addEventListener('book:project-new',()=>setProject(null));
    document.addEventListener('book:identity-project-change',e=>{window.__bookPendingIdentity=e.detail?.identityId||null;});
    document.addEventListener('book-studio-ready',addLauncher);
    const observer=new MutationObserver(()=>addLauncher());observer.observe(document.body,{childList:true,subtree:true});
  }
  window.BookIdentityEngine={getActiveId:()=>active().id,activate,setProject,open:openModal,apply};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();