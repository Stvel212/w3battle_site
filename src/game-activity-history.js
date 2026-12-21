import {rankedMapsSql} from './ranked-maps.js';
import {shared} from './edge-cache.js';

const dayMs=86400000,moscow=3*3600000,daysShown=60;
const dayStart=now=>Math.floor((now+moscow)/dayMs)*dayMs-moscow;
export const activityDate=now=>new Date(now+moscow).toISOString().slice(0,10);

// Keep the same admission rules as matchStatistics/statisticsView. A sender must
// have a start and a terminal receipt. Different packet versions can encode the
// same card. An incomplete, disputed or conflicting result contributes no time.
// Delays between the map's WIN and the server's closure are not game duration.
const durationSql=`CASE WHEN m.status='validated' AND m.ranked=1 AND m.mmr_pool='ladder' THEN (
  SELECT MIN(json_extract(st.payload,'$.duration_ms'))
  FROM match_statistics st JOIN ladder_sessions s ON s.match_id=st.match_id
  WHERE st.match_id=m.id
    AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=st.sender_slot AND r.event='s')
    AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=st.sender_slot AND r.event IN ('l','w0','w1','w2','w3'))
  HAVING COUNT(DISTINCT json_remove(st.payload,'$.wire_version'))=1
    AND json_type(st.payload,'$.duration_ms')='integer'
    AND json_extract(st.payload,'$.duration_ms') BETWEEN 1 AND 86400000
    AND json_type(st.payload,'$.winner_slot')='integer'
    AND json_extract(st.payload,'$.winner_slot') BETWEEN 0 AND 3
    AND NOT EXISTS(SELECT 1 FROM reports r JOIN match_players p ON p.match_id=r.match_id AND p.player_id=r.player_id
      WHERE r.match_id=m.id AND r.result='WIN' AND p.slot<>json_extract(st.payload,'$.winner_slot'))
) END`;

// Bot starts use UTC ISO timestamps (botGameInput). Restrict the indexed time
// range before computing Moscow dates. The exact upper bound includes older
// timestamps without fractional seconds. One row per game, independent of how
// many players were present or sent matching cards.
async function daily(db,from,until) {
  const {results}=await db.prepare(`WITH games AS MATERIALIZED (
    SELECT g.id,date(g.started_at,'+3 hours') AS day,${durationSql} AS ms
    FROM bot_games g LEFT JOIN matches m ON m.id=g.ladder_match_id
    WHERE g.is_test=0 AND g.started_at>=? AND g.started_at<?
      AND julianday(g.started_at)<=julianday(?) AND g.map_name IN ${rankedMapsSql}
  ), rosters AS (
    SELECT g.day,COUNT(DISTINCT p.player_id) AS players
    -- Keep games as the outer loop. Otherwise SQLite may walk every historic participation.
    FROM games g CROSS JOIN bot_game_players p ON p.game_id=g.id WHERE p.role='player' GROUP BY g.day
  ), totals AS (
    SELECT day,COUNT(*) AS games,AVG(ms)/60000.0 AS avg_minutes,
      COUNT(*) FILTER(WHERE ms>=2700000) AS long,
      COUNT(*) FILTER(WHERE ms>=1800000 AND ms<2700000) AS medium,
      COUNT(*) FILTER(WHERE ms<1800000) AS short
    FROM games GROUP BY day
  )
  SELECT t.day AS date,t.games,COALESCE(r.players,0) AS players,t.avg_minutes,t.long,t.medium,t.short
  FROM totals t LEFT JOIN rosters r ON r.day=t.day ORDER BY t.day`)
    .bind(new Date(from).toISOString(),new Date(Math.floor(until/1000)*1000+1000).toISOString(),new Date(until).toISOString()).all();
  return results;
}

function summary(series) {
  const days=series.slice(-7).map(({date,games})=>({date,games}));
  return {timezone:'Europe/Moscow',today:days[6].games,yesterday:days[5].games,
    week:days.reduce((n,d)=>n+d.games,0),days,series};
}

// A single R2 object holds the rolling 60-day window. Cold rebuilds are split
// into bounded ranges. Revisit yesterday as well as today for games spanning
// midnight. Older corrections are picked up when the Moscow day rolls over.
const seriesKey='shared/activity-series-v1.json',recentFor=5*60000,yesterdayFor=30*60000;
export async function activityHistory(db,now,bucket,signal,cacheOnly=false) {
  const today=dayStart(now),first=today-(daysShown-1)*dayMs;
  let saved=null;
  if(bucket?.get) {
    try {
      const object=await bucket.get(seriesKey);
      if(object){
        const data=JSON.parse(await object.text());
        if(data.at<=now&&data.at>=today&&Array.isArray(data.series)&&data.series.length===daysShown&&
          data.series.every((row,i)=>row.date===activityDate(first+i*dayMs)))saved=data;
      }
    } catch { /* Missing or damaged cached history is recoverable. */ }
  }
  if(signal.aborted)return null;
  if(cacheOnly)return saved&&now-saved.at<yesterdayFor?summary(saved.series):null;
  if(saved&&now-saved.at<recentFor)return summary(saved.series);
  const read=async()=>{
    const recent=saved&&Math.floor(now/yesterdayFor)===Math.floor(saved.at/yesterdayFor)?1:2;
    const byDay=new Map(saved?.series.slice(0,-recent).map(d=>[d.date,d]));
    for(let start=saved?today-(recent-1)*dayMs:first;start<=now;start+=10*dayMs){
      if(signal.aborted)throw new Error('history_timeout');
      for(const row of await daily(db,start,Math.min(start+10*dayMs-1,now)))byDay.set(row.date,row);
    }
    if(signal.aborted)throw new Error('history_timeout');
    const series=Array.from({length:daysShown},(_,index)=>{
      const date=activityDate(first+index*dayMs);
      return byDay.get(date)??{date,games:0,players:0,avg_minutes:null,long:0,medium:0,short:0};
    });
    const value=JSON.stringify({at:now,series});
    if(bucket?.put) {
      try {await bucket.put(seriesKey,value,{httpMetadata:{contentType:'application/json'}});}
      catch { /* The live response can still use the computed series. */ }
    }
    return value;
  };
  // Also share the computed history if R2 is temporarily unavailable.
  try {
    const value=await shared('/v1/activity-series-v1/'+activityDate(today),recentFor/1000,read);
    return summary(JSON.parse(value).series);
  } catch(error) {
    if(saved)return summary(saved.series);
    throw error;
  }
}
