import { visibleMatches } from './match-history.js';
import { DEFAULT_GAME } from './web-common.js';

// How the games come in, for the staff (the admin panel's Data tab), and a warning to
// Discord when they stop: the bot's lobbies and the W3Champions import each have a
// silence after which something is likely broken. Checked every hour by the cron; one
// message when a source goes silent, one when its games come back. The webhook is the
// secret DISCORD_ALERT_WEBHOOK; without it the page still shows everything.
export const SILENCE_HOURS = Object.freeze({ w3c: 5, bot: 10 });
const HOOK = /^https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\/\d{5,25}\/[\w-]{20,200}$/;
const DAYS = 7, DAYS_LONG = 60, HOUR = 3600000, STATE_KEY = 'intake_alert';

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
  // The games of each day (Moscow, as the site's dates) for the last 60 days, for the chart by day.
  const daySince = new Date(now - (DAYS_LONG + 1) * 86400000).toISOString().slice(0, 19).replace('T', ' ');
  const [{ results }, last, state, imp, perDay] = await Promise.all([
    db.prepare(`${visibleMatches}
      SELECT source,status,COALESCE(started_at,created_at) AS at FROM history
      WHERE REPLACE(REPLACE(COALESCE(started_at,created_at),'T',' '),'Z','')>=?`).bind(since).all(),
    lastGames(db), readState(db),
    db.prepare('SELECT since FROM w3c_import_state WHERE id=1').first().catch(() => null),
    db.prepare(`${visibleMatches}
      SELECT source,date(REPLACE(REPLACE(COALESCE(started_at,created_at),'T',' '),'Z',''),'+3 hours') AS day,COUNT(*) AS n FROM history
      WHERE REPLACE(REPLACE(COALESCE(started_at,created_at),'T',' '),'Z','')>=? GROUP BY source,day`).bind(daySince).all()]);
  const firstDay = new Date(now + 3 * HOUR - (DAYS_LONG - 1) * 86400000).toISOString().slice(0, 10);
  const days = Array.from({ length: DAYS_LONG }, (_, i) => new Date(Date.parse(firstDay) + i * 86400000).toISOString().slice(0, 10));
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
  for (const r of perDay.results) {
    const i = days.indexOf(r.day);
    if (i < 0) continue;
    const s = sources[r.source] ||= { hourly: Array(hours).fill(0), day: 0, week: 0 };
    (s.daily ||= Array(DAYS_LONG).fill(0))[i] = r.n;
  }
  for (const s of Object.values(sources)) s.daily ||= Array(DAYS_LONG).fill(0);
  for (const [k, s] of Object.entries(sources)) s.silence = SILENCE_HOURS[k] ?? null, s.silent = !!(s.silence && s.last && now - s.last > s.silence * HOUR);
  return { now, start, hours, days, sources, status, stuck, w3cSince: imp?.since ? iso(imp.since) : null,
    alerts: { configured: !!alertHook(env), dm: !!botToken(env), people: (await alertPeople(db)).map(({ discordId, ...p }) => p), state },
    notify: await readSetting(db, 'discord_notify_run', null) };
}

async function readState(db) {
  const row = await db.prepare('SELECT value FROM web_settings WHERE game_id=? AND key=?').bind(DEFAULT_GAME, STATE_KEY).first();
  return row ? JSON.parse(row.value) : {};
}

export const fmt = ms => new Date(ms).toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
const NAMES = { w3c: 'W3Champions', bot: 'the bot lobbies' };

// The people who get the warnings as Discord direct messages: chosen by the admins (by their
// site account, which must have Discord linked), each able to turn them off for themselves.
// Kept in web_settings as { ids: [user id], off: [user id] }. Sent by the bot whose token is
// the secret DISCORD_BOT_TOKEN (it must share a server with the person to reach them).
const PEOPLE_KEY = 'alert_people', MAX_PEOPLE = 20, DISCORD_API = 'https://discord.com/api/v10';
export const botToken = env => { const v = String(env.DISCORD_BOT_TOKEN || '').trim(); return v.length > 20 ? v : null; };

