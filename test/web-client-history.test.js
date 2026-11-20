import test from 'node:test';
import assert from 'node:assert/strict';
import { modules, plain } from './web-client-helpers.js';

const row = (id, t) => ({ id, t });
const response = value => ({ status: 200, headers: new Headers(), json: async () => value });
function deferred() {
  let resolve;
  const promise = new Promise(r => { resolve = r; });
  return { promise, resolve };
}

test('terminal refresh failure rejects full readers after cached readers finish, then retries', { timeout: 1000 }, async () => {
  const release = deferred();
  const cache = new Map([
    ['idx', { revision: 'old', days: [{ date: '2026-10-01' }] }],
    ['day:2026-10-01', { data: { matches: [row('cached', 1)] } }],
  ]);
  let available = false, calls = 0;
  const c = await modules(['10-data-03.js'], {
    normFull: x => x,
    idb: { get: async k => cache.get(k), set: async (k, v) => cache.set(k, v) },
    getJSON: async url => {
      if (url.endsWith('index.json')) return response({ revision: 'new', days: [{ date: '2026-10-02', url: '/new' }] });
      calls++;
      await release.promise;
      if (!available) throw Error('offline');
      return response({ matches: [row('fresh', 2)] });
    },
  });
  const load = c.get('loadMatches');
  const fast = load(), full = load(true), otherFull = load(true);
  const rejected = Promise.all([
    assert.rejects(full, /match_data_unavailable/),
    assert.rejects(otherFull, /match_data_unavailable/),
  ]);
  assert.deepEqual(plain(await fast), [row('cached', 1)]);
  release.resolve();
  await rejected;
  assert.equal(c.get('MS.loading'), null);
  assert.equal(cache.get('idx').revision, 'old');
  available = true;
  assert.deepEqual(plain(await load(true)), [row('fresh', 2)]);
  assert.equal(calls, 2, 'one failed run shared by readers, followed by one retry');
  assert.equal(cache.get('idx').revision, 'new');
});

test('full readers share a run and wait for every day before newest-first ordering', { timeout: 1000 }, async () => {
  const oldDay = deferred(), newDay = deferred();
  const calls = [];
  const c = await modules(['10-data-03.js'], {
    normFull: x => x, idb: { get: async () => undefined, set: async () => {} },
    getJSON: async url => {
      calls.push(url);
      if (url.endsWith('index.json')) return response({ revision: 'one', days: [
        { date: '2026-10-01', url: '/old' }, { date: '2026-10-02', url: '/new' },
      ] });
      return response(await (url.startsWith('/old') ? oldDay.promise : newDay.promise));
    },
  });
  const load = c.get('loadMatches');
  const fast = load(), full = load(true), otherFull = load(true);
  let completed = false;
  full.then(() => { completed = true; });
  oldDay.resolve({ matches: [row('old', 1)] });
  assert.deepEqual(plain(await fast), [row('old', 1)]);
  assert.equal(completed, false);
  newDay.resolve({ matches: [row('new', 2)] });
  const expected = [row('new', 2), row('old', 1)];
  assert.deepEqual(plain(await full), expected);
  assert.deepEqual(plain(await otherFull), expected);
  assert.equal(calls.length, 3);
  assert.equal(c.get('MS.done'), true);
});

test('unavailable index settles cached full readers and an empty index settles empty readers', async () => {
  const cache = new Map([
    ['idx', { revision: 'old', days: [{ date: '2026-10-01' }] }],
    ['day:2026-10-01', { data: { matches: [row('cached', 1)] } }],
  ]);
  const c = await modules(['10-data-03.js'], {
    normFull: x => x, idb: { get: async k => cache.get(k), set: async () => {} },
    getJSON: async () => { throw Error('offline'); },
  });
  assert.deepEqual(plain(await c.get('loadMatches')(true)), [row('cached', 1)]);
  assert.equal(c.get('MS.stale'), true);
  const empty = await modules(['10-data-03.js'], {
    normFull: x => x, idb: { get: async () => undefined, set: async () => {} },
    getJSON: async () => response({ revision: 'empty', days: [] }),
  });
  assert.deepEqual(plain(await empty.get('loadMatches')(true)), []);
  assert.equal(empty.get('MS.done'), true);
});

