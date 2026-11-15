import { visibleMatches } from './match-history.js';
import { DEFAULT_GAME } from './web-common.js';

// How the games come in, for the staff (the admin panel's Data tab), and a warning to
// Discord when they stop: the bot's lobbies and the W3Champions import each have a
// silence after which something is likely broken. Checked every hour by the cron; one
// message when a source goes silent, one when its games come back. The webhook is the
// secret DISCORD_ALERT_WEBHOOK; without it the page still shows everything.
export const SILENCE_HOURS = Object.freeze({ w3c: 5, bot: 10 });
const HOOK = /^https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\/\d{5,25}\/[\w-]{20,200}$/;
const DAYS = 7, HOUR = 3600000, STATE_KEY = 'intake_alert';

export function alertHook(env) {
  const hook = String(env.DISCORD_ALERT_WEBHOOK || '').trim();
  return HOOK.test(hook) ? hook : null;
}

const iso = v => v == null ? null : new Date(String(v).endsWith('Z') ? v : String(v).replace(' ', 'T') + 'Z').getTime();

// The latest game of each source, ever (cheap: two indexed lookups through the history).
async function lastGames(db) {
  const { results } = await db.prepare(`${visibleMatches}
    SELECT source,MAX(COALESCE(started_at,created_at)) AS at FROM history GROUP BY source`).all();
  return Object.fromEntries(results.map(r => [r.source, iso(r.at)]));
}

export async function dataHealth(db, env, now) {
  const since = new Date(now - DAYS * 86400000).toISOString().slice(0, 19).replace('T', ' ');
  const [{ results }, last, state, imp] = await Promise.all([
    db.prepare(`${visibleMatches}
      SELECT source,status,COALESCE(started_at,created_at) AS at FROM history
      WHERE REPLACE(REPLACE(COALESCE(started_at,created_at),'T',' '),'Z','')>=?`).bind(since).all(),
    lastGames(db), readState(db),
    db.prepare('SELECT since FROM w3c_import_state WHERE id=1').first().catch(() => null)]);
  const start = Math.floor((now - DAYS * 86400000) / HOUR) * HOUR, hours = DAYS * 24 + 1;
  const sources = {}, status = {};
  let stuck = 0;
  for (const r of results) {
    const at = iso(r.at), s = sources[r.source] ||= { hourly: Array(hours).fill(0), day: 0, week: 0 };
    if (!Number.isFinite(at)) continue;
    const h = Math.floor((at - start) / HOUR);
    h >= 0 && h < hours && s.hourly[h]++;
    s.week++, at >= now - 86400000 && s.day++;
    status[r.status] = (status[r.status] || 0) + 1;
    r.status === 'pending' && at < now - 6 * HOUR && stuck++;
  }
  for (const [k, at] of Object.entries(last)) (sources[k] ||= { hourly: Array(hours).fill(0), day: 0, week: 0 }).last = at;
  for (const [k, s] of Object.entries(sources)) s.silence = SILENCE_HOURS[k] ?? null, s.silent = !!(s.silence && s.last && now - s.last > s.silence * HOUR);
  return { now, start, hours, sources, status, stuck, w3cSince: imp?.since ? iso(imp.since) : null,
    alerts: { configured: !!alertHook(env), state } };
}

async function readState(db) {
  const row = await db.prepare('SELECT value FROM web_settings WHERE game_id=? AND key=?').bind(DEFAULT_GAME, STATE_KEY).first();
  return row ? JSON.parse(row.value) : {};
}

const fmt = ms => new Date(ms).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
const NAMES = { w3c: 'W3Champions', bot: 'the bot lobbies' };

// Run by the hourly cron. Returns the messages it sent (for the tests).
export async function checkIntake(db, env, now, send = postAlert) {
  const hook = alertHook(env);
  if (!hook) return [];
  const last = await lastGames(db), state = await readState(db), sent = [];
  for (const [source, hours] of Object.entries(SILENCE_HOURS)) {
    const at = last[source];
    if (!at) continue;
    const silent = now - at > hours * HOUR, was = state[source];
    if (silent && !was) {
      sent.push(`⚠️ No games from ${NAMES[source]} for ${Math.floor((now - at) / HOUR)} h (the last ${fmt(at)}). Check the ${source === 'w3c' ? 'W3Champions import' : 'bot and the receiver'}.`);
      state[source] = at;
    } else if (!silent && was) {
      sent.push(`✅ Games from ${NAMES[source]} come in again (the latest ${fmt(at)}).`);
      delete state[source];
    }
  }
  if (!sent.length) return [];
  for (const text of sent) await send(hook, text).catch(() => console.error('w3ladder_alert_failed'));
  await db.batch([db.prepare(`INSERT INTO web_settings(game_id,key,value) VALUES(?,?,?)
    ON CONFLICT(game_id,key) DO UPDATE SET value=excluded.value`).bind(DEFAULT_GAME, STATE_KEY, JSON.stringify(state))]);
  return sent;
}

async function postAlert(hook, content) {
  const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': 'w3battle-site' },
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }) });
  if (!r.ok) throw new Error('alert ' + r.status);
}
