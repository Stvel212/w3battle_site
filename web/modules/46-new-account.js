// Compact account menu belongs only to the optional design.
(() => {
 if(!window.W3_NEW_DESIGN||typeof MutationObserver==='undefined')return;
 const editLabels={ru:'Изменить фото и профиль',en:'Edit photo and profile',uk:'Змінити фото та профіль',de:'Foto und Profil bearbeiten',fr:'Modifier la photo et le profil',pl:'Edytuj zdjęcie i profil','pt-BR':'Editar foto e perfil',sr:'Измени слику и профил',ko:'사진 및 프로필 수정',zh:'修改照片和个人资料'};
 const menu=document.createElement('div');menu.id='new-account-menu';menu.popover='auto';menu.setAttribute('role','dialog');
 const name=document.createElement('strong'),profile=document.createElement('a'),edit=document.createElement('button'),signOut=document.createElement('button');
 profile.href='/me';edit.type=signOut.type='button';menu.append(name,profile,edit,signOut);document.body.append(menu);
 let button=null,signature='';
 function close(){if(menu.matches(':popover-open'))menu.hidePopover();}
 function render(){
  const chip=document.getElementById('userchip'),guest=document.querySelector('.preview-account'),signedIn=!!AUTH.user&&!chip?.hidden;
  if(guest)guest.hidden=signedIn;
  const parent=document.querySelector('.preview-topbar-actions')||document.querySelector('.top .tools');if(!parent)return;
  if(!button){button=document.createElement('button');button.id='new-account-button';button.type='button';button.setAttribute('popovertarget',menu.id);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');button.innerHTML='<img alt=""><span class="new-account-name"></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4Z"/></svg>';}
  if(button.parentElement!==parent)parent.append(button);button.hidden=!signedIn;
  if(!signedIn){close();return;}
  const tag=AUTH.user.battletag,src=chip.querySelector('.uava img')?.getAttribute('src')||'/assets/chaos/w3-avatar-v1.svg',label=chip.querySelector('.player-label'),next=tag+'|'+src+'|'+lang+'|'+(label?.outerHTML||'');
  if(next===signature)return;signature=next;
  button.querySelector('img').src=src;button.querySelector('.new-account-name').replaceChildren(label?label.cloneNode(true):document.createTextNode(tag.split('#')[0]));button.title=t('cab.myProfile');button.setAttribute('aria-label',t('cab.myProfile'));
  name.textContent=tag;profile.textContent=t('cab.myProfile');edit.textContent=editLabels[lang]||editLabels.en;signOut.textContent=t('cab.logout');menu.setAttribute('aria-label',t('cab.myProfile'));
 }
 menu.addEventListener('beforetoggle',e=>{button?.setAttribute('aria-expanded',String(e.newState==='open'));if(e.newState!=='open')return;const r=button.getBoundingClientRect();menu.style.top=r.bottom+8+'px';menu.style.right=Math.max(12,innerWidth-r.right)+'px';});
 profile.addEventListener('click',close);
 edit.addEventListener('click',()=>{close();nav('/me');const open=()=>{const details=document.querySelector('.profile-editor');if(!details)return false;details.open=true;details.scrollIntoView({block:'center',behavior:'smooth'});return true;};if(open())return;const wait=new MutationObserver(()=>{if(open())wait.disconnect();});wait.observe(document.getElementById('app'),{childList:true,subtree:true});setTimeout(()=>wait.disconnect(),10000);});
 signOut.addEventListener('click',()=>{close();logout();});
 new MutationObserver(render).observe(document.querySelector('.top'),{childList:true,subtree:true});
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('w3l:route',close);window.addEventListener('resize',close);render();
})();