test('refresh revalidates cached days, downloads new days and preserves filters-independent data without duplicates',async()=>{
 const cache=new Map();let version=1;const calls=[];
 const c=await modules(['10-data-03.js'],{normFull:x=>x,idb:{get:async k=>cache.get(k),set:async(k,v)=>cache.set(k,v)},getJSON:async(url,options)=>{
  calls.push([url,options]);
  if(url.endsWith('index.json'))return response({revision:version,days:[{date:'2026-11-15',url:'/old'},...(version===2?[{date:'2026-11-16',url:'/new'}]:[])]});
  if(url.startsWith('/old')&&version===2){assert.equal(options.headers['If-None-Match'],'old-tag');return {status:304,headers:new Headers(),json:()=>{throw Error('unchanged body downloaded');}};}
  return {status:200,headers:new Headers({ETag:'old-tag'}),json:async()=>({matches:[row(url.split('?')[0],url.startsWith('/old')?1:2)]})};
 }});
 await c.get('loadMatches')(true);const stamp=c.get('MS.checkedAt');assert.ok(stamp>0);
 await c.get('loadMatches')(true);assert.equal(calls.length,2,'fresh memory snapshot avoids requests');
 version=2;await c.get('refreshMatches')();assert.deepEqual(plain(c.get('MS.list')),[row('/new',2),row('/old',1)]);
 assert.equal(c.get('MS.stale'),false);assert.equal(c.get('MS.refreshing'),false);
 assert.equal(cache.get('idx').checkedAt,c.get('MS.checkedAt'));
});
test('offline refresh retains last successful timestamp and flags stale data until recovery',async()=>{
 const cache=new Map();let offline=false;
 const c=await modules(['10-data-03.js'],{normFull:x=>x,idb:{get:async k=>cache.get(k),set:async(k,v)=>cache.set(k,v)},getJSON:async url=>{
 if(offline)throw Error('offline');return response(url.endsWith('index.json')?{revision:1,days:[{date:'2026-11-16',url:'/day'}]}:{matches:[row('one',1)]});
 }});
 await c.get('loadMatches')(true);const stamp=c.get('MS.checkedAt');offline=true;
 await c.get('refreshMatches')();assert.equal(c.get('MS.checkedAt'),stamp);assert.equal(c.get('MS.stale'),true);assert.equal(c.get('MS.list').length,1);
 offline=false;await c.get('loadMatches')(true);assert.equal(c.get('MS.stale'),false);
});
test('a refresh normalizes only the days that changed; with none changed the list and the page stay as they were',async()=>{
 const cache=new Map();let version=1,normalized=0,updates=0;
 const c=await modules(['10-data-03.js'],{normFull:x=>(normalized++,{...x}),idb:{get:async k=>cache.get(k),set:async(k,v)=>cache.set(k,v)},getJSON:async(url,options)=>{
  if(url.endsWith('index.json'))return response({revision:version,days:[{date:'2026-11-15',url:'/old'},...(version===2?[{date:'2026-11-16',url:'/new'}]:[])]});
  if(url.startsWith('/old')&&options.headers['If-None-Match'])return {status:304,headers:new Headers(),json:()=>{throw Error('unchanged body downloaded');}};
  return {status:200,headers:new Headers({ETag:url.split('?')[0]+'-tag'}),json:async()=>({matches:[row(url.split('?')[0],url.startsWith('/old')?1:2)]})};
 }});
 await c.get('loadMatches')(true);assert.equal(normalized,1);
 c.run('MS.onUpdate=()=>__updated()');c.context.__updated=()=>updates++;
 const before=c.get('MS.list');
 await c.get('refreshMatches')();
 assert.equal(normalized,1,'an unchanged day is not normalized again');
 assert.equal(c.get('MS.list'),before,'the same list');assert.equal(updates,0,'the page is not drawn again');
 assert.equal(c.get('MS.done'),true);assert.equal(c.get('MS.refreshing'),false);
 version=2;await c.get('refreshMatches')();
 assert.equal(normalized,2,'only the new day');assert.equal(updates,1);
 assert.deepEqual(plain(c.get('MS.list')),[row('/new',2),row('/old',1)]);
});
