import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture } from './web-tournament-helpers.js';
import { rewardsFile, stringHash } from '../src/season-rewards.js';

const KEY = '0123456789abcdef0123456789abcdef';

test('StringHash ignores letter case and reads "/" as "\\", as a signed 32-bit integer', () => {
  assert.equal(stringHash('w3battle'), stringHash('W3BATTLE'));
  assert.equal(stringHash('a/b'), stringHash('A\\B'));
  assert.notEqual(stringHash('Alpha#1234'), stringHash('Alpha#1235'));
  assert.notEqual(stringHash('Альфа#1234'), stringHash('Альфа#1235'));
  for (const s of ['', 'x', 'Alpha#1234|1|2', 'z'.repeat(2000)]) {
    const h = stringHash(s);
    assert.ok(Number.isInteger(h) && h >= -(2 ** 31) && h < 2 ** 31);
  }
});

test('the rewards file holds the skins and a check over the BattleTag, never the BattleTag', () => {
  const file = rewardsFile(KEY, 'Alpha#1234', 3, 7);
  assert.ok(!file.includes('Alpha'));
  const line = /BlzSetAbilityTooltip\(1097690227, "([^"]*)", 0\)/.exec(file)[1];
  assert.equal(line, `v2|3|7|${stringHash(`${KEY}|Alpha#1234|3|7`)}`);
  assert.notEqual(line, /"([^"]*)"/.exec(rewardsFile(KEY, 'Alpha#1235', 3, 7).split('BlzSetAbilityTooltip')[1])[1]);
  assert.notEqual(line, /"([^"]*)"/.exec(rewardsFile(KEY, 'Alpha#1234', 3, 8).split('BlzSetAbilityTooltip')[1])[1]);
});

test('only staff get a signed rewards file, and only with the key set', async t => {
  const f = await fixture(t), { env } = f;
  const body = { battletag: 'Alpha#1234', hero: 2, super: 0 };
  assert.equal((await call(env, '/admin/season-rewards-file', null, body)).status, 401);
  assert.equal((await call(env, '/admin/season-rewards-file', f.players[0], body)).status, 403);
  assert.equal((await call(env, '/admin/season-rewards-file', f.mod, body)).body.error, 'rewards_key_missing');
  env.REWARDS_KEY = KEY;
  assert.equal((await call(env, '/admin/season-rewards-file', f.mod, body, { headers: { Origin: 'null' } })).status, 403);
  for (const bad of [{ ...body, battletag: 'Al"x#1234' }, { ...body, battletag: 'Alpha' }])
    assert.equal((await call(env, '/admin/season-rewards-file', f.mod, bad)).body.error, 'bad_battletag');
  for (const bad of [{ ...body, hero: 0 }, { ...body, hero: 100 }, { ...body, super: 1.5 }, { ...body, hero: '2' }])
    assert.equal((await call(env, '/admin/season-rewards-file', f.mod, bad)).body.error, 'bad_skin');
  const r = await call(env, '/admin/season-rewards-file', f.mod, body);
  assert.equal(r.status, 200);
  assert.equal(r.body.file, rewardsFile(KEY, 'Alpha#1234', 2, 0));
});
