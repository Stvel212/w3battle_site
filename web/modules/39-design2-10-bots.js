// Public EU hosts. Visibility and the last host report are separate signals.
const HOST_PANEL={root:null,visible:false,data:null,timer:0,expiry:0,request:null,offset:0};
const hostNow=()=>Date.now()+HOST_PANEL.offset;
const botText=(ru,en)=>uiText(ru,en);
const hostSvg=paths=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const hostCloseIcon=hostSvg('<path d="M5 5l14 14M5 19 19 5"/>');
const hostCopyIcon=hostSvg('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>');

// Faceted W and two distinct helms, drawn at icon size for the host controls.
const hostMark=`<svg class="host-mark" viewBox="0 0 80 60" fill="none" aria-hidden="true">
  <path fill="#f3f4f8" d="M0 5 24 11 19 15 30 39 40 14 50 39 61 15 56 11 80 5 55 54 46 58 40 42 34 58 25 54Z"/>
  <path fill="#9ea2b1" d="M0 5 25 54 30 39 11 13ZM80 5 55 54 50 39 69 13Z"/>
  <path fill="#fff" d="M0 5 24 11 19 15 11 13ZM80 5 56 11 61 15 69 13Z"/>
  <path fill="#fc3628" d="m25 54 15-40 15 40-9 4-6-16-6 16Z"/>
  <path fill="#a70a11" d="M40 14v28l6 16 9-4Z"/>
  <path fill="#ff8f7e" d="M40 14 25 54l5-3Z"/>
  <path fill="#ff4132" d="M26 4 40 0l14 4-6 4-8-2-8 2Z"/>
  <path fill="#ff6452" d="M22 18l7-1 4 4-3 8ZM58 18l-7-1-4 4 3 8Z"/>
</svg>`;
function hostHelm(index){
  const high=index===2;
  return `<svg class="host-helm" viewBox="0 0 44 48" aria-hidden="true">
    ${high?`<path fill="#b53222" d="M6 22 1 4l9 10L22 7l12 7 9-10-5 18Z"/>
      <path fill="#ffb430" d="M1 4 11 15l11-9 11 9L43 4l-3 12-10 4-8-5-8 5-10-4Z"/>
      <path fill="#ffe1a0" d="M22 0 29 11l-7 7-7-7Zm-21 4 3 12 4-3Zm42 0-3 12-4-3Z"/>`:
    `<path fill="#a7abb9" d="M5 24 9 10l13-6 13 6 4 14Z"/>
      <path fill="#f0f3ff" d="M5 24 9 10l13-6-8 12Z"/>
      <path fill="#eb392b" d="M13 8 22 0l9 8-9 15Z"/>
      <path fill="#ff8976" d="M13 8 22 0v23Z"/>`}
    <path fill="#121217" d="m6 22 16-9 16 9-3 14-13 11-13-11Z"/>
    <path fill="${high?'#ffbf57':'#d9deef'}" d="M3 23 22 12l19 11-4 3-12-4-3 19-3-19-12 4Zm5 6 9 5 3 12-11-9Zm28 0-9 5-3 12 11-9Z"/>
    <path fill="${high?'#bd5825':'#81869b'}" d="m22 12 19 11-4 3-12-4-3 19Zm14 17-9 5-3 12 11-9Z"/>
    <path fill="#ff4637" d="m9 26 9-1v5Zm26 0-9-1v5Z"/>
  </svg>`;
}

