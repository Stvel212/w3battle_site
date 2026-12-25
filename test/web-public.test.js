import test from 'node:test';
import assert from 'node:assert/strict';
import { environment, request } from './helpers.js';
import { publicWebRoute } from '../src/web-public.js';
import { webPage } from '../src/web-page.js';
const call = (env,path,method='GET') => {
  const req = request(path,method);
  return publicWebRoute(req,env,env.DB,new URL(req.url));
};

test('country lookup returns only stored observations for bounded exact identities', async t => {
  const e = await environment(t);
  e.db.prepare('INSERT INTO players(id,battletag) VALUES(?,?)').run('one','Alpha#1234');
  e.db.prepare('INSERT INTO players(id,battletag) VALUES(?,?)').run('two','Beta#1234');
  e.db.prepare('INSERT INTO player_countries VALUES(?,?,?,?)').run('one','FR','dns_ecs',1);
  const result = await (await call(e,'/community/players?tag=alpha%231234&tag=ALPHA%231234&tag=Beta%231234&tag=Unknown%231234')).json();
  assert.deepEqual(result,{players:[{battletag:'Alpha#1234',country_code:'FR'},{battletag:'Beta#1234',country_code:null}]});
  for (const query of ['', '?tag=bad', '?tag='+encodeURIComponent("a'#1234")+'&game=unknown', '?'+Array(51).fill('tag=Alpha%231234').join('&')])
    await assert.rejects(call(e,'/community/players'+query));
  await assert.rejects(call(e,'/community/players?tag=Alpha%231234','POST'),{status:405});
});

test('configuration advertises supported games and the catalog without secrets', async t => {
  const e = await environment(t);
  e.BNET_CLIENT_ID='private-id'; e.BNET_CLIENT_SECRET='private-secret';
  e.BNET_REDIRECT_URI='https://w3battle.net/auth/callback';
  const text = await (await call(e,'/community/config')).text();
  assert.doesNotMatch(text,/private-/);
  const value=JSON.parse(text);
  assert.equal(value.shop,true); assert.equal(value.authentication,true);
  assert.equal(value.games.length,1); assert.equal(value.games[0].id,'survival-chaos');
  assert.deepEqual(await (await call(e,'/replays/')).json(),[]);
});

test('website shell is served from assets without requiring a database', async () => {
  const seen=[];
  const env={ASSETS:{fetch:async req=>{seen.push(new URL(req.url).pathname); return new Response('<main id="app"></main>');}}};
  const page=await webPage(request('/'),env);
  assert.equal(page.status,200); assert.match(await page.text(),/id="app"/);
  assert.equal(page.headers.get('Cache-Control'),'private, no-store');
  assert.match(page.headers.get('Content-Security-Policy'),/script-src 'self' https:\/\/static\.cloudflareinsights\.com;/);
  assert.doesNotMatch(page.headers.get('Content-Security-Policy'),/unsafe-eval/);
  assert.match(page.headers.get('Content-Security-Policy'),/style-src 'self' 'unsafe-inline';.*font-src 'self';/);
  assert.deepEqual(seen,['/index.html']);
  assert.equal(await (await webPage(request('/','HEAD'),env)).text(),'');
  assert.equal((await webPage(request('/'),{})).status,503);
});
