import test from 'node:test';
import assert from 'node:assert/strict';
import { modules, plain } from './web-client-helpers.js';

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
