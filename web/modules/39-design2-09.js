const GAME_ACTIVITY = {period:7,day:null,players:null,checked:0,loading:false,started:false,data:null,panel:null,anchor:null,phone:false,pinned:false,closeTimer:null,suppressFocus:false};
const ACTIVITY_LABELS = {
  ru:['в игре','Игроки в матчах, ожидающих результата','Данные временно недоступны'],
  en:['in game','Players in matches awaiting results','Data temporarily unavailable'],
  uk:['у грі','Гравці в матчах, що очікують результату','Дані тимчасово недоступні'],
  de:['im Spiel','Spieler in Spielen mit ausstehendem Ergebnis','Daten vorübergehend nicht verfügbar'],
  fr:['en jeu','Joueurs dans les matchs en attente de résultat','Données temporairement indisponibles'],
  pl:['w grze','Gracze w meczach oczekujących na wynik','Dane chwilowo niedostępne'],
  'pt-BR':['em jogo','Jogadores em partidas aguardando resultado','Dados temporariamente indisponíveis'],
  sr:['у игри','Играчи у утакмицама које чекају резултат','Подаци тренутно нису доступни'],
  ko:['게임 중','결과를 기다리는 경기의 플레이어','데이터를 일시적으로 사용할 수 없습니다'],
  zh:['游戏中','等待比赛结果的玩家','数据暂时不可用']
};
const activityPulse='<i aria-hidden="true"><svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 11H6l3.5-9 5 16 3.5-9h4.5"></path></svg></i>';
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
    html:`${activityPulse}<b>${count}</b><small>${esc(caption)}</small>`};
}
function gameActivityHtml(){
  const v=gameActivityContent();
  return `<button type="button" class="game-activity${v.fresh?' is-current':''}" data-game-activity aria-haspopup="dialog" aria-expanded="false" aria-controls="game-activity-popover" aria-label="${esc(v.count+' '+v.caption+' · '+v.title)}">${v.html}</button>`;
}
// A 30-day view compares each day with the day 30 days earlier. The day
// boundaries are set by the server, independently of the visitor's time zone.
function activityHistory(period=GAME_ACTIVITY.period) {
  const h=GAME_ACTIVITY.data?.history;
  const valid=d=>d && /^\d{4}-\d{2}-\d{2}$/.test(d.date) && Number.isFinite(Date.parse(d.date)) && activityCount(d.games);
  if(!h || ![7,14,30].includes(period))return null;
  const series=h.series;
  if(Array.isArray(series) && series.length===60 && series.every((d,i)=>valid(d) &&
      (!i || Date.parse(d.date)-Date.parse(series[i-1].date)===86400000))){
    const days=series.slice(-period),previous=series.slice(-2*period,-period);
    const sum=rows=>rows.reduce((n,row)=>n+row.games,0);
    return {period,days,previous,total:sum(days),prior:sum(previous),today:days.at(-1).games,yesterday:days.at(-2).games};
  }
  // Old snapshots can still be in cache during a rollout.
  if(Array.isArray(h.days)&&h.days.length===7&&h.days.every(valid)&&['today','yesterday','week'].every(k=>activityCount(h[k])))
    return {period:7,days:h.days,previous:[],total:h.week,prior:null,today:h.today,yesterday:h.yesterday};
  return null;
}
const activityFormats=new Map();
function activityDate(day,options){
  const locale=loc(),key=locale+JSON.stringify(options);
  if(!activityFormats.has(key))activityFormats.set(key,new Intl.DateTimeFormat(locale,{...options,timeZone:'Europe/Moscow'}));
  return activityFormats.get(key).format(new Date(day.date+'T12:00:00Z')).replace(/\.$/,'');
}
function activityPeriodLabel(n){
  return activityText(`за ${n} дней`,'last {n} days').replace('{n}',n);
}
function activityComparison(value,prior) {
  if(!activityCount(prior)||!prior)return '';
  const percent=Math.round((value-prior)*100/prior);
  if(!percent)return '';
  return `<span class="activity-delta${percent<0?' is-down':''}">${percent<0?'▼':'▲'} ${Math.abs(percent)}%</span>`;
}
function activityChart(h){
  if(!h)return `<div class="activity-chart-empty">${activityText('Статистика временно недоступна','Statistics temporarily unavailable')}</div>`;
  const {days,previous,period:n}=h;
  const peak=Math.max(1,...days.concat(previous).map(d=>d.games));
  const step=292/(n-1),x=i=>+(6+i*step).toFixed(2),y=d=>+(61-51*d.games/peak).toFixed(2);
  const pts=rows=>rows.map((d,i)=>x(i)+','+y(d));
  const line=pts(days),label=activityText('Начавшиеся игры по дням, МСК. Пунктиром показан предыдущий период.','Game starts by day, Moscow time. Dashed line shows the previous period.');
  return `<div class="activity-chart"><svg viewBox="0 0 304 83" preserveAspectRatio="none" role="group" aria-label="${esc(label)}">
    <path class="activity-chart-area" d="M${line.join(' L')} L298,61 L6,61 Z"/>
    ${previous.length?`<polyline class="activity-chart-line is-previous" points="${pts(previous).join(' ')}"/>`:''}
    <polyline class="activity-chart-line" points="${line.slice(0,-1).join(' ')}"/>
    <polyline class="activity-chart-line is-today" points="${line.slice(-2).join(' ')}"/>
    ${days.map((d,i)=>{
      const cx=x(i),cy=y(d),last=i===n-1,showTick=n===7 || last || (n===14?i%2===1:i%7===1);
      const tick=n===7?activityDate(d,{weekday:'short'}):String(+d.date.slice(-2));
      const left=i?cx-step/2:0,right=last?304:cx+step/2;
      const desc=activityDate(d,{weekday:'short',day:'numeric',month:'long'})+': '+d.games;
      return `<g tabindex="${last?0:-1}" role="button" class="activity-point${last?' is-today':''}" data-activity-point="${i}" data-activity-focus="day-${i}" aria-label="${esc(desc)}">
        <line x1="${cx}" x2="${cx}" y1="${cy}" y2="62"/>
        <circle class="activity-point-dot" cx="${cx}" cy="${cy}" r="${last?3.5:n===7?3:n===14?2.6:1.9}"/>
        ${showTick?`<text class="activity-tick" x="${cx}" y="77">${esc(tick[0].toLocaleUpperCase()+tick.slice(1))}</text>`:''}
        ${n>7?`<text class="activity-date" x="${Math.max(28,Math.min(cx,276))}" y="77">${esc(activityDate(d,{day:'numeric',month:'short'}))}</text>`:''}
        <rect x="${left}" y="0" width="${right-left}" height="83" fill="transparent"/>
      </g>`;
    }).join('')}
  </svg></div>`;
}
function activityReadout(v,h,index){
  const day=h?.days[index];
  if(day){
    const games=activityText(activityNoun(day.games,['игра','игры','игр']),day.games===1?'game':'games');
    const people=activityCount(day.players)?day.players:'—',prior=h.previous[index]?.games;
    const when=activityText(({7:'неделю назад',14:'2 недели назад',30:'30 дней назад'})[h.period],'{n}d ago').replace('{n}',h.period);
    const mean=Number.isFinite(day.avg_minutes)&&day.avg_minutes>0?Math.max(1,Math.round(day.avg_minutes)):null;
    const date=activityDate(day,{weekday:'short',day:'numeric',month:'short'});
    return `<div class="activity-current"><div><strong>${day.games}</strong><span>${games} · ${esc(date)}</span></div>
      <div><strong>${people}</strong><span>${activityText(activityNoun(people,['игрок','игрока','игроков']),people===1?'player':'players')}</span></div></div>
      <div class="activity-info"><span>${activityComparison(day.games,prior)}${when} ${prior??'—'}</span><span>${mean?activityText(`игра ~${mean} мин`,'~{n} min/game').replace('{n}',mean):activityText('Нет длительности','No duration')}</span></div>`;
  }
  const players=v.fresh?GAME_ACTIVITY.players:'—',count=GAME_ACTIVITY.data?.matches;
  const games=v.fresh&&activityCount(count)?count:'—',wait=v.lobby;
  const waiting=wait===null?activityText('Лобби: нет свежих данных','Lobby: no recent data'):
    activityText(`${wait} ${activityNoun(wait,['ждёт','ждут','ждут'])} в лобби`,'{n} waiting in lobby').replace('{n}',wait);
  return `<div class="activity-current"><div><strong>${players}</strong><span>${activityText(activityNoun(players,['игрок в игре','игрока в игре','игроков в игре']),players===1?'player in game':'players in game')}</span></div>
    <div><strong>${games}</strong><span>${activityText(activityNoun(games,['игра идёт','игры идут','игр идёт']),games===1?'game running':'games running')}</span></div></div>
    <div class="activity-info"><span>${esc(waiting)}</span></div>`;
}
function activityDurationParts(days){
  const keys=['long','medium','short'];
  if(!days?.length||!days.every(d=>keys.every(k=>activityCount(d[k]))))return null;
  const values=keys.map(k=>days.reduce((s,d)=>s+d[k],0)),total=values.reduce((s,v)=>s+v,0);
  if(!total)return null;
  // Allocate the remaining percentage points to the largest remainders.
  const percentages=values.map(v=>Math.floor(100*v/total));
  const order=[0,1,2].sort((a,b)=>(100*values[b]%total)-(100*values[a]%total));
  const rest=100-percentages.reduce((s,v)=>s+v,0);
  for(let i=0;i<rest;i++)percentages[order[i]]++;
  return {values,total,percentages};
}
function activityDurations(h,index){
  const day=h?.days[index],stats=activityDurationParts(day?[day]:h?.days);
  const text=day?activityDate(day,{weekday:'short',day:'numeric',month:'short'}):activityPeriodLabel(h?.period||7);
  const labels=[activityText('Долгие, 45+ мин','Long, 45+ min'),activityText('Средние, 30–45 мин','Medium, 30–45 min'),activityText('Быстрые, до 30 мин','Short, under 30 min')];
  const note=activityText('Только подтверждённые матчи с известной длительностью','Only confirmed matches with known durations');
  return `<div class="activity-duration-title" title="${esc(note)}">${activityText('Длина игр','Game length')} · ${esc(text)}</div>
    <div aria-hidden="true" class="activity-strip">${stats?stats.values.map((n,i)=>n?`<i class="activity-kind-${i}" style="flex-grow:${n}"></i>`:'').join(''):''}</div>
    ${stats?labels.map((label,i)=>`<div class="activity-length activity-kind-${i}"><i></i><span>${label}</span><b>${stats.values[i]}</b><span>${stats.percentages[i]}%</span></div>`).join(''):
      `<div class="activity-length-empty">${activityText('Пока нет игр с известной длительностью','No games with a known duration yet')}</div>`}`;
}
function gameActivityPanelContent(){
  const v=gameActivityContent(),h=v.fresh?activityHistory():null,{bots,lobby}=v,n=h?.period||7;
  const versions=new Set(bots?.map(b=>activityVersion(b.title)).filter(Boolean));
  const version=bots?(versions.size===1?[...versions][0]:null):v.fresh&&lobby!==null?activityVersion(GAME_ACTIVITY.data?.map_title):null;
  const hosts=bots?`<div class="activity-bots">${bots.map(b=>{
    const ver=versions.size>1?activityVersion(b.title):null;
    return `<span><b>${b.name}</b> · ${b.count??esc(activityText('Нет данных','No data'))}${ver?' · v'+esc(ver):''}</span>`;
  }).join('')}</div>`:'';
  const tabs=[7,14,30].map(period=>`<button type="button" data-activity-period="${period}" data-activity-focus="period-${period}"
    aria-label="${esc(activityPeriodLabel(period))}" aria-pressed="${n===period}"${period>7&&!h?.previous.length?' disabled':''}>${period}${activityText('д','d')}</button>`).join('');
  const totals=[[h?.today,activityText(activityNoun(h?.today,['игра сегодня','игры сегодня','игр сегодня']),h?.today===1?'game today':'games today')],[h?.yesterday,activityText('вчера','yesterday')],[h?.total,activityPeriodLabel(n)]];
  return `<div class="activity-live">
    <div class="activity-popover-head"><div class="activity-tabs" role="group" aria-label="${activityText('Период','Period')}">${tabs}</div>
      <button type="button" class="activity-online" data-activity-close data-activity-focus="close" aria-label="${esc(v.count+' '+v.caption+' · '+activityText('Закрыть статистику','Close statistics'))}">${activityPulse}${v.count} ${esc(v.caption)}</button></div>
    <div class="activity-readout" aria-live="polite">${activityReadout(v,h,-1)}</div>${activityChart(h)}
  </div>
  <div class="activity-summary">
    <div class="activity-map"><strong>SURVIVAL CHAOS REBORN</strong>${version?`<span>v${esc(version)}</span>`:''}</div>
    <div class="activity-totals">${totals.map(([value,label],i)=>`<div><div><strong>${value??'—'}</strong>${i===2?activityComparison(value,h?.prior):''}</div><span>${label}</span></div>`).join('')}</div>
    <div class="activity-durations">${activityDurations(h,-1)}</div>
    ${hosts}
    <button type="button" class="activity-hosts-link" data-activity-focus="hosts">${activityText('Хост-боты','Host bots')} <span aria-hidden="true">↗</span></button>
    <a class="activity-map-link" href="${href('map')}" data-activity-focus="map">${activityText('Карта на W3Battle','Map on W3Battle')} <span aria-hidden="true">→</span></a>
  </div>`;
}

