import test from 'node:test';
import assert from 'node:assert/strict';
import { client, plain } from './web-client-helpers.js';

const exported = (id, source, number) => ({ id, source, game_number: number, game_name: null, status: 'validated',
  created_at: '2026-10-24 17:00:00', players: [0, 1, 2, 3].map(slot => ({ slot, battletag: `P${slot}#1234`, result: null })) });

async function withGames() {
  const c = await client(), normFull = c.get('normFull');
  const list = [exported('bot-twelve', undefined, 12), exported('g00000000000000c', 'custom', 12),
    exported('g00000000000000d', 'w3c', 12)].map(normFull);
  c.get('MS').list = list, c.get('MS').done = true;
  return { c, list };
}

test('custom and W3Champion numbers carry their source in every label', async () => {
  const { c, list } = await withGames();
  assert.deepEqual(plain(list.map(m => m.src)), ['bot', 'custom', 'w3c']);
  assert.deepEqual(list.map(c.get('gameRef')), ['#12', 'Custom #12', 'W3C #12']);
  assert.deepEqual(list.map(c.get('gameNo')), [12, 'Custom #12', 'W3C #12']);
  assert.match(c.get('matchCard')(list[1]), /<b>Custom #12<\/b>/);
  assert.match(c.get('matchCard')(list[0]), /<b>#12<\/b>/);
  assert.match(c.get('formStrip')([{ m: list[2], p: { result: 'WIN', place: 1 } }]), /title="W3C #12 · /);
});

test('lookups by typed, forum and tournament references never confuse a bot #N with a custom #N', async () => {
  const { c, list } = await withGames();
  const find = text => list.filter(m => c.get('isGame')(m, c.get('gameRefOf')(text))).map(m => m.id);
  for (const text of ['#12', '12', ' # 12 ']) assert.deepEqual(find(text), ['bot-twelve'], text);
  const custom = ['Custom #12', 'custom game #12', 'CUSTOM12', 'Custom  #12', 'custom game: #12'];
  const w3c = ['W3C #12', 'W3Champion game #12', 'w3champion #12', 'W3Champions #12', 'W3Champions game #12', 'W3C game #12'];
  for (const text of custom) assert.deepEqual(find(text), ['g00000000000000c'], text);
  for (const text of w3c) assert.deepEqual(find(text), ['g00000000000000d'], text);
  for (const text of ['Alpha#1234', '#1x', 'custom', '']) assert.equal(c.get('gameRefOf')(text), null, text);
  const links = html => [...html.matchAll(/href="([^"]+)" class="fgame">([^<]+)</g)].map(m => [m[1], m[2]]);
  const html = c.get('bb')('#12, Custom #12 and W3C #12; custom #99 stays text');
  assert.deepEqual(links(html), [
    [c.get('href')('match', 'bot-twelve'), '#12'], [c.get('href')('match', 'g00000000000000c'), 'Custom #12'],
    [c.get('href')('match', 'g00000000000000d'), 'W3C #12']]);
  assert.match(html, /custom #99 stays text/);
  // The forum resolves every wording the search accepts with the same source.
  for (const text of [...custom.filter(text => text.includes('#')), ...w3c])
    assert.deepEqual(links(c.get('bb')(`see ${text}.`)), [[c.get('href')('match', find(text)[0]), text]], text);
  for (const text of ['Custom game (#12)', 'W3Champions: (#12)', 'w3c - #12', 'W3Champions #99'])
    assert.deepEqual(links(c.get('bb')(text)), [], `${text} is no bot lobby`);
  const tgame = c.get('tgame');
  assert.match(tgame('#12'), new RegExp(`href="${c.get('href')('match', 'bot-twelve')}">#12<`));
  assert.match(tgame('g00000000000000c'), new RegExp(`href="${c.get('href')('match', 'g00000000000000c')}">Custom #12<`));
  assert.match(tgame('unknown-match-id'), /<span class="tgame">unknown-match-id<\/span>/);
});

test('numbered replay files belong to bot lobbies only', async () => {
  const { c, list } = await withGames();
  c.get('REPLAYS').files = new Map([['n:12', { url: '/replays/w3ladder-12.w3g', size: 0 }]]);
  assert.equal(c.get('replayOf')(list[0]).url, '/replays/w3ladder-12.w3g');
  assert.equal(c.get('replayOf')(list[1]), null);
  assert.equal(c.get('replayOf')(list[2]), null);
  assert.match(c.get('replayBtn')({ ...list[1], replay: 'https://example.com/r.w3g' }), /download="w3battle-custom-12\.w3g"/);
});
