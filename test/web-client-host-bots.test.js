import test from 'node:test';
import assert from 'node:assert/strict';
import {client,modules,plain} from './web-client-helpers.js';

// Small harness for the controls created by adHostBot, including detached handlers.
const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function sample(bot='bot1',extra={}){
  const n=bot==='bot1'?1:2;
  return {bot,paired:true,online:true,seen:1234,canPair:true,revision:10*n,
    files:[{id:n,name:`map-${n}.w3x`,version:'1.59c'}],
    report:{build:`build-${n}`,map_title:`title-${n}`,humans:n,status:'Lobby open',previous:{title:`old-${n}`}},
    history:[{name:`history-${n}`,state:'succeeded',created:1}],...extra};
}
function hostPanel(){
  const view={isConnected:true,fields:{},get innerHTML(){return this.html;},
    set innerHTML(html){
      this.html=html;this.fields={};
      for(const [,key,attributes] of html.matchAll(/<\w+ [^>]*?data-hb-([\w-]+)([^>]*)>/g)){
        this.fields[`[data-hb-${key}]`]={disabled:attributes.includes(' disabled'),open:attributes.includes(' open'),value:'',
          remove:()=>{delete this.fields[`[data-hb-${key}]`];}};
      }
    },
    querySelector(selector){return this.fields[selector]??null;}
  };
  const choices=['bot1','bot2'].map(hbBot=>({dataset:{hbBot},setAttribute(key,value){this[key]=value;}}));
  return {isConnected:true,view,choices,querySelector:s=>s==='[data-hb-view]'?view:null,querySelectorAll:s=>s==='[data-hb-bot]'?choices:[]};
}
async function harness(extra={}){
  const panel=hostPanel(),calls=[],asks=[],timers=new Map();
  let next=0;
  const admin=async(path,body)=>{
    calls.push([path,body?plain(body):null]);
    const bot=path.startsWith('host-bot/bot2')?'bot2':'bot1';
    if(extra.reply)return extra.reply(path,body,bot);
    return body?{bot}:sample(bot);
  };
  const c=await modules(['45-map-03-host-bot.js','47-moderation-06-game-bans.js','39-design2-09.js'],{
    panel,lang:'ru',esc:escape,adTime:n=>`time-${n}`,AERR:e=>e.message,AAPI:admin,href:()=>'/map',
    confirm:q=>{asks.push(q);return extra.confirm?extra.confirm(q):true;},
    setTimeout(fn,ms){timers.set(++next,{fn,ms});return next;},clearTimeout:id=>timers.delete(id)
  });
  const start=c.run('adHostBot(panel)');
  return {c,start,panel,calls,asks,timers,field:key=>panel.view.querySelector(`[data-hb-${key}]`),
    choose:n=>panel.choices[n-1].onclick(),html:()=>panel.view.innerHTML};
}

test('map control keeps each bot’s route, revision, report and history independent',async()=>{
  const h=await harness();await h.start;
  const {field,choose,html}=h;
  assert.match(html(),/title-1/);
  field('file').onchange({target:{value:'1'}});
  field('mode').onchange({target:{value:'immediate'}});
  await field('apply').onclick();
  assert.deepEqual(h.calls[1],['host-bot/apply',{file_id:1,mode:'immediate',revision:10,confirm:true}]);
  assert.match(h.asks[0],/BOT1.*отключит/s);
  await choose(2);
  assert.match(html(),/BOT2 \(1550\+\).*title-2.*build-2.*17 мест.*1\.59b_fixN Ranked.*history-2/s);
  assert.doesNotMatch(html(),/title-1|history-1|build-1/);
  assert.equal(h.panel.choices[1]['aria-pressed'],'true');
  await field('apply').onclick();
  assert.match(field('error').textContent,/выберите карту/);
  field('file').onchange({target:{value:'2'}});
  await field('apply').onclick();
  field('mode').onchange({target:{value:'immediate'}});
  await field('rollback').onclick();
  assert.deepEqual(h.calls.filter(([,body])=>body).slice(1),[
    ['host-bot/bot2/apply',{file_id:2,mode:'empty',revision:20,confirm:true}],
    ['host-bot/bot2/rollback',{mode:'immediate',revision:20,confirm:true}]
  ]);
  assert.match(h.asks.at(-1),/BOT2.*old-2.*отключит/s);
});