// The counter is drawn anew with the header or the phone's menu, and its open window closed by itself then: it goes over to
// the counter that has come in the place of its own.
function gameActivityAnchor(){
  const a=GAME_ACTIVITY;
  if(!a.anchor||a.anchor.isConnected)return a.anchor;
  const next=[...document.querySelectorAll('[data-game-activity]')].find(el=>!!el.closest('#mobile-navigation')===a.phone&&el.getClientRects().length);
  if(!next){gameActivityClose();return null;}
  next.setAttribute('aria-expanded','true');
  return a.anchor=next;
}
function gameActivityPosition(){
  const {panel}=GAME_ACTIVITY;if(!panel||panel.hidden)return;
  const anchor=gameActivityAnchor();if(!anchor)return;
  const r=anchor.getBoundingClientRect(),gap=8,w=panel.offsetWidth,h=panel.offsetHeight;
  const left=Math.max(gap,Math.min(innerWidth-w-gap,r.right-w));
  const top=r.bottom+h+gap<=innerHeight?r.bottom+gap:Math.max(gap,r.top-h-gap);
  panel.style.left=left+'px';panel.style.top=Math.min(top,Math.max(gap,innerHeight-h-gap))+'px';
}
function activityCountUp(panel,from=[]){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const items=Array.from(panel.querySelectorAll('strong'),(el,i)=>({el,target:Number(el.textContent),start:from[i]||0}))
    .filter(({target,start})=>Number.isSafeInteger(target)&&target!==start);
  if(!items.length)return;
  const began=performance.now(),ms=from.length?220:480;
  function tick(now){
    const t=Math.max(0,Math.min(1,(now-began)/ms)),ease=1-(1-t)**3;
    if(!panel.isConnected||panel.hidden||!items[0].el.isConnected)return;
    for(const {el,target,start} of items)el.textContent=String(Math.round(start+(target-start)*ease));
    if(t<1)requestAnimationFrame(tick);
  }
  tick(began);
}
function bindActivityChart(panel,h){
  const graph=panel.querySelector('.activity-chart');
  if(!graph||!h)return;
  const points=[...graph.querySelectorAll('[data-activity-point]')],readout=panel.querySelector('.activity-readout');
  const duration=panel.querySelector('.activity-durations');
  let chosen=-1,keyboard=false;
  function show(index,animate=true){
    if(chosen===index)return;
    points[chosen]?.classList.remove('is-picked');
    chosen=index;
    GAME_ACTIVITY.day=h.days[index]?.date;
    points[index]?.classList.add('is-picked');
    graph.classList.toggle('has-picked',index>=0);
    const from=[...readout.querySelectorAll('strong')].map(el=>Number(el.textContent));
    readout.innerHTML=activityReadout(gameActivityContent(),h,index);
    duration.innerHTML=activityDurations(h,index);
    if(animate)activityCountUp(readout,from);
  }
  const index=h.days.findIndex(day=>day.date===GAME_ACTIVITY.day);
  if(index<0)GAME_ACTIVITY.day=null;
  show(index,false);
  const moveFocus=i=>{
    points.forEach((p,j)=>p.tabIndex=i===j?0:-1);
    points[i].focus({preventScroll:true});
  };
  points.forEach((point,i)=>{
    point.onpointerenter=e=>{if(e.pointerType!=='touch'){keyboard=false;show(i);}};
    point.onfocus=()=>{keyboard=point.matches(':focus-visible');show(i);};
    point.onkeydown=e=>{
      keyboard=true;
      const next={ArrowLeft:Math.max(i-1,0),ArrowRight:Math.min(i+1,points.length-1),Home:0,End:points.length-1};
      if(Object.hasOwn(next,e.key)){e.preventDefault();moveFocus(next[e.key]);}
      if(e.key===' '||e.key==='Enter'){e.preventDefault();show(chosen===i?-1:i);}
    };
  });
  graph.onfocusout=e=>{if(!graph.contains(e.relatedTarget)){keyboard=false;show(-1);}};
  graph.onpointerleave=e=>{if(e.pointerType!=='touch'&&!keyboard)show(-1);};
  function finger(e){
    if(e.pointerType!=='touch')return;
    const r=graph.getBoundingClientRect();
    const i=Math.round(((e.clientX-r.left)*304/r.width-6)*(points.length-1)/292);
    keyboard=false;show(Math.min(points.length-1,Math.max(0,i)));
  }
  graph.onpointerdown=finger;
  graph.onpointermove=finger;
  panel.onpointerdown=e=>{if(!graph.contains(e.target))show(-1);};
}
function gameActivityRenderPanel(){
  const p=GAME_ACTIVITY.panel;if(!p||p.hidden)return;
  p.setAttribute('aria-label',activityText('Активность хост-ботов','Host bot activity'));
  const html=gameActivityPanelContent();
  if(p.activityMarkup!==html || p.activityData!==GAME_ACTIVITY.data){
    const key=p.contains(document.activeElement)?document.activeElement.dataset.activityFocus:null;
    const opening=!p.activityMarkup,oldPeriod=p.querySelector('[aria-pressed="true"]')?.dataset.activityPeriod;
    const scroll=p.scrollTop;
    p.innerHTML=html;p.activityMarkup=html;p.activityData=GAME_ACTIVITY.data;
    p.querySelector('[data-activity-close]').onclick=()=>gameActivityClose(true);
    p.querySelector('.activity-map-link').onclick=()=>gameActivityClose();
    p.querySelector('.activity-hosts-link').onclick=()=>{gameActivityClose();mobileMenuClose(false);openHostPanel();};
    p.querySelectorAll('[data-activity-period]').forEach(button=>button.onclick=()=>{
      const period=Number(button.dataset.activityPeriod);
      if(![7,14,30].includes(period))return;
      GAME_ACTIVITY.period=period;GAME_ACTIVITY.day=null;
      gameActivityRenderPanel();
    });
    p.onpointerdown=null;
    bindActivityChart(p,activityHistory());
    if(opening||oldPeriod!==String(GAME_ACTIVITY.period)){
      if(!GAME_ACTIVITY.day)activityCountUp(p.querySelector('.activity-readout'));
      activityCountUp(p.querySelector('.activity-totals'));
    }
    if(key)p.querySelector(`[data-activity-focus="${key}"]`)?.focus({preventScroll:true});
    p.scrollTop=opening?0:scroll;
  }
  gameActivityPosition();
}

