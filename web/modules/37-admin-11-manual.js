const manualText=uiText;
function adManualResults(box) {
  if(!box||!isAdmin()) return;
  const el=document.createElement('section');el.className='panel mgbox';box.append(el);
  el.innerHTML=`<h2>${manualText('Ручное восстановление игры','Manual match recovery')}</h2>
    <p class="muted">${manualText('Для незасчитанных и спорных игр W3Battle. Выбранному игроку — победа, остальным — поражение. MMR рассчитывается по текущей формуле.','For uncounted and disputed W3Battle games. The selected player wins; all others lose. MMR uses the current formula.')}</p>
    <form data-search class="anact"><label>${manualText('Номер игры или ID','Game number or ID')} <input name="match" maxlength="128" placeholder="#8353" required></label>
      <button class="btn" type="submit">${manualText('Найти игру','Find match')}</button></form>
    <div data-result></div><p role="status" data-status></p>`;
  const search=el.querySelector('[data-search]'),out=el.querySelector('[data-result]'),status=el.querySelector('[data-status]');
  const errText=error=>({match_not_recoverable:manualText('Игра уже засчитана, ещё идёт или не подходит для ручного восстановления. Обновите данные.','The match is already counted, still running or not eligible. Refresh the data.'),match_not_found:manualText('Игра не найдена.','Match not found.'),ambiguous_match_number:manualText('Найдено несколько игр с таким номером. Введите ID из ссылки на матч.','Multiple matches share this number. Enter the ID from the match link.')})[error.message]||AERR(error);
  search.onsubmit=async event=>{
    event.preventDefault();const button=search.querySelector('button');button.disabled=true;out.innerHTML='';status.textContent=manualText('Загрузка…','Loading…');
    try{
      const m=await AAPI('matches/manual?q='+encodeURIComponent(search.elements.match.value.trim()));
      if(!el.isConnected)return;
      status.textContent='';
      out.innerHTML=`<p><a href="${href('match',m.id)}">${esc(m.game_name||'#'+m.game_number)}</a> · ${esc(m.status)}</p>
        <ul>${m.players.map(p=>`<li>${esc(p.battletag)} — ${esc(p.reported_result||manualText('результат не прислан','no report received'))}${p.report_source==='derived_result'?' ('+manualText('выведено из данных карты','derived from map data')+')':''}</li>`).join('')}</ul>`;
      if(!m.eligible){status.textContent=errText({message:'match_not_recoverable'});return;}
      const form=document.createElement('form');form.className='anform';out.append(form);
      form.innerHTML=`<label class="lbl">${manualText('Победитель','Winner')}<select name="winner" required><option value="">${manualText('Выберите игрока','Select a player')}</option>${m.players.map(p=>`<option value="${p.slot}">${esc(p.battletag)}</option>`).join('')}</select></label>
        <label class="lbl">${manualText('Причина восстановления','Reason for recovery')}<textarea name="reason" maxlength="300" required></textarea></label>
        <p data-outcomes></p><label><input name="confirm" type="checkbox" required> ${manualText('Подтверждаю результат и изменение MMR всех четырёх игроков. Решение будет записано в журнал.','I confirm the result and MMR changes for all four players. The decision will be logged.')}</label>
        <p><button class="btn primary" type="submit">${manualText('Восстановить и начислить MMR','Recover and apply MMR')}</button></p>`;
      form.elements.winner.onchange=()=>{form.elements.confirm.checked=false;form.querySelector('[data-outcomes]').textContent=m.players.map(p=>p.battletag+': '+(String(p.slot)===form.elements.winner.value?manualText('победа','win'):manualText('поражение','loss'))).join(' · ');};
      form.onsubmit=async event=>{
        event.preventDefault();if(!form.reportValidity()||form.dataset.busy)return;
        const winner_slot=Number(form.elements.winner.value),reason=form.elements.reason.value.trim();
        if(!reason)return form.elements.reason.focus();
        // The form is gone with its page when the answer comes later: then the notice tells how it ended.
        const tell=text=>{el.isConnected?status.textContent=text:adminToast(text);};
        form.dataset.busy='1';const controls=[...form.querySelectorAll('input,select,textarea,button')];controls.forEach(x=>x.disabled=true);
        try{await AAPI('matches/manual',{match_id:m.id,winner_slot,reason,confirm:true});annulRefresh();form.remove();tell(manualText('Игра восстановлена. Победа, поражения и MMR начислены.','Match recovered. Win, losses and MMR applied.'));}
        catch(error){tell(errText(error));controls.forEach(x=>x.disabled=false);delete form.dataset.busy;}
      };
    }catch(error){status.textContent=errText(error);}finally{button.disabled=false;}
  };
}
