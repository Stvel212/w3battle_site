// Classic remains the default. The opt-in is independent of its skin and rail settings.
(() => {
 const key='w3battle:design',labels={ru:['Новый дизайн','Основной дизайн'],en:['New design','Classic design'],uk:['Новий дизайн','Основний дизайн'],de:['Neues Design','Klassisches Design'],fr:['Nouveau design','Design classique'],pl:['Nowy wygląd','Klasyczny wygląd'],'pt-BR':['Novo visual','Visual clássico'],sr:['Нови дизајн','Основни дизајн'],ko:['새 디자인','기본 디자인'],zh:['新版设计','经典设计']};
 let selected='classic';try{selected=localStorage.getItem(key)==='new'?'new':'classic';}catch{}
 window.W3_NEW_DESIGN=selected==='new';
 if(typeof MutationObserver==='undefined')return;
 document.documentElement.classList.toggle('new-design',window.W3_NEW_DESIGN);
 function decorate(){
  const label=(labels[document.documentElement.lang]||labels.en)[window.W3_NEW_DESIGN?1:0];
  document.querySelectorAll('[data-game-activity]').forEach(activity=>{
   if(activity.parentElement.closest('.preview-all-menu'))return;
   let button=activity.nextElementSibling;
   if(!button?.matches('[data-design-switch]')){button=document.createElement('button');button.type='button';button.dataset.designSwitch='';button.className='design-switch';activity.after(button);}
   if(button.textContent!==label)button.textContent=label;
   button.setAttribute('aria-pressed',String(window.W3_NEW_DESIGN));
  });
 }
 document.addEventListener('click',e=>{
  if(!e.target.closest('[data-design-switch]'))return;
  try{localStorage.setItem(key,window.W3_NEW_DESIGN?'classic':'new');}catch{return;}
  location.reload();
 });
 const observer=new MutationObserver(decorate);observer.observe(document.body,{childList:true,subtree:true});
 new MutationObserver(decorate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});decorate();
 if(window.W3_NEW_DESIGN){
  const css=document.createElement('link');css.rel='stylesheet';css.href='__NEW_DESIGN_CSS__';
  const script=document.createElement('script');script.src='__NEW_DESIGN_JS__';script.defer=true;
  css.addEventListener('load',()=>document.body.append(script),{once:true});
  css.addEventListener('error',()=>{document.documentElement.classList.add('new-design-load-error');},{once:true});
  document.head.append(css);
 }
 window.addEventListener('storage',e=>{if(e.key===key)location.reload();});
})();
