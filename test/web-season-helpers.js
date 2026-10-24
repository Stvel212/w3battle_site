import assert from 'node:assert/strict';
import { ballot, registration, send } from './helpers.js';

export async function completeMatch(env, id, date, { winner = 0, tags, mode = 'ranked' } = {}) {
  const data = registration(id, mode);
  if (tags) data.players = data.players.map((p, i) => ({ ...p, battletag: tags[i] }));
  assert.equal((await send(env, '/v1/matches', data)).status, 201);
  for (let i = 0; i < 4; i++) assert.equal((await send(env, '/v1/reports', ballot(i, id, winner))).status, 201);
  env.db.prepare('UPDATE matches SET created_at=?,finalized_at=? WHERE id=?').run(date, date, id);
  return data;
}

export function rankingSnapshot(env) {
  return ['players', 'matches', 'reports', 'mmr_events', 'mmr_settlements', 'mmr_policy', 'schema_versions']
    .map(table => env.db.prepare(`SELECT * FROM ${table} ORDER BY rowid`).all());
}
