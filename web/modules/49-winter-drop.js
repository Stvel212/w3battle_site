/* W3Battle winter drop. Authenticated play with server-verified shared results. */
(() => {
 if(!window.W3_NEW_DESIGN)return;
 if(window.__w3WinterDrop)return;window.__w3WinterDrop=true;
const DROP_VERSION=1, DROP_MAX_FRAMES=10800;
function dropRandom(seed){let value=seed>>>0;return()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};}
function dropRank(caught){return [[150,'Grand Master'],[125,'Master'],[100,'Adept'],[75,'Diamond'],[50,'Platinum'],[25,'Gold'],[10,'Silver'],[0,'Bronze']].find(([n])=>caught>=n)?.[1]||'Bronze';}
class WinterDrop {
  constructor(width=960,height=420,random=Math.random){this.width=width;this.height=height;this.random=random;this.reset();}
  reset(){this.x=this.width/2;this.target=this.x;this.bagWidth=Math.min(120,this.width*.19);this.lives=3;this.elapsed=0;this.spawnIn=.5;this.items=[];this.mode='ready';this.caught=0;}
  start(){this.reset();this.mode='playing';}
  resize(width,height){const ratio=width/this.width;this.x*=ratio;this.target*=ratio;for(const item of this.items)item.x*=ratio;this.width=width;this.height=height;this.bagWidth=Math.min(120,width*.19);}
  move(x){this.target=Math.max(this.bagWidth/2,Math.min(this.width-this.bagWidth/2,x));}
  step(dt,direction=0){
   if(this.mode!=='playing')return;
   dt=Math.max(0,Math.min(dt,.05));this.elapsed+=dt;
   if(direction)this.move(this.target+direction*Math.max(360,this.width*.8)*dt);
   this.x=this.target;
   this.spawnIn-=dt;
   if(this.spawnIn<=0){const r=this.random();this.items.push({x:22+this.random()*(this.width-44),y:-24,type:r<.22?'bomb':r>.88?'gold':'gift',turn:this.random()*6.28,speed:90+Math.min(210,this.elapsed*2.2)});this.spawnIn=Math.max(.32,.84-this.elapsed*.004);}
   const catchY=this.height-55;
   for(const item of this.items){
    const before=item.y;item.y+=item.speed*dt;item.turn+=dt*.8;
    if(before<catchY&&item.y>=catchY&&Math.abs(item.x-this.x)<this.bagWidth/2+12){item.done=true;if(item.type==='bomb')this.lives--;else{this.caught++;}}
    else if(item.y>this.height+22){item.done=true;if(item.type!=='bomb')this.lives--;}
    if(this.lives<=0){this.lives=0;this.mode='over';break;}
   }
   this.items=this.items.filter(item=>!item.done);
  }
 }

 const copy={
  ru:['НОВОГОДНИЙ ДРОП','Лови иконки рас — избегай бомб','Играть','Продолжить','Ещё раз','Пауза','Игра окончена','Подарок +10 · золотой +30. Бомба или пропущенный подарок — минус жизнь.','Мышь / ← → / A D · на телефоне двигай мешок пальцем','Твой рекорд','Последние попытки','Пока нет игр','Результаты сохраняются в этом браузере','Подарков поймано','Очки','Жизни','Пауза: P или Esc'],
  en:['NEW YEAR DROP','Catch race icons — avoid bombs','Play','Resume','Play again','Paused','Game over','Gift +10 · golden +30. A bomb or missed gift costs one life.','Mouse / ← → / A D · drag the bag on your phone','Your best','Recent attempts','No games yet','Results are saved in this browser','Gifts caught','Score','Lives','Pause: P or Esc'],
  uk:['НОВОРІЧНИЙ ДРОП','Лови подарунки — уникай бомб','Грати','Продовжити','Ще раз','Пауза','Гру завершено','Подарунок +10 · золотий +30. Бомба або пропущений подарунок — мінус життя.','Миша / ← → / A D · на телефоні рухай мішок пальцем','Твій рекорд','Останні спроби','Ігор ще немає','Результати зберігаються в цьому браузері','Спіймано подарунків','Очки','Життя','Пауза: P або Esc'],
  de:['NEUJAHRS-DROP','Geschenke fangen — Bomben meiden','Spielen','Weiter','Erneut spielen','Pause','Spiel vorbei','Geschenk +10 · Gold +30. Bombe oder verpasstes Geschenk: ein Leben weniger.','Maus / ← → / A D · am Handy den Sack ziehen','Dein Rekord','Letzte Versuche','Noch keine Spiele','Ergebnisse werden in diesem Browser gespeichert','Geschenke gefangen','Punkte','Leben','Pause: P oder Esc'],
  fr:['CADEAUX DU NOUVEL AN','Attrape les cadeaux — évite les bombes','Jouer','Reprendre','Rejouer','Pause','Partie terminée','Cadeau +10 · doré +30. Bombe ou cadeau manqué : une vie en moins.','Souris / ← → / A D · glisse le sac sur mobile','Ton record','Derniers essais','Aucune partie','Résultats enregistrés dans ce navigateur','Cadeaux attrapés','Score','Vies','Pause : P ou Échap'],
  pl:['NOWOROCZNY DROP','Łap prezenty — unikaj bomb','Graj','Wznów','Jeszcze raz','Pauza','Koniec gry','Prezent +10 · złoty +30. Bomba lub pominięty prezent zabiera życie.','Mysz / ← → / A D · na telefonie przesuwaj worek','Twój rekord','Ostatnie próby','Brak gier','Wyniki są zapisywane w tej przeglądarce','Złapane prezenty','Punkty','Życia','Pauza: P lub Esc'],
  'pt-BR':['PRESENTES DE ANO NOVO','Pegue presentes — evite bombas','Jogar','Continuar','Jogar de novo','Pausa','Fim de jogo','Presente +10 · dourado +30. Bomba ou presente perdido custa uma vida.','Mouse / ← → / A D · arraste o saco no celular','Seu recorde','Últimas tentativas','Nenhuma partida','Resultados salvos neste navegador','Presentes coletados','Pontos','Vidas','Pausa: P ou Esc'],
  sr:['НОВОГОДИШЊИ ДРОП','Хватај поклоне — избегавај бомбе','Играј','Настави','Поново','Пауза','Крај игре','Поклон +10 · златни +30. Бомба или пропуштен поклон одузима живот.','Миш / ← → / A D · на телефону померај врећу прстом','Твој рекорд','Последњи покушаји','Још нема игара','Резултати се чувају у овом прегледачу','Ухваћени поклони','Поени','Животи','Пауза: P или Esc'],
  ko:['새해 선물 받기','선물을 받고 폭탄을 피하세요','시작','계속','다시 하기','일시 정지','게임 종료','선물 +10 · 황금 선물 +30. 폭탄이나 놓친 선물은 생명 하나를 잃습니다.','마우스 / ← → / A D · 휴대폰에서는 자루를 드래그하세요','최고 기록','최근 도전','아직 기록이 없습니다','이 브라우저에 기록이 저장됩니다','받은 선물','점수','생명','일시 정지: P 또는 Esc'],
  zh:['新年礼物雨','接住礼物，躲开炸弹','开始','继续','再玩一次','已暂停','游戏结束','礼物 +10 · 金色礼物 +30。炸弹或漏接礼物会失去一条生命。','鼠标 / ← → / A D · 手机上拖动礼物袋','最佳成绩','最近游戏','暂无记录','成绩保存在此浏览器中','接住的礼物','分数','生命','暂停：P 或 Esc']
 };
 const sharedCopy={
 ru:['Рекорд проекта','Твой рекорд','Последние игры','Поймано','Ранг','Пока нет игр','Сохраняем результат…','Не удалось сохранить. Повторить','Не удалось начать игру. Попробуй ещё раз.','Каждая иконка расы считается за одну. Бомба или пропущенная иконка — минус жизнь. Раунд — до 3 минут.','Не удалось обновить результаты'],
 en:['Project record','Your record','Recent games','Caught','Rank','No games yet','Saving result…','Save failed. Retry','Could not start. Try again.','Each race icon counts as one. A bomb or missed icon costs one life.','Could not refresh results'],
 uk:['Рекорд проєкту','Твій рекорд','Останні ігри','Подарунки','Ранг','Ігор ще немає','Зберігаємо результат…','Не збережено. Повторити','Не вдалося почати. Спробуй ще раз.','Кожен подарунок — один. Бомба або пропущений подарунок — мінус життя.','Не вдалося оновити результати'],
 de:['Projektrekord','Dein Rekord','Letzte Spiele','Geschenke','Rang','Noch keine Spiele','Ergebnis wird gespeichert…','Speichern fehlgeschlagen. Erneut versuchen','Start fehlgeschlagen. Erneut versuchen.','Jedes Geschenk zählt einmal. Bombe oder verpasstes Geschenk: ein Leben weniger.','Ergebnisse konnten nicht aktualisiert werden'],
 fr:['Record du projet','Ton record','Dernières parties','Cadeaux','Rang','Aucune partie','Enregistrement…','Échec. Réessayer','Impossible de démarrer. Réessaie.','Chaque cadeau compte pour un. Bombe ou cadeau manqué : une vie en moins.','Actualisation impossible'],
 pl:['Rekord projektu','Twój rekord','Ostatnie gry','Prezenty','Ranga','Brak gier','Zapisywanie…','Błąd zapisu. Ponów','Nie udało się rozpocząć. Spróbuj ponownie.','Każdy prezent liczy się jako jeden. Bomba lub pominięty prezent zabiera życie.','Nie udało się odświeżyć wyników'],
 'pt-BR':['Recorde do projeto','Seu recorde','Últimas partidas','Presentes','Rank','Nenhuma partida','Salvando…','Falha ao salvar. Tentar novamente','Falha ao iniciar. Tente novamente.','Cada presente conta um. Bomba ou presente perdido custa uma vida.','Falha ao atualizar resultados'],
 sr:['Рекорд пројекта','Твој рекорд','Последње игре','Поклони','Ранг','Још нема игара','Чувамо резултат…','Није сачувано. Покушај поново','Није могуће почети. Покушај поново.','Сваки поклон броји се једном. Бомба или пропуштен поклон одузима живот.','Освежавање није успело'],
 ko:['전체 최고 기록','내 최고 기록','최근 게임','선물','등급','아직 기록이 없습니다','저장 중…','저장 실패. 다시 시도','시작 실패. 다시 시도하세요.','선물 하나당 1개입니다. 폭탄이나 놓친 선물은 생명 하나를 잃습니다.','기록을 새로고침할 수 없습니다'],
 zh:['全站纪录','我的纪录','最近游戏','礼物','段位','暂无记录','正在保存…','保存失败，重试','启动失败，请重试。','每份礼物计为一份。炸弹或漏接礼物会失去一条生命。','无法刷新成绩']
 };
 const introCopy={ru:['МИНИ-ИГРА W3BATTLE','Иконка расы','Бомба','Пропуск'],en:['W3BATTLE MINI-GAME','Race icon','Bomb','Missed icon'],uk:['МІНІГРА W3BATTLE','Іконка раси','Бомба','Пропуск'],de:['W3BATTLE MINISPIEL','Volkssymbol','Bombe','Verpasst'],fr:['MINI-JEU W3BATTLE','Icône de race','Bombe','Icône manquée'],pl:['MINIGRA W3BATTLE','Ikona rasy','Bomba','Pominięcie'],'pt-BR':['MINIJOGO W3BATTLE','Ícone de raça','Bomba','Ícone perdido'],sr:['МИНИ-ИГРА W3BATTLE','Икона расе','Бомба','Пропуст'],ko:['W3BATTLE 미니게임','종족 아이콘','폭탄','놓친 아이콘'],zh:['W3BATTLE 小游戏','种族图标','炸弹','漏接图标']};
 // The results are asked for only where the game stands, on the home page, and only for a visitor who is signed in. The page
 // says from its start when nobody is (data-signed-out, src/web-page.js). Until /auth/me has answered, anyone else is taken
 // for signed in, so that the request leaves as early as the page's own. An old link /#/ladder is not the home page.
 const PERIOD=30000,signedIn=()=>AUTH.checked?!!AUTH.user:!('signedOut' in document.documentElement.dataset),atHome=()=>location.pathname==='/'&&!location.hash.startsWith('#/');
 let shared=null,refused=false,failed=false,asked=-PERIOD,timer=0;
 async function api(path,body){const response=await fetch('/winter-drop/'+path,{credentials:'same-origin',cache:'no-store',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});if(response.status===401||response.status===403){refused=true;asked=-PERIOD;clearTimeout(timer);mount();throw Error('auth');}if(!response.ok)throw Error('request');return response.json();}
 // Once in PERIOD, whoever calls: the timer, the home page drawn (twice while it opens), the account made known, the window
 // returned to. Where there is nothing to ask for the timer is not set again, and the next of these calls sets it.
 async function refresh(){
  clearTimeout(timer);
  if(document.hidden||!atHome()||!signedIn())return;
  const rest=asked+PERIOD-performance.now();timer=setTimeout(refresh,rest>0?rest:PERIOD);
  if(rest>0)return;
  asked=performance.now();
  try{shared=await api('stats');refused=failed=false;mount();active?.dispatchEvent(new Event('drop-stats'));}catch{failed=true;active?.dispatchEvent(new Event('drop-stats-error'));}
 }
 let dispose=null,active=null;
 // Rounds like those to come: until the results are here they hold the lines of the side cards, unseen (.drop-waiting in
 // web/new-design/design.css). So the game is drawn with the home page itself, and nothing below it moves when they are in.
 const like=rank=>({by:'Somebody#12345',caught:100,rank,at:Date.now()}),places={record:like('Grand Master'),personal:like('Gold'),recent:['Platinum','Gold','Platinum','Gold','Platinum'].map(like)};
 // On every change of the page: the game is put into the home page, and goes when the visitor is found not signed in.
 function mount(){
  const home=document.querySelector('.d2home');
  if(refused||!signedIn()){shared=null;if(active){dispose?.();active.remove();dispose=null;active=null;}return;}
  if(active&&!active.isConnected){dispose?.();dispose=null;active=null;}
  if(!home||active)return;
  const section=document.createElement('section');active=section;section.id='newyear-drop';section.className='winter-drop';
  section.innerHTML='<header class="drop-heading"><h2></h2><p></p></header><div class="drop-layout"><div class="drop-field"><canvas tabindex="0"></canvas><div class="drop-hud"><b class="drop-score">0</b><div><span class="drop-lives"></span><button type="button" class="drop-pause">Ⅱ</button></div></div><div class="drop-overlay"><div class="drop-intro-icon" aria-hidden="true">✦</div><h3></h3><p class="drop-rules"></p><button type="button" class="drop-start"></button><small class="drop-help"></small></div><div class="drop-announcement" role="status" aria-live="polite"></div></div><aside class="drop-sidebar"><div class="drop-record"><span class="drop-crown" aria-hidden="true">♛</span><h3></h3><b>0</b><p></p></div><div class="drop-personal"><h3></h3><b>—</b><span></span></div><div class="drop-history"><h3></h3><ol></ol></div></aside></div><p class="drop-controls"></p><p class="drop-network" role="status"></p>';
  let chat=home.querySelector('.d2chat');while(chat&&chat.parentElement!==home)chat=chat.parentElement;home.insertBefore(section,chat||null);
  const $=s=>section.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),field=$('.drop-field'),overlay=$('.drop-overlay'),start=$('.drop-start'),pause=$('.drop-pause');
  $('.drop-controls').remove();
  $('.drop-intro-icon').removeAttribute('aria-hidden');
  const legend=document.createElement('div');legend.className='drop-legend';legend.innerHTML='<span><i class="drop-race-chip" aria-hidden="true"></i><em></em><b>+1</b></span><span><i aria-hidden="true">💣</i><em></em><b>−1 ♥</b></span><span><i aria-hidden="true">↓</i><em></em><b>−1 ♥</b></span>';overlay.insertBefore(legend,$('.drop-rules'));overlay.insertBefore($('.drop-help'),start);
  const abort=new AbortController(),signal=abort.signal;
  const raceRects=[[0,0,64,64],[66,0,64,64],[0,66,64,64],[66,66,64,64],[132,0,64,64],[132,66,64,64],[0,132,64,64],[66,132,64,64],[132,132,64,64],[198,0,64,64],[198,66,64,64],[198,132,64,64],[0,198,64,64],[66,198,64,64],[132,198,64,64],[198,198,64,64],[264,0,64,64],[264,66,64,64],[264,132,64,64],[264,198,64,64],[0,264,64,64],[66,264,64,64]];const atlas=new Image();atlas.src='/assets/chaos/winter-races-v1.webp';const atlasReady=atlas.decode();atlasReady.catch(()=>{});
  const game=new WinterDrop();let last=0,frame=0,keys=new Set(),finished=false,inView=true,snow=!document.querySelector('.preview-snow')?.hidden,hud='',run=null,moves=[],accumulator=0,pending=null,saving=false;
  const locale=()=>copy[document.documentElement.lang]?document.documentElement.lang:'en',words=()=>copy[locale()],labels=()=>sharedCopy[locale()];
  const retry=document.createElement('button');retry.type='button';retry.className='drop-retry';retry.hidden=true;overlay.append(retry);retry.onclick=()=>saveResult();
  section.addEventListener('drop-stats',()=>{stats();$('.drop-network').textContent='';},{signal});section.addEventListener('drop-stats-error',()=>{$('.drop-network').textContent=labels()[10];},{signal});
  function stats(){const c=labels(),{record,personal,recent}=shared||places,when=new Intl.DateTimeFormat(locale(),{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});section.classList.toggle('drop-waiting',!shared);$('.drop-record h3').textContent=c[0];$('.drop-record b').textContent=shared&&record?record.caught:'—';$('.drop-record p').textContent=record?record.by+' · '+record.rank:c[5];$('.drop-personal h3').textContent=c[1];$('.drop-personal b').textContent=shared&&personal?personal.caught:'—';$('.drop-personal span').textContent=personal?.rank||'Bronze';$('.drop-history h3').textContent=c[2];const list=$('.drop-history ol');list.replaceChildren();if(!recent.length){const li=document.createElement('li');li.className='drop-empty';li.textContent=c[5];list.append(li);}for(const r of recent.slice(0,5)){const li=document.createElement('li'),info=document.createElement('div'),name=document.createElement('a'),meta=document.createElement('span'),count=document.createElement('b');name.textContent=r.by.split('#')[0];meta.textContent=r.rank+' · '+when.format(r.at);count.textContent=r.caught;
    const portrait=document.createElement('a'),image=document.createElement('img');
    portrait.className='drop-avatar';image.width=image.height=40;image.alt='';image.decoding='async';
    if(shared){
     name.href=portrait.href='/player/'+encodeURIComponent(r.by);name.title=portrait.title=r.by;portrait.setAttribute('aria-label',r.by);
     image.addEventListener('error',()=>{image.src='/assets/chaos/w3-avatar-v1.svg';},{once:true});
     image.src='/account-profile/avatar?tag='+encodeURIComponent(r.by);
    }
    portrait.append(image);info.append(name,meta);li.append(portrait,info,count);list.append(li);}}
  function paintUI(){const c=words(),intro=introCopy[locale()];$('.drop-heading h2').textContent=c[0];$('.drop-heading p').textContent=c[1];overlay.dataset.mode=game.mode;$('.drop-intro-icon').textContent=intro[0];legend.querySelectorAll('em').forEach((el,i)=>el.textContent=intro[i+1]);legend.hidden=game.mode==='over';const result=$('.drop-rules');result.replaceChildren();result.hidden=game.mode!=='over';if(game.mode==='over'){const count=document.createElement('strong'),rank=document.createElement('span');count.textContent=game.caught;rank.textContent=dropRank(game.caught);result.append(count,rank);}$('.drop-help').textContent=c[8]+' · '+c[16];overlay.querySelector('h3').textContent=c[game.mode==='over'?6:game.mode==='paused'?5:0];start.textContent=c[game.mode==='over'?4:game.mode==='paused'?3:2];overlay.hidden=game.mode==='playing';pause.disabled=game.mode!=='playing';pause.title=c[16];pause.setAttribute('aria-label',c[5]);canvas.setAttribute('aria-label',c[0]+'. '+labels()[9]+' '+c[8]);$('.drop-score').setAttribute('aria-label',labels()[3]+': '+game.caught);$('.drop-lives').setAttribute('aria-label',c[15]+': '+game.lives);stats();updateHud();}
  function updateHud(){const value=game.caught+':'+game.lives;if(hud===value)return;hud=value;$('.drop-score').textContent=game.caught;$('.drop-score').title=dropRank(game.caught);$('.drop-lives').textContent='♥'.repeat(game.lives)+'♡'.repeat(3-game.lives);$('.drop-score').setAttribute('aria-label',labels()[3]+': '+game.caught+' · '+dropRank(game.caught));$('.drop-lives').setAttribute('aria-label',words()[15]+': '+game.lives);}
  function pauseGame(){keys.clear();releasePointer();if(game.mode!=='playing')return;game.mode='paused';cancelAnimationFrame(frame);frame=0;accumulator=0;last=0;paintUI();draw();}
  async function saveResult(){if(!pending||saving)return;saving=true;start.disabled=true;retry.hidden=true;$('.drop-network').textContent=labels()[6];try{shared=await api('finish',pending);pending=null;stats();$('.drop-network').textContent='';}catch(e){if(e.message!=='auth'){retry.hidden=false;retry.textContent=labels()[7];$('.drop-network').textContent=labels()[7];}}finally{saving=false;start.disabled=!!pending;}}
  function finish(){if(finished)return;finished=true;pending={id:run.id,moves:[...moves]};paintUI();$('.drop-announcement').textContent=words()[6]+'. '+labels()[3]+': '+game.caught+' · '+dropRank(game.caught);saveResult();}
  let fieldSize='';
  function resize(){const rect=field.getBoundingClientRect(),size=rect.width+':'+rect.height;if(fieldSize&&fieldSize!==size)pauseGame();fieldSize=size;const ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(rect.width*ratio);canvas.height=Math.round(rect.height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw();}
  function round(x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
  function tree(x,y,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-h);ctx.lineTo(x-h*.34,y);ctx.lineTo(x+h*.34,y);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(x,y-h*.76);ctx.lineTo(x-h*.44,y+10);ctx.lineTo(x+h*.44,y+10);ctx.closePath();ctx.fill();}
  function present(item){ctx.save();ctx.translate(item.x/960*field.clientWidth,item.y/420*field.clientHeight);ctx.rotate(Math.sin(item.turn)*.25);if(item.type==='bomb'){ctx.fillStyle='#262c42';ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#9ca5bf';ctx.lineWidth=2;ctx.stroke();round(-4,-20,8,7,2,'#8790a7');ctx.strokeStyle='#ffb94a';ctx.beginPath();ctx.moveTo(0,-20);ctx.quadraticCurveTo(8,-28,12,-20);ctx.stroke();ctx.fillStyle='#ff634f';ctx.beginPath();ctx.arc(12,-20,3,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ff6970';ctx.font='bold 17px system-ui';ctx.textAlign='center';ctx.fillText('×',0,6);}else{const size=field.clientWidth<600?32:38;round(-size/2-2,-size/2-2,size+4,size+4,5,'#b6a378');if(atlas.complete&&atlas.naturalWidth){const r=raceRects[Math.floor((item.x*31+item.speed*7)%raceRects.length)];ctx.drawImage(atlas,...r,-size/2,-size/2,size,size);}else round(-size/2,-size/2,size,size,3,'#233449');}ctx.restore();}
  function draw(){if(!ctx)return;const w=field.clientWidth,h=field.clientHeight;ctx.clearRect(0,0,w,h);const sky=ctx.createLinearGradient(0,0,w,h);sky.addColorStop(0,'#0c1324');sky.addColorStop(.55,'#181226');sky.addColorStop(1,'#351722');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
   const glow=ctx.createRadialGradient(w*.7,h*.1,10,w*.7,h*.1,w*.55);glow.addColorStop(0,'#20575438');glow.addColorStop(1,'#20575400');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#ffe7b8';ctx.beginPath();ctx.arc(w*.13,83,23,0,Math.PI*2);ctx.fill();ctx.fillStyle='#101526';ctx.beginPath();ctx.arc(w*.13+10,75,22,0,Math.PI*2);ctx.fill();
   for(let i=0;i<65;i++){const x=((i*137.2+37)%1000)/1000*w,y=((i*73.3+(snow?game.elapsed*9:0))%380)/420*h;ctx.fillStyle=i%3?'#ffffff59':'#ffffff9c';ctx.beginPath();ctx.arc(x,y,i%3===0?1.6:.8,0,Math.PI*2);ctx.fill();}
   for(let i=0;i<Math.ceil(w/38)+1;i++)tree(i*38,h-23,52+(i*29)%57,i%2?'#102b26':'#14372b');
   ctx.fillStyle='#d7e1ef';ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(0,h-17);for(let x=0;x<=w+30;x+=30)ctx.lineTo(x,h-15-Math.sin(x*.035)*5);ctx.lineTo(w,h);ctx.fill();
   for(const item of game.items)present(item);
   const x=game.x/960*w,b=game.bagWidth/960*w,y=h-54;ctx.fillStyle='#0004';ctx.beginPath();ctx.ellipse(x,h-9,b*.64,7,0,0,Math.PI*2);ctx.fill();const bag=ctx.createLinearGradient(0,y,0,h);bag.addColorStop(0,'#df335c');bag.addColorStop(1,'#981b40');round(x-b/2,y,b,43,14,bag);round(x-b/2-3,y-5,b+6,11,6,'#fff4e4');ctx.fillStyle='#ffe6a7';ctx.font='900 20px system-ui';ctx.textAlign='center';ctx.fillText('W3',x,y+29);
  }
  function loop(now){frame=0;if(!section.isConnected)return;const dt=last?Math.min((now-last)/1000,.05):0;last=now;accumulator+=dt;while(accumulator>=1/60&&game.mode==='playing'){const direction=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);game.move(Math.round(game.target+direction*768/60));moves.push(Math.round(game.target));game.step(1/60);accumulator-=1/60;if(moves.length===DROP_MAX_FRAMES)game.mode='over';}updateHud();draw();if(game.mode==='over')finish();if(game.mode==='playing')frame=requestAnimationFrame(loop);}
  async function play(){if(!inView||saving||pending)return;start.disabled=true;try{if(game.mode==='paused')game.mode='playing';else{await atlasReady;run=await api('start',{});if(!section.isConnected)return;if(run.version!==DROP_VERSION)throw Error('version');game.random=dropRandom(run.seed);game.start();finished=false;moves=[];accumulator=0;}last=0;hud='';paintUI();canvas.focus({preventScroll:true});if(!frame)frame=requestAnimationFrame(loop);}catch(e){if(e.message!=='auth')$('.drop-network').textContent=labels()[8];}finally{start.disabled=false;}}
  start.addEventListener('click',play,{signal});pause.addEventListener('click',pauseGame,{signal});
  let activePointer=null;
  function releasePointer(){const id=activePointer;activePointer=null;if(id!==null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);}
  const pointer=e=>{
   if(game.mode!=='playing'||!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;
   const r=canvas.getBoundingClientRect();if(r.width<=0||r.height<=0){pauseGame();return;}
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){pauseGame();return;}
   game.move(Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*960));
  };
  canvas.addEventListener('pointerdown',e=>{
   if(game.mode!=='playing'||e.isPrimary===false||e.button!==0)return;
   canvas.focus({preventScroll:true});
   // Mouse hover already controls the bag. Only touch/pen drags need capture.
   if(e.pointerType!=='mouse'){activePointer=e.pointerId;canvas.setPointerCapture(e.pointerId);}
   pointer(e);
  },{signal});
  canvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&activePointer===null||e.pointerId===activePointer)pointer(e);},{signal});
  canvas.addEventListener('pointerup',e=>{if(e.pointerId===activePointer)releasePointer();},{signal});
  canvas.addEventListener('pointercancel',e=>{if(e.pointerId===activePointer||e.pointerType==='mouse')pauseGame();},{signal});
  canvas.addEventListener('lostpointercapture',e=>{if(e.pointerId===activePointer){activePointer=null;pauseGame();}},{signal});
  field.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')pauseGame();},{signal});
  canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){e.preventDefault();keys.add(e.code);}if(['KeyP','Escape','Space'].includes(e.code)){e.preventDefault();if(e.repeat)return;if(game.mode==='playing')pauseGame();else play();}},{signal});
  window.addEventListener('keyup',e=>keys.delete(e.code),{signal});canvas.addEventListener('blur',()=>{keys.clear();pauseGame();},{signal});window.addEventListener('blur',pauseGame,{signal});document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame();},{signal});
  const ro=new ResizeObserver(resize);ro.observe(field);
  const io=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(!inView)pauseGame();},{threshold:.15});io.observe(field);
  const theme=new MutationObserver(()=>{snow=!document.documentElement.classList.contains('preview-reduce-motion')&&!document.querySelector('.preview-snow')?.hidden;paintUI();if(game.mode!=='playing')draw();});theme.observe(document.documentElement,{attributes:true,attributeFilter:['lang','class','style']});
  const snowObserver=new MutationObserver(()=>{snow=!document.documentElement.classList.contains('preview-reduce-motion')&&!document.querySelector('.preview-snow')?.hidden;});const snowNode=document.querySelector('.preview-snow');if(snowNode)snowObserver.observe(snowNode,{attributes:true,attributeFilter:['hidden']});
  // The field is measured by its ResizeObserver, in the page's own frame: measured here, the page just drawn would be laid out at once.
  paintUI();if(failed)section.dispatchEvent(new Event('drop-stats-error'));
  // The game's own address, /#newyear-drop: the page stops at it when the design is in place. Until then nothing is seen, and
  // all that stands above the game has other heights.
  if(location.hash==='#newyear-drop'){const toGame=()=>document.documentElement.classList.contains('new-design-loading')?requestAnimationFrame(toGame):section.scrollIntoView({block:'start'});requestAnimationFrame(toGame);}
  refresh();
  dispose=()=>{releasePointer();abort.abort();ro.disconnect();io.disconnect();theme.disconnect();snowObserver.disconnect();cancelAnimationFrame(frame);};
 }
 new MutationObserver(mount).observe(document.getElementById('app'),{childList:true,subtree:true});
 const authChip=document.getElementById('userchip');if(authChip)new MutationObserver(()=>{mount();refresh();}).observe(authChip,{attributes:true,attributeFilter:['hidden']});
 window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh);refresh();
})();
