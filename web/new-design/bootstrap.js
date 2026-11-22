// The whole style sheet. The page's head asks for it with a line that holds nothing back (`link data-styles`,
// a preload) and is itself drawn with the small first part (tools/critical-css.mjs, 6 KB): written as a style
// sheet of the head, the whole one - 400 KB of rules - held the first frame until it had arrived. Here it is
// put to use, after the first part and before the other design's sheet, and the code is not started before
// it is in (the starter below): the code draws the page, and would draw it unstyled.
(() => {
 if(typeof document.querySelector!=='function')return;
 const asked=document.querySelector('link[data-styles]');
 if(!asked)return;
 const state=window.__w3Styles={done:false,wait:[]},sheet=document.createElement('link');
 const done=()=>{if(state.done)return;state.done=true;for(const run of state.wait.splice(0))run();};
 sheet.rel='stylesheet';sheet.href=asked.href;
 sheet.addEventListener('load',done,{once:true});
 sheet.addEventListener('error',done,{once:true});
 document.head.append(sheet);
 // The page is not left without its code if the sheet's arrival goes untold: the sheet is looked at four
 // times a second, and after fifteen seconds the code is started without it.
 const watch=typeof setInterval==='function'?setInterval(()=>{if(state.done||sheet.sheet){clearInterval(watch);done();}},250):null;
 setTimeout(()=>{if(watch!==null)clearInterval(watch);done();},15000);
})();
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
// The data and the code are started from here: src/web-page.js sends them as two `link data-start` lines,
// which ask for the files with the page, in place of two deferred scripts. When the page shows the top of
// the home page that it carries (a phone), they are started once that first picture has reached the screen. Run before it - and on a fast line they arrived in time to - the code
// took the first frame's time and replaced the title and the background before they were ever shown.
// The background may reach the screen a frame after the title (its file arrived 5 ms late in one measured
// load, and the code replaced it then): where the browser tells when the page's largest picture is shown,
// that is waited for as well, a third of a second past the first frame at most.
// No frame is waited for when no carried top is shown (every other page, a wide screen) or the page is not
// visible, and never longer than a second. The whole style sheet is always waited for.
(() => {
 if(typeof document.addEventListener!=='function')return;
 let started=false,running=false;
 const run=()=>{
  if(running)return;
  running=true;
  for(const link of document.querySelectorAll('link[data-start]')){
   const script=document.createElement('script');
   script.src=link.href;script.async=false;
   document.body.append(script);
  }
 };
 const start=()=>{
  if(started)return;
  started=true;
  const styles=window.__w3Styles;
  if(!styles||styles.done)return run();
  styles.wait.push(run);
 };
 const ready=()=>{
  if(!document.querySelector('link[data-start]'))return;
  const top=document.querySelector('#app > [data-shell]');
  if(!top||top.offsetParent===null||document.visibilityState!=='visible'||typeof PerformanceObserver!=='function')return start();
  try{
   const pictures=(PerformanceObserver.supportedEntryTypes||[]).includes('largest-contentful-paint');
   new PerformanceObserver((list,observer)=>{
    if(!list.getEntriesByName('first-contentful-paint').length)return;
    observer.disconnect();
    if(pictures)setTimeout(start,300);else start();
   }).observe({type:'paint',buffered:true});
   if(pictures)new PerformanceObserver((list,observer)=>{
    if(!list.getEntries().some(entry=>entry.url&&entry.element===top))return;
    observer.disconnect();start();
   }).observe({type:'largest-contentful-paint',buffered:true});
  }catch{return start();}
  document.addEventListener('visibilitychange',start,{once:true});
  setTimeout(start,1000);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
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
