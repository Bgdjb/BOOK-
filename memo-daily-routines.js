(()=>{'use strict';
const KEY='memo_daily_routines_v1';
const prayers=[['fajr','الفجر','Fajr'],['dhuhr','الظهر','Dhuhr'],['asr','العصر','Asr'],['maghrib','المغرب','Maghrib'],['isha','العشاء','Isha']];
const $=s=>document.querySelector(s);
const today=()=>new Date().toLocaleDateString('en-CA');
let lang=localStorage.getItem('memo_ui_lang')||'ar';
let state={date:today(),prayers:{},tasks:[]};
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');state={...state,...v};if(state.date!==today()){state.date=today();state.prayers={};state.tasks=(state.tasks||[]).map(t=>({...t,done:false}))}if(!Array.isArray(state.tasks))state.tasks=[];}catch{}}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function t(ar,en){return lang==='ar'?ar:en}
function mount(){
 const host=$('#view-studio');if(!host||$('#memoDailyRoutines'))return;
 const panel=document.createElement('section');panel.id='memoDailyRoutines';panel.className='memo-daily panel';
 panel.innerHTML='<div class="memo-daily-head"><div><p class="eyebrow">DAILY ROUTINE</p><h3 data-title></h3><p class="muted" data-subtitle></p></div><button type="button" class="btn btn-quiet" id="memoLangToggle">English</button></div><div class="memo-routine-grid"><section><h4 data-prayers></h4><div id="memoPrayerList" class="memo-prayer-list"></div></section><section><h4 data-tasks></h4><form id="memoTaskForm" class="memo-task-form"><input id="memoTaskInput" maxlength="90" required><button class="btn btn-primary" type="submit" data-add></button></form><div id="memoTaskList" class="memo-task-list"></div></section></div><div class="memo-daily-foot"><span id="memoDailyProgress"></span><small data-local></small></div>';
 const feature=host.querySelector('.feature-grid');(feature||host.firstElementChild)?.insertAdjacentElement('afterend',panel);
 $('#memoLangToggle').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('memo_ui_lang',lang);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';render()};
 $('#memoTaskForm').onsubmit=e=>{e.preventDefault();const input=$('#memoTaskInput'),name=input.value.trim();if(!name)return;state.tasks.push({id:Date.now(),name,done:false,repeat:true});save();input.value='';render()};
 render();
}
function render(){
 const root=$('#memoDailyRoutines');if(!root)return;
 root.dir=lang==='ar'?'rtl':'ltr';
 root.querySelector('[data-title]').textContent=t('صلواتي ومهامي اليومية','My daily prayers & tasks');
 root.querySelector('[data-subtitle]').textContent=t('متابعة يومية بسيطة؛ إنجاز كل يوم يُحفظ بشكل مستقل.','A simple daily tracker. Each day is saved independently.');
 root.querySelector('[data-prayers]').textContent=t('الصلوات الخمس','Five daily prayers');
 root.querySelector('[data-tasks]').textContent=t('مهام تتكرر يومياً','Recurring daily tasks');
 root.querySelector('[data-add]').textContent=t('إضافة','Add');
 root.querySelector('[data-local]').textContent=t('الحفظ على هذا الجهاز فقط','Saved on this device only');
 $('#memoLangToggle').textContent=lang==='ar'?'English':'العربية';
 $('#memoTaskInput').placeholder=t('اكتب مهمة جديدة...','Add a daily task...');
 const prayerHost=$('#memoPrayerList');prayerHost.replaceChildren();
 prayers.forEach(([id,ar,en])=>{const label=document.createElement('label');label.className='memo-routine-check';const box=document.createElement('input');box.type='checkbox';box.checked=!!state.prayers[id];box.onchange=()=>{state.prayers[id]=box.checked;save();progress()};const span=document.createElement('span');span.textContent=t(ar,en);label.append(box,span);prayerHost.append(label)});
 const taskHost=$('#memoTaskList');taskHost.replaceChildren();
 state.tasks.forEach(task=>{const row=document.createElement('label');row.className='memo-routine-check';const box=document.createElement('input');box.type='checkbox';box.checked=!!task.done;box.onchange=()=>{task.done=box.checked;save();progress()};const span=document.createElement('span');span.textContent=task.name;const remove=document.createElement('button');remove.type='button';remove.className='memo-task-remove';remove.textContent='×';remove.setAttribute('aria-label',t('حذف المهمة','Delete task'));remove.onclick=()=>{state.tasks=state.tasks.filter(x=>x.id!==task.id);save();render()};row.append(box,span,remove);taskHost.append(row)});
 progress();
}
function progress(){const total=5+state.tasks.length,done=Object.values(state.prayers).filter(Boolean).length+state.tasks.filter(x=>x.done).length;$('#memoDailyProgress').textContent=t('إنجاز اليوم: ','Today: ')+done+'/'+total}
load();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
