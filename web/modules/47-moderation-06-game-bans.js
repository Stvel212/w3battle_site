// Game bans are separate from site mutes, including when a game ban is lifted.
async function adModGameBans(box) {
  const L=(ru,en)=>uiText(ru,en),d=await MODAPI('game-bans');
  const wanted=new URL(location.href).searchParams.get('player')||'';
  const date=ms=>ms?new Intl.DateTimeFormat(lang==='ru'?'ru-RU':'en-GB',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Moscow'}).format(ms):L('Без срока','Permanent');
  box.innerHTML=`<div class="sec-h"><h2>${L('Баны в играх бота','Bot game bans')}</h2><div class="modacts"><button type="button" class="btn ghost2" data-refresh-bans>${L('Обновить список','Refresh list')}</button><a class="btn ghost2" href="/admin/moderation">${modT('toQueue')}</a></div></div>
    <p class="muted small" role="status">${d.bot?.online?L('Бот получает игровые запреты. Изменения подхватываются в течение 15 секунд.','The bot receives game bans. Changes are picked up within 15 seconds.'):L('Нет свежей связи с обработчиком игровых банов. Решение сохранится и будет получено ботом после восстановления связи.','No fresh connection to game-ban enforcement. Decisions are saved and will be received when the bot reconnects.')}</p>
    <p class="muted small">${L('Запрет действует в лобби наших ботов. Мут чата и форума выдаётся и снимается отдельно. В лобби команды -ban слот/ник дают 24 часа, -unban ник снимает запрет.','This blocks our bot games. Chat and forum mutes are separate. Lobby -ban slot/name gives 24 hours; -unban name lifts the game ban.')}</p>
    <form class="panel mgbox" data-game-ban-form>
      <div class="mprow"><label class="tf mpgrow"><span>BattleTag</span><input name="target" required maxlength="64" placeholder="Player#1234" value="${esc(wanted)}" autocomplete="off"></label>
      <label class="tf"><span>${L('Срок','Expiry')}</span><select name="kind"><option value="duration">${L('Через промежуток времени','After a duration')}</option><option value="date">${L('В дату и время (МСК)','At a date and time (Moscow)')}</option></select></label></div>
      <div class="mprow" data-duration><label class="tf"><span>${L('Количество','Amount')}</span><input name="amount" type="number" min="1" step="1" value="24" required></label>
      <label class="tf"><span>${L('Единица','Unit')}</span><select name="unit"><option value="60">${L('Минуты','Minutes')}</option><option value="3600" selected>${L('Часы','Hours')}</option><option value="86400">${L('Дни','Days')}</option></select></label></div>
      <label class="tf" data-date hidden><span>${L('Окончание бана, московское время','Expiry, Moscow time')}</span><input name="expiry" type="datetime-local" step="60"></label>
      <label class="tf"><span>${L('Причина','Reason')}</span><input name="reason" required maxlength="500" autocomplete="off"></label>
      <div class="modacts"><button class="btn primary" type="submit">${L('Забанить в играх бота','Ban from bot games')}</button></div><p class="modmsg" role="status" data-ban-message></p>
    </form>
    <section class="panel mgbox"><h3>${L('Действующие запреты','Active bans')} (${d.bans.length})</h3><div class="tablewrap"><table class="mgt"><thead><tr><th>BattleTag</th><th>${L('Окончание (МСК)','Expiry (Moscow)')}</th><th></th></tr></thead><tbody>
    ${d.bans.map(b=>`<tr><td>${esc(b.battletag)}</td><td>${esc(date(b.until))}</td><td><button type="button" class="btn ghost2" data-unban="${esc(b.battletag)}">${L('Разблокировать','Unban')}</button></td></tr>`).join('')||`<tr><td colspan="3">${L('Активных банов нет.','No active bans.')}</td></tr>`}</tbody></table></div></section>
    <section class="panel mgbox"><h3>${L('История решений','Decision history')}</h3><div class="tablewrap"><table class="mgt"><thead><tr><th>${L('Время (МСК)','Time (Moscow)')}</th><th>BattleTag</th><th>${L('Решение','Action')}</th><th>${L('Модератор','Moderator')}</th><th>${L('Причина','Reason')}</th></tr></thead><tbody>
    ${d.history.map(e=>`<tr><td>${esc(date(e.created_at))}</td><td>${esc(e.target)}</td><td>${e.action==='ban'?L('Бан до ','Banned until ')+esc(date(e.until)):L('Разблокирован','Unbanned')}<br><small>${e.source==='lobby'?L('Из лобби','Lobby'):L('С сайта','Website')}</small></td><td>${esc(e.by_tag)}</td><td>${esc(e.reason)}</td></tr>`).join('')}</tbody></table></div></section>`;
  const form=box.querySelector('[data-game-ban-form]'),msg=box.querySelector('[data-ban-message]');
  box.querySelector('[data-refresh-bans]').onclick=()=>adModGameBans(box).catch(e=>msg.textContent=MODERR(e));
  const error=e=>({forbidden:L('Нет прав на это действие или этого игрока.','You cannot moderate this player.'),bad_expiry:L('Выберите время окончания в будущем.','Choose a future expiry.'),bad_battletag:L('Укажите полный BattleTag с # и цифрами.','Enter the complete BattleTag including # and digits.'),bad_reason:L('Укажите причину.','Enter a reason.')}[e.message]||MODERR(e));
  form.elements.kind.onchange=()=>{
    const absolute=form.elements.kind.value==='date';box.querySelector('[data-date]').hidden=!absolute;box.querySelector('[data-duration]').hidden=absolute;
    form.elements.expiry.required=absolute;form.elements.amount.required=!absolute;
  };
  form.onsubmit=async event=>{
    event.preventDefault();const tag=form.elements.target.value.trim(),reason=form.elements.reason.value.trim();
    const until=form.elements.kind.value==='date'?Date.parse(form.elements.expiry.value+':00+03:00'):Date.now()+Number(form.elements.amount.value)*Number(form.elements.unit.value)*1000;
    if(!Number.isSafeInteger(until)||until<=Date.now())return msg.textContent=L('Выберите время окончания в будущем.','Choose a future expiry.');
    if(!confirm(L(`Запретить ${tag} игры у бота до ${date(until)} МСК?`,`Ban ${tag} from bot games until ${date(until)} Moscow time?`)))return;
    const button=form.querySelector('button[type=submit]');button.disabled=true;msg.textContent='';
    try{await MODAPI('game-bans',{id:crypto.randomUUID(),action:'ban',battletag:tag,until,reason});await adModGameBans(box);}
    catch(e){msg.textContent=error(e);button.disabled=false;}
  };
  box.querySelectorAll('[data-unban]').forEach(button=>button.onclick=async()=>{
    const tag=button.dataset.unban,reason=prompt(L(`Причина снятия игрового бана ${tag}:`,`Reason for lifting ${tag}'s game ban:`));
    if(reason===null)return;if(!reason.trim())return msg.textContent=L('Укажите причину.','Enter a reason.');
    button.disabled=true;msg.textContent='';
    try{await MODAPI('game-bans',{id:crypto.randomUUID(),action:'unban',battletag:tag,reason});await adModGameBans(box);}
    catch(e){msg.textContent=error(e);button.disabled=false;}
  });
}
