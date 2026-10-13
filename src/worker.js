const VERSION = '0.1.0';
const security = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000',
};

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...security, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });
}

const columns = `id, battletag, rating, wins, losses,
  CASE WHEN wins + losses = 0 THEN NULL ELSE ROUND(100.0 * wins / (wins + losses), 1) END AS winrate`;

export async function handle(request, env) {
  const url = new URL(request.url);
  if (url.protocol !== 'https:' && !['localhost','127.0.0.1'].includes(url.hostname)) {
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 308);
  }
  if (url.hostname === 'www.w3ladder.net') {
    url.hostname = 'w3ladder.net';
    return Response.redirect(url.toString(), 308);
  }
  if (!['GET','HEAD'].includes(request.method)) {
    if (request.method === 'POST' && ['/v1/reports','/v1/matches'].includes(url.pathname)) {
      return json({ error: 'game_integration_pending', message: 'Ranked submissions are not enabled. Player authentication and the game result transport must be connected first.' }, 503);
    }
    return json({ error: 'method_not_allowed' }, 405, { Allow: 'GET, HEAD' });
  }
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nDisallow: /v1/\n', {headers: {...security, 'Content-Type':'text/plain'}});
  if (url.pathname === '/health') {
    try {
      const row = await env.DB.prepare('SELECT MAX(version) AS version FROM schema_versions').first();
      if (row?.version !== 1) throw new Error('schema');
      return json({ service: 'w3ladder', version: VERSION, status: 'ok', database: 'ok', schema: 1, ranked_reporting: 'not_connected' });
    } catch {
      return json({ service: 'w3ladder', status: 'unavailable', database: 'unavailable' }, 503);
    }
  }
  if (url.pathname === '/v1/leaderboard') {
    const raw = url.searchParams.get('limit') ?? '100';
    if (!/^\d{1,3}$/.test(raw) || +raw < 1 || +raw > 100) return json({error:'invalid_limit'}, 400);
    const {results} = await env.DB.prepare(`SELECT ${columns}, RANK() OVER (ORDER BY rating DESC) AS rank FROM players WHERE wins + losses > 0 ORDER BY rating DESC, id LIMIT ?`).bind(+raw).all();
    return json({ players: results, ranked_reporting: 'not_connected' }, 200, {'Cache-Control':'public, max-age=15'});
  }
  if (url.pathname === '/v1/players') {
    const tag = url.searchParams.get('battletag');
    if (!tag || tag.length > 64 || !/^\S+#\d{4,12}$/.test(tag)) return json({error:'full_battletag_required'}, 400);
    const player = await env.DB.prepare(`SELECT ${columns} FROM players WHERE battletag = ? COLLATE NOCASE`).bind(tag).first();
    if (!player) return json({error:'player_not_found'},404);
    if (player.wins + player.losses > 0) {
      const row = await env.DB.prepare('SELECT COUNT(*) + 1 AS rank FROM players WHERE wins + losses > 0 AND rating > ?').bind(player.rating).first();
      player.rank = row.rank;
    } else player.rank = null;
    return json(player);
  }
  if (url.pathname === '/' && !url.hostname.startsWith('api.')) {
    return new Response(page, {headers: {...security, 'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'public, max-age=60', 'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"}});
  }
  if (url.pathname === '/') return json({service:'w3ladder',version:VERSION,endpoints:['/health','/v1/leaderboard','/v1/players?battletag=Name%231234'],ranked_reporting:'not_connected'});
  return json({error:'not_found'},404);
}

export default {
  async fetch(request, env) {
    try {
      const response = await handle(request, env);
      return request.method === 'HEAD' ? new Response(null, response) : response;
    } catch {
      // Never expose query text, credentials, or incoming request contents.
      console.error('w3ladder_request_failed');
      return json({error:'service_unavailable'},503);
    }
  },
};

const page = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>W3 Ladder — Survival Chaos</title>
<style>
:root{color-scheme:dark;font:16px/1.6 system-ui,sans-serif;background:#101411;color:#e4e8df}*{box-sizing:border-box}body{max-width:1080px;margin:auto;padding:40px 28px}nav{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #30382e;padding-bottom:24px}a{color:#cce693;text-decoration:none}.brand{font-weight:750;letter-spacing:.15em}header{padding:70px 0 40px}small,.muted{color:#adb6a6}h1{font-size:clamp(36px,7vw,68px);line-height:1.12;letter-spacing:-.04em;margin:16px 0}header p{max-width:640px;color:#adb6a6}.pill{font-size:12px;letter-spacing:.08em;border:1px solid #485736;border-radius:20px;padding:5px 12px;color:#cce693}.bar{display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap}form{display:flex;gap:8px;flex-wrap:wrap}input,button{font:inherit;border:1px solid #46523f;border-radius:5px;padding:9px 12px}input{background:#1b211a;color:#fff}button{background:#cce693;color:#172011;cursor:pointer;font-weight:600}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{text-align:left;padding:14px 10px;border-bottom:1px solid #30382e}th{color:#adb6a6;font-size:12px;letter-spacing:.08em;text-transform:uppercase}.empty{text-align:center;padding:55px 15px;color:#adb6a6}#profile{margin-top:20px}.notice{border-left:3px solid #b1c77e;padding:10px 18px;margin:35px 0;background:#192017;color:#c0cab8}footer{display:flex;justify-content:space-between;gap:15px;font-size:13px;color:#adb6a6;margin-top:65px;padding-top:20px;border-top:1px solid #30382e}.tablewrap{overflow:auto}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:4px}@media(max-width:540px){body{padding:24px 16px}header{padding-top:45px}nav{gap:15px}th,td{padding:12px 8px}form,input{width:100%}}
</style><nav><a class="brand" href="/">W3 LADDER</a><span class="pill">SURVIVAL CHAOS</span></nav><header><small>WARCRAFT III · COMMUNITY LADDER</small><h1>Every win counts.</h1><p>Wins, losses and player rankings for Survival Chaos. A shared record of every validated match.</p></header><main><div class="bar"><h2>Leaderboard</h2><form id="search"><input id="tag" aria-label="Full BattleTag" placeholder="BattleTag#1234" maxlength="64" required><button>Find player</button></form></div><p id="profile" role="status"></p><div class="tablewrap"><table><thead><tr><th>Rank</th><th>Player</th><th>Rating</th><th>Win</th><th>Loss</th><th>Win rate</th></tr></thead><tbody id="players"><tr><td class="empty" colspan="6">Loading leaderboard…</td></tr></tbody></table></div><p class="notice">The ladder is being connected to the game. Ranked match reporting is not open yet.</p></main><footer><span>W3 Ladder · Community project</span><a href="/health">Service status</a><span>v0.1.0</span></footer><script>
const body=document.getElementById('players');
function message(text){body.replaceChildren();const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=6;td.className='empty';td.textContent=text;tr.append(td);body.append(tr)}
fetch('/v1/leaderboard').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(!d.players.length){message('No ranked matches yet. The first validated results will appear here.');return}body.replaceChildren();for(const p of d.players){const tr=document.createElement('tr');for(const v of [p.rank,p.battletag,p.rating,p.wins,p.losses,p.winrate+'%']){const td=document.createElement('td');td.textContent=String(v);tr.append(td)}body.append(tr)}}).catch(()=>message('The leaderboard is temporarily unavailable. Please try again later.'));
document.getElementById('search').addEventListener('submit',async e=>{e.preventDefault();const out=document.getElementById('profile');out.textContent='Searching…';try{const r=await fetch('/v1/players?battletag='+encodeURIComponent(document.getElementById('tag').value.trim()));if(r.status===404){out.textContent='No ranked record for this player yet.';return}if(r.status===400){out.textContent='Enter a full BattleTag, including # and its digits.';return}if(!r.ok)throw Error();const p=await r.json();out.textContent=p.battletag+' — '+p.rating+' rating · '+p.wins+' wins · '+p.losses+' losses'}catch{out.textContent='Search is temporarily unavailable.'}});
</script></html>`;
