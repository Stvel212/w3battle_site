import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { buildWeb } from '../tools/build-web.mjs';
const root=new URL('../',import.meta.url);
test('production build uses original content-addressed artwork and external scripts', async () => {
  const build=await buildWeb();
  const html=await fs.readFile(new URL('public/index.html',root),'utf8');
  assert.match(html,/<html lang="en" class="d2 red"/);
  assert.match(html,/\/assets\/site-v1\/app-[a-f0-9]{16}\.js/);
  assert.match(html,/\/assets\/site-v1\/style-[a-f0-9]{16}\.css/);
  assert.doesNotMatch(html,/\son[a-z]+\s*=/i);
  assert.doesNotMatch(html,/<script(?![^>]*src=)[^>]*>/i);
  const fonts=html.match(/<link[^>]*id="web-fonts"[^>]*>/)?.[0];
  assert.ok(fonts);
  assert.match(fonts,/media="print"/);
  assert.doesNotMatch(html,/#\/shop|data-k="shop"/);
  const js=await fs.readFile(new URL('public/assets/site-v1/'+build.jsFile,root));
  const hash=createHash('sha256').update(js).digest('hex').slice(0,16);
  assert.ok(build.jsFile.includes(hash));
  assert.doesNotMatch(js.toString(),/SNAPSHOT|FDEMO|ADEMO|TOURDEMO|demoReg|STR_DEFAULT|shopItems|#\/shop|onerror=["']/);
  for(const name of await fs.readdir(new URL('web/img/',root))) {
    const source=await fs.readFile(new URL('web/img/'+name,root));
    const generated=await fs.readFile(new URL('public/assets/site-v1/art-'+build.artworkRevision+'/img/'+name,root));
    assert.deepEqual(source,generated);
  }
  for(const sub of ['kb/','kb/img/'])
    for(const name of (await fs.readdir(new URL('web/'+sub,root))).filter(n=>/\.(json|webp)$/.test(n))) {
      const source=await fs.readFile(new URL('web/'+sub+name,root));
      const generated=await fs.readFile(new URL('public/assets/site-v1/art-'+build.artworkRevision+'/'+sub+name,root));
      assert.deepEqual(source,generated,sub+name);
    }
  for(const [,url] of html.matchAll(/(?:src|href)="(\/assets\/site-v1\/[^"]+)"/g))
    assert.ok((await fs.stat(new URL('public'+url,root))).isFile());
  // The data that rarely changes is a file of its own, loaded before the code: a visitor keeps it across updates of the code.
  assert.match(html,/\/assets\/site-v1\/data-[a-f0-9]{16}\.js" defer><\/script>\s*<script src="\/assets\/site-v1\/app-[a-f0-9]{16}\.js" defer>/);
  const data=await fs.readFile(new URL('public/assets/site-v1/'+build.dataFile,root),'utf8');
  assert.ok(build.dataFile.includes(createHash('sha256').update(data).digest('hex').slice(0,16)));
  const catalogue=JSON.parse(await fs.readFile(new URL('web/translations/interface.json',root),'utf8'));
  const phrase=catalogue.locales.de.find(text=>/^[A-Za-zÄÖÜäöüß ,.]{30,}$/.test(text));
  assert.ok(data.includes(phrase),'the interface catalogue is in the data file');
  assert.ok(!js.toString().includes(phrase),'and not in the code file');
  assert.ok(js.length<data.length*0.9,'the file that changes with every update is the smaller one');
  const css=await fs.readFile(new URL('public/assets/site-v1/'+build.cssFile,root),'utf8');
  assert.match(css,/\.d2\.red/);
  assert.match(css,/@media/);
  assert.match(css,/focus-visible/);
  assert.doesNotMatch(css,/__SITE_ASSETS__/);
});
test('all adapted modules remain editable, compile, and omit fictional behavior', async () => {
  const dir=new URL('web/modules/',root), names=(await fs.readdir(dir)).sort();
  let all='';
  for(const name of names) {
    const code=await fs.readFile(new URL(name,dir),'utf8');
    assert.ok(code.split('\n').length<600,name);
    all+='\n'+code;
  }
  assert.doesNotMatch(all,/SNAPSHOT|FDEMO|ADEMO|TOURDEMO|demoReg|data-demo|shopItems|#\/shop|onerror=["']/);
  assert.doesNotMatch(all,/^\s*\/[/*][^\n]*[А-Яа-яЁё]/m);
  assert.doesNotMatch(all,/\.final\s*\|\|/);
  new Function(all);
  for(const page of ['home','ladder','matches','match','player','races','race','stats','guide','me','forum','admin','tournaments','tournament'])
    assert.match(all,new RegExp('pages\\.'+page+'\\s*='));
});
