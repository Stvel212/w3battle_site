import test from 'node:test';
import assert from 'node:assert/strict';
import { getWebUser } from '../src/web-auth.js';
import { digest } from '../src/http.js';
import { call, create, fixture, get } from './web-tournament-helpers.js';

test('session identity and current database authority gate every event management API', async t => {
  const f = await fixture(t), { env } = f;
  const token = 'A'.repeat(43);
  env.db.prepare('INSERT INTO web_sessions VALUES(?,?,?)').run(await digest(token), f.mod.id, Date.now() + 60000);
  const request = new Request('https://w3ladder.net/tournaments/save', { headers: { Cookie: `__Host-w3l_session=${token}` } });
  const user = await getWebUser(request, env, env.DB);
  assert.equal(user.id, f.mod.id);
  const writes = [
    ['/tournaments/save', { fields: { title: 'Verified session tournament' } }],
    ['/admin/streamers', { revision: 0, list: [] }],
    ['/admin/season-prizes', { revision: 0, key: 'default', places: [] }],
  ];
  for (const [path, body] of writes) {
    assert.equal((await call(env, path, { ...f.players[0], role: 'owner' }, body)).status, 403);
    assert.equal((await call(env, path, { id: 'missing', bt: 'Fake#1234', role: 'owner' }, body)).status, 401);
  }
  assert.equal((await call(env, writes[0][0], user, writes[0][1])).status, 200);
  env.db.prepare('UPDATE web_users SET role=NULL WHERE id=?').run(user.id);
  for (const [path, body] of writes) assert.equal((await call(env, path, user, body)).status, 403);
  env.db.prepare('UPDATE web_sessions SET expires_at=0').run();
  assert.equal(await getWebUser(request, env, env.DB), null);
  const forged = new Request(request.url, { headers: { Cookie: `__Host-w3l_session=${'B'.repeat(43)}` } });
  assert.equal(await getWebUser(forged, env, env.DB), null);
});

test('owner is granted by configured account ID only and survives a BattleTag change', async t => {
  const f = await fixture(t), { id } = await create(f);
  const revision = (await get(f, id)).revision;
  f.env.WEB_OWNER_BNET_IDS = '';
  assert.equal((await call(f.env, '/tournaments/action', f.owner, { id, revision, action: 'delete' })).status, 403);
  f.env.WEB_OWNER_BNET_IDS = f.owner.id;
  f.env.db.prepare("UPDATE web_users SET battletag='RenamedOwner#1234' WHERE id=?").run(f.owner.id);
  assert.equal((await call(f.env, '/tournaments/action', f.owner, { id, revision, action: 'delete' })).status, 200);
});

test('tournament state and revision roll back when audit persistence fails', async t => {
  const f = await fixture(t), { id } = await create(f);
  const before = await get(f, id);
  f.env.db.exec(`CREATE TRIGGER reject_tour_audit BEFORE INSERT ON web_audit
    WHEN NEW.action='tour.edit' BEGIN SELECT RAISE(ABORT,'audit_failed'); END`);
  await assert.rejects(call(f.env, '/tournaments/save', f.mod,
    { id, revision: before.revision, fields: { title: 'Must roll back' } }), /audit_failed/);
  assert.deepEqual(await get(f, id), before);
});

test('event writes recheck authority atomically after concurrent revocation', async t => {
  for (const scenario of ['create','edit','delete','prizes','streams','join']) {
    const f = await fixture(t), {id} = await create(f);
    const before = await get(f,id), originalBatch = f.env.DB.batch;
    const user = scenario === 'delete' ? f.admin : scenario === 'join' ? f.players[0] : f.mod;
    let revoked = false;
    f.env.DB.batch = async statements => {
      if (!revoked) {
        revoked = true;
        f.env.db.prepare('UPDATE web_users SET role=NULL,mute_until=? WHERE id=?').run(Date.now()+86400000,user.id);
      }
      return originalBatch(statements);
    };
    const requests = {
      create:['/tournaments/save',{fields:{title:'Rejected creation'}}],
      edit:['/tournaments/save',{id,revision:before.revision,fields:{title:'Rejected edit'}}],
      delete:['/tournaments/action',{id,revision:before.revision,action:'delete'}],
      prizes:['/admin/season-prizes',{revision:0,key:'default',places:[]}],
      streams:['/admin/streamers',{revision:0,list:[]}],
      join:['/tournaments/register',{id,revision:before.revision}],
    };
    const [path,body] = requests[scenario];
    assert.equal((await call(f.env,path,user,body)).status,409,scenario);
    assert.deepEqual(await get(f,id),before,scenario);
    assert.equal(f.env.db.prepare('SELECT COUNT(*) n FROM web_audit').get().n,1);
    assert.equal(f.env.db.prepare('SELECT COUNT(*) n FROM web_season_prizes').get().n,0);
    assert.equal(f.env.db.prepare('SELECT COUNT(*) n FROM web_stream_lists').get().n,0);
  }
});
