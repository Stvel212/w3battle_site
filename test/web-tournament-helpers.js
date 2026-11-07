import assert from 'node:assert/strict';
import { environment } from './helpers.js';
import { tournamentRoute } from '../src/web-tournament.js';
import { seasonRoute } from '../src/web-season.js';
import { streamsRoute } from '../src/web-streams.js';
import { seasonRewardsRoute } from '../src/season-rewards.js';
import { ApiError } from '../src/http.js';

export const now = Date.UTC(2026, 9, 24, 12);
export async function fixture(t) {
  const env = await environment(t);
  env.WEB_OWNER_BNET_IDS = '101';
  const users = [
    { id: '101', bt: 'Owner#1234', role: 'owner' },
    { id: '102', bt: 'Admin#1234', role: 'admin' },
    { id: '103', bt: 'Mod#1234', role: 'moderator' },
    ...Array.from({ length: 16 }, (_, i) => ({ id: String(1000 + i), bt: `Player${i}#1234`, role: null })),
  ];
  for (const u of users) env.db.prepare(`INSERT INTO web_users(id,battletag,created_at,seen_at,role)
    VALUES(?,?,?,?,?)`).run(u.id, u.bt, now, now, u.role === 'owner' ? null : u.role);
  return { env, owner: users[0], admin: users[1], mod: users[2], players: users.slice(3) };
}

export async function call(env, path, user = null, data, options = {}) {
  const url = new URL(path, 'https://w3battle.net');
  const request = new Request(url, { method: options.method || (data === undefined ? 'GET' : 'POST'),
    headers: { Origin: url.origin, ...(data === undefined ? {} : { 'Content-Type': 'application/json' }), ...options.headers },
    ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
  const ctx = { request, url, env, db: options.db || env.DB, user, now: options.now || now, game: options.game || 'survival-chaos' };
  try {
    const response = await tournamentRoute(ctx) || await seasonRoute(ctx) || await streamsRoute(ctx) || await seasonRewardsRoute(ctx);
    assert.ok(response, `Unhandled route ${path}`);
    return { status: response.status, body: await response.json(), headers: response.headers };
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { status: error.status, body: { error: error.message } };
  }
}

export async function create(f, fields = {}) {
  const r = await call(f.env, '/tournaments/save', f.mod, { fields: { title: 'Community cup', seeding: 'order', ...fields } });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return r.body;
}
export async function get(f, id) {
  const r = await call(f.env, `/tournaments/get?id=${id}`);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return r.body;
}
export async function mutate(f, id, route, data, user = f.mod) {
  const t = await get(f, id);
  return call(f.env, `/tournaments/${route}`, user, { id, revision: t.revision, ...data });
}
export async function join(f, id, count) {
  for (const user of f.players.slice(0, count)) {
    const r = await call(f.env, '/tournaments/register', user, { id });
    assert.equal(r.status, 200, JSON.stringify(r.body));
  }
}
export async function finishLobby(f, id, lobby, extra = {}) {
  return mutate(f, id, 'result', { lobby: lobby.id,
    places: Object.fromEntries(lobby.players.map((p, i) => [p.bt, i + 1])), ...extra });
}

// Freeze independent reads on the same revision, then release both writers.
export function readBarrier(db, fragment, count = 2) {
  let arrived = 0, release;
  const ready = new Promise(resolve => { release = resolve; });
  const wrap = (sql, args = []) => ({
    bind: (...values) => wrap(sql, values),
    first: async () => {
      const row = await db.prepare(sql).bind(...args).first();
      if (sql.includes(fragment) && arrived < count) {
        arrived++;
        if (arrived === count) release();
        await ready;
      }
      return row;
    },
    all: () => db.prepare(sql).bind(...args).all(),
    original: () => db.prepare(sql).bind(...args),
  });
  return { prepare: sql => wrap(sql), batch: statements => db.batch(statements.map(s => s.original())) };
}
