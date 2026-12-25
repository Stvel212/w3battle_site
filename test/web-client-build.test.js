import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { buildWeb } from '../tools/build-web.mjs';
import { SETS } from '../tools/build-fonts.mjs';
const root=new URL('../',import.meta.url);
const LIGHT='html.d2.new-design[data-design-theme=light]';
const rules=css=>[...css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/@(?:supports|media)[^{]*\{/g,'').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([,selector,body])=>[selector.trim(),body]);
test('production build uses original content-addressed artwork and external scripts', async () => {
  const build=await buildWeb();
  const html=await fs.readFile(new URL('public/index.html',root),'utf8');
  assert.match(html,/<html lang="en" class="d2 red"/);
  assert.match(html,/\/assets\/site-v1\/app-[a-f0-9]{16}\.js/);
  assert.match(html,/\/assets\/site-v1\/style-[a-f0-9]{16}\.css/);
  assert.doesNotMatch(html,/\son[a-z]+\s*=/i);
  assert.doesNotMatch(html,/<script(?![^>]*src=)[^>]*>/i);
  // The site's icon is asked for before the home page's code has come to a phone: it stays light.
  const icons=[...html.matchAll(/<link rel="icon" href="([^"]+)" sizes="([^"]+)"/g)];
  assert.deepEqual(icons.map(([,,sizes])=>sizes),['16x16 20x20 24x24 32x32','192x192']);
  for(const [,href] of icons) {
    const {size}=await fs.stat(new URL('public'+href,root));
    assert.ok(size<6000,href+' is '+size+' bytes');
  }
  // Nothing from another site at page open: the fonts too are the site's own.
  assert.doesNotMatch(html,/\s(?:src|href)=["']?(?:https?:)?\/\/|googleapis|gstatic/);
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
  // A language's phrases are a file of its own, named in the data file and in the script of the page's head;
  // neither the data nor the code carries them. English, the few Russian-only phrases, is in the data file.
  assert.deepEqual(Object.keys(build.packFiles).sort(),['de','fr','ko','pl','pt-BR','sr','uk','zh']);
  for(const [locale,file] of Object.entries(build.packFiles)) {
    const pack=await fs.readFile(new URL('public'+file,root),'utf8');
    assert.ok(file.includes(createHash('sha256').update(pack).digest('hex').slice(0,16)),locale);
    assert.ok(pack.startsWith('(window.W3_PACKS=window.W3_PACKS||{})['+JSON.stringify(locale)+']=JSON.parse('),locale);
    assert.ok(data.includes(file),locale);
  }
  assert.ok((await fs.readFile(new URL('public'+build.packFiles.de,root),'utf8')).includes(phrase));
  assert.ok(!data.includes(phrase),'the other languages are not in the data file');
  assert.ok(!js.toString().includes(phrase),'nor in the code file');
  assert.ok(data.includes('Hide country flag'),'the English pack is');
  assert.ok(data.length<js.length,'and the data file is the smaller one now');
  const head=html.match(/\/assets\/site-v1\/design-mode-[a-f0-9]{16}\.js/)[0];
  assert.ok((await fs.readFile(new URL('public'+head,root),'utf8')).includes(build.packFiles.de),'the head asks for the pack as the page starts');
  const kept=(await fs.readdir(new URL('public/assets/site-v1/',root))).filter(name=>name.startsWith('i18n-'));
  assert.equal(kept.length,8,'packs of earlier builds are removed');
  const css=await fs.readFile(new URL('public/assets/site-v1/'+build.cssFile,root),'utf8');
  assert.match(css,/--f-body:\s*"W3Battle Sans",\s*"Plex Stand-in"/);
  assert.doesNotMatch(css,/url\(["']?(?:https?:)?\/\/|@import|"IBM Plex/);
  assert.match(css,/\.d2\.red/);
  assert.match(css,/@media/);
  assert.match(css,/focus-visible/);
  assert.doesNotMatch(css,/__SITE_ASSETS__/);
  // The new design's sheet comes after the main one, and its light theme stands at its very end.
  const mode=await fs.readFile(new URL('public'+head,root),'utf8');
  const design=await fs.readFile(new URL('public'+mode.match(/\/assets\/site-v1\/new-design-[a-f0-9]{16}\.css/)[0],root),'utf8');
  assert.ok(design.indexOf(LIGHT)>0);
  assert.ok(rules(design.slice(design.indexOf(LIGHT))).every(([selector])=>selector.startsWith(LIGHT)));
  // The page asks for the very files that the head's script names, or they would be fetched twice; no name is left to fill in.
  const early=[...html.matchAll(/<link [^>]*\bdata-new-design\b[^>]*\bhref="([^"]+)"/g)].map(([,href])=>href);
  assert.deepEqual(early,['css','js'].map(type=>mode.match(new RegExp('/assets/site-v1/new-design-[a-f0-9]{16}\\.'+type))[0]));
  assert.doesNotMatch(html+mode,/__[A-Z][A-Z_]+__/);
});
test("the light theme's rules outweigh the skins' and its colours are readable as text", async () => {
  // A light rule with less in front of it loses to the skin's (html.d2.red ...), which is written for a dark page:
  // the block stays dark under the light theme's dark text.
  const light=rules(await fs.readFile(new URL('web/new-design/light.css',root),'utf8'));
  assert.ok(light.length>100);
  // One selector to a rule: the second one of a list would stand without the prefix and paint the dark theme as well.
  const bare=selector=>{let left=selector,before;do{before=left;left=left.replace(/\([^()]*\)|\[[^\]]*\]/g,'');}while(left!==before);return left;};
  for(const [selector] of light)assert.ok(selector.startsWith(LIGHT)&&!bare(selector).includes(','),selector);
  // And no light rule in another sheet, where it would lose without a word. These four are meant to be there.
  const elsewhere=new Set([LIGHT,LIGHT+' body','html.new-design-loading[data-design-theme=light]','html[data-design-theme=light] .shop-dialog']);
  for(const dir of ['web/styles/','web/new-design/'])for(const name of await fs.readdir(new URL(dir,root)))if(name.endsWith('.css')&&name!=='light.css')
    for(const [selector] of rules(await fs.readFile(new URL(dir+name,root),'utf8')))if(selector.includes('data-design-theme'))assert.ok(elsewhere.has(selector),name+': '+selector);
  const tokens=rules(await fs.readFile(new URL('web/styles/style-appearance.css',root),'utf8')).find(([selector])=>selector===LIGHT)[1];
  const colours=Object.fromEntries([...(tokens+';'+light.find(([selector])=>selector===LIGHT)[1]).matchAll(/--([\w-]+):\s*#([0-9a-f]{6})\b/g)].map(([,name,hex])=>[name,hex]));
  const luminance=hex=>hex.match(/../g).map(pair=>parseInt(pair,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
  // The darkest pages of the palette's sliders (web/modules/48-site-appearance.js): "depth" at its most, "tone" cold, in between and warm.
  for(const page of ['e9f0fa','edeff4','f7eee7'])
    for(const name of ['fg','muted','gold','warn','good','bad','silver','bronze','ash','ink-blue','ink-violet','ink-orange','ink-teal','ink-olive','ink-pink'])
      assert.ok((luminance(page)+.05)/(luminance(colours[name])+.05)>=4.5,'--'+name+' #'+colours[name]+' on #'+page);
});
test('the main font is the site\'s own: a file a weight and a set of letters, the licence beside them', async () => {
  const css=await fs.readFile(new URL('web/styles/style-d2-0.css',root),'utf8');
  const named=text=>text.match(/@font-face \{[^}]+"W3Battle Sans"[^}]+\}/g), folders=new Set();
  // Phones have files without the hints for Windows, lighter ones. The page asks for every file that fits a letter, so
  // the two sets stand under conditions that exclude each other, and no rule stands outside them.
  const screens=[['@media not all and (pointer: coarse) {','',25000],['@media (pointer: coarse) {','-phone',16000]];
  assert.equal(named(css).length,24);
  for(const [screen,ending,most] of screens) {
    const from=css.indexOf(screen+'\n  @font-face'), files=new Set();
    assert.ok(from>=0,screen);
    for(const rule of named(css.slice(from,css.indexOf('\n}\n',from)))) {
      const [,folder,weight,set,end]=rule.match(/src: url\((\/assets\/fonts\/w3battle-sans-v\d+\/)(\d+)-(latin-ext|latin|cyrillic)(-phone)?\.woff2\) format\("woff2"\);/);
      assert.equal(end||'',ending);
      assert.match(rule,new RegExp('font-weight: '+weight+';'));
      assert.match(rule,/font-display: swap;/);
      // A letter named here and missing in the file, or the other way round, is drawn by another font.
      assert.equal(rule.match(/unicode-range: ([^;]+);/)[1],SETS[set],weight+' '+set);
      const file=await fs.readFile(new URL('public'+folder+weight+'-'+set+ending+'.woff2',root));
      assert.equal(file.toString('latin1',0,4),'wOF2');
      assert.ok(file.length<most,weight+' '+set+ending+' is '+file.length+' bytes');
      folders.add(folder);files.add(weight+' '+set);
    }
    assert.deepEqual([...files].sort(),['400','500','600','700'].flatMap(weight=>Object.keys(SETS).map(set=>weight+' '+set)).sort(),screen);
  }
  assert.equal(folders.size,1);
  assert.match(await fs.readFile(new URL('public'+[...folders][0]+'OFL.txt',root),'utf8'),/Reserved Font Name "Plex"[^]+SIL OPEN FONT LICENSE Version 1\.1/);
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
