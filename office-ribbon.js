(()=>{'use strict';
const $=s=>document.querySelector(s);
const tabs=[['file','▤ ملف'],['home','⌂ الرئيسية'],['insert','＋ إدراج'],['design','✦ تصميم'],['layout','▦ تخطيط'],['draw','✎ رسم'],['view','◫ عرض']];
let active='home';
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
function group(host,title,nodes){const g=el('section','bk-ribbon-group'),body=el('div','bk-ribbon-group-tools');nodes.filter(Boolean).forEach(n=>body.append(n));g.append(body,el('small','bk-ribbon-group-title',title));host.append(g)}
function action(label,fn,ico){const b=el('button','bk-ribbon-action');b.type='button';b.innerHTML='<span>'+ico+'</span><small>'+label+'</small>';b.onclick=fn;return b}
function mount(){
 const editor=$('#view-editor');if(!editor||$('#bkOfficeRibbon'))return;
 const heading=editor.querySelector('.section-heading'),top=editor.querySelector('.editor-toolbar'),format=editor.querySelector('.format-toolbar'),pro=editor.querySelector('.pro-tools');
 const ribbon=el('section','bk-office-ribbon');ribbon.id='bkOfficeRibbon';
 const tabbar=el('div','bk-ribbon-tabs'),panels=el('div','bk-ribbon-panels'),map={};
 tabs.forEach(([id,label])=>{const b=el('button','bk-ribbon-tab',label);b.type='button';b.dataset.ribbonTab=id;b.setAttribute('role','tab');b.setAttribute('aria-selected',id===active?'true':'false');b.onclick=()=>show(id);tabbar.append(b);const p=el('div','bk-ribbon-panel');p.dataset.ribbonPanel=id;p.hidden=id!==active;panels.append(p);map[id]=p});
 ribbon.append(tabbar,panels);heading.insertAdjacentElement('afterend',ribbon);
 const $id=id=>$('#'+id),groups=pro.querySelectorAll('.tool-group');
 group(map.file,'المستند',[...['bookTitle','pageStyle','addPageBtn','saveBookBtn','exportBtn'].map($id)]);
 group(map.home,'تنسيق النص',[...format.querySelectorAll('button[data-command]'),$id('fontSize'),$id('textColor')]);
 group(map.home,'الخط والفقرة',[...groups[2].querySelectorAll('*')]);
 group(map.home,'تمييز وتباعد',[...groups[3].querySelectorAll('*')]);
 group(map.home,'سجل التعديلات',[...groups[6].querySelectorAll('*')]);
 group(map.insert,'عناصر الصفحة',[...groups[5].querySelectorAll('*')]);
 group(map.design,'إطار الصفحة',[$id('frameStyle'),$id('frameColor')]);
 group(map.design,'العلامة المائية',[...groups[1].querySelectorAll('*')]);
 group(map.layout,'مقاس الصفحة',[$id('pageSize'),$id('blankPageBtn')]);
 group(map.layout,'تحويل العنصر',[...groups[4].querySelectorAll('*')]);
 group(map.layout,'ترتيب الطبقات',[$id('layerUp'),$id('layerDown'),$id('deleteObject')]);
 const manual=$('#manualStudio');
 if(manual){const toolGrid=manual.querySelector('.manual-tool-grid'),settings=[...manual.querySelectorAll('.manual-settings')],actions=manual.querySelector('.manual-actions'),layers=manual.querySelector('.manual-layer-panel');
 group(map.draw,'أدوات الرسم',[...toolGrid.querySelectorAll('button')]);
 group(map.draw,'خصائص الفرشاة والنص',settings.flatMap(x=>[...x.children]));
 group(map.draw,'تحرير الرسم',[...actions.querySelectorAll('button')]);
 const wrap=el('div','bk-ribbon-layers');wrap.append(layers);map.draw.append(wrap);
 const head=manual.querySelector('.panel-head');if(head)head.hidden=true;const hint=manual.querySelector('.manual-hint');if(hint)hint.hidden=true;manual.classList.add('bk-manual-ribbon-mode')}
 const extra=$('#bookDesignExpansion');if(extra){const details=el('details','bk-ribbon-extra');details.append(el('summary','bk-ribbon-extra-title','قوالب الصفحات الجاهزة وأدوات التخطيط'),extra);map.insert.append(details)}
 const layout=$id('pageCanvas')?.parentElement;
 if(layout&&!$id('bkQuickRail')){const rail=el('aside','bk-quick-rail');rail.id='bkQuickRail';[['select','↖','تحديد'],['pen','✎','قلم'],['highlighter','▰','تمييز'],['text','T','نص'],['rect','▭','مستطيل'],['ellipse','◯','دائرة'],['arrow','➜','سهم']].forEach(([id,ico,name])=>rail.append(action(name,()=>{show('draw');document.querySelector('[data-draw-tool="'+id+'"]')?.click()},ico)));layout.insertBefore(rail,$id('pageCanvas'))}
 top.hidden=true;format.hidden=true;pro.hidden=true;
 const viewTools=el('div','bk-view-tools');
 viewTools.append(action('قائمة الصفحات',()=>editor.querySelector('.editor-layout').classList.toggle('bk-hide-pages'),'▤'),action('ملء الشاشة',()=>{if(!document.fullscreenElement)editor.requestFullscreen?.();else document.exitFullscreen?.()},'⛶'),action('تكبير',()=>zoom(1.1),'+'),action('تصغير',()=>zoom(.9),'−'));
 map.view.append(viewTools);
 function show(id){active=id;tabbar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.ribbonTab===id?'true':'false'));Object.values(map).forEach(p=>p.hidden=p.dataset.ribbonPanel!==id)}
 function zoom(f){const p=$id('editablePage');if(!p)return;const z=Math.max(.6,Math.min(1.5,Number(p.dataset.zoom||1)*f));p.dataset.zoom=z;p.style.transform='scale('+z+')';p.style.transformOrigin='top center';p.style.marginBottom=(z-1)*p.offsetHeight+'px'}
 document.addEventListener('keydown',e=>{if(!editor.contains(document.activeElement)&&document.activeElement!==document.body)return;if(!(e.ctrlKey||e.metaKey))return;const k=e.key.toLowerCase();if(k==='s'){e.preventDefault();$id('saveBookBtn')?.click()}else if(['b','i','u'].includes(k)){e.preventDefault();document.execCommand(k==='b'?'bold':k==='i'?'italic':'underline')}else if(k==='z'){e.preventDefault();$id('undoBtn')?.click()}else if(k==='y'){e.preventDefault();$id('redoBtn')?.click()}});
 show(active);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,300));else setTimeout(mount,300);
document.addEventListener('click',e=>{if(e.target.closest('[data-view="editor"]'))setTimeout(mount,200)});
})();