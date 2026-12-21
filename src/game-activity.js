import { rankedMapsSql } from './ranked-maps.js';
const activityMaxAge = 3 * 3600000;
import { shared } from './edge-cache.js';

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
export async function gameActivity(db, now = Date.now()) {
  const dayMs=86400000,offset=3*3600000;
  const today=Math.floor((now+offset)/dayMs)*dayMs-offset,weekStart=today-6*dayMs;
  const counts = await db.prepare(`WITH pending AS (
    SELECT g.id FROM bot_games g JOIN matches m ON m.id=g.ladder_match_id
    WHERE g.is_test=0 AND g.map_name IN ${rankedMapsSql} AND m.status='pending'
      AND julianday(g.started_at)>julianday(?) AND julianday(g.started_at)<=julianday(?)
  ), participants AS (
    SELECT DISTINCT gp.player_id FROM pending h JOIN bot_game_players gp ON gp.game_id=h.id
    WHERE gp.role='player'
  ), daily AS (
    SELECT date(g.started_at,'+3 hours') AS day,COUNT(*) AS games FROM bot_games g
    WHERE g.is_test=0 AND g.map_name IN ${rankedMapsSql}
      AND julianday(g.started_at)>=julianday(?) AND julianday(g.started_at)<=julianday(?)
    GROUP BY date(g.started_at,'+3 hours')
  ) SELECT (SELECT COUNT(*) FROM participants) AS players,
    (SELECT COUNT(*) FROM pending) AS matches,
    (SELECT json_group_array(json_object('date',day,'games',games)) FROM daily) AS daily,
    (SELECT json_group_array(json_object('id',h.id,'seen',h.seen_at,
      'humans',CASE WHEN h.id='bot2' AND EXISTS (
        SELECT 1 FROM bot_games g JOIN bots b ON b.id=g.bot_id
        WHERE g.is_test=0 AND g.game_number>=1000000 AND g.game_number=json_extract(h.report,'$.lobby_number')
          AND b.collector_id='bot2-hsvds'
      ) THEN 0 ELSE json_extract(h.report,'$.humans') END,
      'status',json_extract(report,'$.status'),'title',json_extract(report,'$.map_title')))
      FROM host_bots h WHERE h.id IN ('bot1','bot2') AND h.game_id='survival-chaos') AS hosts`)
    .bind(new Date(now-activityMaxAge).toISOString(),new Date(now).toISOString(),
      new Date(weekStart).toISOString(),new Date(now).toISOString()).first();
  const byDay=new Map(JSON.parse(counts.daily).map(d=>[d.date,d.games]));
  const days=Array.from({length:7},(_,i)=>{
    const date=new Date(weekStart+i*dayMs+offset).toISOString().slice(0,10);
    return {date,games:byDay.get(date)??0};
  });
  // One snapshot per host. Do not join these rows to games, players or history.
  const bots=JSON.parse(counts.hosts).map(host=>publicHost(host,now)).sort((a,b)=>a.id.localeCompare(b.id));
  const known=bots.filter(bot=>bot.lobby_players!==null);
  const lobby=known.length?known.reduce((sum,bot)=>sum+bot.lobby_players,0):null;
  return {players:counts.players,matches:counts.matches,lobby_players:lobby,bots,
    lobby_updated_at:bots.map(bot=>bot.lobby_updated_at).filter(Boolean).sort().at(-1)??null,
    online:lobby===null?null:counts.players+lobby,
    map_title:bots.find(bot=>bot.map_title)?.map_title??null,
    history:{timezone:'Europe/Moscow',today:days[6].games,yesterday:days[5].games,
      week:days.reduce((n,d)=>n+d.games,0),days},updated_at:new Date(now).toISOString()};
}

// Every open page asks for this count twice a minute, and counting walks the whole history
// (41,000 rows a time on the live site, ten thousand times a day). The minute's sweep now counts
// once and leaves the answer in the bucket; a request reads it from there, and counts by itself
// only when the sweep has left nothing for three minutes.
const kept = 'shared/activity-w3battle-v5.json', keptFor = 3 * 60000;
export async function refreshActivity(db, bucket, now = Date.now()) {
  if (!bucket) return;
  await bucket.put(kept, JSON.stringify(await gameActivity(db,now)),
    { httpMetadata: { contentType: 'application/json' }, customMetadata: { readAt: String(now) } });
}
export const activityAnswer = (db, bucket) => shared('/v1/activity-w3battle-v5', 15, async () => {
  const object = bucket && await bucket.get(kept).catch(() => null);
  if (object && Date.now() - Number(object.customMetadata?.readAt) < keptFor) return object.text();
  return JSON.stringify(await gameActivity(db));
});
