import test from 'node:test';
import assert from 'node:assert/strict';
import { client } from './web-client-helpers.js';

test('games follow their own rating and the switch shows the chosen one', async () => {
  const c = await client();
  assert.equal(c.run('POOL.cur'), 'ladder');
  assert.equal(c.run('matchPool')({ src: 'w3c' }), 'w3c');
  assert.equal(c.run('matchPool')({ src: 'custom' }), 'ladder');
  assert.equal(c.run('matchPool')({ src: 'bot' }), 'ladder');
  assert.equal(c.run('inPool')({ src: 'w3c' }), false);
  const html = c.run('poolSwitch()');
  assert.match(html, /data-pool="ladder" aria-checked="true"/);
  assert.match(html, /data-pool="w3c" aria-checked="false"/);
  c.run('POOL.cur = "w3c"');
  assert.equal(c.run('inPool')({ src: 'w3c' }), true);
  assert.match(c.run('poolSwitch()'), /data-pool="w3c" aria-checked="true"/);
  // A W3Champions game's lobby MMR reads the W3Champions table, never the ladder one.
  c.run('LB = [{tag:"a#1",mmr:1500},{tag:"b#1",mmr:1500},{tag:"c#1",mmr:1500},{tag:"d#1",mmr:1500}]');
  c.run('POOL.lb.w3c = [{tag:"a#1",mmr:1600},{tag:"b#1",mmr:1600},{tag:"c#1",mmr:1600},{tag:"d#1",mmr:1600}]');
  const players = '[{tag:"a#1"},{tag:"b#1"},{tag:"c#1"},{tag:"d#1"}]';
  assert.equal(c.run(`lobbyMmr({src:"w3c",players:${players}})`), 1600);
  assert.equal(c.run(`lobbyMmr({src:"bot",players:${players}})`), 1500);
});
