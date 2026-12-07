/* BOOK GENIUS — Freehand & Vector Studio */
(()=>{'use strict';
const $=s=>document.querySelector(s);
let svg=null,tool='pen',drawing=null,start=null,history=[],historyIndex=-1,gridOn=false;
const NS='http://www.w3.org/2000/svg';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page=()=>$('#editablePage');
const current=()=>pages[activePage]||(pages[activePage]={html:'<p></p>'});
const controls=()=>({color:$('#drawColor')?.value||'#245c72',fill:$('#fillColor')?.value||'none',width:Number($('#drawWidth')?.value||4),opacity:Number($('#drawOpacity')?.value||100)/100});
function node(tag,attrs={}){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));return n}
function coords(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();return p.matrixTransform(m.inverse())}
function snapshot(){if(!svg)return;const p=current();p.vectorSvg=svg.innerHTML;history=history.slice(0,historyIndex+1);history.push(p.vectorSvg);if(history.length>60)history.shift();historyIndex=history.length-1;renderLayers()}
function restore(markup){if(!svg)return;svg.innerHTML=markup||'';current().vectorSvg=svg.innerHTML;renderLayers()}
function save(){if(svg)current().vectorSvg=svg.innerHTML}
function attach(){
 const el=page();if(!el)return;
 const old=el.querySelector('.manual-svg');if(old)old.remove();
 svg=node('svg',{class:'manual-svg',viewBox:'0 0 1000 1400',preserveAspectRatio:'none','aria-label':'لوحة الرسم اليدوي'});
 svg.innerHTML=current().vectorSvg||'';
 el.append(svg);history=[svg.innerHTML];historyIndex=0;
 svg.addEventListener('pointerdown',down);svg.addEventListener('pointermove',move);svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 renderLayers();
}
function setTool(t){tool=t;document.querySelectorAll('[data-draw-tool]').forEach(b=>b.classList.toggle('active',b.dataset.drawTool===t));if(svg){svg.dataset.tool=t;svg.style.pointerEvents=t==='select'?'none':'auto'}}
function down(e){
 if(!svg||tool==='select')return;
 e.preventDefault();svg.setPointerCapture?.(e.pointerId);const p=coords(e),c=controls();start=p;
 if(tool==='eraser'){const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.manual-svg > *');if(hit){hit.remove();snapshot()}return}
 if(tool==='text'){const value=prompt('اكتب النص الذي تريد إضافته:');if(value){const t=node('text',{x:p.x,y:p.y,fill:c.color,'font-size':Math.max(18,c.width*9),'font-family':'Arial, Tahoma, sans-serif','text-anchor':'start','dominant-baseline':'hanging','data-layer':'نص'});t.textContent=value;svg.append(t);snapshot()}return}
 const common={stroke:c.color,'stroke-width':c.width,'stroke-linecap':'round','stroke-linejoin':'round',opacity:c.opacity,fill:'none','data-layer':tool};
 if(tool==='highlighter')Object.assign(common,{stroke:c.color,'stroke-width':c.width*4,opacity:.24});
 if(tool==='pen'||tool==='highlighter'){drawing=node('path',{...common,d:'M '+p.x+' '+p.y});svg.append(drawing)}
 else if(tool==='line'||tool==='arrow'){drawing=node('line',{...common,x1:p.x,y1:p.y,x2:p.x,y2:p.y});if(tool==='arrow'){drawing.setAttribute('marker-end','url(#book-arrow)');if(!svg.querySelector('#book-arrow')){const defs=node('defs'),marker=node('marker',{id:'book-arrow',markerWidth:8,markerHeight:8,refX:6,refY:3,orient:'auto'});marker.append(node('path',{d:'M0,0 L0,6 L6,3 z',fill:c.color}));defs.append(marker);svg.prepend(defs)}}svg.append(drawing)}
 else if(tool==='rect'||tool==='ellipse'){drawing=node(tool==='rect'?'rect':'ellipse',{...common,fill:c.fill==='none'?'none':c.fill,x:p.x,y:p.y,width:0,height:0,rx:tool==='rect'?8:undefined,cx:p.x,cy:p.y,rx:tool==='ellipse'?0:undefined,ry:tool==='ellipse'?0:undefined});svg.append(drawing)}
}
function move(e){if(!drawing||!start)return;const p=coords(e);if(drawing.tagName==='path'){drawing.setAttribute('d',drawing.getAttribute('d')+' L '+p.x+' '+p.y)}else if(drawing.tagName==='line'){drawing.setAttribute('x2',p.x);drawing.setAttribute('y2',p.y)}else if(drawing.tagName==='rect'){drawing.setAttribute('x',Math.min(start.x,p.x));drawing.setAttribute('y',Math.min(start.y,p.y));drawing.setAttribute('width',Math.abs(p.x-start.x));drawing.setAttribute('height',Math.abs(p.y-start.y))}else if(drawing.tagName==='ellipse'){drawing.setAttribute('cx',(start.x+p.x)/2);drawing.setAttribute('cy',(start.y+p.y)/2);drawing.setAttribute('rx',Math.abs(p.x-start.x)/2);drawing.setAttribute('ry',Math.abs(p.y-start.y)/2)}}
function up(){if(drawing){drawing=null;start=null;snapshot()}}
function renderLayers(){const host=$('#manualLayers');if(!host||!svg)return;host.replaceChildren();[...svg.children].filter(x=>x.tagName!=='defs').reverse().forEach((el,i)=>{const row=document.createElement('div');row.className='manual-layer-row';const label=document.createElement('span');label.textContent=(el.getAttribute('data-layer')||el.tagName)+' '+(i+1);const vis=document.createElement('button');vis.textContent=el.style.display==='none'?'إظهار':'إخفاء';vis.onclick=()=>{el.style.display=el.style.display==='none'?'':'none';save();renderLayers()};const up=document.createElement('button');up.textContent='↑';up.onclick=()=>{const n=el.nextElementSibling;if(n)el.parentNode.insertBefore(n,el);snapshot()};const down=document.createElement('button');down.textContent='↓';down.onclick=()=>{const n=el.previousElementSibling;if(n)el.parentNode.insertBefore(el,n);snapshot()};const del=document.createElement('button');del.textContent='×';del.onclick=()=>{el.remove();snapshot()};row.append(label,vis,up,down,del);host.append(row)})}
function mount(){
 const editor=$('#view-editor');if(!editor||$('#manualStudio'))return;
 const panel=document.createElement('section');panel.id='manualStudio';panel.className='manual-studio panel';
 panel.innerHTML=`<div class="panel-head"><div><h3>✍️ Freehand Studio — التصميم اليدوي</h3><p class="muted">ارسم بحرية فوق الصفحة، وأنشئ أشكالاً ونصوصاً وطبقات قابلة للتعديل.</p></div><span class="manual-live">SVG Vector</span></div>
 <div class="manual-toolbar">
 <div class="manual-tool-grid">
 <button type="button" data-draw-tool="select">↖ تحديد</button><button type="button" data-draw-tool="pen">✎ قلم</button><button type="button" data-draw-tool="highlighter">▰ تمييز</button><button type="button" data-draw-tool="eraser">⌫ ممحاة</button><button type="button" data-draw-tool="line">／ خط</button><button type="button" data-draw-tool="arrow">➜ سهم</button><button type="button" data-draw-tool="rect">▭ مستطيل</button><button type="button" data-draw-tool="ellipse">◯ دائرة</button><button type="button" data-draw-tool="text">T نص</button>
 </div>
 <div class="manual-settings"><label>لون الرسم <input id="drawColor" type="color" value="#245c72"></label><label>لون التعبئة <input id="fillColor" type="color" value="#d9eee8"></label><label>حجم الخط <input id="drawWidth" type="range" min="1" max="24" value="4"></label><label>الشفافية <input id="drawOpacity" type="range" min="10" max="100" value="100"></label></div>
 <div class="manual-actions"><button id="manualUndo" type="button">↶ تراجع</button><button id="manualRedo" type="button">↷ إعادة</button><button id="manualGrid" type="button">▦ شبكة ومحاذاة</button><button id="manualClear" type="button">مسح رسومات الصفحة</button><button id="manualExport" type="button">تصدير الرسم SVG</button></div></div>
 <div class="manual-layer-panel"><b>الطبقات والعناصر</b><div id="manualLayers" class="manual-layers"><span class="muted">لا توجد عناصر بعد.</span></div></div>
 <p class="manual-hint">اختَر أداة ثم ارسم على مساحة الصفحة. الرسومات تحفظ مع الصفحة الحالية. الممحاة تحذف العنصر الذي تلمسه؛ التراجع يعيد آخر تغيير.</p>`;
 const anchor=editor.querySelector('.pro-tools');if(anchor)anchor.insertAdjacentElement('afterend',panel);else editor.querySelector('.editor-toolbar')?.insertAdjacentElement('afterend',panel);
 panel.querySelectorAll('[data-draw-tool]').forEach(b=>b.addEventListener('click',()=>setTool(b.dataset.drawTool)));
 $('#manualUndo').onclick=()=>{if(historyIndex>0){historyIndex--;restore(history[historyIndex])}};
 $('#manualRedo').onclick=()=>{if(historyIndex<history.length-1){historyIndex++;restore(history[historyIndex])}};
 $('#manualGrid').onclick=()=>{gridOn=!gridOn;page()?.classList.toggle('manual-grid-on',gridOn);$('#manualGrid').classList.toggle('active',gridOn)};
 $('#manualClear').onclick=()=>{if(confirm('مسح كل الرسومات من الصفحة الحالية؟')){svg?.replaceChildren();snapshot()}};
 $('#manualExport').onclick=()=>{if(!svg)return;const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='book-studio-drawing.svg';a.click();URL.revokeObjectURL(url)};
 setTool('pen');
}
const oldRender=window.renderPages;
if(typeof oldRender==='function')window.renderPages=function(){save();oldRender();attach()};
const oldCapture=window.capturePage;
if(typeof oldCapture==='function')window.capturePage=function(){save();oldCapture();save()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{mount();setTimeout(attach,100)});else{mount();setTimeout(attach,100)}
})();