function hostPanelMarkup(){
  const title=botText('Хост-боты','Host bots'),close=botText('Закрыть','Close');
  const arrow=hostSvg('<path d="m6 15 6-6 6 6"/>');
  return `<button type="button" class="host-trigger" aria-controls="host-list" aria-haspopup="dialog" aria-expanded="false">
    ${hostMark}<span>${esc(title)}</span><i>${arrow}${hostCloseIcon}</i></button>
    <section id="host-list" role="dialog" aria-labelledby="host-heading" hidden>
      <button type="button" class="host-dismiss" aria-label="${esc(close)}">${hostCloseIcon}</button>
      <div class="host-intro">
        ${hostMark}<div>
        <h2 id="host-heading">${esc(botText('Статус ботов','Bot status'))}</h2>
        <p>Survival Chaos Reborn <span>·</span> EU</p></div>
      </div>
      <div class="host-cards"></div>
      <div class="host-check"><span role="status"></span>
        <button type="button" data-host-refresh aria-label="${esc(botText('Обновить','Refresh'))}">${hostSvg('<path d="M20 5v6h-6M4 19v-6h6M5 8a8 8 0 0 1 15 3M4 13a8 8 0 0 0 15 3"/>')}</button>
      </div>
      <div class="host-links">
        <a class="host-guide" href="${href('guide')}">${esc(botText('Как начать играть','How to play'))}${hostSvg('<path d="m9 6 6 6-6 6"/>')}</a>
        <a class="host-map" href="${href('map')}">${hostSvg('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>')}${esc(botText('Карта и обновления','Map and updates'))}</a>
      </div>
    </section>`;
}
function hostState(row,listed,fresh,loading,fromHost){
  if(loading)return ['wait',botText('Проверяем…','Checking…')];
  if(fresh&&row.state==='countdown'&&(!fromHost||listed))return ['full',botText('Старт игры','Starting')];
  if(listed&&row.players===4)return ['full',botText('Лобби заполнено','Lobby full')];
  if(listed&&fromHost)return ['live',botText('Лобби у хоста','Hosted lobby')];
  if(listed)return ['live',botText('Лобби открыто','Lobby open')];
  if(!row)return ['wait',botText('Нет данных','No data')];
  if(!fresh)return ['warn',botText('Нет связи','No signal')];
  switch(row.state){
    case 'game': return ['full',botText('В игре','In game')];
    case 'error': return ['warn',botText('Ошибка','Error')];
    case 'stopped': return ['warn',botText('Остановлен','Stopped')];
    case 'transition': return ['wait',botText('Ожидание','Waiting')];
    default: return ['wait',botText('На связи','Connected')];
  }
}
function hostTime(value){
  return new Date(value).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
}
function validRoomName(name,mmr){
  return typeof name==='string'&&name.startsWith('[MMR>'+mmr+']SurvChaos #')&&/^\[MMR>(?:1000|1550)\]SurvChaos #[1-9]\d{0,9}$/.test(name);
}
function publishedRoom(row,mmr){
  return row?.listed===true&&validRoomName(row.lobby_name,mmr);
}
// A fast roster expires independently of the map agent, especially during countdown.
// Never fall back to the longer legacy deadline for a bad or expired fast report.
const hostUtc=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value);
function hostRosterDeadline(row,now,fromHost=false){
  if(fromHost?!row?.host_lobby:!row?.nicknames?.length)return 0;
  if(fromHost||row.roster_until!==undefined){
    if(!['lobby','countdown'].includes(row.state)||!hostUtc(row.roster_until))return 0;
    const until=Date.parse(row.roster_until);
    return until>now&&until<=now+25000?until:0;
  }
  const seen=Date.parse(row.seen_at),until=seen+(row.id==='bot1'?70000:45000);
  return row.state==='lobby'&&seen<=now+5000&&until>now?until:0;
}
function validHostNames(names,players){
  return Array.isArray(names)&&names.length===players&&
    names.every(n=>typeof n==='string'&&/^[\p{L}\p{Nd}_.-]{1,24}$/u.test(n));
}
// A host report never asserts public visibility. Its name, copy button, count
// and roster share one deadline, including an empty room. A count-only
// heartbeat must be explicit, never inferred from an expired roster.
function checkedHostRow(row,now,stamp){
  const mmr=row?.id==='bot1'?1000:row?.id==='bot2'?1550:0;
  const seen=Date.parse(row?.seen_at),players=row?.players;
  const current=mmr&&row.mmr===mmr&&row.region==='EU'&&hostUtc(row.seen_at)&&
    seen<=now+5000&&now-seen<120000&&['lobby','countdown'].includes(row.state)&&
    activityCount(players)&&players<=4;
  const until=current&&hostRosterDeadline(row,now,true);
  const valid=until&&until>stamp&&until<=stamp+25000&&validRoomName(row.host_lobby,mmr)&&
    Number(row.host_lobby.split('#')[1])<=(mmr===1550?4293967295:4294967295)&&
    (players?validHostNames(row.nicknames,players):row.state==='lobby'&&row.nicknames===null);
  const countOnly=current&&row.host_lobby===null&&row.roster_until===undefined&&row.nicknames==null;
  return {...row,listed:null,lobby_name:null,host_lobby:valid?row.host_lobby:null,
    players:valid||countOnly?players:null,nicknames:valid?row.nicknames:null,
    roster_until:valid?row.roster_until:undefined};
}
function hostCard(index,row,loading,now,fromHost){
  const mmr=index===1?1000:1550;
  const seen=Date.parse(row?.seen_at),age=now-seen,fresh=age>=-5000&&age<120000;
  const name=fromHost?row?.host_lobby:row?.lobby_name;
  const listed=fromHost?!!name:publishedRoom(row,mmr);
  const [tone,status]=hostState(row,listed,fresh,loading,fromHost);
  const players=(listed||fresh&&['lobby','countdown'].includes(row.state))&&activityCount(row.players)&&row.players<=4?row.players:null;
  const names=listed&&players&&hostRosterDeadline(row,now,fromHost)&&validHostNames(row.nicknames,players)?row.nicknames:[];
  const pending=listed&&players>0&&row.state==='lobby'&&!names.length;
  const version=fresh&&activityVersion(row.map_title);
  const nick=typeof row?.nickname==='string'?row.nickname.split('#')[0].slice(0,32):'—';
  const unavailable=loading?'…':!row?'—':row.listed===false?botText('Нет в списке EU','Not listed in EU'):
    botText('Лобби не подтверждено','Lobby unconfirmed');
  return `<article class="host-row" data-tone="${tone}">
    <div class="host-top">
      ${hostHelm(index)}<div><small>BOT${index} <span>·</span> ${mmr}+ MMR</small><h3>${esc(nick)}</h3></div>
      <div class="host-detail"><span class="host-badge">${esc(status)}</span>
        <span class="host-seen${fresh?' is-fresh':''}"></span></div>
    </div>
    <div class="host-room">${listed?`<span>${esc(name)}</span>
        <button type="button" data-host-copy="${esc(name)}" aria-label="${esc(botText('Скопировать название лобби','Copy lobby name'))} BOT${index}">${hostCopyIcon}</button>`:`<span class="host-unlisted">${esc(unavailable)}</span>`}</div>
    <div class="host-meta">
      <span class="host-players" title="${esc(botText('Игроки в лобби','Players in lobby'))}">${hostSvg('<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-1a7 6 0 0 1 14 0v1m0-16c4 1 4 6 0 7m2 3q4 1 4 6"/>')}${players===null?'—':players+' / 4'}</span>
      ${names.length?`<span class="host-roster">${names.map(n=>`<bdi>${esc(n)}</bdi>`).join('')}</span>`:''}
      ${pending?`<span class="host-pending">${esc(botText('Уточняем состав…','Checking…'))}</span>`:''}
      <span class="host-version">${version?'v'+esc(version):'—'}</span>
    </div>
  </article>`;
}

