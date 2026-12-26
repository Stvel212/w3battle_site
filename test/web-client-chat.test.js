import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, modules, plain } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

test('chat polling reconciles removals and sends bounded presence heartbeats', async () => {
  let now = 100000, messages = [{id:1,text:'removed by moderator'}];
  const calls = [];
  const c = await modules(['21-chat-00.js'], {
    AbortSignal,
    Date:class extends Date {static now(){return now;}},
    fetch:async (url, options) => {
      calls.push({url, method:options.method || 'GET'});
      return {ok:true,status:200,json:async()=>({messages, me:null, online:{users:[],guests:1}})};
    }
  });
  c.run('chatRender=()=>{}; chatForm=()=>{}');
  await c.get('chatPoll')();
  assert.deepEqual(plain(c.get('CH.msgs')), messages);
  messages=[]; now+=4000;
  await c.get('chatPoll')();
  assert.deepEqual(plain(c.get('CH.msgs')), []);
  assert.equal(c.get('CH.last'),0);
  assert.equal(calls.filter(c=>c.method==='POST').length,1);
  now+=60000; await c.get('chatPoll')();
  assert.equal(calls.filter(c=>c.url==='/chat/presence').length,2);
  assert.ok(calls.filter(c=>c.method==='GET').every(c=>c.url==='/chat/messages'));
});

test('the home page drawn once more has the chat it holds at once', async () => {
  let page, answers = [];
  const fresh = () => { page = { '#chlist': { innerHTML: 'loading', scrollTo() {}, querySelectorAll: () => [] }, '#chon': {}, '#chusers': { innerHTML: '' } }; };
  const c = await modules(['21-chat-00.js'], { AbortSignal, t: (key, set) => key + JSON.stringify(set || ''), $: selector => page[selector] || null, setInterval: () => 1, clearInterval() {},
    fetch: url => url === '/chat/presence' ? new Promise(() => {}) : new Promise(come => answers.push(messages => come({ ok: true, status: 200, json: async () => ({ messages, me: null, online: { users: ['Bob#1'], guests: 2 } }) }))) });
  c.run('chatForm = () => {}; chatMsg = m => m.id + " "; chatOnlineSide = on => { $("#chusers").innerHTML = on.users.join(); };');
  const shown = () => [page['#chlist'].innerHTML, page['#chusers'].innerHTML, page['#chon'].textContent], answer = async messages => { answers.shift()(messages), await new Promise(setImmediate); };
  fresh(), c.get('chatStart')();
  assert.deepEqual(shown(), ['loading', '', undefined], 'nothing is known yet');
  await answer([{ id: 1 }, { id: 2 }]);
  const chat = ['1 2 ', 'Bob#1', 'chat.online{"u":1,"g":2}'];
  assert.deepEqual(shown(), chat);
  fresh(), c.get('chatStart')();
  assert.deepEqual(shown(), chat, 'before the next answer');
  await answer([{ id: 2 }, { id: 3 }]);
  assert.equal(shown()[0], '2 3 ');
});

// The chat's part of the home page, just drawn, and a way to say who is here.
async function whoIsHere(extra) {
  const page = smallDocument('<div id="app"></div>');
  page.documentElement.dataset.designDefault = 'classic';
  const c = await client({ document: page, ...extra }), box = () => page.querySelector('#chusers');
  page.querySelector('#app').innerHTML = c.run('chatPanel()');
  return { c, page, box, names: () => box().querySelectorAll('.chside-n').length, here(count, guests) {
    c.context.on = { users: Array.from({ length: count }, (_, i) => `Name${i}#${1000 + i}`), guests }, c.run('chatOnlineSide(on)'); } };
}

