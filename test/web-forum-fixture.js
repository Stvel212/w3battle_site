import assert from 'node:assert/strict';
import { environment } from './helpers.js';
import { ApiError } from '../src/http.js';
import { forumRoute } from '../src/web-forum.js';

export const NOW = 1792861200000;
export async function forumEnvironment(t) {
  const env = await environment(t, { through: '0018_web_forum.sql' });
  env.WEB_OWNER_BNET_IDS = '9000';
  for (const [id, bt, role] of [
    ['1', 'Alpha#1234', null], ['2', 'Beta#1234', null], ['3', 'Mod#1234', 'moderator'],
    ['4', 'Admin#1234', 'admin'], ['9000', 'Owner#1234', null], ['5', 'Игрок#1234', null],
  ]) env.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at,role) VALUES(?,?,?,?,?)')
    .run(id, bt, NOW - 86400000, NOW, role);
  // Extend only this fixture with D1's batch RETURNING result shape.
  const prepare = (sql, values = []) => ({
    bind: (...args) => prepare(sql, args),
    first: async () => env.db.prepare(sql).get(...values) ?? null,
    all: async () => ({ results: env.db.prepare(sql).all(...values) }),
    execute: () => {
      const statement = env.db.prepare(sql);
      if (statement.columns().length) {
        const results = statement.all(...values);
        const changes = /\bRETURNING\b/i.test(sql) ? env.db.prepare('SELECT changes() AS n').get().n : 0;
        return { success: true, results, meta: { changes } };
      }
      return { success: true, results: [], meta: { changes: Number(statement.run(...values).changes) } };
    },
  });
  env.DB.prepare = sql => prepare(sql);
  return env;
}

export function context(env, path, data, { user = '1', now = NOW, game, method, origin = 'https://w3battle.net', headers = {}, raw } = {}) {
  const url = new URL(path.startsWith('/') ? path : '/forum/' + path, 'https://w3battle.net');
  if (game) url.searchParams.set('game', game);
  const request = new Request(url, { method: method || (data === undefined && raw === undefined ? 'GET' : 'POST'),
    headers: { ...(origin === null ? {} : { Origin: origin }), 'Content-Type': 'application/json', ...headers },
    ...(data !== undefined || raw !== undefined ? { body: raw ?? JSON.stringify(data) } : {}) });
  return { request, url, env, db: env.DB, game: game || 'survival-chaos', now,
    user: user === null ? null : typeof user === 'object' ? user : { id: user } };
}
export async function call(env, path, data, options) {
  try {
    const response = await forumRoute(context(env, path, data, options));
    if (response === null) return null;
    return { status: response.status, headers: response.headers,
      body: response.status === 204 || options?.method === 'HEAD' ? null : await response.json() };
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
    return { status: e.status, body: { error: e.message } };
  }
}
export async function ok(env, path, data, options) {
  const response = await call(env, path, data, options);
  assert.equal(response.status, 200, JSON.stringify(response.body));
  return response.body;
}
export const create = (env, data = {}, options) => ok(env, 'new', { sec: 'talk', title: 'A topic', text: 'First post', ...data }, options);
export function beforeNextBatch(env, before) {
  const batch = env.DB.batch;
  env.DB.batch = async statements => {
    env.DB.batch = batch;
    await before();
    return batch(statements);
  };
}
export function raceBatches(env, count = 2) {
  const batch = env.DB.batch;
  let waiting = 0, release;
  const ready = new Promise(resolve => { release = resolve; });
  env.DB.batch = async statements => {
    if (++waiting === count) { env.DB.batch = batch; release(); }
    await ready;
    return batch(statements);
  };
}