function gameActivityClose(restore=false){
  clearTimeout(GAME_ACTIVITY.closeTimer);const anchor=GAME_ACTIVITY.anchor;
  GAME_ACTIVITY.day=null;if(GAME_ACTIVITY.panel){GAME_ACTIVITY.panel.hidden=true;GAME_ACTIVITY.panel.activityMarkup=null;}anchor?.setAttribute('aria-expanded','false');GAME_ACTIVITY.anchor=null;GAME_ACTIVITY.pinned=false;
  if(restore&&anchor?.isConnected){GAME_ACTIVITY.suppressFocus=true;anchor.focus();GAME_ACTIVITY.suppressFocus=false;}
}
function gameActivityScheduleClose(){
  clearTimeout(GAME_ACTIVITY.closeTimer);if(!GAME_ACTIVITY.pinned)GAME_ACTIVITY.closeTimer=setTimeout(()=>{
    if(!GAME_ACTIVITY.panel?.contains(document.activeElement)&&document.activeElement!==GAME_ACTIVITY.anchor)gameActivityClose();
  },180);
}
function gameActivityOpen(anchor){
  if(HOST_PANEL.visible)closeHostPanel();
  clearTimeout(GAME_ACTIVITY.closeTimer);
  if(GAME_ACTIVITY.anchor&&GAME_ACTIVITY.anchor!==anchor)GAME_ACTIVITY.anchor.setAttribute('aria-expanded','false');
  if(!GAME_ACTIVITY.panel){
    const p=document.createElement('section');p.id='game-activity-popover';p.className='activity-popover';p.setAttribute('role','dialog');p.setAttribute('aria-label',activityText('Активность хост-бота','Host-bot activity'));
    p.onpointerenter=()=>clearTimeout(GAME_ACTIVITY.closeTimer);p.onpointerleave=gameActivityScheduleClose;p.onfocusout=gameActivityScheduleClose;document.body.append(p);GAME_ACTIVITY.panel=p;
  }
  // The phone's menu switches off all that stands beside it, and this window too from the second time on.
  GAME_ACTIVITY.panel.inert=false;
  GAME_ACTIVITY.anchor=anchor;GAME_ACTIVITY.phone=!!anchor.closest('#mobile-navigation');anchor.setAttribute('aria-expanded','true');GAME_ACTIVITY.panel.hidden=false;gameActivityRenderPanel();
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
// `focused`: the counter had the focus before it was drawn anew.
function gameActivitySync(focused){
  gameActivityDraw();
  // The new design puts the counter where it belongs only after this (web/new-design/design.js).
  if(GAME_ACTIVITY.anchor)requestAnimationFrame(()=>{
    gameActivityPosition();
    if(!focused||!GAME_ACTIVITY.anchor||document.activeElement!==document.body)return;
    GAME_ACTIVITY.suppressFocus=true;GAME_ACTIVITY.anchor.focus({preventScroll:true});GAME_ACTIVITY.suppressFocus=false;
  });
  if(GAME_ACTIVITY.started)return;GAME_ACTIVITY.started=true;gameActivityRefresh();setInterval(gameActivityRefresh,30000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){gameActivityDraw();gameActivityRefresh();}});
  document.addEventListener('pointerdown',e=>{if(GAME_ACTIVITY.anchor&&!e.target.closest('[data-game-activity]')&&!GAME_ACTIVITY.panel?.contains(e.target))gameActivityClose();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&GAME_ACTIVITY.anchor){e.preventDefault();gameActivityClose(true);}});
  window.addEventListener('resize',gameActivityPosition);window.addEventListener('scroll',gameActivityPosition,true);
}
