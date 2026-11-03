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
  button.hidden = D2.fan;
  let tog = $('#langtog');
  tog && (tog.hidden = D2.fan);
  if (D2.fan) return;
  const current = languageOptions.find(option => option[0] === lang), main = ['en','ru'];
  if (!tog) {
    tog = document.createElement('span');
    tog.id = 'langtog';
    tog.className = 'langtog';
    tog.setAttribute('role','group');
    tog.onclick = event => {
      const choice = event.target.closest('[data-locale]');
      choice && choice.dataset.locale !== lang && langSet(choice.dataset.locale);
    };
    button.before(tog);
  }
  tog.innerHTML = main.map(code => {
    const o = languageOptions.find(option => option[0] === code);
    return '<button type="button" data-locale="'+code+'" aria-pressed="'+(code === lang)+'" title="'+o[3]+'" aria-label="'+o[3]+'"><img width="16" height="16" alt="" src="/assets/flags-v1/'+o[2]+'.svg"></button>';
  }).join('');
  button.innerHTML = (main.includes(lang) ? '' : '<img width="16" height="16" alt="" src="/assets/flags-v1/'+current[2]+'.svg"> ')+'▾';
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
  let b = $("#design");
  b || (b = document.createElement("button"), b.id = "design", b.type = "button", b.onclick = () => setDesign(D2.fan)), D2.on ? (b.className = "chipbtn designbtn", tools.insertBefore(b, $("#theme"))) : (b.className = "designfab", document.body.appendChild(b)), b.innerHTML = !D2.fan ? `<span class="db-l">${t("d2.back")}</span><span class="db-s">${t("d2.backShort")}</span>` : `<span class="spark" aria-hidden="true">✦</span><span>${t("d2.try")}</span>`, b.title = !D2.fan ? t("d2.backHint") : t("d2.tryHint");
  // The style changes only when a person picks one of the three; nothing cycles on its own.
  let k = $("#skin");
  D2.on ? (k || (k = document.createElement("div"), k.id = "skin", k.className = "chipbtn skinseg", k.setAttribute("role", "radiogroup"), k.onclick = (e) => {
    const o = e.target.closest("[data-skin]");
    o && o.dataset.skin !== D2.skin && setSkin(o.dataset.skin);
  }), tools.insertBefore(k, b), k.setAttribute("aria-label", t("d2.skin")), k.title = t("d2.skinHint"),
  k.innerHTML = D2_SKINS.map((s) => `<button type="button" role="radio" data-skin="${s}" aria-checked="${D2.skin === s}"${D2.skin === s ? ' class="on"' : ""}><i class="skdot sk-${s}" aria-hidden="true"></i>${t("d2.skins." + s)}</button>`).join("")) : k && k.remove();
  let s = $("#d2search");
  D2.on ? (s || (s = document.createElement("button"), s.id = "d2search", s.type = "button", s.className = "d2search", document.querySelector(".top .wrap").insertBefore(s, $("#nav")), s.onclick = () => palette()), s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${t("d2.search")}</span><kbd>Ctrl K</kbd>`) : s && s.remove();
}
