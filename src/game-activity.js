import { rankedMapsSql } from './ranked-maps.js';
const activityMaxAge = 3 * 3600000;
import { shared } from './edge-cache.js';
import {activityDate,activityHistory} from './game-activity-history.js';

// Neither a slow history query nor a missing R2 response should break the live counter.
// D1 statements cannot be cancelled in flight, so avoid starting any further chunks on timeout.
async function optionalRead(ms,read) {
  const controller=new AbortController();
  let timer;
  try {
    const deadline=new Promise(resolve=>{
      timer=setTimeout(()=>{controller.abort();resolve(null);},ms);
    });
    return await Promise.race([read(controller.signal),deadline]);
  } catch {return null;}
  finally {clearTimeout(timer);}
}

function publicHost(host,now) {
  const online=host.seen!=null&&now-host.seen>=-5000&&now-host.seen<120000;
  const waiting=host.status==='Lobby open'||/^Starting in \d+ s$/.test(host.status??'');
  const valid=Number.isSafeInteger(host.humans)&&host.humans>=0&&host.humans<=24;
  const lobby=online&&typeof host.status==='string'&&host.status ? (waiting?(valid?host.humans:null):0):null;
  return {id:host.id,online,lobby_players:lobby,lobby_updated_at:online?new Date(host.seen).toISOString():null,
    map_title:online&&typeof host.title==='string'?host.title.slice(0,300):null};
}

// Only W3Battle bot games. Never infer live presence from custom/W3C history.
// Expire stale games here too, independently of the background closure sweep.
export async function gameActivity(db, now = Date.now(), bucket, {cacheOnly=false}={}) {
  const cutoff=new Date(now-activityMaxAge).toISOString(),at=new Date(now).toISOString();
  const counts = await db.prepare(`WITH pending AS MATERIALIZED (
    SELECT g.id FROM bot_games g JOIN matches m ON m.id=g.ladder_match_id
    WHERE g.is_test=0 AND g.map_name IN ${rankedMapsSql} AND m.status='pending'
      AND g.started_at>=? AND g.started_at<?
      AND julianday(g.started_at)>julianday(?) AND julianday(g.started_at)<=julianday(?)
  ), participants AS (
    SELECT DISTINCT gp.player_id FROM pending h CROSS JOIN bot_game_players gp ON gp.game_id=h.id
    WHERE gp.role='player'
  ) SELECT (SELECT COUNT(*) FROM participants) AS players,
    (SELECT COUNT(*) FROM pending) AS matches,
    (SELECT json_group_array(json_object('id',h.id,'seen',h.seen_at,
      'humans',CASE WHEN h.id='bot2' AND EXISTS (
        SELECT 1 FROM bot_games g JOIN bots b ON b.id=g.bot_id
        WHERE g.is_test=0 AND g.game_number>=1000000 AND g.game_number=json_extract(h.report,'$.lobby_number')
          AND b.collector_id='bot2-hsvds'
      ) THEN 0 ELSE json_extract(h.report,'$.humans') END,
      'status',json_extract(report,'$.status'),'title',json_extract(report,'$.map_title')))
      FROM host_bots h WHERE h.id IN ('bot1','bot2') AND h.game_id='survival-chaos') AS hosts`)
    .bind(cutoff,new Date(now+1000).toISOString(),cutoff,at).first();
  // One snapshot per host. Do not join these rows to games, players or history.
  const bots=JSON.parse(counts.hosts).map(host=>publicHost(host,now)).sort((a,b)=>a.id.localeCompare(b.id));
  const known=bots.filter(bot=>bot.lobby_players!==null);
  const lobby=known.length?known.reduce((sum,bot)=>sum+bot.lobby_players,0):null;
  const history=await optionalRead(cacheOnly?1000:4000,signal=>activityHistory(db,now,bucket,signal,cacheOnly));
  return {players:counts.players,matches:counts.matches,lobby_players:lobby,bots,
    lobby_updated_at:bots.map(bot=>bot.lobby_updated_at).filter(Boolean).sort().at(-1)??null,
    online:lobby===null?null:counts.players+lobby,
    map_title:bots.find(bot=>bot.map_title)?.map_title??null,
    history,updated_at:at};
}

// The minute sweep updates live counts independently of the longer-lived chart.
// The UI expires an answer after 90 s, of which the edge may consume another 15 s.
const kept = 'shared/activity-w3battle-v6.json', keptFor = 75000;
export async function refreshActivity(db, bucket, now = Date.now()) {
  if (!bucket) return;
  await bucket.put(kept, JSON.stringify(await gameActivity(db,now,bucket)),
    { httpMetadata: { contentType: 'application/json' }, customMetadata: { readAt: String(now) } });
}
export const activityAnswer = (db, bucket, ctx) => shared('/v1/activity-w3battle-v6/'+activityDate(Date.now()), 15, async () => {
  const cached=bucket?.get&&await optionalRead(1000,async()=>{
    const object=await bucket.get(kept);
    const readAt=Number(object?.customMetadata?.readAt);
    if (!object||!Number.isFinite(readAt)||Date.now()-readAt>=keptFor)return null;
    const text=await object.text(),now=Date.now();
    const updated=Date.parse(JSON.parse(text).updated_at);
    return updated===readAt&&readAt<=now&&now-readAt<keptFor&&activityDate(now)===activityDate(readAt)?text:null;
  });
  if(cached)return cached;
  // The scheduled sweep owns backfills, even on a cold edge or right after midnight.
  // Standalone instances without shared storage compute their own history on demand.
  const cacheOnly=!!(bucket?.get||globalThis.caches?.default);
  return JSON.stringify(await gameActivity(db,Date.now(),bucket,{cacheOnly}));
}, ctx);
