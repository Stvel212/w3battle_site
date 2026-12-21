// The host's selected map is separate from the files offered to visitors.
async function adHostBot(panel) {
  const L=uiText;
  const states={queued:L('В очереди','Queued'),downloading:L('Скачивание и проверка','Downloading and checking'),waiting:L('Ожидание пустого лобби','Waiting for an empty lobby'),
    applying:L('Смена карты','Applying map'),verifying:L('Проверка запуска','Verifying launch'),rolling_back:L('Возврат предыдущей карты','Rolling back'),
    succeeded:L('Карта применена','Map applied'),failed:L('Ошибка','Failed'),rolled_back:L('Возвращена предыдущая карта','Previous map restored'),cancelled:L('Отменено','Cancelled')};
  const errors={wrong_host:L('Получен ответ другого бота. Повторите запрос.','Response from another bot. Retry the request.'),
    incompatible_map:L('Выберите совместимую карту BOT2 на 17 мест.','Choose a compatible 17-slot map for BOT2.'),
    incompatible_previous_map:L('Предыдущая карта несовместима с BOT2. Откат недоступен.','The previous map is incompatible with BOT2. Rollback is unavailable.'),
    invalid_pairing:L('Код недоступен. Создайте новый.','Code unavailable. Generate a new one.'),
    bot_busy:L('Уже выполняется смена карты.','A map change is already running.'),bot_changed:L('Состояние изменилось. Обновите страницу.','State changed. Refresh the page.'),
    bot_offline:L('Агент бота не на связи. Проверьте VPS.','The bot agent is offline. Check the VPS.'),no_previous_map:L('Предыдущая карта ещё не сохранена агентом.','The agent has not saved a previous map yet.'),
    map_file_not_found:L('Файл карты больше недоступен.','The map file is no longer available.'),map_hash_unavailable:L('Проверка файла на сайте недоступна.','Server file verification is unavailable.'),
    map_copy_failed:L('Не удалось подготовить карту. Повторите попытку.','Could not prepare the map. Try again.')};
  const notices={already_active:L('Эта карта уже активна. Перезапуск не потребовался.','This map is already active. No restart was needed.'),applied:L('Слот HostBot и первая зарегистрированная игра проверены.','HostBot seat and first registered game verified.'),rolled_back:L('Смена не удалась. Предыдущая карта восстановлена.','Map change failed. The previous map was restored.'),
    interrupted:L('После сбоя снова работает предыдущая карта.','The previous map is running again after an interrupted change.'),recovery_attention:L('Автооткат требует проверки на VPS. Агент повторит восстановление.','Automatic rollback needs attention on the VPS. The agent will retry.'),
    restoring:L('Восстановление предыдущей карты.','Restoring the previous map.'),not_changed:L('Карта не изменена. Подробности записаны в журнал агента на VPS.','The map was not changed. Details are in the VPS agent log.'),
    unsupported_map:L('Эта версия карты пока не поддерживается установленной сборкой бота.','This map version is not supported by the installed bot build.'),fixed_player_settings:L('Автору карты нужно отключить Fixed Player Settings. Карта не изменена.','The map author must disable Fixed Player Settings. The map was not changed.'),
    invalid_map:L('Проверка формата или слотов карты не пройдена. Карта не изменена.','Map format or player-slot validation failed. The map was not changed.'),checksum:L('Размер или SHA-256 файла не совпал. Карта не изменена.','Map size or SHA-256 did not match. The map was not changed.'),
    empty_lobby_timeout:L('За 15 минут лобби не освободилось. Карта не изменена.','The lobby stayed occupied for 15 minutes. The map was not changed.')};
  const bots={bot1:'BOT1',bot2:'BOT2 (1550+)'};
  const pending=new Map();
  let current;
  panel.innerHTML=`<section class="panel mgbox host-bot-map" aria-labelledby="host-bot-title">
    <div class="sec-h"><h3 id="host-bot-title">${L('Карта хост-бота','Host bot map')}</h3>
      <div class="seg" role="group" aria-label="${L('Выбор хост-бота','Select host bot')}">${Object.entries(bots).map(([id,name])=>
        `<button type="button" data-hb-bot="${id}" aria-pressed="false">${name}</button>`).join('')}</div>
    </div>
    <p class="muted small">${L('Карта меняется только у выбранного бота. Файлы для скачивания на сайте настраиваются отдельно. Права администраторов лобби общие для обоих ботов.','Map changes affect only the selected bot. Website downloads are managed separately. Both bots share lobby administrator permissions.')}</p>
    <div data-hb-view></div></section>`;
  const view=panel.querySelector('[data-hb-view]');
  const choices=panel.querySelectorAll('[data-hb-bot]');
  choices.forEach(button=>button.onclick=()=>select(button.dataset.hbBot));
  return select('bot1');

  async function select(bot) {
    if(!Object.hasOwn(bots,bot)||bot===current?.bot||!panel.isConnected)return;
    current?.dispose();
    const host=bots[bot],path=bot==='bot1'?'host-bot':'host-bot/bot2';
    let selected='',mode='empty',data=null,busy=false,pair=null,timer,expiry,request=0,render=0;
    const session=current={bot,dispose(){
      clearTimeout(timer); clearTimeout(expiry); pair=null;
      const code=view.querySelector('[data-hb-code]');
      if(code)code.value='';
    }};
    const alive=()=>session===current&&view.isConnected;
    const error=e=>Object.hasOwn(errors,e.message)?errors[e.message]:AERR(e);
    const get=attr=>view.querySelector(`[data-hb-${attr}]`);
    choices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.hbBot===bot)));
    view.innerHTML=`<p class="muted" role="status">${host} · ${L('Загрузка…','Loading…')}</p>`;

    // A previous visit may still be writing to this bot. Wait without consuming its response.
    if(pending.has(bot))await pending.get(bot);
    await load();

    async function load() {
      if(!alive())return;
      clearTimeout(timer);
      const id=++request;
      try {
        const next=await AAPI(path);
        if(!alive()||request!==id)return;
        if(next.bot!==bot)throw Error('wrong_host');
        if(!next.canPair||pair?.expires<=Date.now())pair=null;
        // Don't replace a focused select, the history or a pairing code on every heartbeat.
        const controls=d=>JSON.stringify([d.online,d.paired,d.canPair,d.revision,d.files,d.job,d.history,d.report.previous]);
        if(data&&controls(data)===controls(next)){
          get('report').innerHTML=report(next);
        }else{
          data=next; draw();
        }
      }catch(e){
        if(!alive()||request!==id)return;
        data=null; pair=null;
        view.innerHTML=`<p class="mgerr" role="alert">${host} · ${esc(error(e))}</p><button type="button" class="btn ghost2" data-hb-retry>${L('Повторить','Retry')}</button>`;
        get('retry').onclick=load;
      }finally{
        if(alive()&&id===request)timer=setTimeout(load,10000);
      }
    }

    async function change(action,body) {
      if(!alive()||busy||!data)return;
      ++request;
      clearTimeout(timer);
      busy=true;
      if(action==='pairing'){clearTimeout(expiry);pair=null;}
      draw();
      const write=AAPI(path+'/'+action,body);
      pending.set(bot,write.then(()=>{},()=>{}));
      try {
        const result=await write;
        if(!alive())return;
        if(result.bot!=null&&result.bot!==bot)throw Error('wrong_host');
        if(action==='pairing'){
          if(result.bot!==bot&&!(bot==='bot1'&&result.bot==null))throw Error('wrong_host');
          if(typeof result.code!=='string'||!Number.isSafeInteger(result.expires)||result.expires<=Date.now())throw Error('invalid_pairing');
          pair=result;
          expiry=setTimeout(()=>{if(alive()){pair=null;get('secret')?.remove();}},pair.expires-Date.now());
        }
      }catch(e){
        if(alive()){
          busy=false;draw();
          get('error').textContent=error(e);
          timer=setTimeout(load,e.message==='bot_changed'?0:10000);
        }
        return;
      }finally{pending.delete(bot);}
      if(action!=='pairing'){selected='';mode='empty';}
      busy=false;data=null;
      await load();
    }

    function report(d) {
      const r=d.report;
      return `<div class="mprow"><strong>${host}</strong><span class="pill">${d.online?L('Агент на связи','Agent online'):L('Агент не на связи','Agent offline')}</span>
        <span class="muted small">${L('Последний отчёт','Last report')} · ${adTime(d.seen)}</span></div>
        <p>${L('Карта','Map')} · <b>${esc(r.map_title||r.map||'—')}</b>${r.build?` <span class="muted">${esc(r.build)}</span>`:''}</p>
        <p class="small">${L('Состояние по отчёту','Reported status')} · ${esc(r.status||'—')} &nbsp; ${L('Игроков в лобби','Lobby players')} · ${Number.isInteger(r.humans)?r.humans:'—'}</p>
        ${r.previous?`<p class="muted small">${L('Предыдущая карта','Previous map')} · ${esc(r.previous.title||r.previous.name)}</p>`:''}`;
    }

    function draw() {
      if(!alive()||!data)return;
      const id=++render,valid=()=>alive()&&data&&id===render&&!busy;
      const active=data.job&&['queued','downloading','waiting','applying','verifying','rolling_back'].includes(data.job.state);
      const blocked=!data.online||!data.paired||active;
      const canRollback=data.report.previous&&data.report.previous.compatible!==false;
      const button=(label,attr,locked=false)=>`<button type="button" class="btn ghost2" data-hb-${attr}${locked||busy?' disabled':''}>${label}</button>`;
      const disabled=busy?' disabled':'';
      const openPair=!!pair||get('connection')?.open,openHistory=get('history')?.open;
      if(!data.files.some(f=>String(f.id)===selected))selected='';
      const outcome=j=>`<b>${esc(Object.hasOwn(states,j.state)?states[j.state]:j.state)}</b>${j.message?`<br><span class="small">${esc(Object.hasOwn(notices,j.message)?notices[j.message]:j.message)}</span>`:''}`;
      view.innerHTML=`<div data-hb-report>${report(data)}</div>
        ${bot==='bot2'?`<p class="hb-policy small">${L('BOT2 принимает только карты на 17 мест','BOT2 supports only 17-slot maps')} · 1.59c Ranked, 1.59b Ranked, 1.59b_fixN Ranked. ${L('Порог 1550 ММР сохраняется при смене карты и откате.','The 1550 MMR minimum stays in effect after a map change or rollback.')}</p>`:''}
        <div class="mprow"><label class="tf mpgrow"><span>${L('Файл для хост-бота','Host bot file')}</span><select data-hb-file${disabled}><option value="">${L('Выберите карту','Choose a map')}</option>${data.files.map(f=>`<option value="${esc(f.id)}"${String(f.id)===selected?' selected':''}>${esc(f.version)} · ${esc(f.name)}</option>`).join('')}</select></label>
        <label class="tf"><span>${L('Когда применить','When to apply')}</span><select data-hb-mode${disabled}><option value="empty"${mode==='empty'?' selected':''}>${L('При пустом лобби','When the lobby is empty')}</option><option value="immediate"${mode==='immediate'?' selected':''}>${L('Сразу с отключением игроков','Now, disconnect players')}</option></select></label></div>
        <div class="mprow">${button(L('Применить карту','Apply map'),'apply',blocked)}${button(L('Вернуть предыдущую','Restore previous map'),'rollback',blocked||!canRollback)}
        ${active&&['queued','downloading','waiting'].includes(data.job.state)?button(L('Отменить ожидание','Cancel pending change'),'cancel'):''}</div>
        ${data.report.previous?.compatible===false?`<p class="muted small">${errors.incompatible_previous_map}</p>`:''}
        ${!data.files.length?`<p class="muted small">${L('Загрузите совместимый файл «Bot (Deadnoobs)» в редакторе версии карты. Подходит и черновик.','Upload a compatible Bot (Deadnoobs) file in the map version editor. Draft versions are supported.')}</p>`:''}
        <p class="muted small">${L('Бот ждёт пустого лобби до 15 минут. После смены карты агент ждёт регистрации первой игры до 25 минут. При ошибке или отсутствии старта он возвращает предыдущую карту.','The bot waits up to 15 minutes for an empty lobby. After switching maps, the agent waits up to 25 minutes for a registered game and restores the previous map if verification fails or no game starts.')}</p>
        ${data.job?`<p role="status">${esc(data.job.name)} · ${outcome(data.job)}</p>`:''}
        <p class="mgerr" role="alert" data-hb-error></p>
        ${!data.paired?`<p class="muted">${L('Установите агент на VPS под пользователем','Install the VPS agent as user')} <b>${bot}</b>.</p>`:''}
        ${data.canPair?`<details data-hb-connection${openPair?' open':''}><summary>${L('Подключение агента','Agent connection')} · ${host}</summary><p class="muted small">${L('Одноразовый код действует 10 минут. Введите его только в установщике на VPS выбранного бота.','The one-time code expires in 10 minutes. Enter it only in the installer on the selected bot’s VPS.')}</p>${button(L('Создать код подключения','Create pairing code'),'pair',active)}${pair?`<label class="tf" data-hb-secret><span>${L('Одноразовый код','One-time code')} · ${host}</span><input data-hb-code readonly autocomplete="off" spellcheck="false"></label>`:''}</details>`:''}
        ${data.history.length?`<details data-hb-history${openHistory?' open':''}><summary>${L('История смен карт','Map change history')} · ${host}</summary><div class="tablewrap"><table class="mgt"><thead><tr><th>${L('Время','Time')}</th><th>${L('Карта','Map')}</th><th>${L('Результат','Result')}</th></tr></thead><tbody>${data.history.map(j=>`<tr><td>${adTime(j.created)}</td><td>${esc(j.name)}</td><td>${outcome(j)}</td></tr>`).join('')}</tbody></table></div></details>`:''}`;
      if(pair&&get('code'))get('code').value=pair.code;
      get('file').onchange=e=>{if(valid())selected=e.target.value;};
      get('mode').onchange=e=>{if(valid())mode=e.target.value;};
      function ask(action,question,body){
        if(valid()&&confirm(`${host}\n${question}`)&&valid())return change(action,body);
      }
      const warning=()=>mode==='immediate'?L('Текущее лобби закроется, игроков отключит.','The current lobby will close and players will disconnect.'):L('Бот дождётся пустого лобби.','The bot will wait for an empty lobby.');
      get('apply').onclick=()=>{
        if(!valid()||blocked)return;
        const file=data.files.find(f=>String(f.id)===selected);
        if(!file)return get('error').textContent=L('Сначала выберите карту.','Choose a map first.');
        return ask('apply',`${L('Применить карту','Apply map')} ${file.name}?\n${warning()}`,{file_id:file.id,mode,revision:data.revision,confirm:true});
      };
      get('rollback').onclick=()=>{
        const prev=data?.report.previous;
        if(!valid()||blocked||!canRollback||!prev)return;
        return ask('rollback',`${L('Вернуть карту','Restore map')} ${prev.title||prev.name}?\n${warning()}`,{mode,revision:data.revision,confirm:true});
      };
      if(get('cancel'))get('cancel').onclick=()=>valid()&&ask('cancel',`${L('Отменить смену карты','Cancel map change')} ${data.job.name}?`,{revision:data.revision});
      if(get('pair'))get('pair').onclick=()=>ask('pairing',L('Создать новый одноразовый код подключения агента?','Create a new one-time agent pairing code?'),{});
    }
  }
}
