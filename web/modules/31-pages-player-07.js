// What the server says of a player beside the games: the words about oneself and the flag; in the new design also the
// role, the date of joining and a friend's buttons, in the classic one the boxes under one's own Discord account
// (`discord`; the new design keeps those in a closed section). Put in after the card was shown, they moved what stands
// under them, by 15-157 px in the new design and by 66-363 px in the classic one, and the height of a player's own words
// cannot be kept free beforehand. So they are asked for together with the page's data, and the card is drawn with them in
// it. They come first as a rule (0.2 s, the rating takes 0.5 s); late ones hold the page this long at most after its
// data, and are put in when they come.
const PROFILE_CARD_WAIT=1500;
function profileCard(tag,discord){
 const card={account:null,summary:null,notify:null,alerts:null},put=(key,answer)=>answer.then(d=>{card[key]??=d;}),wanted=[put('account',askProfile('/account-profile',tag))];
 if(window.W3_NEW_DESIGN)wanted.push(put('summary',card.asked=askProfile('/profile-social/summary',tag)));
 else if(discord)wanted.push(put('notify',askProfile('/auth/discord/notify')),put('alerts',askProfile('/auth/discord/alerts')));
 const all=Promise.all(wanted);
 card.ready=()=>Promise.race([all,new Promise(resolve=>setTimeout(resolve,PROFILE_CARD_WAIT))]);
 return card;
}
// The optional design adds account sections without wrapping the classic profile.
function mountNewProfile({tag,isMe,rec,games,winRate,platform,pool,card}){
 if(!window.W3_NEW_DESIGN)return;
 const root=app.querySelector('.profile'),side=root?.querySelector('.pside'),gamePanel=root?.querySelector('.pmain');if(!side||!gamePanel)return;
 const modern=!!window.W3_NEW_DESIGN;root.classList.add(modern?'account-profile':'community-profile');
 const ru=lang==='ru',L=uiText;
 const glyph={services:'<path d="M3 7h18v14H3zM3 7l3-4h12l3 4M8 12h8"/>',info:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',games:'<path d="M4 5h16v14H4zM4 9h16M8 13h3"/>',awards:'<path d="m3 6 5 4 4-6 4 6 5-4-2 13H5z"/>',friends:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5"/>',wall:'<path d="M4 4h16v13H9l-5 4zM8 8h8M8 12h5"/>',activity:'<path d="m3 17 5-6 5 3 8-10M16 4h5v5"/>',visits:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',settings:'<circle cx="12" cy="12" r="4"/><path d="m9 3 6 0 1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z"/>'};
 const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph[k]}</svg>`;
 const labels={services:shopText('mine'),info:L('Информация','Information'),games:L('Матчи и статистика','Matches & statistics'),awards:L('Привилегии и награды','Role & rewards'),friends:L('Друзья','Friends'),wall:L('Стена','Wall'),activity:L('Активность','Activity'),visits:L('Гости профиля','Profile visitors'),settings:L('Настройки','Settings')};
 glyph.ignore='<path d="M4 5h16v12H9l-5 4V5ZM3 3l18 18"/>';
 labels.ignore=L('Личный игнор','Personal ignore');
 const tabs=['info','games','awards','friends','wall','activity',...(isMe?['ignore','services','visits','settings']:[])];
 const meta=document.createElement('div');meta.className='account-meta';meta.innerHTML=`<span>BattleTag <b>${esc(tag)}</b></span><span data-account-role></span><span data-account-joined></span>`;side.append(meta);
 const actions=document.createElement('div');actions.className='account-actions';actions.innerHTML=`${isMe?`<button type="button" class="btn primary" data-account-open="settings">${svg('settings')}${L('Редактировать профиль','Edit profile')}</button>`:''}<button type="button" class="btn" data-copy-profile>${L('Ссылка на профиль','Copy profile link')}</button><span data-social-actions></span><span class="account-action-status" role="status"></span>`;side.append(actions);
 const metrics=document.createElement('div');metrics.className='account-metrics';metrics.innerHTML=`<article><small>${platform} · MMR</small><b>${rec?esc(rec.mmr):'—'}</b></article><article><small>${t('player.games')}</small><b>${esc(games)}</b></article><article><small>${t('stats.col.wr')}</small><b>${esc(winRate)}</b></article><article><small>${L('Благодарности','Thanks')}</small><b data-account-thanks>—</b></article>`;
 const workspace=document.createElement('div');workspace.className='account-workspace';
 workspace.innerHTML=`<nav class="account-nav" aria-label="${L('Разделы профиля','Profile sections')}" role="tablist">${tabs.map(k=>`<button type="button" role="tab" id="account-tab-${k}" aria-controls="account-pane-${k}" aria-selected="false" data-account-tab="${k}">${svg(k)}<span>${labels[k]}</span></button>`).join('')}</nav><div class="account-content">${tabs.filter(k=>k!=='games').map(k=>`<section class="account-pane account-${k}" id="account-pane-${k}" role="tabpanel" aria-labelledby="account-tab-${k}" hidden><h2>${labels[k]}</h2><div data-account-body="${k}"></div></section>`).join('')}</div>`;
 if(modern)root.append(metrics,workspace);else{side.append(metrics);root.append(workspace);}const content=workspace.querySelector('.account-content');content.append(gamePanel);gamePanel.classList.add('account-pane');gamePanel.id='account-pane-games';gamePanel.setAttribute('role','tabpanel');gamePanel.setAttribute('aria-labelledby','account-tab-games');
 const pane=k=>workspace.querySelector(`[data-account-body="${k}"]`);
 const info=pane('info'),settings=pane('settings');
 const rating=side.querySelector('.profile-rating-switch');if(rating&&modern)info.append(rating);else if(rating)info.append(rating.cloneNode(true));
 const registered=side.querySelector('.regline');if(registered)info.append(registered);
 if(settings){settings.classList.add('account-settings');side.querySelectorAll('.pdiscord,#plogout').forEach(n=>settings.append(n));if(modern){const appearance=document.createElement('button');appearance.type='button';appearance.className='btn';appearance.textContent=L('Оформление сайта','Site appearance');appearance.onclick=()=>document.getElementById('preview-palette')?.showPopover();settings.append(appearance);}}
 pane('awards').innerHTML=`<div class="account-role-card" data-role-card>${L('Загрузка роли…','Loading role…')}</div>${leagueRewardsPanel(mmrLeague(rec)==='unranked'?'':mmrLeague(rec))}`;
 let summary=card.summary,current='info',generation=0,unitMounted=false;
 const empty=text=>`<p class="account-empty">${text}</p>`;
 const date=at=>new Date(at).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'});
 async function api(action,body,other=tag,query=''){
  const res=await fetch('/profile-social/'+action+'?tag='+encodeURIComponent(other)+query,{cache:'no-store',...(body!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  if(!res.ok){const messages={401:L('Войдите в аккаунт.','Sign in to continue.'),403:L('Действие недоступно для этого аккаунта.','This action is unavailable for this account.'),404:L('Игрок ещё не зарегистрирован на сайте.','This player has not registered on the site yet.'),409:L('Заявка уже обработана. Обновите раздел.','This request has already been handled. Reload the section.'),429:L('Слишком часто. Попробуйте через минуту.','Too many requests. Try again in a minute.')};throw Error(messages[res.status]||L('Не удалось загрузить данные. Попробуйте ещё раз.','Could not load data. Please try again.'));}return res.json();
 }
 const member=(item,extra='')=>`<div class="account-member"><a href="${href('player',item.tag)}"><img src="/assets/chaos/w3-avatar-v1.svg" alt="" width="40" height="40"><span>${playerLabel(item.tag)}<small>${esc(item.tag)}</small></span></a>${extra}</div>`;
 function showMember({role,joined}){
  meta.querySelector('[data-account-role]').textContent=role?roleName(role):L('Игрок','Player');
  meta.querySelector('[data-account-joined]').textContent=joined?L('На сайте с ','Joined ')+new Date(joined).toLocaleDateString(lang):'';
 }
 // `asked`: the answer the page has already asked for, if it is still on its way; a new one is asked for without it.
 async function refresh(asked){summary=card.summary=await asked||await api('summary');if(root.isConnected)showSummary();}
 function showSummary(){
  root.querySelector('[data-account-thanks]').textContent=summary.registered?summary.thanks:'0';
  showMember(summary);
  const roleText=summary.role?roleName(summary.role):L('Пользователь','User');
  pane('awards').querySelector('[data-role-card]').textContent=L('Роль на сайте: ','Site role: ')+roleText;
  const slot=side.querySelector('[data-social-actions]');
  slot.replaceChildren();if(!summary.registered||isMe)return;
  if(!AUTH.user){slot.innerHTML=`<a class="btn" href="/auth/login?return=${encodeURIComponent(location.pathname)}">${L('Войти, чтобы добавить в друзья','Sign in to add friend')}</a>`;return;}
  const rel=summary.relation;
  slot.innerHTML=`<button class="btn" type="button" data-friend-action="${rel==='none'?'request':rel==='incoming'?'accept':'remove'}">${rel==='none'?L('Добавить в друзья','Add friend'):rel==='incoming'?L('Принять заявку','Accept request'):rel==='outgoing'?L('Отменить заявку','Cancel request'):L('Удалить из друзей','Remove friend')}</button><button type="button" class="btn" data-thanks aria-pressed="${summary.thanked}">${summary.thanked?L('Спасибо отправлено','Thanked'):L('Сказать спасибо','Say thanks')}</button>`;
 }
 async function perform(button,task){button.disabled=true;const status=side.querySelector('[role=status]');status.textContent='';try{await task();}catch(e){status.textContent=e.message;}finally{if(button.isConnected)button.disabled=false;}}
 actions.onclick=event=>{const b=event.target.closest('button');if(!b)return;if(b.hasAttribute('data-copy-profile'))perform(b,async()=>{await navigator.clipboard.writeText(new URL(href('player',tag),location.origin).href);side.querySelector('[role=status]').textContent=L('Ссылка скопирована','Link copied');});if(b.dataset.accountOpen)select(b.dataset.accountOpen);if(b.dataset.friendAction)perform(b,async()=>{await api('friend',{action:b.dataset.friendAction});await refresh();});if(b.hasAttribute('data-thanks'))perform(b,async()=>{await api('thanks',{enabled:!summary.thanked});await refresh();});};
 async function load(key){
  const box=pane(key),ticket=++generation;if(!box||['info','settings','awards'].includes(key))return;
  box.innerHTML=loadingBox();
  if(key==='services'){await renderMyServices(box);return;}
  if(key==='ignore'){await renderPersonalIgnore(box);return;}
  try{
   if(!summary)await refresh(card.asked);
   if(!summary.registered){box.innerHTML=empty(L('Социальный профиль появится после первого входа игрока на сайт.','The social profile is available after the player signs in for the first time.'));return;}
   const d=await api(key);if(!root.isConnected||ticket!==generation)return;
   if(key==='friends'){
    const controls=item=>isMe?`<button type="button" class="btn" data-peer="${esc(item.tag)}" data-action="remove">${L('Убрать','Remove')}</button>`:'';
    box.innerHTML=(isMe?`<form class="account-add-friend"><label>BattleTag<input name="tag" placeholder="Player#1234" maxlength="80" required></label><button class="btn primary">${L('Добавить друга','Add friend')}</button><p role="status"></p></form>`:'')+(d.requests.length?`<h3>${L('Заявки в друзья','Friend requests')}</h3>`+d.requests.map(x=>member(x,`${!x.outgoing?`<button type="button" class="btn primary" data-peer="${esc(x.tag)}" data-action="accept">${L('Принять','Accept')}</button>`:`<small>${L('Ожидает ответа','Pending')}</small>`}${controls(x)}`)).join(''):'')+`<h3>${L('Друзья','Friends')} · ${summary.friends}</h3>`+(d.friends.map(x=>member(x,controls(x))).join('')||empty(L('Пока нет друзей.','No friends yet.')));
    const form=box.querySelector('form');if(form)form.onsubmit=event=>{event.preventDefault();perform(form.querySelector('button'),async()=>{await api('friend',{action:'request'},form.elements.tag.value.trim());await refresh();await load('friends');});};
    box.onclick=event=>{const b=event.target.closest('[data-peer]');if(b)perform(b,async()=>{await api('friend',{action:b.dataset.action},b.dataset.peer);await refresh();await load('friends');});};
   }else if(key==='wall'){
    box.innerHTML=`${AUTH.user?`<form class="account-wall-form"><label>${L('Оставить запись','Write a post')}<textarea name="text" maxlength="1000" rows="3" required placeholder="${L('Напишите что-нибудь…','Write something…')}"></textarea></label><button class="btn primary">${L('Опубликовать','Post')}</button><p role="status"></p></form>`:empty(L('Войдите, чтобы оставить запись.','Sign in to leave a post.'))}<div class="account-wall-list"></div><button type="button" class="btn" data-more hidden>${L('Показать ещё','Load more')}</button>`;
    const list=box.querySelector('.account-wall-list'),more=box.querySelector('[data-more]');let cursor;
    const append=data=>{list.insertAdjacentHTML('beforeend',data.items.map(x=>`<article class="account-wall-post"><header><a href="${href('player',x.tag)}">${playerLabel(x.tag)}</a><time>${date(x.at)}</time>${x.canDelete?`<button type="button" class="btn" data-delete="${x.id}" aria-label="${L('Удалить запись','Delete post')}">×</button>`:''}</header><p>${esc(x.text)}</p></article>`).join(''));cursor=data.next;more.hidden=!cursor;if(!list.children.length)list.innerHTML=empty(L('На стене пока нет записей.','No posts yet.'));};append(d);
    more.onclick=()=>perform(more,async()=>append(await api('wall',undefined,tag,'&before='+cursor)));
    const form=box.querySelector('form');if(form)form.onsubmit=event=>{event.preventDefault();const button=form.querySelector('button'),status=form.querySelector('[role=status]');button.disabled=true;api('wall',{text:form.elements.text.value}).then(()=>load('wall')).catch(e=>{status.textContent=e.message;}).finally(()=>{button.disabled=false;});};
    list.onclick=event=>{const b=event.target.closest('[data-delete]');if(b)perform(b,async()=>{await api('wall-delete',{id:Number(b.dataset.delete)});await load('wall');});};
   }else if(key==='visits')box.innerHTML=`<p class="muted">${L('Авторизованные посетители за последние 24 часа. Список виден только вам.','Signed-in visitors in the last 24 hours. Only you can see this list.')}</p>`+(d.items.map(x=>member(x,`<time>${date(x.at)}</time>`)).join('')||empty(L('Сегодня гостей пока нет.','No visitors today.')));
   else if(key==='activity')box.innerHTML=`<p class="muted">${L('Последние 20 сообщений в общем чате','Latest 20 public chat messages')}</p>`+(d.items.filter(x=>x.kind==='chat').map(x=>`<article class="account-wall-post"><header><a href="/#chat">${L('Общий чат','Public chat')}</a><time>${date(x.at)}</time></header><p>${esc(x.text.slice(0,400))}</p>${x.sticker?socialMedia({t:'sticker',id:x.sticker}):''}</article>`).join('')||empty(L('Пока нет сообщений в общем чате.','No public chat messages yet.')));
  }catch(e){if(root.isConnected&&ticket===generation){box.innerHTML=`<p role="alert">${esc(e.message)}</p><button type="button" class="btn" data-retry>${L('Повторить','Retry')}</button>`;box.querySelector('[data-retry]').onclick=()=>load(key);}}
 }
 function select(key){if(!root.isConnected||!isProfilePath(location.pathname))return;if(!tabs.includes(key))key='info';current=key;PF.accountTab=key;const url=new URL(location.href);url.searchParams.set('tab',key);history.replaceState(history.state,'',url);if(key==='settings'){const editor=root.querySelector('.profile-editor');if(editor)editor.open=true;}root.dataset.accountTab=key;workspace.querySelectorAll('[data-account-tab]').forEach(b=>{const active=b.dataset.accountTab===key;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});content.querySelectorAll(':scope > .account-pane').forEach(p=>p.hidden=p.id!=='account-pane-'+key);if(key==='games'&&!unitMounted){unitMounted=true;mountFavoriteRotation();}load(key);}
 workspace.querySelector('.account-nav').onclick=e=>{const b=e.target.closest('[data-account-tab]');if(b)select(b.dataset.accountTab);};
 workspace.querySelector('.account-nav').onkeydown=e=>{if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=tabs.indexOf(current),n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+tabs.length)%tabs.length;select(tabs[n]);workspace.querySelector(`[data-account-tab="${tabs[n]}"]`).focus();};
 root.addEventListener('account:settings',()=>select('settings'));
 root.addEventListener('account:cancel',()=>{select('info');workspace.scrollIntoView({block:'start',behavior:'smooth'});});
 select(new URLSearchParams(location.search).get('tab')||PF.accountTab||(modern?'info':'games'));
 if(summary)showSummary();
 else{
  // The page knows the visitor's own role and date without this answer: it changes nothing when it comes.
  if(isMe)showMember({role:AUTH.user.role,joined:REG.get(tag.toLowerCase())?.since});
  refresh(card.asked).catch(e=>{side.querySelector('[role=status]').textContent=e.message;pane('awards').querySelector('[data-role-card]').textContent=L('Роль временно недоступна','Role temporarily unavailable');});
 }
 if(AUTH.user&&!isMe)api('visit',{}).catch(()=>{});
}