test('who is here has its place above the chat before the answer, and the same parts for any number of names', async () => {
  const s = await whoIsHere(), parts = () => s.box().children.map(el => el.getAttribute('class').split(' ').at(-1));
  assert.equal(s.box().getAttribute('aria-busy'), 'true');
  assert.deepEqual(parts(), ['chside-h', 'chside-list']);
  assert.equal(s.box().querySelectorAll('.chside-h .tocome').length, 1, 'a place for the number');
  for (const count of [0, 1, 60]) {
    s.here(count, 5);
    assert.equal(s.box().getAttribute('aria-busy'), null);
    assert.deepEqual([s.names(), ...parts()], [count, 'chside-h', 'chside-list', 'chside-g']);
  }
  // Up to 900 px the list stands above the chat: two lines of a set height whether it waits or not, the names in one row.
  const sheet = (await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '');
  const [wide, rest] = sheet.split('\n@media (max-width: 900px) {\n  .chwrap { grid-template-columns: 1fr; }\n'), narrow = rest.slice(0, rest.indexOf('\n}\n'));
  assert.match(wide, /\n\.chside\[aria-busy=true\] \{ display: none; \}/, 'beside the chat it comes with the answer, as ever');
  assert.match(narrow, /\.chside, \.chside\[aria-busy=true\] \{ order: -1; display: grid; grid-template: [\d.]+rem [\d.]+rem \//);
  assert.match(narrow, /\.chside-list \{[^}]*overflow: auto hidden;/);
  assert.doesNotMatch(narrow, /flex-wrap/);
});

test('the row of names stays where it was moved to when somebody comes or leaves', async () => {
  const s = await whoIsHere(), row = () => s.box().querySelector('.chside-list');
  s.here(10, 5), s.here(11, 5);
  assert.equal(row().scrollLeft, undefined, 'a row nobody moved is let be');
  row().scrollLeft = 120, row().onscroll();
  s.here(12, 5);
  assert.deepEqual([s.names(), row().scrollLeft], [12, 120]);
});

test('a site without the chat keeps no place for who is here', async () => {
  const s = await whoIsHere({ fetcher: async () => ({ ok: false, status: 404 }), AbortSignal });
  await s.c.run('chatPoll()');
  assert.equal(s.box(), null);
  assert.equal(s.page.querySelectorAll('#chlist .empty').length, 1);
});

test('the words beside the title of the chat have their height and the width of the longest before they come', async () => {
  const s = await whoIsHere(), place = s.page.querySelector('#chon'), app = s.page.querySelector('#app');
  assert.notEqual(place.innerHTML, '');
  for (const lang of ['en', 'ru', 'ko', 'zh', 'de', 'pl', 'uk', 'pt-BR', 'fr', 'sr']) {
    app.innerHTML = s.c.run(`lang = '${lang}'; chatPanel()`);
    const count = app.querySelector('#chon'), widest = count.getAttribute('data-widest');
    s.c.run('CH.online = { users: Array(37).fill("Name#1000"), guests: 128 }; chatOnlineDraw()');
    assert.equal(widest.replace(/\d/g, ''), count.textContent.replace(/\d/g, ''), `${lang}: the same words`);
    assert.deepEqual([widest.match(/\d+/g).map(n => n.length), count.textContent.match(/\d+/g)], [[2, 3], ['37', '128']], lang);
    assert.equal(count.getAttribute('data-widest'), widest, `${lang}: and it keeps the place`);
  }
});

test('the home page drawn again has the chat at the height it was fitted to', async () => {
  const page = smallDocument('<div id="app"></div>'), fitted = {};
  page.documentElement.dataset.designDefault = 'classic';
  let lift = 0;
  const c = await client({ document: page, innerHeight: 900, scrollY: 100, getComputedStyle: (el) => ({ zoom: '1', transform: lift && el.tagName === 'MAIN' ? `matrix(1, 0, 0, 1, 0, ${lift})` : 'none' }) });
  const shell = () => c.run('d2HomeShell()');
  assert.doesNotMatch(shell(), /--home-chat-h/, 'nothing is known yet');
  page.querySelector('#app').innerHTML = shell();
  page.querySelector('.chatbox').getBoundingClientRect = () => ({ top: 400 + lift });
  page.querySelector('.d2chat').style.setProperty = (name, value) => { fitted[name] = value; };
  c.run('d2FitChat()');
  assert.deepEqual(fitted, { '--home-chat-h': '380px' });
  lift = 6, c.run('d2FitChat()');
  assert.deepEqual(fitted, { '--home-chat-h': '380px' }, 'the same while the page still comes up to its place');
  assert.match(shell(), /<div class="d2chat" style="--home-chat-h:380px">/);
  const sheet = await fs.readFile(new URL('../web/styles/style-d2-1.css', import.meta.url), 'utf8');
  assert.deepEqual(sheet.match(/\.d2chat \.chatbox \{\s*height: [^;]*/g).map((rule) => rule.split('height: ')[1]), ['var(--home-chat-h, 520px)', 'var(--home-chat-h, 460px)']);
});

test('the chat is not measured before the new design shows the page, and has its height in the first frame seen', async () => {
  const page = smallDocument('<div id="app"></div>'), root = page.documentElement, frames = [], fitted = [];
  root.dataset.designDefault = 'classic';
  const c = await client({ document: page, innerHeight: 1300, scrollY: 0, getComputedStyle: () => ({ zoom: '1', transform: 'none' }), requestAnimationFrame: (run) => frames.push(run) });
  const frame = () => frames.splice(0).forEach((run) => run());
  page.querySelector('#app').innerHTML = c.run('d2HomeShell()');
  // Unseen, the page has the layout without the new design's code: the chat's top is lower there.
  page.querySelector('.chatbox').getBoundingClientRect = () => ({ top: root.classList.contains('new-design-loading') ? 1354 : 843 });
  page.querySelector('.d2chat').style.setProperty = (name, value) => { fitted.push(value); };
  root.classList.add('new-design-loading'), frames.length = 0;
  c.run('d2FitChat(), d2FitChat()'), frame(), c.run('d2FitChat()'), frame();
  assert.deepEqual(fitted, []);
  assert.doesNotMatch(c.run('d2HomeShell()'), /--home-chat-h/, 'nor does the page drawn again in that time get a height from there');
  root.classList.remove('new-design-loading'), frame();
  assert.deepEqual(fitted, ['437px'], 'once, however many calls came before');
  assert.equal(frames.length, 0);
});

test('failed or stalled presence does not block healthy chat messages', async () => {
  for (const heartbeat of [() => Promise.reject(Error('offline')), () => new Promise(() => {})]) {
    let gets=0;
    const c=await modules(['21-chat-00.js'],{AbortSignal,
      fetch:async url=>{
        if(url==='/chat/presence') return heartbeat();
        gets++; return {ok:true,json:async()=>({messages:[],me:null,online:{users:[],guests:0}})};
      }});
    c.run('chatRender=()=>{}; chatForm=()=>{}; CH.msgs=[{id:1,text:"deleted"}]');
    await c.get('chatPoll')();
    assert.equal(gets,1);
    assert.deepEqual(plain(c.get('CH.msgs')),[]);
    assert.equal(c.get('CH.polling'),false);
  }
});
