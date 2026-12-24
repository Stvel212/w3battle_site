import test from 'node:test';
import assert from 'node:assert/strict';
import { planAll } from '../src/web-tournament-core.js';
import { client, modules, plain } from './web-client-helpers.js';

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

test('a team tournament shows GAME 1 … GAME N with the teams of each game and places where known, without points', async () => {
  const c = await client();
  const names = ['MoonShine', 'MoonWalkerXP', 'tatoeba', 'snupi', 'TheKindMan', 'Agenie', 'opaca', 'kolman74'];
  const tours = [[[0, 1, 2, 3], [4, 5, 6, 7]], [[0, 1, 4, 5], [2, 3, 6, 7]], [[0, 2, 5, 7], [1, 3, 4, 6]]];
  let id = 10;
  const match = teams => ({ id: id++, teams, reps: teams.map(() => null), places: null, winner: null, game: '', done: false });
  const sched = tours.map((r, i) => ({ n: i + 1, matches: r.map(match) }));
  // GAME 1 has places, GAME 2 only a marked winner, the rest are not played.
  Object.assign(sched[0].matches[0], { reps: ['A#1', 'B#1', 'C#1', 'D#1'], places: { 'A#1': 2, 'B#1': 1, 'C#1': 4, 'D#1': 3 }, winner: 1, done: true, game: '#293' });
  Object.assign(sched[0].matches[1], { winner: 6, done: true });
  const html = c.get('tourTeamPretty')({ points: [3, 2, 1, 0], team: { sched, teams: names.map(name => ({ name })), myTeam: null } });
  const cols = html.split('class="tgg-c').slice(1);
  assert.equal(cols.length, 6);
  cols.forEach((col, i) => {
    assert.match(col, new RegExp(`GAME ${i + 1}<`));
    assert.deepEqual([...col.matchAll(/class="tpw"><b>([^<]+)<\/b>/g)].map(m => m[1]), tours.flat()[i].map(x => names[x]));
  });
  assert.doesNotMatch(html, /tgg-pts/);
  assert.match(html, /2 \/ 6 games played/);
});

test('a moment is shown in UTC with the viewer\'s own time in brackets, the date there when the day differs', async () => {
  const c = await client();
  const when = c.get('fmtWhen'), at = Date.UTC(2026, 11, 17, 18, 5);
  assert.equal(when(at, {}, 'UTC'), '17 Dec, 18:05 UTC');
  assert.equal(when(at, {}, 'Europe/Moscow'), '17 Dec, 18:05 UTC (21:05)');
  assert.equal(when(at, {}, 'Asia/Seoul'), '17 Dec, 18:05 UTC (18 Dec, 03:05)');
  assert.equal(when(at, { date: false, sec: true }, 'America/New_York'), '18:05:00 UTC (13:05:00)');
  assert.equal(when(at, { num: true }, 'Asia/Seoul'), '17/12, 18:05 UTC (18/12, 03:05)');
  assert.equal(when(null), '—');
});

test('the timer to a tournament counts the days in the language of the page', async () => {
  const c = await client();
  const days = { ru: '5 дн. ', en: '5d ', de: '5d ', fr: '5 j ', pl: '5d ', uk: '5 дн. ', 'pt-BR': '5d ', sr: '5д ', ko: '5일 ', zh: '5 天 ' };
  for (const [language, text] of Object.entries(days)) {
    c.run(`lang = ${JSON.stringify(language)}`);
    assert.equal(c.get('tcdBare')((5 * 86400 + 5 * 3600 + 114) * 1000), `${text}05:01:54`, language);
    assert.equal(c.get('tcdBare')(114000), '00:01:54', language);
  }
});
