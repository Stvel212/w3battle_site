import test from 'node:test';
import assert from 'node:assert/strict';
import {client} from './web-client-helpers.js';

test('mobile dock has the five requested destinations and preserves the sign-in return path', async () => {
  const c = await client({location:{pathname:'/matches',search:'',origin:'https://w3battle.net',hostname:'w3battle.net',protocol:'https:'}});
  c.run('lang="ru"; AUTH.available=true; AUTH.user=null');
  const html = c.run('mobileNavigationHtml()'), dock = html.slice(html.indexOf('<nav class="mobile-dock"'));
  assert.deepEqual([...dock.matchAll(/<span>([^<]+)<\/span>/g)].map(m=>m[1]), ['Главная','Рейтинг','Меню','Матчи','Войти']);
  assert.match(dock,/href="\/auth\/login\?return=%2Fmatches/);
  assert.match(dock,/aria-controls="mobile-menu"/);
  assert.match(dock,/href="\/matches"/);
});

test('mobile menu uses the same permitted routes as desktop, including staff roles', async () => {
  const c = await client();
  for (const user of [null,{battletag:'Player#1',role:'player'},{battletag:'Mod#1',role:'moderator'},{battletag:'Admin#1',role:'admin',balance:'developer'}]) {
    c.run('AUTH.user='+JSON.stringify(user));
    const mobile=c.run('mobileNavigationHtml()'), desktop=c.run('navHtml([])');
    const paths=html=>[...html.matchAll(/href="([^\"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
    for(const href of paths(desktop)) assert.ok(paths(mobile).includes(href),href);
    assert.equal(mobile.includes('href="/admin"'),desktop.includes('href="/admin"'));
    assert.equal(mobile.includes('href="/balance/board"'),desktop.includes('href="/balance/board"'));
    assert.match(mobile,/href="https:\/\/discord.gg\/[^\"]+" target="_blank" rel="noopener"/);
  }
});

test('authenticated dock opens the account and unauthenticated fallback stays on site', async () => {
  const c=await client();
  c.run('lang="ru";AUTH.user={battletag:"User#1",role:"player"}');
  assert.match(c.run('mobileNavigationHtml()'),/href="\/me" data-mobile-route="me"[^]*?<span>Профиль<\/span>/);
  c.run('AUTH.user=null;AUTH.available=false');
  assert.match(c.run('mobileNavigationHtml()'),/href="\/me" data-mobile-route="me"[^]*?<span>Войти<\/span>/);
  for(const locale of ['en','ru','ko','zh','de','pl','uk','pt-BR','fr','sr']) assert.equal(c.run('MOBILE_LABELS['+JSON.stringify(locale)+'].length'),6);
});