function hostSnapshot(data,now){
  const stamp=Date.parse(data?.updated_at),age=now-stamp;
  if(!(age>=-30000&&age<60000&&Array.isArray(data?.bots)))return null;
  if(data.source==='host'&&!hostUtc(data.updated_at))return null;
  return {...data,bots:data.bots.map(row=>{
    if(data.source==='host')return checkedHostRow(row,now,stamp);
    if(data.directory!=='ok')return {...row,listed:null,lobby_name:null,nicknames:null};
    return row?.nicknames&&!hostRosterDeadline(row,now)?{...row,nicknames:null}:row;
  })};
}
function hostSignal(row,now){
  const age=now-Date.parse(row?.seen_at);
  const [unit,scale]=age<120000?['second',1000]:age<3600000?['minute',60000]:age<86400000?['hour',3600000]:['day',86400000];
  const p=HOST_PANEL,locale=loc();
  if(p.locale!==locale||!p.relative){
    p.locale=locale;p.relative=new Intl.RelativeTimeFormat(locale,{style:'short'});
  }
  const signal=Number.isFinite(age)&&age>=-5000?p.relative.format(-Math.max(1,Math.floor(age/scale)),unit):'—';
  return botText('Связь','Signal')+' · '+signal;
}
function drawHostPanel(){
  const p=HOST_PANEL,now=hostNow(),data=hostSnapshot(p.data,now),loading=!!p.request&&!data;
  const fromHost=data?.source==='host';
  clearTimeout(p.expiry);
  if(data){
    // Drop the room even if the next poll is still in flight.
    const expiry=data.bots.map(b=>{
      const end=hostRosterDeadline(b,now,fromHost);
      return (fromHost&&b.players!==null?Math.min(end||Infinity,Date.parse(b.seen_at)+120000,Date.parse(data.updated_at)+60000):end)-now;
    }).filter(ms=>ms>0);
    if(expiry.length)p.expiry=setTimeout(()=>{if(p.visible)drawHostPanel();},Math.min(...expiry));
  }
  const list=$('.host-cards',p.root),active=list.contains(document.activeElement)?document.activeElement.dataset.hostCopy:null;
  const rows=[1,2].map(n=>data?.bots.find(b=>b?.id==='bot'+n));
  const html=rows.map((row,i)=>hostCard(i+1,row,loading,now,fromHost)).join('');
  if(html!==p.html){
    list.innerHTML=html;p.html=html;
    if(active) ([...list.querySelectorAll('button')].find(el=>el.dataset.hostCopy===active)||$('.host-dismiss',p.root)).focus({preventScroll:true});
  }
  // Keep the copy buttons, focus and selected text intact when only the clock advances.
  list.querySelectorAll('.host-seen').forEach((el,i)=>{
    const text=hostSignal(rows[i],now);
    if(el.textContent!==text)el.textContent=text;
  });
  $('[data-host-refresh]',p.root).setAttribute('aria-disabled',String(!!p.request));
  const msg=loading?botText('Проверяем…','Checking…'):!data?botText('Не удалось обновить','Refresh failed'):
    fromHost?botText('Данные хостов','Host data')+' · '+hostTime(data.updated_at):
    data.directory==='ok'?'WC3Stats · '+hostTime(data.updated_at):botText('Список EU недоступен','EU list unavailable');
  const label=$('.host-check span',p.root);
  if(label.textContent!==msg)label.textContent=msg;
}
async function refreshHostPanel(automatic=false,retry=false){
  const p=HOST_PANEL;
  if(!p.visible||p.request||document.hidden)return;
  clearTimeout(p.timer);
  const req=p.request=new AbortController(),started=Date.now();
  const timeout=setTimeout(()=>req.abort(),8000);
  if(!automatic||!p.data)drawHostPanel();
  try{
    const response=await getJSON('/v1/bots?source=host',{cache:'no-store',signal:req.signal});
    const received=Date.now(),server=Date.parse(response.headers?.get('Date'));
    const data=await response.json();
    if(p.request===req){
      // The directory timestamp can be cached. Use the response clock instead,
      // rounding HTTP-date up to avoid keeping names past a countdown.
      p.offset=Number.isFinite(server)?server+1000-received:0;
      p.data=hostSnapshot(data,hostNow());
    }
  }catch{if(p.request===req)p.data=null;}
  finally{
    clearTimeout(timeout);
    if(p.request===req){
      p.request=null;drawHostPanel();
      if(p.visible&&!document.hidden){
        const quick=!retry&&(!p.data||p.data.source!=='host'&&p.data.directory!=='ok');
        const delay=quick?1000:Math.max(500,5000-(Date.now()-started));
        p.timer=setTimeout(()=>refreshHostPanel(true,quick),delay);
      }
    }
  }
}
function closeHostPanel(restore=false){
  const p=HOST_PANEL;
  if(!p.visible)return;
  p.visible=false;clearTimeout(p.timer);clearTimeout(p.expiry);p.request?.abort();p.request=null;
  p.data=null;p.html=null;$('.host-cards',p.root).replaceChildren();
  $('#host-list',p.root).hidden=true;
  const trigger=$('.host-trigger',p.root);
  trigger.setAttribute('aria-expanded','false');
  p.root.hidden=!p.pinned;
  if(restore){
    const target=p.pinned?trigger:[...document.querySelectorAll('[data-game-activity]')].find(el=>el.getClientRects().length);
    if(target&&target!==trigger)GAME_ACTIVITY.suppressFocus=true;
    target?.focus({preventScroll:true});GAME_ACTIVITY.suppressFocus=false;
  }
}
function openHostPanel(){
  const p=HOST_PANEL;
  if(!p.root||p.visible)return;
  if(GAME_ACTIVITY.anchor)gameActivityClose();
  p.visible=true;p.root.hidden=false;
  const panel=$('#host-list',p.root);
  $('.host-trigger',p.root).setAttribute('aria-expanded','true');
  panel.hidden=false;panel.scrollTop=0;
  $('.host-dismiss',panel).focus({preventScroll:true});
  refreshHostPanel();
}
async function hostCopy(button){
  const label=$('.host-check span',HOST_PANEL.root);
  const name=button.dataset.hostCopy;
  const data=hostSnapshot(HOST_PANEL.data,hostNow());
  if(!name||!data?.bots.some(b=>data.source==='host'?b.host_lobby===name:
      b?.lobby_name===name&&publishedRoom(b,b.id==='bot1'?1000:b.id==='bot2'?1550:0))){refreshHostPanel();return;}
  try{
    await navigator.clipboard.writeText(name);
    label.textContent=botText('Название скопировано','Lobby name copied');
    button.innerHTML=hostSvg('<path d="m4 12 5 5L20 6"/>');
    setTimeout(()=>{if(button.isConnected)button.innerHTML=hostCopyIcon;},1800);
  }catch{
    if(!button.isConnected)return;
    const range=document.createRange(),selection=window.getSelection();
    range.selectNodeContents(button.previousElementSibling);
    selection?.removeAllRanges();selection?.addRange(range);
    label.textContent=botText('Скопируйте выделенный текст','Copy the selected text');
  }
}
// The open list in another language. The list and its button stay, so it does not come in once more and keeps its scroll:
// only what is in them is written anew. What had the focus gets it back.
function hostPanelAnew(){
  const p=HOST_PANEL,anew=document.createElement('div'),active=document.activeElement;
  const own=['.host-dismiss','[data-host-refresh]','.host-guide','.host-map'].find(name=>active&&active===$(name,p.root));
  const copy=active&&p.root.contains(active)?active.dataset.hostCopy:null;
  anew.innerHTML=hostPanelMarkup();
  for(const name of ['.host-trigger','#host-list'])$(name,p.root).replaceChildren(...$(name,anew).childNodes);
  p.html=null;drawHostPanel();
  const next=own?$(own,p.root):copy?[...p.root.querySelectorAll('[data-host-copy]')].find(el=>el.dataset.hostCopy===copy):null;
  next?.focus({preventScroll:true});
}
// `again`: the page was drawn once more and not gone to, so the list stays as the visitor has it.
function hostPanelRoute(page,again){
  const p=HOST_PANEL;
  if(!again)closeHostPanel();
  if(!p.root){
    const root=p.root=document.createElement('div');
    root.className='host-panel';document.body.append(root);
    root.onclick=e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      if(btn.hasAttribute('data-host-copy'))hostCopy(btn);
      else if(btn.hasAttribute('data-host-refresh'))refreshHostPanel();
      else if(p.visible)closeHostPanel(true);
      else openHostPanel();
    };
    document.addEventListener('keydown',e=>{if(p.visible&&e.key==='Escape'){e.preventDefault();closeHostPanel(true);}});
    document.addEventListener('pointerdown',e=>{if(p.visible&&!root.contains(e.target))closeHostPanel();});
    document.addEventListener('focusin',e=>{if(p.visible&&!root.contains(e.target))closeHostPanel();});
    document.addEventListener('visibilitychange',()=>{
      if(!p.visible)return;
      if(document.hidden){
        clearTimeout(p.timer);p.request?.abort();p.request=null;p.data=null;drawHostPanel();
      }else refreshHostPanel();
    });
  }
  if(p.language!==lang){
    p.language=lang;
    if(p.visible)hostPanelAnew();else{p.root.innerHTML=hostPanelMarkup();p.html=null;}
  }
  p.pinned=['home','ladder','matches','map','guide'].includes(page);
  p.root.hidden=!p.pinned&&!p.visible;
}
