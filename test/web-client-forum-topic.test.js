import test from 'node:test';
import assert from 'node:assert/strict';
import { client, settle } from './web-client-helpers.js';

const topic = { topic: { id: 7, title: 'Hello', sec: 's', first: 1 }, section: { id: 's', title: 'Talk' }, me: null, total: 1, page: 1, pages: 1,
  authors: {}, posts: [{ id: 1, n: 1, bt: 'Known#1', at: 1e12, text: 'See #1234 and [b]this[/b]' }] };

test('a topic is shown without the match history; its game names and its authors\' races come later', async () => {
  const c = await client();
  c.context.topic = topic;
  c.run(`FAPI = async () => topic; loadLadder = async () => LB = []; bindEditor = () => null; asked = 0; loadMatches = () => { asked++; return new Promise(() => {}); };
    races = new Promise(come => { racesCome = come; }); readRaces = null;`.replace('readRaces = null;', ''));
  c.run('RACES.loading = races; route.generation = 1;');
  c.get('forumTopic')(7, '1'), await settle();
  const shown = c.run('document.querySelector("main").innerHTML');
  assert.match(shown, /<div class="post-body">See <span class="fgame" data-game="#1234">#1234<\/span> and <strong>this<\/strong>/);
  assert.match(shown, /<div class="ava" data-author="Known#1"><\/div>/, 'an empty place for the picture');
  c.run('RACES.held = { visitors: { "known#1": [["A192", 5, 2], ["A190", 1, 0]] }, staff: {} }');
  assert.match(c.get('topicAvatar')('Known#1'), /<div class="ava"><span class="ic s96"/);
  assert.match(c.get('topicAvatar')('Other#2'), /<div class="ava ini"/, 'letters for a player without games');
  c.run('RACES.held = null; RACES.failed = true');
  assert.match(c.get('topicAvatar')('Known#1'), /<div class="ava ini"/, 'and where no answer comes');
});
