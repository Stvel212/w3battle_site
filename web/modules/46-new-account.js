// Compact account menu belongs only to the optional design.
(() => {
 if(!window.W3_NEW_DESIGN||typeof MutationObserver==='undefined')return;
 const editLabels={ru:'Изменить фото и профиль',en:'Edit photo and profile',uk:'Змінити фото та профіль',de:'Foto und Profil bearbeiten',fr:'Modifier la photo et le profil',pl:'Edytuj zdjęcie i profil','pt-BR':'Editar foto e perfil',sr:'Измени слику и профил',ko:'사진 및 프로필 수정',zh:'修改照片和个人资料'};
 const menu=document.createElement('div');menu.id='new-account-menu';menu.popover='auto';menu.setAttribute('role','dialog');
 const name=document.createElement('strong'),profile=document.createElement('a'),edit=document.createElement('button'),signOut=document.createElement('button'),notifications=document.createElement('button'),appearance=document.createElement('button');
 const avatar=document.createElement('img'),identity=document.createElement('span'),role=document.createElement('small');
 avatar.alt='';identity.className='new-account-identity';identity.append(name,role);profile.className='new-account-header';profile.href='/me';profile.append(avatar,identity);
 const chevron=document.createElement('span');chevron.className='new-account-chevron';chevron.textContent='›';chevron.setAttribute('aria-hidden','true');profile.append(chevron);
 const icon=path=>`<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg></i><span></span>`;
 edit.innerHTML=icon('<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3 6 0 1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z"/>');
 notifications.innerHTML=icon('<path d="M18 8a6 6 0 0 0-12 0v7l-2 3h16l-2-3ZM10 21h4"/>');
 appearance.innerHTML=icon('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>');
 signOut.innerHTML=icon('<path d="M9 4H4v16h5M8 12h13m-5-5 5 5-5 5"/>');signOut.className='new-account-signout';
 edit.type=signOut.type=notifications.type=appearance.type='button';menu.append(profile,notifications,edit,appearance,signOut);document.body.append(menu);
 let button=null,signature='';
 function close(){if(menu.matches(':popover-open'))menu.hidePopover();}
 function render(){
  const chip=document.getElementById('userchip'),guest=document.querySelector('.preview-account'),signedIn=!!AUTH.user&&!chip?.hidden;
  if(guest)guest.hidden=signedIn;
  const parent=document.querySelector('.preview-topbar-actions')||document.querySelector('.top .tools');if(!parent)return;
  if(!button){button=document.createElement('button');button.id='new-account-button';button.type='button';button.setAttribute('popovertarget',menu.id);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');button.innerHTML='<img alt=""><span class="new-account-name"></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4Z"/></svg>';}
  if(button.parentElement!==parent)parent.append(button);button.hidden=!signedIn;
  if(!signedIn){close();return;}
  const tag=AUTH.user.battletag,src=chip.querySelector('.uava img')?.getAttribute('src')||'/assets/chaos/w3-avatar-v1.svg',label=chip.querySelector('.player-label'),next=tag+'|'+src+'|'+lang+'|'+AUTH.user.role+'|'+(label?.outerHTML||'');
  if(next===signature)return;signature=next;
  button.querySelector('img').src=src;button.querySelector('.new-account-name').replaceChildren(label?label.cloneNode(true):document.createTextNode(tag.split('#')[0]));button.title=t('cab.myProfile');button.setAttribute('aria-label',t('cab.myProfile'));
  name.replaceChildren(label?label.cloneNode(true):document.createTextNode(tag.split('#')[0]));profile.title=t('cab.myProfile')+' · '+tag;avatar.src=src;
  role.textContent=AUTH.user.role?roleName(AUTH.user.role):({ru:'Пользователь',uk:'Користувач',de:'Benutzer',fr:'Utilisateur',pl:'Użytkownik','pt-BR':'Usuário',sr:'Корисник',ko:'사용자',zh:'用户'}[lang]||'User');
  edit.querySelector('span').textContent=editLabels[lang]||editLabels.en;signOut.querySelector('span').textContent=t('cab.logout');notifications.querySelector('span').textContent=t('bell.title');appearance.querySelector('span').textContent=({ru:'Оформление сайта',uk:'Вигляд сайту',de:'Darstellung',fr:'Apparence',pl:'Wygląd strony','pt-BR':'Aparência',sr:'Изглед сајта',ko:'사이트 디자인',zh:'网站外观'}[lang]||'Appearance');menu.setAttribute('aria-label',t('cab.myProfile'));
 }
 menu.addEventListener('beforetoggle',e=>{button?.setAttribute('aria-expanded',String(e.newState==='open'));if(e.newState!=='open')return;const r=button.getBoundingClientRect(),width=Math.min(400,innerWidth-24),top=Math.max(12,Math.min(r.bottom+8,innerHeight-132));menu.style.top=top+'px';menu.style.right=Math.max(12,Math.min(innerWidth-r.right,innerWidth-width-12))+'px';menu.style.maxHeight=innerHeight-top-12+'px';});
 profile.addEventListener('click',close);
 edit.addEventListener('click',()=>{close();nav('/me');const open=()=>{const details=document.querySelector('.profile-editor');if(!details)return false;document.querySelector('.account-profile')?.dispatchEvent(new Event('account:settings'));details.open=true;details.scrollIntoView({block:'center',behavior:'smooth'});return true;};if(open())return;const wait=new MutationObserver(()=>{if(open())wait.disconnect();});wait.observe(document.getElementById('app'),{childList:true,subtree:true});setTimeout(()=>wait.disconnect(),10000);});
 signOut.addEventListener('click',()=>{close();logout();});
 notifications.addEventListener('click',()=>{close();document.getElementById('bellbtn')?.click();});
 appearance.addEventListener('click',()=>{close();document.getElementById('preview-palette')?.showPopover();});
 new MutationObserver(render).observe(document.querySelector('.top'),{childList:true,subtree:true});
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('w3l:route',close);window.addEventListener('resize',close);render();
})();
