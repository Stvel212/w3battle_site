const GAME_ACTIVITY = {players:null,checked:0,loading:false,started:false,data:null,panel:null,anchor:null,pinned:false,closeTimer:null,suppressFocus:false};
const ACTIVITY_LABELS = {
  ru:['в игре','Игроки в матчах, ожидающих результата','Данные временно недоступны'],
  en:['in game','Players in matches awaiting results','Data temporarily unavailable'],
  uk:['у грі','Гравці в матчах, що очікують результату','Дані тимчасово недоступні'],
  de:['im Spiel','Spieler in Spielen mit ausstehendem Ergebnis','Daten vorübergehend nicht verfügbar'],
  fr:['en jeu','Joueurs dans les matchs en attente de résultat','Données temporairement indisponibles'],
  pl:['w grze','Gracze w meczach oczekujących na wynik','Dane chwilowo niedostępne'],
  'pt-BR':['em jogo','Jogadores em partidas aguardando resultado','Dados temporariamente indisponíveis'],
  sr:['у игри','Играчи у мечевима који чекају резултат','Подаци тренутно нису доступни'],
  ko:['게임 중','결과를 기다리는 경기의 플레이어','데이터를 일시적으로 사용할 수 없습니다'],
  zh:['游戏中','等待比赛结果的玩家','数据暂时不可用']
};
const activityText=(ru,en)=>uiText(ru,en);
const activityCount=n=>Number.isSafeInteger(n)&&n>=0;
const activityNoun=(n,words)=>words[activityCount(n)&&n%100!==11&&n%10===1?0:activityCount(n)&&!(n%100>=12&&n%100<=14)&&n%10>=2&&n%10<=4?1:2];
function activityHosts(now=Date.now()){
  const hosts=GAME_ACTIVITY.data?.bots;
  if(!Array.isArray(hosts))return null;
  return ['bot1','bot2'].map(id=>{
    const report=hosts.find(b=>b?.id===id);
    const age=now-Date.parse(report?.lobby_updated_at);
    const fresh=report?.online===true&&age>=-30000&&age<120000;
    const count=fresh&&activityCount(report.lobby_players)&&report.lobby_players<=24?report.lobby_players:null;
    return {name:id==='bot2'?'BOT2 (1550+)':'BOT1',count,title:fresh?report.map_title:null};
  });
}
function activityLobby(rows=activityHosts(),now=Date.now()){
  // The legacy lobby_players and online values already include both bots.
  // With per-host reports, only count each known host once and expire it independently.
  if(rows){
    const fresh=rows.filter(b=>b.count!==null);
    return fresh.length?fresh.reduce((sum,b)=>sum+b.count,0):null;
  }
  const d=GAME_ACTIVITY.data,age=now-Date.parse(d?.lobby_updated_at);
  return activityCount(d?.lobby_players)&&age>=-30000&&age<120000?d.lobby_players:null;
}
function activityVersion(title){
  return String(title??'').replace(/\|c[\da-f]{8}|\|r/gi,'').replace(/_/g,' ').match(/\b\d+\.\d+[a-z]?(?:[ -]?fix\d+)?\b/i)?.[0];
}
function gameActivityContent(){
  const [label,,unavailable]=ACTIVITY_LABELS[lang]||ACTIVITY_LABELS.en;
  const now=Date.now(),fresh=activityCount(GAME_ACTIVITY.players)&&now-GAME_ACTIVITY.checked<90000;
  const bots=fresh?activityHosts(now):null,lobby=fresh?activityLobby(bots,now):null;
  const online=lobby!==null?GAME_ACTIVITY.players+lobby:null;
  const caption=online===null?label:activityText('онлайн','online'),count=fresh?(online??GAME_ACTIVITY.players):'—';
  return {fresh,count,caption,bots,lobby,title:fresh?activityText('Активность хост-ботов · открыть статистику','Host bot activity · open statistics'):unavailable,
    html:`<i aria-hidden="true"></i><b>${count}</b><small>${esc(caption)}</small>`};
}
function gameActivityHtml(){
  const v=gameActivityContent();
  return `<button type="button" class="game-activity${v.fresh?' is-current':''}" data-game-activity aria-haspopup="dialog" aria-expanded="false" aria-controls="game-activity-popover" aria-label="${esc(v.count+' '+v.caption+' · '+v.title)}">${v.html}</button>`;
}
function activityDayLabel(day){
  return `${new Intl.DateTimeFormat(loc(),{weekday:'short',day:'numeric',month:'long',timeZone:'Europe/Moscow'}).format(new Date(day.date+'T12:00:00Z'))}: ${day.games}`;
}
function activityHistory(){
  const h=GAME_ACTIVITY.data?.history;
  return h&&['today','yesterday','week'].every(k=>activityCount(h[k]))&&Array.isArray(h.days)&&h.days.length===7&&
    h.days.every(d=>/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&Number.isFinite(Date.parse(d.date))&&activityCount(d.games))?h:null;
}
function activityChart(h){
  if(!h)return `<p class="activity-chart-empty">${activityText('Статистика временно недоступна','Statistics temporarily unavailable')}</p>`;
  const max=Math.max(1,...h.days.map(d=>d.games)),points=h.days.map((d,i)=>({x:7+i*45.5,y:54-d.games/max*40}));
  const line=points.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  return `<div class="activity-chart"><svg viewBox="0 0 287 66" aria-label="${esc(activityText('Начавшиеся игры за 7 дней, по Москве','Games started over 7 days, Moscow time'))}">
    <path class="activity-chart-area" d="M${line.join(' L')} L280,64 L7,64 Z"/><polyline class="activity-chart-line" points="${line.slice(0,6).join(' ')}"/><polyline class="activity-chart-line is-today" points="${line.slice(5).join(' ')}"/>
    ${points.map((p,i)=>`<g tabindex="0" role="img" class="activity-point" data-activity-point="${i}" data-activity-focus="day-${i}" data-label="${esc(activityDayLabel(h.days[i]))}" aria-label="${esc(activityDayLabel(h.days[i]))}"><circle class="activity-point-hit" cx="${p.x}" cy="${p.y}" r="13"/><circle class="activity-point-dot${i===6?' is-today':''}" cx="${p.x}" cy="${p.y}" r="3"/></g>`).join('')}
    </svg><span class="activity-chart-tip" role="tooltip" hidden></span></div>`;
}
function gameActivityPanelContent(){
  const v=gameActivityContent(),d=GAME_ACTIVITY.data,h=v.fresh?activityHistory():null,{bots,lobby}=v;
  const versions=bots?new Set(bots.map(b=>activityVersion(b.title)).filter(Boolean)):null;
  const version=bots?(versions.size===1?[...versions][0]:null):v.fresh&&lobby!==null?activityVersion(d?.map_title):null;
  const breakdown=bots?`<div class="activity-bots">${bots.map(b=>{
    const ver=versions.size>1?activityVersion(b.title):null;
    return `<span><b>${b.name}</b> · ${b.count??esc(activityText('Нет данных','No data'))}${ver?' · v'+esc(ver):''}</span>`;
  }).join('')}</div>`:'';
  const players=v.fresh?GAME_ACTIVITY.players:'—',matches=v.fresh&&activityCount(d?.matches)?d.matches:'—';
  const waiting=lobby===null?activityText('Лобби: нет свежих данных','Lobby: no recent data'):activityText(`${lobby} ${lobby===1?'ждёт':'ждут'} в лобби`,`${lobby} waiting in lobby`);
  return `<div class="activity-popover-head"><span class="activity-brand">W3BATTLE<span>.NET</span></span><span class="activity-online"><i aria-hidden="true"></i>${v.count} ${esc(v.caption)}</span><button type="button" class="activity-close" data-activity-close data-activity-focus="close" aria-label="${esc(activityText('Закрыть','Close'))}">×</button></div>
    <div class="activity-live"><div class="activity-current"><div><strong>${players}</strong><span>${activityText(activityNoun(players,['игрок в игре','игрока в игре','игроков в игре']),'players in game')}</span></div><div><strong>${matches}</strong><span>${activityText(activityNoun(matches,['игра идёт','игры идут','игр идёт']),'games running')}</span></div></div><div class="activity-waiting">${esc(waiting)}</div>${breakdown}${activityChart(h)}<div class="activity-chart-caption">${activityText('Игры за 7 дней · МСК','Games over 7 days · Moscow time')}</div></div>
    <div class="activity-map"><strong>SURVIVAL CHAOS REBORN</strong>${version?`<span>v${esc(version)}</span>`:''}</div>
    <div class="activity-totals">${[['today',activityText('игр сегодня','games today')],['yesterday',activityText('вчера','yesterday')],['week',activityText('за 7 дней','over 7 days')]].map(([key,label])=>`<div><strong>${h?h[key]:'—'}</strong><span>${label}</span></div>`).join('')}</div>
    <a class="activity-map-link" href="${href('map')}" data-activity-focus="map">${activityText('Карта и обновления','Map & updates')} <span aria-hidden="true">→</span></a>`;
}
function gameActivityPosition(){
  const {panel,anchor}=GAME_ACTIVITY;if(!panel||panel.hidden||!anchor)return;
  if(!anchor.isConnected){gameActivityClose();return;}
  const r=anchor.getBoundingClientRect(),gap=8,w=panel.offsetWidth,h=panel.offsetHeight;
  const left=Math.max(gap,Math.min(innerWidth-w-gap,r.right-w));
  const top=r.bottom+h+gap<=innerHeight?r.bottom+gap:Math.max(gap,r.top-h-gap);
  panel.style.left=left+'px';panel.style.top=Math.min(top,Math.max(gap,innerHeight-h-gap))+'px';
}
function gameActivityRenderPanel(){
  const p=GAME_ACTIVITY.panel;if(!p||p.hidden)return;const html=gameActivityPanelContent();
  p.setAttribute('aria-label',activityText('Активность хост-бота','Host-bot activity'));
  if(p.innerHTML!==html){
    const key=p.contains(document.activeElement)?document.activeElement.dataset.activityFocus:null;p.innerHTML=html;
    p.querySelector('[data-activity-close]').onclick=()=>gameActivityClose(true);
    p.querySelector('.activity-map-link').onclick=()=>gameActivityClose();
    const tip=p.querySelector('.activity-chart-tip');
    p.querySelectorAll('[data-activity-point]').forEach(point=>{
      const show=()=>{tip.textContent=point.dataset.label;tip.hidden=false;
        const box=point.closest('.activity-chart').getBoundingClientRect(),r=point.getBoundingClientRect();
        tip.style.left=Math.max(0,Math.min(box.width-tip.offsetWidth,r.x+r.width/2-box.x-tip.offsetWidth/2))+'px';tip.style.top=(r.bottom-box.top+8)+'px';};
      point.onpointerenter=show;point.onfocus=show;point.onpointerleave=()=>tip.hidden=true;point.onblur=()=>tip.hidden=true;
    });
    if(key)p.querySelector(`[data-activity-focus="${key}"]`)?.focus();
  }gameActivityPosition();
}
function gameActivityClose(restore=false){
  clearTimeout(GAME_ACTIVITY.closeTimer);const anchor=GAME_ACTIVITY.anchor;
  if(GAME_ACTIVITY.panel)GAME_ACTIVITY.panel.hidden=true;anchor?.setAttribute('aria-expanded','false');GAME_ACTIVITY.anchor=null;GAME_ACTIVITY.pinned=false;
  if(restore&&anchor?.isConnected){GAME_ACTIVITY.suppressFocus=true;anchor.focus();GAME_ACTIVITY.suppressFocus=false;}
}
function gameActivityScheduleClose(){
  clearTimeout(GAME_ACTIVITY.closeTimer);if(!GAME_ACTIVITY.pinned)GAME_ACTIVITY.closeTimer=setTimeout(()=>{
    if(!GAME_ACTIVITY.panel?.contains(document.activeElement)&&document.activeElement!==GAME_ACTIVITY.anchor)gameActivityClose();
  },180);
}
function gameActivityOpen(anchor){
  clearTimeout(GAME_ACTIVITY.closeTimer);
  if(GAME_ACTIVITY.anchor&&GAME_ACTIVITY.anchor!==anchor)GAME_ACTIVITY.anchor.setAttribute('aria-expanded','false');
  if(!GAME_ACTIVITY.panel){
    const p=document.createElement('section');p.id='game-activity-popover';p.className='activity-popover';p.setAttribute('role','dialog');p.setAttribute('aria-label',activityText('Активность хост-бота','Host-bot activity'));
    p.onpointerenter=()=>clearTimeout(GAME_ACTIVITY.closeTimer);p.onpointerleave=gameActivityScheduleClose;p.onfocusout=gameActivityScheduleClose;document.body.append(p);GAME_ACTIVITY.panel=p;
  }GAME_ACTIVITY.anchor=anchor;anchor.setAttribute('aria-expanded','true');GAME_ACTIVITY.panel.hidden=false;gameActivityRenderPanel();
}
function gameActivityDraw(){
  const v=gameActivityContent();document.querySelectorAll('[data-game-activity]').forEach(el=>{
    if(el.innerHTML!==v.html)el.innerHTML=v.html;el.classList.toggle('is-current',v.fresh);el.setAttribute('aria-label',v.count+' '+v.caption+' · '+v.title);
    el.onpointerenter=e=>{if(e.pointerType!=='touch')gameActivityOpen(el);};el.onpointerleave=gameActivityScheduleClose;el.onfocus=()=>{if(!GAME_ACTIVITY.suppressFocus)gameActivityOpen(el);};el.onblur=gameActivityScheduleClose;
    el.onclick=e=>{if(GAME_ACTIVITY.anchor===el&&GAME_ACTIVITY.pinned){gameActivityClose();return;}GAME_ACTIVITY.pinned=true;gameActivityOpen(el);if(e.detail===0)GAME_ACTIVITY.panel.querySelector('[data-activity-close]').focus();};
  });gameActivityRenderPanel();
}
async function gameActivityRefresh(){
  if(GAME_ACTIVITY.loading||document.hidden)return;GAME_ACTIVITY.loading=true;
  try{const response=await fetch('/v1/activity',{cache:'no-cache'});if(!response.ok)throw Error('activity_unavailable');
    const data=await response.json(),age=Date.now()-Date.parse(data.updated_at);
    if(!activityCount(data.players)||!Number.isFinite(age)||age< -30000||age>90000)throw Error('invalid_activity');
    GAME_ACTIVITY.players=data.players;GAME_ACTIVITY.data=data;GAME_ACTIVITY.checked=Date.parse(data.updated_at);
  }catch{GAME_ACTIVITY.players=null;GAME_ACTIVITY.data=null;}finally{GAME_ACTIVITY.loading=false;gameActivityDraw();}
}
function gameActivitySync(){
  gameActivityDraw();if(GAME_ACTIVITY.started)return;GAME_ACTIVITY.started=true;gameActivityRefresh();setInterval(gameActivityRefresh,30000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){gameActivityDraw();gameActivityRefresh();}});
  document.addEventListener('pointerdown',e=>{if(GAME_ACTIVITY.anchor&&!e.target.closest('[data-game-activity]')&&!GAME_ACTIVITY.panel?.contains(e.target))gameActivityClose();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&GAME_ACTIVITY.anchor){e.preventDefault();gameActivityClose(true);}});
  window.addEventListener('resize',gameActivityPosition);window.addEventListener('scroll',gameActivityPosition,true);
}
