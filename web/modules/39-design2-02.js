const languageOptions = [
  ['en','EN','gb','English'], ['ru','RU','ru','Русский'], ['ko','KR','kr','한국어'],
  ['zh','ZH','cn','中文'], ['de','DE','de','Deutsch'], ['pl','PL','pl','Polski'],
  ['uk','UA','ua','Українська'], ['pt-BR','PT','br','Português (Brasil)'],
  ['fr','FR','fr','Français'], ['sr','SR','rs','Српски']
];
function languageLabel([,code,flag]) {
  return '<img width="18" height="18" alt="" src="/assets/flags-v1/'+flag+'.svg"> '+code;
}
// EN and RU as a two-flag toggle; the button beside it opens the other languages.
let languageChange = Promise.resolve();
// `again` draws the page once more in the language it is in: its pack arrived after the page was drawn
// (web/modules/06-language-pack.js). Nothing is saved then: the language may be the browser's, not a choice.
function langSet(code, again) {
  if(!window.I18N[code])return languageChange;
  languageChange=languageChange.catch(()=>{}).then(async()=>{
    if(code===lang&&!again){store.set('lang',code);return;}
    // The language's phrases first; without them the change goes on in English.
    if(!again&&typeof languagePack==='function')await languagePack(code).catch(()=>false);
    const path=location.pathname,scroll={x:scrollX,y:scrollY},height=app.style.minHeight;
    // What the visitor has typed or chosen is put back into the page drawn anew. A field that is switched off holds none of
    // that: the version of the statistics, whose games are still on their way, was put back as its "…" over the filled list.
    const drafts=Array.from(app.querySelectorAll('input,textarea,select')).filter(el=>(el.id||el.name)&&!el.disabled).map(el=>({id:el.id,name:el.name,form:Array.from(app.querySelectorAll('form')).indexOf(el.form),value:el.value,checked:el.checked,files:el.type==='file'?el.files:null}));
    route.captureLanguageState?.();
    app.style.minHeight=app.offsetHeight+'px';
    const game=app.querySelector('#newyear-drop'),holder=game?document.createElement('div'):null;
    const update=async()=>{
      if(holder){holder.hidden=true;document.body.append(holder);holder.append(game);}
      // The page asked for its data a moment ago: its drawing for a pack that came late is given the same answers (web/game-context.js).
      lang=code;again?startAnswers.give(true):store.set('lang',lang);shell();
      // What was typed is put back below: a page the visitor has used is still one when it is drawn anew (web/modules/99-boot-00.js).
      const used=route.touched===route.generation,drawn=route({preserveScroll:true});
      if(used)route.touched=route.generation;
      await drawn;
      if(game&&location.pathname===path){const home=app.querySelector('.d2home');if(home){let chat=home.querySelector('.d2chat');while(chat&&chat.parentElement!==home)chat=chat.parentElement;home.insertBefore(game,chat||null);}}
      if(location.pathname===path){
        for(const d of drafts){
          const el=d.id?document.getElementById(d.id):Array.from(app.querySelectorAll('form'))[d.form]?.elements.namedItem(d.name);
          if(!el||!app.contains(el)||el.type==='hidden')continue;
          if(el.type==='file'){if(d.files?.length){el.files=d.files;el.dispatchEvent(new Event('change',{bubbles:true}));}continue;}
          // For a pack that came late, while the page opens: a field that stands as it did gets no event. The list of members
          // was asked for again by one.
          if(again&&el.value===d.value&&el.checked===d.checked)continue;
          el.value=d.value;if(typeof d.checked==='boolean')el.checked=d.checked;
          el.dispatchEvent(new Event('input',{bubbles:true}));
        }
        window.scrollTo({left:scroll.x,top:scroll.y,behavior:'instant'});
      }
    };
    document.documentElement.classList.add('language-updating');
    try{
      if(document.startViewTransition){
        const transition=document.startViewTransition(update);
        transition.ready.catch(()=>{});
        await transition.updateCallbackDone;
        await transition.finished.catch(()=>{});
      }else await update();
    }finally{
      holder?.remove();
      app.style.minHeight=height;
      document.documentElement.classList.remove('language-updating');
    }
  });
  return languageChange;
}
function d2Lang() {
  const button = $('#lang');
  button.hidden = false;
  const tog = $('#langtog');
  tog && tog.remove();
  // One button: the flag of the current language and the arrow that opens the list of languages.
  const current = languageOptions.find(option => option[0] === lang);
  button.innerHTML = '<img width="18" height="18" alt="" src="/assets/flags-v1/'+current[2]+'.svg"><span aria-hidden="true">▾</span>';
  button.title = current[3];
  button.setAttribute('aria-label','🌐 '+current[3]);
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('popovertarget','language-menu');
  if (document.getElementById('language-menu')) return;
  const menu = document.createElement('div');
  menu.id = 'language-menu';
  menu.popover = 'auto';
  menu.setAttribute('role','dialog');
  menu.setAttribute('aria-label','🌐');
  menu.addEventListener('beforetoggle',event=>{
    if(event.newState !== 'open')return;
    // The list is written when it is first opened, and its flags are asked for then: written with the page,
    // it had every page ask for all ten flags at its start, the Serbian one alone 54 KB (its file draws the
    // whole coat of arms).
    menu.firstChild || (menu.innerHTML = languageOptions.map(option => '<button type="button" data-locale="'+option[0]+'" title="'+option[3]+'" aria-label="'+option[3]+'">'+languageLabel(option)+'</button>').join(''));
    const rect = zRect(button), vw = zW(), vh = zH();
    const width=Math.min(124,vw-24),height=Math.min(languageOptions.length*36+10,vh-24);
    const inRail=!!button.closest('.preview-rail-footer');
    const left=inRail?zRect(button.closest('.preview-rail-footer')).right+10:rect.right-width;
    const top=inRail?rect.top+rect.height/2-height/2:(rect.bottom+height+12<=vh?rect.bottom+6:rect.top-height-6);
    menu.style.width=width+'px';menu.style.right='auto';menu.style.bottom='auto';
    menu.style.left=Math.max(12,Math.min(left,vw-width-12))+'px';
    menu.style.top=Math.max(12,Math.min(top,vh-height-12))+'px';
    for(const choice of menu.children)choice.setAttribute('aria-pressed',String(choice.dataset.locale===lang));
  });
  menu.onclick = event=>{
    const choice = event.target.closest('[data-locale]');
    if(!choice)return;
    menu.hidePopover();
    langSet(choice.dataset.locale);
    button.focus();

  };
  document.body.append(menu);
}
// The colour toggle stands in the lower left corner of the side menu; in the top bar (narrow screens) it opens the tools row.
const SKIN_WIDE = window.matchMedia("(min-width: 1200px)");
function skinPlace(k, tools) {
  const wrap = tools && tools.parentNode;
  SKIN_WIDE.matches && wrap ? wrap.appendChild(k) : tools.insertBefore(k, tools.firstChild);
}
SKIN_WIDE.addEventListener("change", () => {
  const k = $("#skin"), tools = document.querySelector(".top .tools");
  k && tools && skinPlace(k, tools);
});
function designButtons() {
  const tools = document.querySelector(".top .tools");
  if (!tools) return;
  // The style changes only when a person picks one; nothing cycles on its own.
  let k = $("#skin");
  // One square toggle: it shows the colour in use and switches to the other one.
  D2.on ? (k || (k = document.createElement("div"), k.id = "skin", k.className = "chipbtn skinseg", k.setAttribute("role", "group"), k.onclick = (e) => {
    e.target.closest("[data-skin]") && setSkin(D2_SKINS[(D2_SKINS.indexOf(D2.skin) + 1) % D2_SKINS.length]);
  }), skinPlace(k, tools), k.setAttribute("aria-label", t("d2.skin")), k.title = t("d2.skinHint"),
  skinPlace(k, tools), k.innerHTML = `<button type="button" data-skin="${D2.skin}" title="${t("d2.skins." + D2_SKINS[(D2_SKINS.indexOf(D2.skin) + 1) % D2_SKINS.length])}" aria-label="${t("d2.skin")}: ${t("d2.skins." + D2.skin)}"><i class="skdot sk-${D2.skin}" aria-hidden="true"></i><span aria-hidden="true">⇄</span></button>`) : k && k.remove();
  let s = $("#d2search");
  D2.on ? (s || (s = document.createElement("button"), s.id = "d2search", s.type = "button", s.className = "d2search", document.querySelector(".top .wrap").insertBefore(s, $("#nav"))), s.onclick = () => palette(), s.setAttribute("aria-label", t("d2.search")), s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${t("d2.search")}</span><kbd>Ctrl K</kbd>`) : s && s.remove();
}
