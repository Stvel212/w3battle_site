function personalIgnoreCommand(action,tag){
  if(!['mute','unmute'].includes(action)||typeof tag!=='string'||tag.length>64||!/^[^\s\x00-\x1f#]+#\d{4,12}$/u.test(tag))throw Error('invalid_battletag');
  return '!'+action+' '+tag;
}
async function personalIgnoreApi(body){
  const response=await fetch('/profile-social/ignore',{cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  const data=await response.json();
  if(!response.ok){const messages={not_signed_in:uiText('Войдите на сайт через Battle.net.','Sign in with Battle.net.'),invalid_battletag:uiText('Укажите полный BattleTag, например Player#1234.','Enter a full BattleTag, for example Player#1234.'),self_ignore:uiText('Свой BattleTag добавлять не нужно.','You cannot add yourself.'),ignore_list_full:uiText('В списке уже 200 игроков. Сначала удалите ненужную запись.','The list has 200 players. Remove an entry first.')};throw Error(messages[data.error]||(response.status===429?uiText('Слишком часто. Попробуйте через минуту.','Too many requests. Try again in a minute.'):uiText('Не удалось сохранить список. Попробуйте ещё раз.','Could not save your list. Try again.')));}
  return data;
}
function personalIgnoreCopyHtml(){
  return `<div class="ignore-command" hidden><label>${uiText('Команда для чата Warcraft','Command for Warcraft chat')}<input readonly spellcheck="false" data-ignore-command></label><button class="btn" type="button" data-ignore-copy-last>${uiText('Скопировать команду','Copy command')}</button></div>`;
}
function personalIgnoreSetCommand(box,command){
  const field=box.querySelector('[data-ignore-command]');field.value=command;field.closest('.ignore-command').hidden=false;
}
async function personalIgnoreCopy(box,command){
  personalIgnoreSetCommand(box,command);
  const status=box.querySelector('[data-ignore-status]'),field=box.querySelector('[data-ignore-command]');
  try{await navigator.clipboard.writeText(command);if(box.isConnected)status.textContent=uiText('Команда скопирована. Вставьте её в чат Warcraft и нажмите Enter.','Command copied. Paste it into Warcraft chat and press Enter.');}
  catch{if(box.isConnected){field.focus();field.select();status.textContent=uiText('Нажмите Ctrl+C, чтобы скопировать выделенную команду, затем вставьте её в чат Warcraft.','Press Ctrl+C to copy the selected command, then paste it into Warcraft chat.');}}
}
function personalIgnoreRow(item){
  const tag=esc(item.battletag);
  return `<li class="ignore-row"><a href="${href('player',item.battletag)}"><strong>${tag}</strong></a><div class="ignore-row-actions"><button class="btn" type="button" data-ignore-action="mute" data-tag="${tag}">${uiText('Копировать !mute','Copy !mute')}</button><button class="btn" type="button" data-ignore-action="unmute" data-tag="${tag}">${uiText('Копировать !unmute','Copy !unmute')}</button><button class="btn ghost2" type="button" data-ignore-action="remove" data-tag="${tag}" aria-label="${esc(uiText('Удалить из личного списка: ','Remove from personal list: ')+item.battletag)}">${uiText('Удалить','Remove')}</button></div></li>`;
}
async function renderPersonalIgnore(box){
  const L=uiText;box.classList.add('warcraft-ignore');
  box.innerHTML=`<p class="ignore-note">${L('Ваш личный список команд для Warcraft III. Чтобы скрыть или вернуть сообщения игрока, скопируйте нужную команду и выполните её в чате лобби или игры. Список виден только вам.','Your private Warcraft III command list. To hide or show a player’s messages, copy the command and run it in lobby or in-game chat. Only you can see this list.')}</p>
    <form class="ignore-form"><label>BattleTag<input name="battletag" required maxlength="64" placeholder="Player#1234" autocomplete="off" spellcheck="false"></label><button class="btn primary" type="submit">${L('Добавить в список','Add to list')}</button></form>
    ${personalIgnoreCopyHtml()}<p class="ignore-status" role="status" data-ignore-status></p><div class="ignore-list-head"><h3>${L('Мой список','My list')} <span data-ignore-count></span></h3></div><div data-ignore-list>${loadingBox()}</div>`;
  const status=box.querySelector('[data-ignore-status]'),list=box.querySelector('[data-ignore-list]'),form=box.querySelector('form');let busy=false;
  function draw(data){if(!box.isConnected)return;box.querySelector('[data-ignore-count]').textContent=`${data.items.length} / ${data.limit}`;list.innerHTML=data.items.length?`<ul class="ignore-list">${data.items.map(personalIgnoreRow).join('')}</ul>`:`<p class="empty">${L('Список пока пуст. Добавьте BattleTag игрока выше.','Your list is empty. Add a player’s BattleTag above.')}</p>`;}
  async function mutate(action,tag){
    if(busy)return;busy=true;status.textContent='';box.querySelectorAll('button').forEach(b=>b.disabled=true);
    try{const data=await personalIgnoreApi({action,battletag:tag});if(!box.isConnected)return;draw(data);
      personalIgnoreSetCommand(box,personalIgnoreCommand(action==='remove'?'unmute':'mute',tag));
      status.textContent=action==='remove'?L('Запись удалена из списка. Чтобы вернуть сообщения в Warcraft, скопируйте и выполните !unmute.','Entry removed. To show messages again in Warcraft, copy and run !unmute.'):L('Игрок добавлен в ваш список. Скопируйте и выполните !mute в Warcraft.','Player added to your list. Copy and run !mute in Warcraft.');
      if(action==='add')form.reset();
    }catch(error){if(box.isConnected)status.textContent=error.message;}finally{busy=false;if(box.isConnected)box.querySelectorAll('button').forEach(b=>b.disabled=false);}
  }
  form.onsubmit=e=>{e.preventDefault();const tag=form.elements.battletag.value.trim();try{personalIgnoreCommand('mute',tag);mutate('add',tag);}catch{status.textContent=L('Укажите полный BattleTag, например Player#1234.','Enter a full BattleTag, for example Player#1234.');}};
  box.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;
    if(b.hasAttribute('data-ignore-copy-last')){personalIgnoreCopy(box,box.querySelector('[data-ignore-command]').value);return;}
    const action=b.dataset.ignoreAction;if(!action)return;
    if(action==='remove')mutate('remove',b.dataset.tag);else personalIgnoreCopy(box,personalIgnoreCommand(action,b.dataset.tag));
  };
  async function load(){try{const data=await personalIgnoreApi();draw(data);}catch(error){if(!box.isConnected)return;list.innerHTML=`<p role="alert">${esc(error.message)}</p><button class="btn" type="button" data-ignore-retry>${L('Повторить','Retry')}</button>`;list.querySelector('[data-ignore-retry]').onclick=load;}}
  await load();
}
function mountPersonalIgnoreAction(tag,isMe){
  if(isMe||!AUTH.user)return;const side=app.querySelector('.pside');if(!side)return;
  const box=document.createElement('div');box.className='warcraft-ignore personal-ignore-quick';
  box.innerHTML=`<button class="btn ghost2 wide" type="button" data-ignore-add-profile>${uiText('В личный игнор Warcraft','Add to Warcraft ignore list')}</button>${personalIgnoreCopyHtml()}<p role="status" data-ignore-status></p><a class="muted small" href="/me?tab=ignore">${uiText('Мой список игнора','My ignore list')}</a>`;side.append(box);
  const button=box.querySelector('[data-ignore-add-profile]'),status=box.querySelector('[data-ignore-status]');
  button.onclick=async()=>{button.disabled=true;status.textContent='';try{await personalIgnoreApi({action:'add',battletag:tag});if(!box.isConnected)return;personalIgnoreSetCommand(box,personalIgnoreCommand('mute',tag));status.textContent=uiText('Добавлен в ваш список. Скопируйте команду и выполните её в Warcraft.','Added to your list. Copy the command and run it in Warcraft.');}catch(e){if(box.isConnected)status.textContent=e.message;}finally{if(button.isConnected)button.disabled=false;}};
  box.querySelector('[data-ignore-copy-last]').onclick=()=>personalIgnoreCopy(box,box.querySelector('[data-ignore-command]').value);
}
