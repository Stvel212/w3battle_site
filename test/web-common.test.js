import test from 'node:test';
import assert from 'node:assert/strict';
import { environment } from './helpers.js';
import { assertMutation, requireStaff, requirePosting, gameFrom, rateLimit } from '../src/web-common.js';

test('web writes require a same-origin POST, including requests without fetch metadata', () => {
  const req = (method,headers) => new Request('https://w3ladder.net/forum/new',{method,headers});
  assert.doesNotThrow(()=>assertMutation(req('POST',{Origin:'https://w3ladder.net'})));
  for(const headers of [{},{Origin:'https://attacker.invalid'},{Origin:'null'},{Origin:'https://w3ladder.net','Sec-Fetch-Site':'cross-site'}])
    assert.throws(()=>assertMutation(req('POST',headers)),{status:403});
  assert.throws(()=>assertMutation(req('DELETE',{Origin:'https://w3ladder.net'})),{status:405});
});

test('staff checks reject forged and prototype-name roles and retain hierarchy', () => {
  assert.throws(()=>requireStaff({user:null}),{status:401});
  for(const role of [null,'player','constructor','toString','__proto__'])
    assert.throws(()=>requireStaff({user:{role}}),{status:403});
  assert.equal(requireStaff({user:{role:'owner'}},'admin').role,'owner');
  assert.throws(()=>requireStaff({user:{role:'moderator'}},'admin'),{status:403});
  assert.throws(()=>requireStaff({user:{role:'owner'}},'constructor'),{status:403});
  assert.throws(()=>requirePosting({user:{mute_until:2},now:1}),{status:403});
  assert.doesNotThrow(()=>requirePosting({user:{mute_until:1},now:1}));
});

test('game contexts reject unimplemented games and global scope unless explicitly allowed', () => {
  assert.equal(gameFrom(new URL('https://w3ladder.net/forum/index')),'survival-chaos');
  const global = new URL('https://w3ladder.net/forum/index?game=global');
  assert.equal(gameFrom(global,{global:true}),'global');
  assert.throws(()=>gameFrom(global),{status:404});
  for(const id of ['unknown','constructor','__proto__'])
    assert.throws(()=>gameFrom(new URL('https://w3ladder.net/?game='+id),{global:true}),{status:404});
});

test('rate limits are durable, isolate users and recover at the next window', async t => {
  const e = await environment(t);
  const ctx={db:e.DB,user:{id:'one'},game:'survival-chaos',now:1000};
  const results = await Promise.allSettled(Array.from({length:5},()=>rateLimit(ctx,'post',3,1000)));
  assert.equal(results.filter(x=>x.status==='fulfilled').length,3);
  assert.equal(results.filter(x=>x.status==='rejected'&&x.reason.status===429).length,2);
  await rateLimit({...ctx,user:{id:'two'}},'post',3,1000);
  await rateLimit({...ctx,now:2000},'post',3,1000);
  const row=e.db.prepare('SELECT count FROM web_limits WHERE key=?').get('post:survival-chaos:one');
  assert.equal(row.count,1);
});
