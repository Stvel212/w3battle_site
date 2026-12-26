const communityText=uiText;
const COMMUNITY_NAV={ru:['Игроки','Зарегистрированные участники','Общая ёлка','Игрушки и пожелания'],en:['Players','Registered members','Community tree','Ornaments and wishes'],uk:['Гравці','Зареєстровані учасники','Спільна ялинка','Іграшки та побажання'],de:['Spieler','Registrierte Mitglieder','Weihnachtsbaum','Schmuck und Wünsche'],fr:['Joueurs','Membres inscrits','Sapin collectif','Décorations et vœux'],pl:['Gracze','Zarejestrowani gracze','Wspólna choinka','Ozdoby i życzenia'],'pt-BR':['Jogadores','Membros registrados','Árvore da comunidade','Enfeites e desejos'],sr:['Играчи','Регистровани чланови','Заједничка јелка','Украси и жеље'],ko:['플레이어','가입한 회원','커뮤니티 트리','장식과 소원'],zh:['玩家','已注册成员','社区圣诞树','装饰与祝福']};
for(const [code,copy] of Object.entries(COMMUNITY_NAV))if(window.I18N[code])Object.assign(window.I18N[code].nav,{members:copy[0],tree:copy[2]});
window.W3CommunityNav=COMMUNITY_NAV;
async function communityApi(path,body) {
  const res=await fetch(path,{cache:'no-store',...(body!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  if(!res.ok)throw Error(res.status===401?communityText('Войдите в аккаунт.','Please sign in.'):res.status===429?communityText('Слишком часто. Попробуйте через минуту.','Too many requests. Try again in a minute.'):res.status===409?communityText('Украшение ёлки уже завершено.','Tree decorating has ended.'):res.status===403?communityText('Действие недоступно для этого аккаунта.','This action is unavailable for this account.'):communityText('Не удалось загрузить или сохранить данные. Попробуйте ещё раз.','Could not load or save data. Please try again.'));
  return res.json();
}
let memberDirectoryQuery='',memberDirectoryRole='all',memberDirectoryPage=1;
pages.members=function(){
  const svg=path=>`<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  const person=svg('<circle cx="12" cy="7" r="4"/><path d="M4 21v-3a8 6 0 0 1 16 0v3z"/>');
  const friends=svg('<circle cx="9" cy="7" r="3"/><path d="M2 20v-3a7 6 0 0 1 14 0v3zM19 9v8M15 13h8"/>');
  const magnify=svg('<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>');
  const roles={all:communityText('Все','Everyone'),staff:communityText('Команда сайта','Site team'),owner:communityText('Владельцы','Owners'),admin:communityText('Администраторы','Administrators'),moderator:communityText('Модераторы','Moderators'),member:communityText('Пользователи','Members')};
  const badgeText=b=>['owner','admin','moderator'].includes(b)?roleName(b):({developer:communityText('Разработчик','Developer'),helper:communityText('Команда баланса','Balance team'),lobby:communityText('Администратор лобби','Lobby administrator'),member:communityText('Пользователь','Member')})[b];
  app.innerHTML=`<div class="wrap"><main class="page community-page members-page"><header class="members-toolbar"><h1><span class="members-heading-icon">${friends}</span>${communityText('Пользователи','Members')}</h1><form class="members-search"><div class="members-search-field"><input id="member-query" type="search" maxlength="80" autocomplete="off" aria-label="${communityText('Никнейм или BattleTag','Nickname or BattleTag')}" placeholder="${communityText('Введите никнейм пользователя','Enter a member’s nickname')}"><button type="submit" aria-label="${communityText('Найти','Search')}">${magnify}</button></div><select aria-label="${communityText('Фильтр пользователей','Filter members')}">${Object.entries(roles).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></form></header><p data-member-count class="muted" role="status"></p><div class="members-grid"></div><nav class="members-pagination" aria-label="${communityText('Страницы пользователей','Member pages')}"></nav><button type="button" class="btn members-retry" hidden>${communityText('Повторить','Retry')}</button></main></div>`;
  const root=app.querySelector('.members-page'),grid=root.querySelector('.members-grid'),pagination=root.querySelector('.members-pagination'),retry=root.querySelector('.members-retry'),count=root.querySelector('[data-member-count]'),input=root.querySelector('input'),filter=root.querySelector('select');
  let query=memberDirectoryQuery,role=memberDirectoryRole,page=memberDirectoryPage,generation=0,debounce;
  input.value=query;filter.value=role;
  const actionText=r=>({self:communityText('Мой профиль','My profile'),friends:communityText('В друзьях','Friends'),outgoing:communityText('Заявка отправлена','Request sent'),incoming:communityText('Принять заявку','Accept request'),none:communityText('В друзья','Add friend')})[r];
  function pager(pages){
    pagination.innerHTML='';if(pages<=1)return;
    const values=[1,...Array.from({length:5},(_,i)=>page+i-2).filter(n=>n>1&&n<pages),pages];
    const button=(n,text,disabled=false)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.disabled=disabled;b.setAttribute('aria-label',communityText('Страница ','Page ')+n);if(n===page)b.setAttribute('aria-current','page');b.onclick=()=>{page=memberDirectoryPage=n;load(true);};pagination.append(b);};
    button(page-1,'‹',page===1);let previous=0;
    for(const n of [...new Set(values)]){if(previous&&n>previous+1){const ellipsis=document.createElement('span');ellipsis.textContent='…';pagination.append(ellipsis);}button(n,String(n));previous=n;}
    button(page+1,'›',page===pages);
  }
  async function load(scroll=false){
    const ticket=++generation;retry.hidden=true;count.textContent=communityText('Загрузка…','Loading…');grid.setAttribute('aria-busy','true');pagination.querySelectorAll('button').forEach(b=>b.disabled=true);
    try{
      const data=await communityApi('/community/members?q='+encodeURIComponent(query)+'&role='+role+'&page='+page);
      if(!root.isConnected||ticket!==generation)return;
      if(page>data.pages){page=memberDirectoryPage=data.pages;return load(scroll);}
      grid.innerHTML='';
      for(const member of data.items){
        const card=document.createElement('article');card.className='member-card';card.dataset.badge=member.badge;
        const profile=href('player',member.tag),enabled=AUTH.user&&['none','incoming'].includes(member.relation);
        card.innerHTML=`<a class="member-identity" href="${profile}" title="${esc(member.tag)}"><img class="member-avatar" src="/assets/chaos/w3-avatar-v1.svg" alt="" width="68" height="68"><span><b>${playerLabel(member.tag)}</b><small class="member-role">${esc(badgeText(member.badge))}</small></span></a><div class="member-actions"><a class="btn ghost2" href="${profile}">${person}<span>${communityText('Профиль','Profile')}</span></a>${AUTH.user?`<button type="button" class="btn ghost2" data-friend ${enabled?'':'disabled'}>${friends}<span>${actionText(member.relation)}</span></button>`:`<a class="btn ghost2" href="${esc(loginUrl())}">${friends}<span>${communityText('В друзья','Add friend')}</span></a>`}</div><small class="member-status" role="status"></small>`;
        grid.append(card);
        fetch('/account-profile?tag='+encodeURIComponent(member.tag)).then(r=>r.ok?r.json():null).then(p=>{if(card.isConnected&&p?.avatar&&safeWebUrl(p.avatar))card.querySelector('img').src=p.avatar;}).catch(()=>{});
        const button=card.querySelector('[data-friend]');
        if(enabled)button.onclick=async()=>{button.disabled=true;const status=card.querySelector('.member-status');status.textContent='';try{await communityApi('/profile-social/friend?tag='+encodeURIComponent(member.tag),{action:member.relation==='incoming'?'accept':'request'});member.relation=member.relation==='incoming'?'friends':'outgoing';button.querySelector('span').textContent=actionText(member.relation);}catch(e){status.textContent=e.message;button.disabled=false;}};
      }
      if(!data.items.length)grid.innerHTML=`<p class="account-empty">${communityText('Никого не найдено. Попробуйте другой никнейм.','No members found. Try another nickname.')}</p>`;
      pager(data.pages);count.textContent=communityText('Всего участников: ','Total members: ')+fmtInt(data.total);if(scroll)root.scrollIntoView({block:'start',behavior:'instant'});
    }catch(e){if(root.isConnected&&ticket===generation){count.textContent=e.message;retry.hidden=false;}}
    finally{if(ticket===generation)grid.setAttribute('aria-busy','false');}
  }
  function search(){clearTimeout(debounce);query=memberDirectoryQuery=input.value.trim();role=memberDirectoryRole=filter.value;page=memberDirectoryPage=1;load();}
  root.querySelector('form').onsubmit=e=>{e.preventDefault();search();};filter.onchange=search;
  input.oninput=()=>{clearTimeout(debounce);generation++;debounce=setTimeout(()=>{if(root.isConnected)search();},300);};
  retry.onclick=()=>load();return load();
};

const TREE_COLORS={red:'#ff415f',gold:'#ffd057',blue:'#38adf3',green:'#27cc83',purple:'#a96aff',silver:'#e0e4ee',pink:'#f86cb5'};
const TREE_SHAPES={ball:'Шар',star:'Звезда',bell:'Колокольчик',icicle:'Сосулька',candy:'Леденец',gift:'Подарок',pikachu:'Пикачу'};
function treeToy(shape,color){
  const c=TREE_COLORS[color]||TREE_COLORS.gold;
  const paths={
    ball:'<path d="M13 2h6v7h-6z" fill="#c99d4c"/><circle cx="16" cy="19" r="11" fill="currentColor"/><path d="M7 23q9 10 18-2" fill="none" stroke="#000" opacity=".12" stroke-width="4"/><ellipse cx="12" cy="14" rx="3" ry="4" fill="#fff" opacity=".55" transform="rotate(35 12 14)"/>',
    star:'<path d="m16 2 4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1z" fill="currentColor"/><path d="m16 6 2 7" stroke="#fff" opacity=".6" stroke-width="2"/>',
    bell:'<circle cx="16" cy="28" r="3" fill="#e0b758"/><path d="M13 3h6v5h-6z" fill="#d4a94f"/><path d="M5 25c5-5 2-10 5-15 3-6 9-6 12 0 3 5 0 10 5 15z" fill="currentColor"/><path d="M12 11q-3 5-2 9" fill="none" stroke="#fff" opacity=".55" stroke-width="2"/>',
    icicle:'<path d="M13 1h6v5h-6z" fill="#c9a34d"/><path d="m10 6 12 0-3 8 2 6-5 12-5-12 2-6z" fill="currentColor"/><path d="m13 7 3 21V7" fill="#fff" opacity=".25"/>',
    candy:'<path d="M10 29V11a6 6 0 0 1 12 0v3" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="m7 21 6 4m-6-12 6 4m0-12 5 3m1 3 5 2" stroke="#fff" stroke-width="3"/>',
    gift:'<rect x="5" y="12" width="22" height="18" rx="2" fill="currentColor"/><rect x="3" y="9" width="26" height="6" rx="2" fill="currentColor"/><path d="M14 9h4v21h-4z" fill="#ffe49b"/><path d="M16 9C2 9 8-2 16 8c8-10 14 1 0 1" fill="none" stroke="#ffe49b" stroke-width="3"/>',
    pikachu:'<g stroke="#9d6419" stroke-width=".7" stroke-linejoin="round"><path d="m23 21 5-7 4 4-5 4 2 4-7 3-2-3 5-3z" fill="#ffda43"/><path d="M9 13 4 2q-1-2 2-1l8 10M18 11l6-10q2-2 2 1l-2 13" fill="#ffda43"/><path d="m4 2 2 5 3-2-3-4M24 1l-3 5 4 2 1-6" fill="#29252c" stroke="none"/><ellipse cx="16" cy="24" rx="8" ry="8" fill="#f8cb32"/><path d="M9 28q-5 3-2 4h6m6 0h6q2-1-3-4" fill="#ffda43"/><path d="M7 17q-1-7 8-8t10 8q2 7-9 8T7 17" fill="#ffdf4f"/><path d="m10 24 2 3m8-3-1 3" fill="none" stroke-linecap="round"/></g><ellipse cx="11.5" cy="16" rx="1.5" ry="2" fill="#28232b"/><ellipse cx="20.5" cy="16" rx="1.5" ry="2" fill="#28232b"/><circle cx="11" cy="15.4" r=".6" fill="#fff"/><circle cx="20" cy="15.4" r=".6" fill="#fff"/><ellipse cx="8.5" cy="20" rx="2.3" ry="1.9" fill="#ee5261"/><ellipse cx="23.5" cy="20" rx="2.3" ry="1.9" fill="#ee5261"/><path d="m15 18 1 .8 1-.8m-4 2q1.5 2 3 .4 1.5 1.6 3-.4" fill="none" stroke="#704120" stroke-width=".7" stroke-linecap="round"/><path d="M14 2q2-2 4 0" fill="none" stroke="#e6b94d" stroke-width="1.2"/>',
    heart:'<path d="M16 29C-7 14 6-4 16 8 26-4 39 14 16 29" fill="currentColor"/>',
    diamond:'<path d="m16 2 13 14-13 15L3 16z" fill="currentColor"/><path d="m16 2 0 29L3 16z" fill="#fff" opacity=".2"/>'
  };
  return `<svg viewBox="0 0 32 34" aria-hidden="true" class="${shape==='pikachu'?'tree-pikachu':''}" style="color:${c}">${paths[shape]||paths.ball}</svg>`;
}
function communityTreeArt(){
  // Keep the 400 × 500 coordinate system: saved ornaments stay on their branches.
  const id='community-fir-'+(communityTreeArt.serial=(communityTreeArt.serial||0)+1),n=v=>Number(v.toFixed(1));
  let branches='',lights='';
  for(let i=4;i>=0;i--){
    const top=74+i*49,bottom=187+i*61,w=48+i*30;
    let edge=`M${200-w} ${bottom-8}`,snow='';
    for(let j=0;j<8;j++){
      const x=200-w+j*w/4,dx=w/4,y=bottom-8+Math.sin(j*Math.PI/7)*5;
      edge+=`Q${n(x+dx*.44)} ${n(y+12)} ${n(x+dx)} ${n(y+(j===7?-5:-2))}`;
      if(j%3!==1)snow+=`M${n(x+1)} ${n(y+1)}q${n(dx*.47)} 8 ${n(dx*.9)} 0`;
    }
    const outline=`M200 ${top}Q${200-w*.24} ${top+30} ${200-w*.46} ${top+59}l${n(-w*.1)} 3 3 7Q${n(200-w*.75)} ${bottom-23} ${200-w} ${bottom-8}${edge.slice(edge.indexOf('Q'))}Q${200+w*.7} ${bottom-24} ${200+w*.44} ${top+57}Q${200+w*.2} ${top+25} 200 ${top}Z`;
    branches+=`<path d="${outline}" transform="translate(0 4)" fill="#031e18" opacity=".7"/><path d="${outline}" fill="url(#${id}-fir)"/><path d="M200 ${top+10}Q${200+w*.4} ${top+67} ${200+w} ${bottom-8}Q${200+w*.45} ${bottom+6} 200 ${bottom-2}Z" fill="#072f25" opacity=".25"/>`;
    let bright='',dark='';
    // Short paired needles follow drooping branchlets instead of flat hatch marks.
    for(let j=0;j<30;j++){
      const depth=.27+(j%6)*.105,y=top+(bottom-top)*depth,side=j%2?1:-1;
      const x=200+side*w*depth*(.12+((j*7)%11)*.058),len=8+(j%4)*2;
      for(let k=0;k<4;k++){
        const bx=x+side*k*2,by=y+k*2.8;
        const segment=`M${n(bx)} ${n(by)}l${n(side*(len-k))} ${n(2+k*.3)}M${n(bx)} ${n(by)}l${n(-side*3)} 6`;
        if(j%3)bright+=segment;else dark+=segment;
      }
    }
    branches+=`<defs><clipPath id="${id}-tier-${i}"><path d="${outline}"/></clipPath></defs><g clip-path="url(#${id}-tier-${i})"><path d="${dark}" fill="none" stroke="#063e2c" stroke-width="1.6" opacity=".65" stroke-linecap="round"/><path d="${bright}" fill="none" stroke="#69bb85" stroke-width="1" opacity=".3" stroke-linecap="round"/></g><path d="${snow}" fill="none" stroke="#e0f4ea" stroke-width="2" stroke-linecap="round" opacity=".85"/>`;
    const gy=bottom-31;
    branches+=`<path d="M${n(200-w*.7)} ${gy-9}Q200 ${gy+32} ${n(200+w*.7)} ${gy-9}" fill="none" stroke="#efd477" stroke-width="2.2" stroke-dasharray=".5 5.5" stroke-linecap="round"/><path d="M${n(200-w*.84)} ${gy+8}Q200 ${gy+49} ${n(200+w*.84)} ${gy+8}" fill="none" stroke="#113c2c" stroke-width="1.8"/>`;
    for(let j=0;j<9;j++){
      const x=n(200-w*.78+j*w*1.56/8),y=n(gy+9+18*(1-Math.pow((j-4)/4,2))),color=['#6ed5f2','#ffdc75','#f97183','#75e5a4'][(i+j)%4];
      lights+=`<g><circle cx="${x}" cy="${y+3}" r="7" fill="${color}" opacity=".13"/><path d="M${x} ${y-3}v3" stroke="#b7a767" stroke-width="2"/><ellipse cx="${x}" cy="${y+3}" rx="3.3" ry="4.5" fill="${color}"/><ellipse cx="${n(x-.9)}" cy="${n(y+1.8)}" rx="1" ry="1.8" fill="#fff" opacity=".65"/></g>`;
    }
  }
  const gift=(x,y,w,h,color)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${color}"/><path d="M${x+w*.65} ${y}h${w*.35}v${h}h-${w*.35}z" fill="#101326" opacity=".18"/><rect x="${x-2}" y="${y-3}" width="${w+4}" height="7" rx="2" fill="${color}"/><path d="M${x+w*.45} ${y-3}h6v${h+3}h-6z" fill="#ffe49b"/><path d="M${x+w*.5} ${y-3}c-18-15-18 4 0 0c18-15 18 4 0 0" fill="none" stroke="#ffe49b" stroke-width="2.5"/></g>`;
  return `<svg class="community-tree-art" viewBox="0 0 400 500" aria-hidden="true"><defs><linearGradient id="${id}-fir" x1="0" y1="0" x2="1" y2=".65"><stop stop-color="#287c54"/><stop offset=".36" stop-color="#278859"/><stop offset=".7" stop-color="#146443"/><stop offset="1" stop-color="#093f2e"/></linearGradient><linearGradient id="${id}-trunk"><stop stop-color="#42291b"/><stop offset=".45" stop-color="#976637"/><stop offset="1" stop-color="#42291b"/></linearGradient><linearGradient id="${id}-snow" x2="0" y2="1"><stop stop-color="#eff6ff"/><stop offset="1" stop-color="#a6b7cf"/></linearGradient><linearGradient id="${id}-star" x2=".7" y2="1"><stop stop-color="#fff2a5"/><stop offset=".55" stop-color="#ffda62"/><stop offset="1" stop-color="#efa82c"/></linearGradient></defs><path d="M13 474Q78 445 161 455Q272 435 387 474v10H13Z" fill="url(#${id}-snow)"/><path d="M15 474Q176 447 385 474" fill="none" stroke="#f4f8ff" stroke-width="3"/><ellipse cx="200" cy="466" rx="83" ry="10" fill="#566c8d" opacity=".2"/><rect x="185" y="407" width="31" height="61" rx="5" fill="url(#${id}-trunk)"/>${branches}${lights}<path class="tree-star" d="m200 22 10 23 25 2-19 17 6 25-22-14-22 14 6-25-19-17 25-2z" fill="url(#${id}-star)" stroke="#d69e24" stroke-width="2"/><path d="m200 32 5 12" stroke="#fff9df" stroke-width="3" stroke-linecap="round"/>${gift(111,442,47,36,'#ed3a57')}${gift(159,461,26,18,'#2ebd84')}${gift(234,449,36,29,'#3699ee')}${gift(272,459,38,20,'#9852ea')}</svg>`;
}
// What the banner says of the season: decorate the tree or, from January on, look at it.
const treeWords=d=>d.open
  ?[communityText('ВМЕСТЕ · УКРАШАЕМ ДО 31 ДЕКАБРЯ','TOGETHER · DECORATE UNTIL DECEMBER 31'),communityText('Повесь свою игрушку и оставь пожелание. В новогоднюю ночь ёлка засияет вместе со всеми участниками.','Hang your ornament and leave a wish. Our tree lights up with the community on New Year’s Eve.'),`${communityText('Украсить ёлку','Decorate the tree')} <span aria-hidden="true">→</span>`]
  :[communityText('НОВОГОДНЯЯ ЁЛКА · ','NEW YEAR TREE · ')+d.year,communityText('Спасибо всем за игрушки и пожелания. Новая ёлка откроется 1 ноября.','Thanks to everyone for the ornaments and wishes. The next tree opens on November 1.'),communityText('Посмотреть ёлку →','View the tree →')];
// And its page: above the title, under it and under the tree.
const treePageWords=d=>d.open
  ?[communityText('Украшаем до 31 декабря','Decorate until December 31'),communityText('Повесь свою игрушку и оставь пожелание. В новогоднюю ночь ёлка засияет со всем сообществом.','Hang an ornament and leave a wish. Our tree lights up with the whole community on New Year’s Eve.'),communityText('Нажмите на ветку, чтобы выбрать место','Select a branch to place your ornament')]
  :[communityText('Новогодняя ёлка · ','New Year tree · ')+d.year,communityText('Спасибо всем за игрушки и пожелания. Ёлка сияет для всего сообщества.','Thanks to everyone for the ornaments and wishes. Our tree shines for the whole community.'),communityText('Выберите игрушку и прочтите пожелание','Select an ornament to read its wish')];
const treeDays=d=>Math.max(0,Math.ceil((d.closes-Date.now())/86400000));
// A phrase with a number in it, and its place: the phrase in all its forms with the widest number (uiForms), and whatever may
// come instead of it, a line each.
const treeCount=(words,place)=>`<span data-widest="${place}"><span>${words}</span></span>`;
const TREE_HUNG=['{n} игрушка|{n} игрушки|{n} игрушек','{n} ornament|{n} ornaments|{n} ornaments'],TREE_LEFT=['{n} день до Нового года|{n} дня до Нового года|{n} дней до Нового года','{n} day until New Year|{n} days until New Year|{n} days until New Year'];
// The banner's line: how many ornaments, the days left, who came last. It breaks into the same rows before the answer, with
// any number and any names, with nobody yet and when no answer comes (`failed`): the three places are always there, the
// first two are as wide as three digits and two with the widest of their words, and that of the names does not depend on
// them (.tree-last, web/styles/community.css). The greeting that comes instead of the days is wider than they are in Polish
// and Korean: with no place under them it took one row more when the year turned on an open page.
function treeLine(d,failed){
  const last=communityText('Недавно: ','Recent: ');
  const names=failed?communityText('Счётчик временно недоступен','Count temporarily unavailable')
    :!d.items?last+toCome('Player, Player, Player'):d.items.length?last+d.items.slice(0,3).map(x=>esc(x.tag.split('#')[0])).join(', '):'';
  const number=`<b data-widest="444">${failed?'—':d.items?fmtInt(d.total):`<span>${toCome(44)}</span>`}</b>`,days=treeDays(d),greeting=communityText('С Новым годом!','Happy New Year!');
  const hung=treeCount(uiForm(d.total,...TREE_HUNG).replace('{n}',()=>number),uiForms(...TREE_HUNG,444));
  const left=d.open?treeCount(uiForm(days,...TREE_LEFT).replace('{n}',days),uiForms(...TREE_LEFT,44)+'\n'+esc(greeting)):`<span>${greeting}</span>`;
  return `${hung}${left}<span class="tree-last">${names&&`<span>${names}</span>`}</span>`;
}
// The banner stands on the home page from November 1 through the New Year holidays, to January 8, by Moscow time: the closed
// tree has nothing new to say there until the next one, and its own page is in the menu all year. A home page drawn again
// where it stands keeps what it has, or the banner would go, or come, over the streams and the chat before a visitor's eyes.
const TREE_HOLIDAYS=8*86400000;
const treeAtHome=season=>app.querySelector('.d2home')?!!app.querySelector('.community-tree-banner'):Date.now()<season.closes+TREE_HOLIDAYS;
function communityTreeBanner(){
  if(!window.W3_NEW_DESIGN)return '';
  // The page knows the season without asking, so all but the numbers is right from the first frame.
  const season=treeSeason(Date.now());if(!treeAtHome(season))return '';
  const [kicker,text,join]=treeWords(season);
  return `<section class="community-tree-banner" data-open="${season.open}" aria-label="${t('nav.tree')}"><div class="tree-banner-art">${communityTreeArt()}</div><div class="tree-banner-copy"><span class="tree-kicker">${kicker}</span><h2>${communityText('ОБЩАЯ ЁЛКА W3BATTLE','W3BATTLE COMMUNITY TREE')}</h2><p>${text}</p><div class="tree-banner-meta" data-tree-meta aria-live="polite">${treeLine(season)}</div></div><a class="btn tree-join" href="/tree">${join}</a></section>`;
}
function communityLiveRefresh(root,refresh,every=3000,first=every){
  let timer=null,running=false,stopped=false,delay=first;
  const events=new AbortController();
  const stop=()=>{stopped=true;clearTimeout(timer);events.abort();observer.disconnect();};
  const observer=new MutationObserver(()=>{if(!root.isConnected)stop();});
  observer.observe(app,{childList:true});
  async function tick(){
    clearTimeout(timer);
    if(stopped||!root.isConnected){stop();return;}
    if(document.hidden||running)return;
    running=true;
    try{delay=await refresh()===false?Math.min(delay*2,30000):every;}
    catch{delay=Math.min(delay*2,30000);}
    finally{running=false;if(!stopped&&root.isConnected&&!document.hidden)timer=setTimeout(tick,delay);}
  }
  document.addEventListener('visibilitychange',tick,{signal:events.signal});
  window.addEventListener('focus',tick,{signal:events.signal});
  window.addEventListener('online',tick,{signal:events.signal});
  timer=setTimeout(tick,delay);return stop;
}
// The banner's numbers, asked for once a minute however often the home page is drawn: twice as it opens, and again at every
// return to it. The numbers held are written into a new drawing at once (heldCopy, web/modules/10-data-04.js). The page of
// the tree leaves here what it has read, so a visitor who has just hung an ornament finds it counted on the home page.
const TREE_NEWS={held:null,at:0,loading:null};
const treeNewsHold=d=>{TREE_NEWS.at=Date.now();return TREE_NEWS.held=d;};
const readTreeNews=()=>TREE_NEWS.loading||=communityApi('/community/tree-summary').then(treeNewsHold).finally(()=>{TREE_NEWS.loading=null;});
async function communityTreeBannerLoad(){
  if(!window.W3_NEW_DESIGN)return;
  const box=app.querySelector('[data-tree-meta]');if(!box)return;
  box.stopTreeRefresh?.();let loaded=false;
  const write=d=>{
    if(!box.isConnected)return;loaded=true;
    // The season is not the one the banner was drawn for: the year has turned on an open page, or the visitor's clock is
    // wrong. The other words may take a line less; what stands below keeps its place.
    const banner=box.closest('.community-tree-banner'),open=String(d.open);
    if(banner.dataset.open!==open){
      const [kicker,text,join]=treeWords(d);
      banner.style.minHeight=getComputedStyle(banner).height;banner.dataset.open=open;
      banner.querySelector('.tree-kicker').textContent=kicker;banner.querySelector('.tree-banner-copy p').textContent=text;banner.querySelector('.tree-join').innerHTML=join;
    }
    const html=treeLine(d);
    if(box.innerHTML!==html)box.innerHTML=html;
  };
  async function update(){
    try{write(await heldCopy(TREE_NEWS.held,TREE_NEWS.at,readTreeNews,write));return true;}
    catch{if(box.isConnected&&!loaded)box.innerHTML=treeLine(treeSeason(Date.now()),true);return false;}
  }
  const answered=await update();
  // A second more than the numbers are held for, so that every turn of the timer finds them old. A closed tree does not change.
  if(box.isConnected&&TREE_NEWS.held?.open!==false)box.stopTreeRefresh=communityLiveRefresh(box,update,61000,answered?61000:3000);
}
// The season as the server counts it (treeSeason, src/web-community.js): the tree is open in November and December, by Moscow
// time. The page knows that without asking, so the open tree or the closed one is drawn from the first frame.
const treeSeason=now=>{const date=new Date(now+3*3600000),year=date.getUTCFullYear()-(date.getUTCMonth()<10?1:0),closes=Date.UTC(year+1,0,1)-3*3600000;return {year,closes,open:now<closes};};
// The tree as its page last read it, for whom (their own ornament is in it), and the request on its way. Opened by its address,
// the page is drawn twice (web/modules/99-boot-00.js): the second drawing takes up what the first has read or asked for.
const TREE_PAGE={who:'',held:null,at:0,asked:null};
pages.tree=async function(){
  const text=communityText,who=AUTH.user?.battletag??'',hungWords=['игрушка|игрушки|игрушек','ornament|ornaments|ornaments'];
  if(TREE_PAGE.who!==who)Object.assign(TREE_PAGE,{who,held:null,asked:null});
  app.innerHTML=`<div class="wrap"><main class="page community-page tree-page"><header class="tree-page-header"><div><span class="eyebrow"></span><h1>${text("Общая ёлка W3Battle",'W3Battle community tree')}</h1><p></p></div><div class="tree-header-stats"><div><b data-tree-total data-widest="444">…</b><small data-tree-word data-widest="${uiForms(...hungWords)}"></small></div><div><b data-tree-days>…</b><small data-tree-deadline></small></div></div></header><div class="tree-layout"><section class="tree-stage"><span class="tree-moon" aria-hidden="true"></span><div class="tree-scene">${communityTreeArt()}<div class="tree-ornaments"></div><div class="tree-ghost" hidden aria-hidden="true"></div></div><div class="tree-tooltip" hidden></div><p class="tree-stage-hint"></p></section><aside class="tree-side"><section class="tree-editor panel pad"></section><section class="tree-recent panel pad"><h2>${text("Последние украсили",'Recently decorated')}</h2><div class="tree-recent-list"></div></section></aside></div><p role="status" data-tree-status></p></main></div>`;
  const root=app.querySelector('.tree-page'),editor=root.querySelector('.tree-editor'),status=root.querySelector('[data-tree-status]'),scene=root.querySelector('.tree-scene'),stage=root.querySelector('.tree-stage'),ghost=root.querySelector('.tree-ghost'),tip=root.querySelector('.tree-tooltip'),recent=root.querySelector('.tree-recent-list'),header=root.querySelector('.tree-page-header'),said=['.eyebrow','.tree-page-header p','.tree-stage-hint'].map(place=>root.querySelector(place));
  // Until the tree has come, `data` is what is known without it: the season, and the number the home page has left.
  let data=TREE_PAGE.held&&Date.now()-TREE_PAGE.at<HELD_KEPT?TREE_PAGE.held:{...treeSeason(Date.now()),total:TREE_NEWS.held?.total};
  let shape='ball',color='red',position=null,dirty=false,busy=false,tipTimer,selectedId=null,loadGeneration=0,treeState='',formState='';
  // The form waits for the visitor's own ornament.
  const asleep=()=>!data.ornaments;
  const treeKey=()=>JSON.stringify([data.year,data.open,data.total,data.ornaments,data.items,data.mine?.id]),formKey=()=>JSON.stringify(!data.open?'closed':!AUTH.user?'guest':[asleep(),data.mine]);
  // The page's second drawing would lose what is chosen here: a page that was used has none (web/modules/99-boot-00.js).
  const used=()=>{dirty=true;route.touched=route.generation;};
  const changed=()=>{dirty=false;position=null;formState='';TREE_PAGE.held=TREE_PAGE.asked=null;};
  const noWish=()=>text("Без пожелания",'No wish');
  const inside=(x,y)=>y>=20&&y<=86&&Math.abs(x-50)<=(y-12)*.46;
  const hasPosition=()=>!!position&&inside(position.x,position.y);
  function preview(){
    ghost.hidden=!hasPosition();ghost.innerHTML=treeToy(shape,color);
    if(position){ghost.style.left=position.x+'%';ghost.style.top=position.y+'%';}
    editor.querySelectorAll('[data-shape]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.shape===shape);b.querySelector('svg').outerHTML=treeToy(b.dataset.shape,color);});
    editor.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===color));
    const save=editor.querySelector('[type=submit]');if(save)save.disabled=busy||!hasPosition();
    const step=editor.querySelector('.tree-step');if(step)step.textContent=hasPosition()?text("② Место выбрано — можно повесить игрушку",'② Position selected — ready to hang'):text("① Нажмите на ёлку, чтобы выбрать место",'① Select a place on the tree');
  }
  function choose(x,y){
    tip.hidden=true;
    if(!data.open||busy)return;
    if(!AUTH.user){status.textContent=text("Войдите, чтобы повесить игрушку.",'Sign in to hang an ornament.');editor.scrollIntoView({block:'nearest'});return;}
    if(asleep())return;
    if(!inside(x,y)){status.textContent=text("Выберите место ближе к веткам ёлки.",'Choose a place closer to the branches.');return;}
    position={x:+x.toFixed(2),y:+y.toFixed(2)};used();status.textContent='';preview();
  }
  scene.onclick=e=>{if(e.target.closest('.tree-toy'))return;const r=scene.getBoundingClientRect();choose((e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100);};
  scene.onkeydown=e=>{if(e.target!==scene)return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' '].includes(e.key)){e.preventDefault();const p=position||{x:50,y:55};choose(p.x+(e.key==='ArrowRight'?2:e.key==='ArrowLeft'?-2:0),p.y+(e.key==='ArrowDown'?2:e.key==='ArrowUp'?-2:0));}};
  async function remove(id){
    if(busy||!confirm(text("Снять игрушку с ёлки?",'Remove this ornament?')))return;
    busy=true;loadGeneration++;preview();try{await communityApi('/community/tree-delete',{id});changed();await load(false);status.textContent=text("Игрушка снята.",'Ornament removed.');}catch(e){status.textContent=e.message;}finally{busy=false;preview();}
  }
  function showTip(item,toy){
    clearTimeout(tipTimer);selectedId=item.id;
    const canDelete=AUTH.user&&(sameTag(item.tag,AUTH.user.battletag)||isStaff());
    tip.innerHTML=`<a href="${href('player',item.tag)}"><b>${esc(item.tag.split('#')[0])}</b></a><p>${item.wish?'«'+esc(item.wish)+'»':noWish()}</p>${canDelete?`<button type="button">${text("Снять",'Remove')}</button>`:''}`;tip.hidden=false;
    const r=zRect(toy),s=zRect(stage),half=Math.min(120,s.width/2-15);tip.style.left=Math.max(half+10,Math.min(s.width-half-10,r.left+r.width/2-s.left))+'px';tip.style.top=Math.max(tip.offsetHeight+12,r.top-s.top-8)+'px';
    if(canDelete)tip.querySelector('button').onclick=()=>remove(item.id);
  }
  tip.onpointerenter=()=>clearTimeout(tipTimer);tip.onpointerleave=()=>{tip.hidden=true;};
  root.addEventListener('click',e=>{if(!e.target.closest('.tree-toy,.tree-tooltip,.tree-recent-item'))tip.hidden=true;});
  root.addEventListener('keydown',e=>{if(e.key==='Escape')tip.hidden=true;});
  function renderTree(){
    treeState=treeKey();
    // The words of the season. They are others when the year turns on an open page, or when the visitor's clock is wrong: the
    // header keeps its height then, as the banner of the home page does.
    const words=treePageWords(data);
    if(words.some((word,i)=>said[i].textContent!==word)){
      if(said[0].textContent)header.style.minHeight=getComputedStyle(header).height;
      words.forEach((word,i)=>{said[i].textContent=word;});
    }
    root.querySelector('[data-tree-total]').textContent=data.total===undefined?'…':fmtInt(data.total);root.querySelector('[data-tree-word]').textContent=uiForm(data.total,...hungWords);
    root.querySelector('[data-tree-days]').textContent=data.open?treeDays(data):'🎉';
    root.querySelector('[data-tree-deadline]').textContent=data.open?uiForm(treeDays(data),'день — украшаем|дня — украшаем|дней — украшаем','day to decorate|days to decorate|days to decorate'):text("С Новым годом!",'Happy New Year!');stage.classList.toggle('tree-lit',!data.open);root.dataset.open=data.open;
    for(const [name,value] of [['role','group'],['tabindex','0'],['aria-label',text("Выберите место для игрушки. Стрелки — перемещение, Enter — выбор.",'Choose an ornament position. Arrow keys to move, Enter to select.')]])if(data.open)scene.setAttribute(name,value);else scene.removeAttribute(name);
    if(!data.ornaments){recent.innerHTML=`<div class="tree-recent-item" aria-hidden="true"><i><svg viewBox="0 0 32 34"></svg></i><span><b>${toCome('Stormbringer')}</b><small>${toCome('Good luck and many victories')}</small></span></div>`.repeat(5);return;}
    const toys=root.querySelector('.tree-ornaments'),existing=new Map([...toys.children].map(toy=>[Number(toy.dataset.toyId),toy])),tipOpen=!tip.hidden;
    data.ornaments.forEach(item=>{const y=Number.isFinite(item.y)?item.y:27+Math.sqrt(((item.id*7919)%1000)/1000)*57,x=Number.isFinite(item.x)?item.x:50+(((item.id*.61803398875)%1)-.5)*(y-12)*.8;
      const toy=existing.get(item.id)||document.createElement('button');existing.delete(item.id);toy.type='button';toy.className='tree-toy'+(item.id===data.mine?.id?' is-mine':'');toy.dataset.toyId=item.id;const style=`left:${x}%;top:${y}%;--sway-delay:-${item.id%7}s`;if(toy.getAttribute('style')!==style)toy.setAttribute('style',style);const art=treeToy(item.shape,item.color);if(toy.innerHTML!==art)toy.innerHTML=art;toy.setAttribute('aria-label',item.tag+': '+(item.wish||noWish()));toy.onclick=e=>{e.stopPropagation();showTip(item,toy);};toy.onpointerenter=()=>showTip(item,toy);toy.onfocus=()=>showTip(item,toy);toy.onpointerleave=()=>{tipTimer=setTimeout(()=>{if(!tip.matches(':hover'))tip.hidden=true;},150);};if(!toy.isConnected)toys.append(toy);
    });
    existing.forEach(toy=>toy.remove());
    if(tipOpen){const item=data.ornaments.find(item=>item.id===selectedId),toy=item&&toys.querySelector(`[data-toy-id="${item.id}"]`);if(toy)showTip(item,toy);else tip.hidden=true;}
    recent.innerHTML=data.items.slice(0,8).map(item=>`<button type="button" class="tree-recent-item" data-recent="${item.id}"><i>${treeToy(item.shape,item.color)}</i><span><b>${esc(item.tag.split('#')[0])}</b><small>${esc(item.wish||noWish())}</small></span></button>`).join('')||(data.open?`<p class="muted">${text("Пока никого — будьте первым!",'No ornaments yet — be the first!')}</p>`:'');
    recent.querySelectorAll('button').forEach(b=>b.onclick=()=>{const toy=toys.querySelector(`[data-toy-id="${b.dataset.recent}"]`);if(toy){toy.scrollIntoView({block:'center',behavior:reducedMotion()?'instant':'smooth'});toy.focus({preventScroll:true});}});
  }
  // Drawn at once, in the height it will have: of all this only what is chosen in the form waits for the tree. Until then
  // its field is switched off, or a language pack that comes late would put its emptiness back over the stored wish (langSet).
  function form(){
    formState=formKey();editor.style.minHeight='';
    if(!data.open){editor.innerHTML=`<h2>${text("Ёлка украшена!",'Our tree is decorated!')}</h2><p>${text("Наведи на игрушку, чтобы прочитать пожелание. Новая ёлка откроется 1 ноября.",'Hover over an ornament to read a wish. The next tree opens on November 1.')}</p>`;return;}
    if(!AUTH.user){editor.innerHTML=`<h2>${text("Ваша игрушка",'Your ornament')}</h2><p>${text("Войди через Battle.net, чтобы украсить общую ёлку и оставить пожелание.",'Sign in with Battle.net to decorate our tree and leave a wish.')}</p><a class="btn tree-join" href="${esc(loginUrl())}">${text("Войти и украсить",'Sign in to decorate')}</a>`;return;}
    shape=data.mine?.shape||'ball';color=data.mine?.color||'red';
    const labels=text("Красный|Золотой|Голубой|Зелёный|Фиолетовый|Серебряный|Розовый",'Red|Gold|Blue|Green|Purple|Silver|Pink').split('|'),shapes=text("Шар|Звезда|Колокольчик|Сосулька|Леденец|Подарок|Пикачу",'Bauble|Star|Bell|Icicle|Candy cane|Gift|Pikachu').split('|');
    editor.innerHTML=`<h2>${text("Ваша игрушка",'Your ornament')}</h2><form${asleep()?' inert':''}><fieldset><legend>${text("Что повесить",'Choose a decoration')}</legend><div class="tree-shape-picker">${Object.keys(TREE_SHAPES).map((k,i)=>`<button type="button" data-shape="${k}" aria-pressed="${k===shape}">${treeToy(k,color)}<span>${shapes[i]}</span></button>`).join('')}</div></fieldset><fieldset><legend>${text("Цвет",'Color')}</legend><div class="tree-color-picker">${Object.entries(TREE_COLORS).map(([k,v],i)=>`<button type="button" data-color="${k}" style="--toy:${v}" aria-label="${labels[i]}" title="${labels[i]}" aria-pressed="${k===color}"></button>`).join('')}</div></fieldset><label class="tree-wish-label" for="tree-wish">${text("Пожелание",'Wish')}<small data-wish-count>0 / 60</small></label><input id="tree-wish" type="text" maxlength="60" autocomplete="off"${asleep()?' disabled':''} value="${esc((data.mine?.wish||'').slice(0,60))}" placeholder="${text("Например: всем побед в новом году!",'May the new year bring you victories!')}"><p class="tree-step"></p><div class="tree-form-actions"><button type="submit" class="btn tree-join" disabled>${data.mine?text("Перевесить игрушку",'Move ornament'):text("Повесить игрушку",'Hang ornament')}</button>${data.mine?`<button type="button" class="tree-remove-own" title="${text("Снять мою игрушку",'Remove my ornament')}">${text("Снять",'Remove')}</button>`:''}</div><p role="status" class="tree-form-status"></p></form>`;
    const wish=editor.querySelector('input');const counter=()=>{editor.querySelector('[data-wish-count]').textContent=wish.value.length+' / 60';};counter();wish.oninput=()=>{used();counter();};
    editor.querySelectorAll('[data-shape],[data-color]').forEach(b=>b.onclick=()=>{if(b.dataset.shape)shape=b.dataset.shape;else color=b.dataset.color;used();preview();});
    editor.querySelector('.tree-remove-own')?.addEventListener('click',()=>remove(data.mine.id));
    editor.querySelector('form').onsubmit=async e=>{e.preventDefault();if(busy||!hasPosition())return;busy=true;loadGeneration++;preview();const message=editor.querySelector('.tree-form-status');message.textContent=text("Сохраняем…",'Saving…');try{await communityApi('/community/tree',{shape,color,wish:wish.value,...position});changed();await load(false);status.textContent=text("Игрушка на общей ёлке! Её можно перевесить в любой момент.",'Your ornament is on the tree! You can move it whenever you like.');}catch(err){message.textContent=err.message;}finally{busy=false;preview();}};
    preview();
  }
  async function load(preserve=false,asked=null){
    const ticket=++loadGeneration;TREE_PAGE.asked=asked??=communityApi('/community/tree');
    try{
      const result=await asked;if(!root.isConnected||ticket!==loadGeneration)return;
      data=TREE_PAGE.held=treeNewsHold(result);TREE_PAGE.at=Date.now();
      if(treeState!==treeKey())renderTree();
      if(formState!==formKey()&&!(preserve&&dirty))form();
      if(!data.open){position=null;preview();}return true;
    }catch(e){
      if(root.isConnected&&ticket===loadGeneration&&!preserve){
        // Told in the editor's place, which keeps its height (the exact one, and in the page's own pixels: the classic design is
        // drawn to a scale): the timer asks again and draws the editor back.
        formState='';editor.style.minHeight=getComputedStyle(editor).height;if(!data.ornaments)recent.innerHTML='';
        editor.innerHTML=`<p role="alert">${esc(e.message)}</p><button class="btn" type="button" data-tree-retry>${text("Повторить",'Retry')}</button>`;editor.querySelector('button').onclick=()=>load();
      }
      return false;
    }finally{if(TREE_PAGE.asked===asked)TREE_PAGE.asked=null;}
  }
  renderTree();form();
  // What was read a moment ago is not asked for again: the timer will.
  if(!data.ornaments||Date.now()-TREE_PAGE.at>=3000)await load(!!data.ornaments,TREE_PAGE.asked);
  if(root.isConnected)communityLiveRefresh(root,()=>busy?true:load(true));
};
