// Compact account menu belongs only to the optional design.
(() => {
 if(!window.W3_NEW_DESIGN||typeof MutationObserver==='undefined')return;
 const editLabels={ru:'Настройки',en:'Settings',uk:'Налаштування',de:'Einstellungen',fr:'Paramètres',pl:'Ustawienia','pt-BR':'Configurações',sr:'Подешавања',ko:'설정',zh:'设置'};
 const menu=document.createElement('div');menu.id='new-account-menu';menu.popover='auto';menu.setAttribute('role','dialog');
 const name=document.createElement('strong'),profile=document.createElement('a'),edit=document.createElement('button'),signOut=document.createElement('button'),notifications=document.createElement('button'),appearance=document.createElement('button');
 const avatar=document.createElement('img'),identity=document.createElement('span'),role=document.createElement('small');
 avatar.alt='';identity.className='new-account-identity';identity.append(name,role);profile.className='new-account-header';profile.href='/me';profile.append(avatar,identity);
 const chevron=document.createElement('span');chevron.className='new-account-chevron';chevron.textContent='›';chevron.setAttribute('aria-hidden','true');profile.append(chevron);
 const icon=path=>`<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg></i><span></span>`;
 const sections=[['services',{ru:'Мои услуги',en:'My services',uk:'Мої послуги',de:'Meine Dienste',fr:'Mes services',pl:'Moje usługi','pt-BR':'Meus serviços',sr:'Моје услуге',ko:'내 서비스',zh:'我的服务'},'<path d="M3 7h18v14H3zM3 7l3-4h12l3 4M8 12h8"/>'],['friends',{ru:'Друзья',en:'Friends',uk:'Друзі',de:'Freunde',fr:'Amis',pl:'Znajomi','pt-BR':'Amigos',sr:'Пријатељи',ko:'친구',zh:'好友'},'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5"/>'],['wall',{ru:'Стена',en:'Wall',uk:'Стіна',de:'Pinnwand',fr:'Mur',pl:'Tablica','pt-BR':'Mural',sr:'Зид',ko:'방명록',zh:'留言墙'},'<path d="M4 4h16v13H9l-5 4zM8 8h8M8 12h5"/>']].map(([key,labels,path])=>{const link=document.createElement('a');link.href='/me?tab='+key;link.dataset.accountSection=key;link.innerHTML=icon(path);link.addEventListener('click',close);return {link,labels};});
 edit.innerHTML=icon('<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3 6 0 1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z"/>');
 notifications.innerHTML=icon('<path d="M18 8a6 6 0 0 0-12 0v7l-2 3h16l-2-3ZM10 21h4"/>');
 appearance.innerHTML=icon('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>');
 signOut.innerHTML=icon('<path d="M9 4H4v16h5M8 12h13m-5-5 5 5-5 5"/>');signOut.className='new-account-signout';
 edit.type=signOut.type=notifications.type=appearance.type='button';edit.dataset.accountSection='settings';menu.append(profile,...sections.map(s=>s.link),notifications,edit,appearance,signOut);document.body.append(menu);
 let button=null,signature='';
 function close(){if(menu.matches(':popover-open'))menu.hidePopover();}
 function render(){
  const chip=document.getElementById('userchip'),guest=document.querySelector('.preview-account'),signedIn=!!AUTH.user&&!chip?.hidden;
  // The page tells a visitor who is not signed in from its start (src/web-page.js). Anyone else gets the button at
  // once, empty until the account is known: coming later, it pushed the header's other buttons aside.
  const waiting=!signedIn&&(!!AUTH.user||!AUTH.checked&&!('signedOut' in document.documentElement.dataset));
  if(guest)guest.hidden=signedIn||waiting;
  // The top bar is kept, hidden, when a wide window turns as narrow as a phone's (web/new-design/design.js).
  const bar=document.querySelector('.preview-topbar'),parent=bar&&!bar.hidden?bar.querySelector('.preview-topbar-actions'):document.querySelector('.top .tools');if(!parent)return;
  if(!button){button=document.createElement('button');button.id='new-account-button';button.type='button';button.setAttribute('popovertarget',menu.id);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');button.innerHTML='<img alt=""><span class="new-account-name"></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4Z"/></svg>';}
  if(button.parentElement!==parent)parent.append(button);button.hidden=!signedIn&&!waiting;button.disabled=waiting;
  if(!signedIn){close();button.setAttribute('aria-label',t('cab.myProfile'));return;}
  const tag=AUTH.user.battletag,src=chip.querySelector('.uava img')?.getAttribute('src')||'/assets/chaos/w3-avatar-v1.svg',label=chip.querySelector('.player-label'),next=tag+'|'+src+'|'+lang+'|'+AUTH.user.role+'|'+(label?.outerHTML||'');
  if(next===signature)return;signature=next;
  sections.forEach(({link,labels})=>link.querySelector('span').textContent=labels[lang]||labels.en);
  button.querySelector('img').src=src;button.querySelector('.new-account-name').replaceChildren(label?label.cloneNode(true):document.createTextNode(tag.split('#')[0]));button.title=t('cab.myProfile');button.setAttribute('aria-label',t('cab.myProfile'));
  name.replaceChildren(label?label.cloneNode(true):document.createTextNode(tag.split('#')[0]));profile.title=t('cab.myProfile')+' · '+tag;avatar.src=src;
  role.textContent=AUTH.user.role?roleName(AUTH.user.role):({ru:'Пользователь',uk:'Користувач',de:'Benutzer',fr:'Utilisateur',pl:'Użytkownik','pt-BR':'Usuário',sr:'Корисник',ko:'사용자',zh:'用户'}[lang]||'User');
  edit.querySelector('span').textContent=editLabels[lang]||editLabels.en;signOut.querySelector('span').textContent=t('cab.logout');notifications.querySelector('span').textContent=t('bell.title');appearance.querySelector('span').textContent=({ru:'Оформление сайта',uk:'Вигляд сайту',de:'Darstellung',fr:'Apparence',pl:'Wygląd strony','pt-BR':'Aparência',sr:'Изглед сајта',ko:'사이트 디자인',zh:'网站外观'}[lang]||'Appearance');menu.setAttribute('aria-label',t('cab.myProfile'));
 }
 menu.addEventListener('beforetoggle',e=>{button?.setAttribute('aria-expanded',String(e.newState==='open'));if(e.newState!=='open')return;const r=zRect(button),vw=zW(),vh=zH(),width=Math.min(400,vw-24),top=Math.max(12,Math.min(r.bottom+8,vh-132));menu.style.top=top+'px';menu.style.right=Math.max(12,Math.min(vw-r.right,vw-width-12))+'px';menu.style.maxHeight=vh-top-12+'px';});
 profile.addEventListener('click',close);
 edit.addEventListener('click',()=>{close();nav('/me?tab=settings');});
 signOut.addEventListener('click',()=>{close();logout();});
 notifications.addEventListener('click',()=>{close();document.getElementById('bellbtn')?.click();});
 appearance.addEventListener('click',()=>{close();document.getElementById('preview-palette')?.showPopover();});
 new MutationObserver(render).observe(document.querySelector('.top'),{childList:true,subtree:true});
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('w3l:route',close);window.addEventListener('resize',close);render();
})();
