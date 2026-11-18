const communityText=(ru,en)=>lang==='ru'?ru:en;
const COMMUNITY_NAV={ru:['Игроки','Зарегистрированные участники','Общая ёлка','Игрушки и пожелания'],en:['Players','Registered members','Community tree','Ornaments and wishes'],uk:['Гравці','Зареєстровані учасники','Спільна ялинка','Прикраси та побажання'],de:['Spieler','Registrierte Mitglieder','Weihnachtsbaum','Schmuck und Wünsche'],fr:['Joueurs','Membres inscrits','Sapin collectif','Décorations et vœux'],pl:['Gracze','Zarejestrowani gracze','Wspólna choinka','Ozdoby i życzenia'],'pt-BR':['Jogadores','Membros registrados','Árvore da comunidade','Enfeites e desejos'],sr:['Играчи','Регистровани чланови','Заједничка јелка','Украси и жеље'],ko:['플레이어','가입한 회원','커뮤니티 트리','장식과 소원'],zh:['玩家','已注册成员','社区圣诞树','装饰与祝福']};
for(const [code,copy] of Object.entries(COMMUNITY_NAV))if(window.I18N[code])Object.assign(window.I18N[code].nav,{members:copy[0],tree:copy[2]});
window.W3CommunityNav=COMMUNITY_NAV;
async function communityApi(path,body) {
  const res=await fetch(path,{cache:'no-store',...(body!==undefined?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  if(!res.ok)throw Error(res.status===401?communityText('Войдите в аккаунт.','Please sign in.'):res.status===429?communityText('Слишком часто. Попробуйте через минуту.','Too many requests. Try again in a minute.'):res.status===409?communityText('Украшение ёлки уже завершено.','Tree decorating has ended.'):res.status===403?communityText('Действие недоступно для этого аккаунта.','This action is unavailable for this account.'):communityText('Не удалось загрузить или сохранить данные. Попробуйте ещё раз.','Could not load or save data. Please try again.'));
  return res.json();
}
let memberDirectoryQuery='';
pages.members=function(){
  app.innerHTML=`<div class="wrap"><main class="page community-page"><header><span class="eyebrow">W3Battle · ${communityText('Сообщество','Community')}</span><h1>${t('nav.members')}</h1><p class="muted">${communityText('Зарегистрированные участники сайта. Откройте профиль, познакомьтесь и добавьте друзей.','Registered site members. Explore profiles, meet players and add friends.')}</p></header><form class="members-search"><label for="member-query">${communityText('Никнейм или BattleTag','Nickname or BattleTag')}</label><div><input id="member-query" type="search" maxlength="80" autocomplete="off" placeholder="BattleTag"><button class="btn primary" type="submit">${communityText('Найти','Search')}</button></div></form><p data-member-count class="muted" role="status"></p><div class="members-grid"></div><button type="button" class="btn members-more" hidden>${communityText('Показать ещё','Show more')}</button></main></div>`;
  const root=app.querySelector('.community-page'),grid=root.querySelector('.members-grid'),more=root.querySelector('.members-more'),count=root.querySelector('[data-member-count]');
  let next=null,query=memberDirectoryQuery,generation=0;
  root.querySelector('input').value=query;
  const actionText=r=>({self:communityText('Мой профиль','My profile'),friends:communityText('В друзьях','Friends'),outgoing:communityText('Заявка отправлена','Request sent'),incoming:communityText('Принять заявку','Accept request'),none:communityText('Добавить в друзья','Add friend')})[r];
  async function load(append=false){
    const ticket=++generation;more.disabled=true;count.textContent=communityText('Загрузка…','Loading…');
    if(!append)grid.innerHTML=loadingBox();
    try{
      const data=await communityApi('/community/members?q='+encodeURIComponent(query)+(append&&next?'&after='+encodeURIComponent(next):''));
      if(!root.isConnected||ticket!==generation)return;
      if(!append)grid.innerHTML='';
      for(const member of data.items){
        const card=document.createElement('article');card.className='member-card';
        const profile=href('player',member.tag),enabled=AUTH.user&&['none','incoming'].includes(member.relation);
        card.innerHTML=`<a class="member-identity" href="${profile}"><img class="member-avatar" src="/assets/chaos/w3-avatar-v1.svg" alt="" width="56" height="56"><span><b>${playerLabel(member.tag)}</b><small>${esc(member.tag)}</small></span></a><span class="member-role">${esc(member.role?roleName(member.role):communityText('Участник','Member'))}</span><div class="member-actions"><a class="btn ghost2" href="${profile}">${communityText('Профиль','Profile')}</a>${AUTH.user?`<button type="button" class="btn ghost2" data-friend ${enabled?'':'disabled'}>${actionText(member.relation)}</button>`:`<a class="btn ghost2" href="${esc(loginUrl())}">${communityText('Войти и добавить','Sign in to add')}</a>`}</div><small class="member-status" role="status"></small>`;
        grid.append(card);
        fetch('/account-profile?tag='+encodeURIComponent(member.tag)).then(r=>r.ok?r.json():null).then(p=>{if(card.isConnected&&p?.avatar&&safeWebUrl(p.avatar))card.querySelector('img').src=p.avatar;}).catch(()=>{});
        const button=card.querySelector('[data-friend]');
        if(enabled)button.onclick=async()=>{button.disabled=true;const status=card.querySelector('.member-status');status.textContent='';try{await communityApi('/profile-social/friend?tag='+encodeURIComponent(member.tag),{action:member.relation==='incoming'?'accept':'request'});member.relation=member.relation==='incoming'?'friends':'outgoing';button.textContent=actionText(member.relation);}catch(e){status.textContent=e.message;button.disabled=false;}};
      }
      if(!data.items.length&&!append)grid.innerHTML=`<p class="account-empty">${communityText('Никого не найдено. Попробуйте другой никнейм.','No members found. Try another nickname.')}</p>`;
      next=data.next;more.hidden=!next;count.textContent=communityText('Найдено участников: ','Members found: ')+fmtInt(data.total);
    }catch(e){if(root.isConnected&&ticket===generation){count.textContent=e.message;if(!append)grid.innerHTML='';more.hidden=false;more.textContent=communityText('Повторить','Retry');}}
    finally{if(ticket===generation)more.disabled=false;}
  }
  root.querySelector('form').onsubmit=e=>{e.preventDefault();query=memberDirectoryQuery=root.querySelector('input').value.trim();next=null;more.textContent=communityText('Показать ещё','Show more');load();};
  more.onclick=()=>load(!!next);return load();
};

const TREE_COLORS={red:'#ff526d',gold:'#ffd36b',blue:'#54c9ff',green:'#48e4a1',purple:'#bd8aff',pink:'#ff8bd8'};
const TREE_SHAPES={ball:'●',star:'★',heart:'♥',diamond:'◆'};
function communityTreeArt(){return `<svg class="community-tree-art" viewBox="0 0 400 500" aria-hidden="true"><ellipse cx="200" cy="468" rx="178" ry="23" fill="#b8dfec" opacity=".12"/><path d="M182 410h36v55h-36z" fill="#815235"/><path d="m200 72 87 134h-40l86 119h-53l94 123H26l94-123H67l86-119h-40z" fill="#12583f"/><path d="m200 72 0 366H43l96-123H87l87-119h-40z" fill="#21885a"/><path d="m200 72 57 109h-29l54 99h-38l61 116H200z" fill="#42b77d" opacity=".25"/><path d="m200 21 9 22 24 2-18 16 5 24-20-13-21 13 6-24-19-16 25-2z" fill="#ffdc73"/><g fill="none" stroke="#ffe1a1" stroke-width="3" opacity=".65"><path d="M146 178q56 35 110 0M104 281q98 50 192 0M60 395q138 60 280 0"/></g></svg>`;}
function communityTreeBanner(){
  if(!window.W3_NEW_DESIGN)return '';
  return `<section class="community-tree-banner" aria-label="${t('nav.tree')}"><div class="tree-banner-art">${communityTreeArt()}</div><div class="tree-banner-copy"><span class="tree-kicker">${communityText('ВМЕСТЕ · УКРАШАЕМ ДО 31 ДЕКАБРЯ','TOGETHER · DECORATE UNTIL DECEMBER 31')}</span><h2>${communityText('ОБЩАЯ ЁЛКА W3BATTLE','W3BATTLE COMMUNITY TREE')}</h2><p>${communityText('Повесь свою игрушку и оставь пожелание. В новогоднюю ночь ёлка засияет вместе со всеми участниками.','Hang your ornament and leave a wish. Our tree lights up with the community on New Year’s Eve.')}</p><div class="tree-banner-meta" data-tree-meta aria-live="polite">${communityText('Загрузка ёлки…','Loading tree…')}</div></div><a class="btn tree-join" href="/tree">${communityText('Украсить ёлку','Decorate the tree')} <span aria-hidden="true">→</span></a></section>`;
}
async function communityTreeBannerLoad(){
  if(!window.W3_NEW_DESIGN)return;
  const box=app.querySelector('[data-tree-meta]');if(!box)return;
  try{const d=await communityApi('/community/tree');if(!box.isConnected)return;box.innerHTML=`<span><b>${fmtInt(d.total)}</b> ${communityText('игрушек','ornaments')}</span><span>${d.open?`${Math.max(0,Math.ceil((d.closes-Date.now())/86400000))} ${communityText('дней до Нового года','days until New Year')}`:communityText('С Новым годом!','Happy New Year!')}</span>${d.items.length?`<span>${communityText('Недавно: ','Recent: ')}${d.items.slice(0,3).map(x=>esc(x.tag.split('#')[0])).join(', ')}</span>`:''}`;if(!d.open){const banner=box.closest('.community-tree-banner');banner.querySelector('.tree-kicker').textContent=communityText('НОВОГОДНЯЯ ЁЛКА · ','NEW YEAR TREE · ')+d.year;banner.querySelector('.tree-join').textContent=communityText('Посмотреть ёлку →','View the tree →');}}
  catch{if(box.isConnected)box.textContent=communityText('Счётчик временно недоступен','Count temporarily unavailable');}
}
pages.tree=async function(){
  app.innerHTML=`<div class="wrap"><main class="page community-page tree-page"><header><span class="eyebrow">W3Battle · ${communityText('Встречаем Новый год вместе','Celebrate together')}</span><h1>${communityText('Общая новогодняя ёлка','Community Christmas tree')}</h1><p class="muted">${communityText('Одна игрушка от каждого участника. Выбери украшение и оставь пожелание сообществу.','One ornament from each member. Pick a decoration and leave a wish for the community.')}</p></header><div class="tree-layout"><section class="tree-stage"><div class="tree-stage-top"><span data-tree-total>…</span><span data-tree-year></span></div><div class="tree-scene">${communityTreeArt()}<div class="tree-ornaments"></div></div><div class="tree-selection" aria-live="polite">${communityText('Нажми на игрушку, чтобы прочитать пожелание','Select an ornament to read its wish')}</div></section><aside class="tree-editor panel pad"></aside></div><section class="tree-wishes"><div class="sec-h"><h2>${communityText('Пожелания участников','Community wishes')}</h2></div><div class="tree-wish-list"></div><button class="btn" type="button" data-tree-more hidden>${communityText('Показать ещё','Show more')}</button></section><p role="status" data-tree-status></p></main></div>`;
  const root=app.querySelector('.tree-page'),editor=root.querySelector('.tree-editor'),status=root.querySelector('[data-tree-status]'),list=root.querySelector('.tree-wish-list'),more=root.querySelector('[data-tree-more]');
  let data,next=null;
  const date=at=>new Date(at).toLocaleDateString(lang,{day:'numeric',month:'long'});
  function select(item){root.querySelector('.tree-selection').innerHTML=`<a href="${href('player',item.tag)}"><b>${esc(item.tag)}</b></a><p>${esc(item.wish)}</p>`;}
  function wishes(items,append){
    if(!append)list.innerHTML='';
    for(const item of items){const card=document.createElement('article');card.className='tree-wish';card.innerHTML=`<span class="wish-ornament" style="--toy:${TREE_COLORS[item.color]}">${TREE_SHAPES[item.shape]}</span><div><a href="${href('player',item.tag)}">${playerLabel(item.tag)}</a><small>${date(item.at)}</small><p>${esc(item.wish)}</p></div>${AUTH.user&&(sameTag(item.tag,AUTH.user.battletag)||isStaff())?`<button type="button" class="tree-delete" aria-label="${communityText('Удалить игрушку','Remove ornament')}">×</button>`:''}`;list.append(card);const del=card.querySelector('button');if(del)del.onclick=async()=>{if(!confirm(communityText('Удалить игрушку и пожелание?','Remove this ornament and wish?')))return;del.disabled=true;try{await communityApi('/community/tree-delete',{id:item.id});await load();}catch(e){status.textContent=e.message;del.disabled=false;}};}
    if(!list.children.length)list.innerHTML=`<p class="account-empty">${communityText('Пока здесь тихо. Повесь первую игрушку!','It’s quiet here. Hang the first ornament!')}</p>`;
  }
  function form(){
    if(!data.open){editor.innerHTML=`<h2>${communityText('С Новым годом!','Happy New Year!')}</h2><p>${communityText('Ёлка засияла! Украшения и пожелания этого года остаются здесь на память.','Our tree is shining! This year’s ornaments and wishes stay here as a keepsake.')}</p>`;return;}
    if(!AUTH.user){editor.innerHTML=`<h2>${communityText('Твоя игрушка','Your ornament')}</h2><p>${communityText('Войди через Battle.net, чтобы украсить общую ёлку и подписать пожелание своим никнеймом.','Sign in with Battle.net to decorate our tree and leave a wish under your name.')}</p><a class="btn primary" href="${esc(loginUrl())}">${communityText('Войти и украсить','Sign in to decorate')}</a>`;return;}
    let color=data.mine?.color||'gold',shape=data.mine?.shape||'ball';
    const colors=communityText('Красный|Золотой|Голубой|Зелёный|Фиолетовый|Розовый','Red|Gold|Blue|Green|Purple|Pink').split('|');
    const shapes=communityText('Шар|Звезда|Сердце|Кристалл','Bauble|Star|Heart|Crystal').split('|');
    editor.innerHTML=`<h2>${communityText('Твоя игрушка','Your ornament')}</h2><form><fieldset><legend>${communityText('Форма','Shape')}</legend><div class="tree-options">${Object.entries(TREE_SHAPES).map(([k,v],i)=>`<button type="button" data-shape="${k}" aria-label="${shapes[i]}" aria-pressed="${k===shape}">${v}</button>`).join('')}</div></fieldset><fieldset><legend>${communityText('Цвет','Color')}</legend><div class="tree-options">${Object.entries(TREE_COLORS).map(([k,v],i)=>`<button type="button" data-color="${k}" style="--toy:${v}" aria-label="${colors[i]}" aria-pressed="${k===color}"><i></i></button>`).join('')}</div></fieldset><label for="tree-wish">${communityText('Пожелание сообществу','Your wish to the community')}</label><textarea id="tree-wish" required maxlength="240" rows="4" placeholder="${communityText('Пусть в новом году…','May the new year…')}">${esc(data.mine?.wish||'')}</textarea><small class="muted">${communityText('До 240 символов. Свою игрушку можно изменить до Нового года (МСК).','Up to 240 characters. You can edit your ornament until New Year (Moscow time).')}</small><button type="submit" class="btn tree-join">${data.mine?communityText('Сохранить изменения','Save changes'):communityText('Повесить игрушку','Hang ornament')}</button><p role="status" class="tree-form-status"></p></form>`;
    editor.querySelectorAll('[data-shape],[data-color]').forEach(button=>button.onclick=()=>{if(button.dataset.shape)shape=button.dataset.shape;else color=button.dataset.color;editor.querySelectorAll('[data-shape]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.shape===shape));editor.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===color));});
    editor.querySelector('form').onsubmit=async e=>{e.preventDefault();const button=editor.querySelector('[type=submit]'),message=editor.querySelector('.tree-form-status');button.disabled=true;message.textContent=communityText('Сохраняем…','Saving…');try{await communityApi('/community/tree',{shape,color,wish:editor.querySelector('textarea').value});await load();status.textContent=communityText('Твоя игрушка на общей ёлке!','Your ornament is on the community tree!');}catch(err){message.textContent=err.message;button.disabled=false;}};
  }
  async function load(append=false){
    more.disabled=true;
    try{const result=await communityApi('/community/tree'+(append&&next?'?before='+next:''));if(!root.isConnected)return;data=result;next=data.next;more.hidden=!next;
      if(!append){root.querySelector('[data-tree-total]').textContent=fmtInt(data.total)+' '+communityText('игрушек','ornaments');root.querySelector('[data-tree-year]').textContent=data.year+' → '+(data.year+1);root.querySelector('.tree-stage').classList.toggle('tree-lit',!data.open);
        const toys=root.querySelector('.tree-ornaments');toys.innerHTML='';
        data.ornaments.forEach((item,i)=>{const y=25+Math.sqrt((i+.5)/Math.max(data.ornaments.length,1))*60,x=50+(((i*.61803398875)%1)-.5)*(y-8)*.95;const toy=document.createElement('button');toy.type='button';toy.className='tree-toy';toy.style.cssText=`left:${x}%;top:${y}%;--toy:${TREE_COLORS[item.color]}`;toy.textContent=TREE_SHAPES[item.shape];toy.setAttribute('aria-label',item.tag+': '+item.wish);toy.title=item.tag;toy.onclick=()=>select(item);toys.append(toy);});
        form();root.querySelector('.tree-selection').textContent=data.ornaments.length?communityText('Нажми на игрушку, чтобы прочитать пожелание','Select an ornament to read its wish'):communityText('Твоя игрушка может стать первой','Your ornament can be the first');
      }
      wishes(data.items,append);more.textContent=communityText('Показать ещё','Show more');
    }catch(e){if(root.isConnected){status.textContent=e.message;more.hidden=false;more.textContent=communityText('Повторить','Retry');}}
    finally{more.disabled=false;}
  }
  more.onclick=()=>load(!!next);await load();
};