export async function readSetting(db, key, fallback) {
  const row = await db.prepare('SELECT value FROM web_settings WHERE game_id=? AND key=?').bind(DEFAULT_GAME, key).first();
  return row ? JSON.parse(row.value) : fallback;
}
export const writeSetting = (db, key, value) => db.batch([db.prepare(`INSERT INTO web_settings(game_id,key,value) VALUES(?,?,?)
  ON CONFLICT(game_id,key) DO UPDATE SET value=excluded.value`).bind(DEFAULT_GAME, key, JSON.stringify(value))]);
const readPeople = async db => { const p = await readSetting(db, PEOPLE_KEY, {}); return { ids: p.ids || [], off: p.off || [] }; };

export async function alertPeople(db) {
  const p = await readPeople(db);
  if (!p.ids.length) return [];
  const { results } = await db.prepare(`SELECT id,battletag,discord_id,discord_name FROM web_users
    WHERE id IN (SELECT value FROM json_each(?))`).bind(JSON.stringify(p.ids)).all();
  return p.ids.map(id => results.find(r => r.id === id)).filter(Boolean)
    .map(r => ({ id: r.id, bt: r.battletag, discord: r.discord_id ? r.discord_name || '' : null, discordId: r.discord_id || null, off: p.off.includes(r.id) }));
}

// An admin adds or removes a person: { battletag, on }.
export async function setAlertPerson(db, user, on) {
  const p = await readPeople(db);
  if (on && !p.ids.includes(user.id)) {
    if (p.ids.length >= MAX_PEOPLE) return 'too_many';
    p.ids.push(user.id);
  }
  if (!on) p.ids = p.ids.filter(id => id !== user.id), p.off = p.off.filter(id => id !== user.id);
  await writeSetting(db, PEOPLE_KEY, p);
  return null;
}

// The person themselves: are they chosen, and are the messages on; { on } switches them.
export async function myAlerts(db, userId, on) {
  const p = await readPeople(db), chosen = p.ids.includes(userId);
  if (chosen && typeof on === 'boolean') {
    p.off = p.off.filter(id => id !== userId), on || p.off.push(userId);
    await writeSetting(db, PEOPLE_KEY, p);
  }
  return { chosen, on: chosen && !p.off.includes(userId) };
}

export async function sendDm(env, discordId, content) {
  const token = botToken(env);
  if (!token) throw new Error('no_bot');
  const headers = { Authorization: `Bot ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'w3battle-site' };
  const ch = await fetch(`${DISCORD_API}/users/@me/channels`, { method: 'POST', headers, body: JSON.stringify({ recipient_id: discordId }) });
  if (!ch.ok) throw new Error('dm_channel ' + ch.status);
  const { id } = await ch.json();
  const r = await fetch(`${DISCORD_API}/channels/${id}/messages`, { method: 'POST', headers,
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }) });
  if (!r.ok) throw new Error('dm_send ' + r.status);
}

// To everyone set up: the channel's webhook, each chosen person with Discord linked and the
// messages on. Returns, per person, whether it went (for the admins' test button).
export async function deliver(db, env, texts, { send = postAlert, dm = sendDm } = {}) {
  const hook = alertHook(env), out = [];
  if (hook) for (const text of texts) await send(hook, text).catch(() => console.error('w3ladder_alert_failed'));
  if (botToken(env)) for (const p of await alertPeople(db)) {
    if (p.off || !p.discordId) { out.push({ bt: p.bt, ok: false, why: p.off ? 'off' : 'no_discord' }); continue; }
    try {
      for (const text of texts) await dm(env, p.discordId, text);
      out.push({ bt: p.bt, ok: true });
    } catch (e) {
      console.error('w3ladder_alert_dm_failed');
      out.push({ bt: p.bt, ok: false, why: /dm_channel 4|dm_send 403/.test(String(e?.message)) ? 'unreachable' : 'failed' });
    }
  }
  return { webhook: !!hook, people: out };
}

// Run by the hourly cron. Returns the messages it sent (for the tests).
export async function checkIntake(db, env, now, deps = {}) {
  if (!alertHook(env) && !botToken(env)) return [];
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
  await deliver(db, env, sent, typeof deps === 'function' ? { send: deps } : deps);
  await writeSetting(db, STATE_KEY, state);
  return sent;
}

async function postAlert(hook, content) {
  const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': 'w3battle-site' },
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }) });
  if (!r.ok) throw new Error('alert ' + r.status);
}
