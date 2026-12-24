import test from 'node:test';
import assert from 'node:assert/strict';
import { client } from './web-client-helpers.js';

const TAG = 'One#123';
const ACCOUNT = { country: 'UA', bio: 'Orcs since 2004.', avatar: null };
const settled = async () => { for (let i = 0; i < 20; i++) await new Promise(setImmediate); };

test('the header and the card share one request while it is on its way', async () => {
  let asked = 0, answer;
  const c = await client({ fetcher: () => { asked++; return new Promise(resolve => { answer = () => resolve({ ok: true, json: async () => ACCOUNT }); }); } });
  const ask = c.get('askProfile'), first = ask('/account-profile', TAG), second = ask('/account-profile', TAG);
  assert.equal(asked, 1);
  answer();
  assert.deepEqual([await first, await second], [ACCOUNT, ACCOUNT]);
  await settled();
  ask('/account-profile', TAG);
  assert.equal(asked, 2, 'an answer is not kept: a saved change is seen at the next opening');
});
