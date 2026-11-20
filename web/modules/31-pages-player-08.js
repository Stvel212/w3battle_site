// A standalone friends tab for the classic profile, using the existing social API.
async function renderClassicProfileFriends(box,tag){
 const L=uiText;
 async function api(action,peer=tag,body){
  const response=await fetch('/profile-social/'+action+'?tag='+encodeURIComponent(peer),{cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  if(!response.ok){const errors={401:L('Войдите в аккаунт.','Sign in to continue.'),403:L('Действие недоступно для этого аккаунта.','This action is unavailable for this account.'),404:L('Игрок ещё не зарегистрирован на сайте.','This player has not registered on the site yet.'),409:L('Заявка уже обработана. Обновите раздел.','This request has already been handled. Reload the section.'),429:L('Слишком часто. Попробуйте через минуту.','Too many requests. Try again in a minute.')};throw Error(errors[response.status]||L('Не удалось загрузить данные. Попробуйте ещё раз.','Could not load data. Please try again.'));}
  return response.json();
 }
 const button=(peer,action,label)=>`<button class="btn" type="button" data-peer="${esc(peer)}" data-friend-action="${action}">${label}</button>`;
 const member=(item,actions)=>`<li><a href="${href('player',item.tag)}">${playerLabel(item.tag)}<small>${esc(item.tag)}</small></a><div class="classic-friend-actions">${actions}</div></li>`;
 async function load(){
  if(!box.isConnected)return;
  box.innerHTML=loadingBox();
  try{
   const summary=await api('summary');if(!box.isConnected)return;
   if(!summary.registered){box.innerHTML=`<p class="empty">${L('Социальный профиль появится после первого входа игрока на сайт.','The social profile is available after the player signs in for the first time.')}</p>`;return;}
   const data=await api('friends');if(!box.isConnected)return;
   const mine=summary.mine,remove=item=>mine?button(item.tag,'remove',L('Убрать','Remove')):'';
   const relation=summary.relation;
   const ownForm=`<form><label>BattleTag<input name="tag" placeholder="Player#1234" maxlength="80" required></label><button class="btn primary" type="submit">${L('Добавить друга','Add friend')}</button></form>`;
   const action=relation==='none'?'request':relation==='incoming'?'accept':'remove';
   const label=relation==='none'?L('Добавить в друзья','Add friend'):relation==='incoming'?L('Принять заявку','Accept request'):relation==='outgoing'?L('Отменить заявку','Cancel request'):L('Удалить из друзей','Remove friend');
   box.innerHTML=(mine?ownForm:AUTH.user?button(tag,action,label):`<a class="btn" href="${esc(loginUrl())}">${L('Войти, чтобы добавить в друзья','Sign in to add friend')}</a>`)+`<p role="status" class="classic-friend-status"></p>`+
    (data.requests.length?`<h3>${L('Заявки в друзья','Friend requests')}</h3><ul>${data.requests.map(item=>member(item,(item.outgoing?`<span class="muted">${L('Ожидает ответа','Pending')}</span>`:button(item.tag,'accept',L('Принять','Accept')))+remove(item))).join('')}</ul>`:'')+
    `<h3>${L('Друзья','Friends')} · ${summary.friends}</h3>`+(data.friends.length?`<ul>${data.friends.map(item=>member(item,remove(item))).join('')}</ul>`:`<p class="empty">${L('Пока нет друзей.','No friends yet.')}</p>`);
   let busy=false;
   async function act(peer,action){
    if(busy||!box.isConnected)return;busy=true;const status=box.querySelector('[role=status]');status.textContent='';box.querySelectorAll('button').forEach(b=>b.disabled=true);
    try{await api('friend',peer,{action});await load();}catch(error){if(box.isConnected)status.textContent=error.message;}finally{busy=false;if(box.isConnected)box.querySelectorAll('button').forEach(b=>b.disabled=false);}
   }
   const form=box.querySelector('form');if(form)form.onsubmit=e=>{e.preventDefault();const peer=form.elements.tag.value.trim();if(peer)act(peer,'request');};
   box.onclick=e=>{const b=e.target.closest('[data-friend-action]');if(b)act(b.dataset.peer,b.dataset.friendAction);};
  }catch(error){if(!box.isConnected)return;box.innerHTML=`<p role="alert">${esc(error.message)}</p><button type="button" class="btn" data-retry>${L('Повторить','Retry')}</button>`;box.querySelector('[data-retry]').onclick=load;}
 }
 await load();
}
