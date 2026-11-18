// Restore the selected mode before the page's first paint, including a hard reload.
(() => {
 try{if(localStorage.getItem('w3battle:design')!=='new')return;}catch{return;}
 const root=document.documentElement;
 root.classList.add('new-design','new-design-loading');
 try{root.dataset.designTheme=JSON.parse(localStorage.getItem('w3battle:palette:v1')||'{}').theme==='light'?'light':'dark';}catch{}
 const css=document.createElement('link');css.id='new-design-styles';css.rel='stylesheet';css.href='__NEW_DESIGN_CSS__';
 window.__w3DesignStyles=new Promise(resolve=>{
  css.addEventListener('load',()=>resolve(true),{once:true});
  css.addEventListener('error',()=>resolve(false),{once:true});
 });
 document.head.append(css);
 // A failed request must not leave the site blank or erase the saved selection.
 setTimeout(()=>root.classList.remove('new-design-loading'),15000);
})();
