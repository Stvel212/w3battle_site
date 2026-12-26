// Account defaults are supplied before first paint; explicit choices are scoped to that account.
(() => {
 // The third of each is the second said in two short words, for a top bar with little room.
 const key='w3battle:design',labels={ru:['Новый дизайн','Старый дизайн','Старый дизайн'],en:['New design','Back to classic design','Classic design'],uk:['Новий дизайн','Повернутися до старого дизайну','Старий дизайн'],de:['Neues Design','Zurück zum alten Design','Altes Design'],fr:['Nouveau design','Revenir à l’ancien design','Ancien design'],pl:['Nowy wygląd','Wróć do starego wyglądu','Stary wygląd'],'pt-BR':['Novo visual','Voltar ao visual antigo','Visual antigo'],sr:['Нови дизајн','Врати се на стари дизајн','Стари дизајн'],ko:['새 디자인','이전 디자인으로 돌아가기','이전 디자인'],zh:['新版设计','返回旧版设计','旧版设计']};
 const preferenceKey=window.__w3DesignSelection?.key||'w3battle:design:v2:'+(document.documentElement.dataset.designScope||'guest');
 let selected=window.__w3DesignSelection?.selected||(document.documentElement.dataset.designDefault==='new'?'new':'classic');
 try{const saved=localStorage.getItem(preferenceKey);if(saved==='new'||saved==='classic')selected=saved;}catch{}
 window.W3_NEW_DESIGN=selected==='new';
 if(typeof MutationObserver==='undefined')return;
 document.documentElement.classList.toggle('new-design',window.W3_NEW_DESIGN);
 function decorate(){
  const words=labels[document.documentElement.lang]||labels.en,label=words[window.W3_NEW_DESIGN?1:0];
  const corner=window.W3_NEW_DESIGN&&matchMedia('(min-width:761px)').matches&&document.querySelector('.preview-topbar-actions');
  if(corner){
   let button=document.querySelector('[data-design-switch]');
   if(!button){button=document.createElement('button');button.type='button';button.dataset.designSwitch='';button.className='design-switch';}
   if(button.parentElement!==corner)corner.prepend(button);
   document.querySelectorAll('[data-design-switch]').forEach(other=>{if(other!==button)other.remove();});
   if(button.textContent!==label)button.textContent=label;
   button.title=label;button.dataset.short=words[2];button.setAttribute('aria-label',label);button.setAttribute('aria-pressed','true');
   return;
  }
  document.querySelectorAll('[data-game-activity]').forEach(activity=>{
   if(activity.parentElement.closest('.preview-all-menu'))return;
   let button=activity.nextElementSibling;
   if(!button?.matches('[data-design-switch]')){button=document.createElement('button');button.type='button';button.dataset.designSwitch='';button.className='design-switch';activity.after(button);}
   if(button.textContent!==label)button.textContent=label;
   button.title=label;
   button.setAttribute('aria-pressed',String(window.W3_NEW_DESIGN));
   if(!window.W3_NEW_DESIGN&&matchMedia('(min-width:1200px)').matches&&activity.closest('#nav .nsocial')){
    let row=activity.closest('.classic-design-controls');
    if(!row){row=document.createElement('div');row.className='classic-design-controls';activity.before(row);row.append(activity,button);}
    const skin=document.getElementById('skin');if(skin&&skin.parentElement!==row)row.append(skin);
   }
  });
 }
 document.addEventListener('click',e=>{
  if(!e.target.closest('[data-design-switch]'))return;
  const design=window.W3_NEW_DESIGN?'classic':'new';
  try{localStorage.setItem(preferenceKey,design);}catch{return;}
  window.__w3DesignSelection?.tell?.(design);
  location.reload();
 });
 const observer=new MutationObserver(decorate);observer.observe(document.body,{childList:true,subtree:true});
 new MutationObserver(decorate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});decorate();
 if(window.W3_NEW_DESIGN){
  const root=document.documentElement,done=()=>root.classList.remove('new-design-loading');
  // Without its sheet or its code the page stays with the old top, and is given the background of it back.
  const failed=()=>{root.classList.add('new-design-load-error');root.classList.remove('rail-preview');done();};
  const start=ok=>{
   if(!ok){failed();return;}
   const script=document.createElement('script');script.src='__NEW_DESIGN_JS__';script.defer=true;
   script.addEventListener('load',done,{once:true});script.addEventListener('error',failed,{once:true});document.body.append(script);
  };
  if(window.__w3DesignStyles)window.__w3DesignStyles.then(start);
  else{
   const css=document.createElement('link');css.rel='stylesheet';css.href='__NEW_DESIGN_CSS__';
   css.addEventListener('load',()=>start(true),{once:true});css.addEventListener('error',()=>start(false),{once:true});document.head.append(css);
  }
 }
 window.addEventListener('storage',e=>{if(e.key===preferenceKey)location.reload();});
})();