test('BOT2 pending job can be cancelled, incompatible rollback is blocked and only owners see pairing',async()=>{
  const h=await harness({reply:(path,body,bot)=>body?{bot}:sample(bot,bot==='bot2'?{
    job:{name:'<unsafe>',state:'waiting'},canPair:false
  }:{report:{previous:{title:'legacy',compatible:false}}})});await h.start;
  assert.equal(h.field('rollback').disabled,true);
  await h.field('rollback').onclick();
  assert.equal(h.asks.length,0);
  await h.choose(2);
  assert.equal(h.field('pair'),null);
  assert.equal(h.field('apply').disabled,true);
  assert.doesNotMatch(h.html(),/<unsafe>/);
  await h.field('cancel').onclick();
  assert.deepEqual(h.calls.find(([,b])=>b),['host-bot/bot2/cancel',{revision:20}]);
});

test('late reads, detached controls and changed selection during confirmation cannot target another bot',async()=>{
  const late=Promise.withResolvers();
  let read=0,next;
  const h=await harness({reply:(_,body,bot)=>read++===0?late.promise:sample(bot),confirm:()=>{next=h.choose(1);return true;}});
  await h.choose(2);
  late.resolve(sample());await h.start;
  assert.match(h.html(),/title-2/);
  const old=h.field('rollback');
  await old.onclick();await next;
  await old.onclick();
  assert.equal(h.asks.length,1);
  assert.ok(h.calls.every(([,body])=>!body));
  assert.match(h.html(),/title-1/);
});

test('pairing code is confined to its bot and never reused after switching',async()=>{
  const pairing=Promise.withResolvers();
  const h=await harness({reply:(path,body,bot)=>!body?sample(bot):bot==='bot1'?pairing.promise:{bot,code:'second-code',expires:Date.now()+600000}});
  await h.start;
  const prior=h.field('pair').onclick();
  await h.choose(2);
  pairing.resolve({bot:'bot1',code:'first-code',expires:Date.now()+600000});await prior;
  assert.equal(h.field('code'),null);
  await h.field('pair').onclick();
  const input=h.field('code');
  assert.equal(input.value,'second-code');
  assert.match(h.html(),/data-hb-connection open/);
  assert.doesNotMatch(h.html(),/first-code|second-code/);
  await h.choose(1);
  assert.equal(input.value,'');
  await h.choose(2);
  assert.equal(h.field('code'),null);
  assert.deepEqual(h.calls.filter(([,body])=>body).map(([p])=>p),['host-bot/pairing','host-bot/bot2/pairing']);
});

test('a late poll cannot replace a completed change and a mismatched reply fails closed',async()=>{
  let count=0;
  const late=Promise.withResolvers();
  const h=await harness({reply:(path,body,bot)=>{
    if(body)return {bot};
    if(bot==='bot2')return sample('bot1');
    return ++count===2?late.promise:sample(bot,{report:{map_title:`read-${count}`}});
  }});
  await h.start;
  const poll=[...h.timers.values()][0].fn();
  h.field('file').onchange({target:{value:'1'}});await h.field('apply').onclick();
  late.resolve(sample());await poll;
  assert.match(h.html(),/read-3/);
  await h.choose(2);assert.match(h.html(),/ответ другого бота/);assert.equal(h.field('apply'),null);
  await h.choose(1);assert.match(h.html(),/read-4/);
});

test('activity sums fresh lobby counts once, separates map versions and excludes stale reports',async()=>{
  const h=await harness();await h.start;const {c}=h;
  c.run(`GAME_ACTIVITY.players=10;GAME_ACTIVITY.checked=Date.now();GAME_ACTIVITY.data={matches:3,lobby_players:5,bots:[
    {id:'bot1',online:true,lobby_players:2,lobby_updated_at:new Date().toISOString(),map_title:'1.59c'},
    {id:'bot2',online:true,lobby_players:3,lobby_updated_at:new Date().toISOString(),map_title:'1.59b_fix2 <img>'}]}`);
  const panel=c.run('gameActivityPanelContent()');
  assert.equal(c.run('gameActivityContent().count'),15);
  assert.match(panel,/BOT1.*v1\.59c.*BOT2 \(1550\+\).*v1\.59b fix2/s);assert.doesNotMatch(panel,/<img>/);
  c.run('GAME_ACTIVITY.data.bots[1].lobby_updated_at=new Date(Date.now()-125000).toISOString()');
  assert.equal(c.run('gameActivityContent().count'),12);
  assert.match(c.run('gameActivityPanelContent()'),/BOT2.*Нет данных/);
  c.run('GAME_ACTIVITY.data.bots[0].online=false');
  assert.equal(c.run('activityLobby()'),null);
  assert.equal(c.run('gameActivityContent().count'),10);
});

