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
 window.__w3HeadLanguage=code;
 if(!code||!files[code])return;
 const script=document.createElement('script');
 script.src=files[code];script.async=true;script.dataset.languagePack=code;
 script.addEventListener('error',()=>{script.dataset.failed='1';});
 document.head.append(script);
})();
// The home page's data and code are started from here: src/web-page.js sends them for that page as two
// `link data-start` lines, which ask for the files with the page, in place of two deferred scripts. When
// the page shows the top of the home page that it carries (a phone), they are started once that first
// picture has reached the screen. Run before it - and on a fast line they arrived in time to - the code
// took the first frame's time and replaced the title and the background before they were ever shown.
// The background may reach the screen a frame after the title (its file arrived 5 ms late in one measured
// load, and the code replaced it then): where the browser tells when the page's largest picture is shown,
// that is waited for as well, a third of a second past the first frame at most.
// Nothing is waited for when no carried top is shown or the page is not visible, and never longer than a
// second. Every other page has its deferred scripts as before and nothing to start here.
(() => {
 if(typeof document.addEventListener!=='function')return;
 let started=false;
 const start=()=>{
  if(started)return;
  started=true;
  for(const link of document.querySelectorAll('link[data-start]')){
   const script=document.createElement('script');
   script.src=link.href;script.async=false;
   document.body.append(script);
  }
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
 const scope=root.dataset.designScope||'guest',key='w3battle:design:v2:'+scope;
 let selected=root.dataset.designDefault==='new'?'new':'classic';
 try{const saved=localStorage.getItem(key);if(saved==='new'||saved==='classic')selected=saved;}catch{}
 // The server cannot read the choice, and asks for the background of the old design's top with the home page. This
 // cookie says for whom the new design is chosen, and it does not (drawsNewDesign, src/web-page.js). Said anew at
 // every page, so that it never differs from the choice for longer than one, and by the switch before it reloads.
 const tell=design=>{try{document.cookie='w3battle_design='+scope+'; path=/; secure; samesite=lax; max-age='+(design==='new'?31536000:0);}catch{}};
 tell(selected);
 window.__w3DesignSelection={key,selected,tell};
 if(selected!=='new'){
  // The old design's headings take their Cyrillic letters from a file of their own, and the browser asks for it only
  // when such a heading is drawn: until it came the heading stood in another font, at some widths with a line more,
  // and then the page under it jumped (docs/performance.md, section 1). Asked for here, it comes before the code draws
  // the page. In the first frame and not at once: asked for before it, the file held that frame back by 0.1 s on a slow
  // phone. A tab opened behind the others has no frame until it is looked at, and asks at once. The languages are those
  // of web/modules/00-font-loading.js; some pages of the new design do without the file.
  if(['ru','uk','sr'].includes(window.__w3HeadLanguage)){
   const ask=()=>document.fonts?.load('1em "Friz Quadrata Cyrillic"','я').catch(()=>{});
   if(document.visibilityState==='hidden')ask();else window.requestAnimationFrame?.(ask);
  }
  return;
 }
 // With its sheet alone the design shows its ground and its header (the end of the header's rules in design.css): for that
 // the page has from its start the two classes that the finished one is drawn by. The first is the design's own code's, and
 // goes when that code fails (web/modules/45-new-design-mode.js), the second the palette's (web/modules/48-site-appearance.js).
 root.classList.add('new-design','new-design-loading','rail-preview','preview-palette-active');
 try{
  const palette=JSON.parse(localStorage.getItem('w3battle:palette:v1')||'{}');
  root.dataset.designTheme=palette.theme==='light'?'light':'dark';
  // The colours chosen in the palette, as its script left them: without them the header would stand in the usual ones until the code is here.
  for(const name in palette.look)root.style.setProperty(name,palette.look[name],'important');
 }catch{}
 const css=document.createElement('link');css.id='new-design-styles';css.rel='stylesheet';css.href='__NEW_DESIGN_CSS__';
 window.__w3DesignStyles=new Promise(resolve=>{
  css.addEventListener('load',()=>resolve(true),{once:true});
  css.addEventListener('error',()=>resolve(false),{once:true});
 });
 // The design's code is asked for beside its sheet, and run by web/modules/45-new-design-mode.js after the page's own:
 // what the page holds stands hidden until it has run, and asked for only then it came a round trip later. At a low
 // priority, for the page needs its sheets and its own code first. The server's page asks for both files itself, and
 // earlier (data-new-design, web/index.html); here they are asked for when it did not know of the choice.
 const code=document.createElement('link');code.rel='preload';code.as='script';code.fetchPriority='low';code.href='__NEW_DESIGN_JS__';
 document.head.append(css,code);
 // A failed request must not leave the site blank or erase the saved selection. The palette's class stays only if the page's
 // code has run, and the palette's colours with it.
 setTimeout(()=>{if(root.classList.contains('new-design-loading'))root.classList.remove('new-design-loading','rail-preview',...(window.W3_NEW_DESIGN?[]:['preview-palette-active']));},15000);
})();
