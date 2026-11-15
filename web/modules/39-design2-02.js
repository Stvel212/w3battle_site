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
function langSet(code) {
  lang = code;
  store.set('lang',lang);
  shell();
  route();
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
  menu.innerHTML = languageOptions.map(option => '<button type="button" data-locale="'+option[0]+'" title="'+option[3]+'" aria-label="'+option[3]+'">'+languageLabel(option)+'</button>').join('');
  menu.addEventListener('beforetoggle',event=>{
    if(event.newState !== 'open')return;
    const rect = button.getBoundingClientRect();
    menu.style.right = Math.max(4,innerWidth-rect.right)+'px';
    menu.style.top = Math.min(rect.bottom+4,innerHeight/2)+'px';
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
function designButtons() {
  const tools = document.querySelector(".top .tools");
  if (!tools) return;
  // The style changes only when a person picks one; nothing cycles on its own.
  let k = $("#skin");
  D2.on ? (k || (k = document.createElement("div"), k.id = "skin", k.className = "chipbtn skinseg", k.setAttribute("role", "radiogroup"), k.onclick = (e) => {
    const o = e.target.closest("[data-skin]");
    o && o.dataset.skin !== D2.skin && setSkin(o.dataset.skin);
  }), tools.appendChild(k), k.setAttribute("aria-label", t("d2.skin")), k.title = t("d2.skinHint"),
  k.innerHTML = D2_SKINS.map((s) => `<button type="button" role="radio" data-skin="${s}" aria-checked="${D2.skin === s}"${D2.skin === s ? ' class="on"' : ""} title="${t("d2.skins." + s)}" aria-label="${t("d2.skins." + s)}"><i class="skdot sk-${s}" aria-hidden="true"></i></button>`).join("")) : k && k.remove();
  let s = $("#d2search");
  D2.on ? (s || (s = document.createElement("button"), s.id = "d2search", s.type = "button", s.className = "d2search", document.querySelector(".top .wrap").insertBefore(s, $("#nav")), s.onclick = () => palette()), s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${t("d2.search")}</span><kbd>Ctrl K</kbd>`) : s && s.remove();
}