test('moderation shows separate ban sync status and attributes decisions to a known bot only',async()=>{
  const h=await harness();await h.start;const {c}=h;
  assert.match(c.run(`modBanHosts({bots:[{id:'bot1',online:true,seen:5},{id:'bot2',online:false,seen:6}]})`),/BOT1.*Получает баны.*time-5.*BOT2.*Нет свежих данных.*time-6/s);
  assert.equal(c.run(`modBanSource({source:'lobby',bot_id:'bot2'})`),'Из лобби · BOT2');
  assert.equal(c.run(`modBanSource({source:'lobby',bot_id:'<tag>'})`),'Из лобби');
  assert.equal(c.run(`modBanSource({source:'site',bot_id:'bot1'})`),'С сайта');
});

test('desktop, mobile, refreshed badges and details all show 44 online from 40 unique active players and 1 + 3 waiting',async()=>{
  const now=new Date().toISOString();
  const lobby=(id,count)=>({id,lobby_players:count,online:true,lobby_updated_at:now,map_title:'Survival Chaos Reborn 1.59c Ranked'});
  const data={players:40,matches:11,lobby_players:4,lobby_updated_at:now,online:44,updated_at:now,
    bots:[lobby('bot1',1),lobby('bot2',3)]};
  const page=await client({fetcher:async()=>({ok:true,json:async()=>data})});
  const badges=[0,1].map(()=>({classList:{toggle(){}},setAttribute(name,value){this[name]=value;}}));
  page.context.document.querySelectorAll=key=>key==='[data-game-activity]'?badges:[];
  page.run('lang="ru"');
  await page.run('gameActivityRefresh()');
  for(const menu of ['navHtml([])','mobileNavigationHtml()']){
    const html=page.run(menu);
    assert.match(html,/data-game-activity[^>]*aria-label="44 онлайн [^>]+>.*?<b>44<\/b><small>онлайн<\/small>/s);
  }
  for(const badge of badges){
    assert.match(badge.innerHTML,/<b>44<\/b><small>онлайн<\/small>/);
    assert.match(badge['aria-label'],/^44 онлайн/);
  }
  const details=page.run('gameActivityPanelContent()');
  assert.match(details,/44 онлайн.*<strong>40<\/strong>.*<strong>11<\/strong>.*4 ждут в лобби/s);
  assert.match(details,/<b>BOT1<\/b> · 1.*<b>BOT2 \(1550\+\)<\/b> · 3/s);
  assert.equal((details.match(/v1\.59c/g)||[]).length,1);

  // The totals in the API are not another participant, match or lobby.
  data.bots.push(lobby('bot2',3),lobby('unknown',20));
  await page.run('gameActivityRefresh()');
  assert.match(badges[0].innerHTML,/<b>44<\/b>/);
  data.bots=[lobby('bot1',0),lobby('bot2',0)];
  await page.run('gameActivityRefresh()');
  assert.match(badges[1].innerHTML,/<b>40<\/b><small>онлайн<\/small>/);
  assert.match(page.run('gameActivityPanelContent()'),/0 ждут в лобби/);

  data.bots=[{...lobby('bot1',1),online:false},lobby('bot2',3)];
  await page.run('gameActivityRefresh()');
  assert.match(badges[1].innerHTML,/<b>43<\/b>/);
  assert.match(page.run('gameActivityPanelContent()'),/3 ждут в лобби.*BOT1<\/b> · Нет данных/s);
  data.bots[1].lobby_updated_at=new Date(Date.now()-125000).toISOString();
  await page.run('gameActivityRefresh()');
  assert.match(badges[0].innerHTML,/<b>40<\/b><small>в игре<\/small>/);
  assert.match(page.run('gameActivityPanelContent()'),/Лобби: нет свежих данных/);
});
