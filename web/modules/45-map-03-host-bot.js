// The host's selected map is separate from the files offered to visitors.
async function adHostBot(panel) {
  const ru=lang==='ru', L=(r,e)=>ru?r:e;
  const states={queued:L('В очереди','Queued'),downloading:L('Скачивание и проверка','Downloading and checking'),waiting:L('Ожидание пустого лобби','Waiting for an empty lobby'),
    applying:L('Смена карты','Applying map'),verifying:L('Проверка запуска','Verifying launch'),rolling_back:L('Возврат предыдущей карты','Rolling back'),
    succeeded:L('Карта применена','Map applied'),failed:L('Ошибка','Failed'),rolled_back:L('Возвращена предыдущая карта','Previous map restored'),cancelled:L('Отменено','Cancelled')};
  const errors={bot_busy:L('Уже выполняется смена карты.','A map change is already running.'),bot_changed:L('Состояние изменилось. Обновите страницу.','State changed. Refresh the page.'),
    bot_offline:L('Агент бота не на связи. Проверьте VPS.','The bot agent is offline. Check the VPS.'),no_previous_map:L('Предыдущая карта ещё не сохранена агентом.','The agent has not saved a previous map yet.'),
    map_file_not_found:L('Файл карты больше недоступен.','The map file is no longer available.'),map_hash_unavailable:L('Проверка файла на сайте недоступна.','Server file verification is unavailable.'),
    map_copy_failed:L('Не удалось подготовить карту. Повторите попытку.','Could not prepare the map. Try again.')};
  const notices={applied:L('Слот HostBot и первая зарегистрированная игра проверены.','HostBot seat and first registered game verified.'),rolled_back:L('Смена не удалась. Предыдущая карта восстановлена.','Map change failed. The previous map was restored.'),
    interrupted:L('Прерванная смена восстановлена: работает предыдущая карта.','Interrupted change recovered: the previous map is running.'),recovery_attention:L('Автооткат требует проверки на VPS. Агент повторит восстановление.','Automatic rollback needs attention on the VPS. The agent will retry.'),
    restoring:L('Восстановление предыдущей карты.','Restoring the previous map.'),not_changed:L('Карта не изменена. Подробности записаны в журнал агента на VPS.','The map was not changed. Details are in the VPS agent log.'),
    unsupported_map:L('Эта версия карты пока не поддерживается установленной сборкой бота.','This map version is not supported by the installed bot build.'),fixed_player_settings:L('Автору карты нужно отключить Fixed Player Settings. Карта не изменена.','The map author must disable Fixed Player Settings. The map was not changed.'),
    invalid_map:L('Проверка формата или слотов карты не пройдена. Карта не изменена.','Map format or player-slot validation failed. The map was not changed.'),checksum:L('Размер или SHA-256 файла не совпал. Карта не изменена.','Map size or SHA-256 did not match. The map was not changed.'),
    empty_lobby_timeout:L('За 15 минут лобби не освободилось. Карта не изменена.','The lobby stayed occupied for 15 minutes. The map was not changed.')};
  let selected='',mode='empty',data=null,busy=false,pair=null,timer;
  const alive=()=>panel.isConnected;
  const error=e=>errors[e.message]||AERR(e);
  async function load() {
    if (!alive()) return;
    try {data=await AAPI('host-bot'); if(alive()) draw();}
    catch(e) {if(alive()) panel.innerHTML=`<section class="panel mgbox"><h3>${L('Хост-бот · Карта','Host bot · Map')}</h3><p class="mgerr">${esc(error(e))}</p></section>`;}
    clearTimeout(timer); if(alive()) timer=setTimeout(load,10000);
  }
  async function change(action,body) {
    if(busy) return;
    busy=true; draw();
    try {const result=await AAPI('host-bot/'+action,body); if(action==='pairing') pair=result; await load();}
    catch(e) {if(alive()) panel.querySelector('[data-hb-error]').textContent=error(e);}
    finally {busy=false; if(alive()) panel.querySelectorAll('button').forEach(b=>b.disabled=b.dataset.lock==='1');}
  }
  function draw() {
    if(!alive()||!data) return;
    const active=data.job&&['queued','downloading','waiting','applying','verifying','rolling_back'].includes(data.job.state);
    const blocked=!data.online||active||busy;
    const button=(label,attr,locked=false)=>`<button type="button" class="btn ghost2" ${attr} data-lock="${locked?'1':'0'}"${locked||busy?' disabled':''}>${label}</button>`;
    panel.innerHTML=`<section class="panel mgbox host-bot-map" aria-labelledby="host-bot-title">
      <div class="sec-h"><h3 id="host-bot-title">${L('Хост-бот · Карта','Host bot · Map')} <span class="muted small">bot1</span></h3><span class="pill">${data.online?L('Агент на связи','Agent online'):L('Агент не на связи','Agent offline')}</span></div>
      <p class="muted small">${L('Выбор здесь меняет карту хост-бота. Публичные файлы на странице «Карта» выбираются независимо.','This changes the host bot map. Public downloads on the Map page are independent.')}</p>
      <p>${L('Сейчас на боте:','Current bot map:')} <b>${esc(data.report.map_title||data.report.map||'—')}</b>${data.report.build?` <span class="muted">${esc(data.report.build)}</span>`:''}</p>
      <div class="mprow"><label class="tf mpgrow"><span>${L('Файл для хост-бота','Host bot file')}</span><select data-hb-file><option value="">${L('Выберите карту','Choose a map')}</option>${data.files.map(f=>`<option value="${f.id}"${String(f.id)===selected?' selected':''}>${esc(f.version)} · ${esc(f.name)}</option>`).join('')}</select></label>
      <label class="tf"><span>${L('Когда применить','When to apply')}</span><select data-hb-mode><option value="empty"${mode==='empty'?' selected':''}>${L('При пустом лобби','When the lobby is empty')}</option><option value="immediate"${mode==='immediate'?' selected':''}>${L('Сразу — отключить игроков','Now — disconnect players')}</option></select></label></div>
      <div class="mprow">${button(L('Применить карту','Apply map'),'data-hb-apply',blocked)}${button(L('Вернуть предыдущую','Restore previous map'),'data-hb-rollback',blocked||!data.report.previous)}
      ${active&&['queued','downloading','waiting'].includes(data.job.state)?button(L('Отменить ожидание','Cancel pending change'),'data-hb-cancel',busy):''}</div>
      ${!data.files.length?`<p class="muted small">${L('Сначала загрузите файл «Bot (Deadnoobs)» в редакторе версии карты. Подходит и черновик.','First upload a Bot (Deadnoobs) file in the map version editor. Draft versions are supported.')}</p>`:''}
      <p class="muted small">${L('Ожидание пустого лобби — до 15 минут. После смены агент ждёт первую зарегистрированную игру до 25 минут; при ошибке или отсутствии старта возвращает предыдущую карту.','The empty-lobby wait is limited to 15 minutes. After switching, the agent waits up to 25 minutes for a registered game and restores the previous map if verification fails or no game starts.')}</p>
      ${data.job?`<p role="status"><b>${states[data.job.state]||esc(data.job.state)}</b> · ${esc(data.job.name)}${data.job.message?`<br><span class="small">${esc(notices[data.job.message]||data.job.message)}</span>`:''}</p>`:''}
      <p class="mgerr" role="alert" data-hb-error></p>
      ${!data.paired?`<p class="muted">${L('Для первого подключения установите агент на VPS под пользователем bot1.','For the first connection, install the VPS agent under user bot1.')}</p>`:''}
      ${data.canPair?`<details><summary>${L('Подключение агента','Agent connection')}</summary><p class="muted small">${L('Одноразовый код действует 10 минут. Введите его только в установщике на своём VPS; ключ агента создаётся автоматически.','The one-time code expires in 10 minutes. Enter it only in the installer on your VPS; the agent key is generated automatically.')}</p>${button(L('Создать код подключения','Create pairing code'),'data-hb-pair',active)}${pair&&pair.expires>Date.now()?`<label class="tf"><span>${L('Одноразовый код','One-time code')}</span><input readonly autocomplete="off" value="${esc(pair.code)}" aria-label="${L('Код подключения агента','Agent pairing code')}"></label>`:''}</details>`:''}
      ${data.history.length?`<details><summary>${L('История смен карт','Map change history')}</summary><div class="tablewrap"><table class="mgt"><thead><tr><th>${L('Время','Time')}</th><th>${L('Карта','Map')}</th><th>${L('Результат','Result')}</th></tr></thead><tbody>${data.history.map(j=>`<tr><td>${adTime(j.created)}</td><td>${esc(j.name)}</td><td>${states[j.state]||esc(j.state)}</td></tr>`).join('')}</tbody></table></div></details>`:''}</section>`;
    panel.querySelector('[data-hb-file]').onchange=e=>selected=e.target.value;
    panel.querySelector('[data-hb-mode]').onchange=e=>mode=e.target.value;
    panel.querySelector('[data-hb-apply]').onclick=()=>{
      const file=data.files.find(f=>String(f.id)===selected);
      if(!file) return panel.querySelector('[data-hb-error]').textContent=L('Сначала выберите карту.','Choose a map first.');
      if(confirm(L(`Применить ${file.name}? ${mode==='immediate'?'Текущее лобби закроется, игроков отключит.':'Бот дождётся пустого лобби.'}`,`Apply ${file.name}? ${mode==='immediate'?'The current lobby will close and players will disconnect.':'The bot will wait for an empty lobby.'}`))) change('apply',{file_id:file.id,mode,revision:data.revision,confirm:true});
    };
    panel.querySelector('[data-hb-rollback]').onclick=()=>{if(confirm(L('Вернуть предыдущую карту?','Restore the previous map?'))) change('rollback',{mode,revision:data.revision,confirm:true});};
    panel.querySelector('[data-hb-cancel]')?.addEventListener('click',()=>change('cancel',{revision:data.revision}));
    panel.querySelector('[data-hb-pair]')?.addEventListener('click',()=>{if(confirm(L('Создать новый одноразовый код подключения агента?','Create a new one-time agent pairing code?'))) change('pairing',{});});
  }
  await load();
}
