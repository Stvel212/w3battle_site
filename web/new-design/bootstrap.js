// The visitor's language pack is asked for as the page starts, beside the data and the code, by the rule
// of initialLanguage (web/modules/00-core-01.js). A wrong guess or a failed request costs only time: the
// page asks again itself (web/modules/06-language-pack.js).
(() => {
 const files=__LANGUAGE_PACKS__,supported=__LANGUAGES__;
 let code=null;
 try{const saved=localStorage.getItem('lang');if(supported.includes(saved))code=saved;}catch{}
 if(!code){
  const browser=typeof navigator==='undefined'?{}:navigator;
  for(const locale of [...(browser.languages||[]),browser.language].filter(Boolean)){
   const normalized=locale.toLowerCase().replace(/_/g,'-');
   code=supported.find(c=>c.toLowerCase()===normalized)||supported.find(c=>c.toLowerCase().split('-')[0]===normalized.split('-')[0]);
   if(code)break;
  }
 }
 if(!code||!files[code])return;
 const script=document.createElement('script');
 script.src=files[code];script.async=true;script.dataset.languagePack=code;
 script.addEventListener('error',()=>{script.dataset.failed='1';});
 document.head.append(script);
})();
// Restore the selected mode before the page's first paint, including a hard reload.
(() => {
 const root=document.documentElement;
 // An old link of the form /#/ladder is another page than the home page whose top the page carries.
 if(typeof location!=='undefined'&&/^#\//.test(location.hash))root.classList.add('no-home-shell');
 const key='w3battle:design:v2:'+(root.dataset.designScope||'guest');
 let selected=root.dataset.designDefault==='new'?'new':'classic';
 try{const saved=localStorage.getItem(key);if(saved==='new'||saved==='classic')selected=saved;}catch{}
 window.__w3DesignSelection={key,selected};
 if(selected!=='new')return;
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
