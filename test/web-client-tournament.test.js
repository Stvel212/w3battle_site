import test from 'node:test';
import assert from 'node:assert/strict';
import { planAll } from '../src/web-tournament-core.js';
import { modules, plain } from './web-client-helpers.js';

test('tournament form predicts the persisted bracket for uneven lobbies and all formats', async () => {
  const c = await modules(['38-tournaments-01.js']);
  for (const format of ['se','swiss','groups']) for (const lobbySize of [2,3,4]) {
    for (let advance=1; advance<lobbySize; advance++) for (let n=2;n<=128;n++) {
      const fields={format,lobbySize,advance,swissRounds:3,groupGames:2,groupAdvance:advance,finalTop:true};
      const expected=planAll(fields,n).map(({stage,lobbies})=>({stage,lobbies}));
      assert.deepEqual(plain(c.get('tplan')(fields,n)),expected,JSON.stringify({...fields,n}));
    }
  }
});
