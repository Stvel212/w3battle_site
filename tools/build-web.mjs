import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const web = path.join(root, 'web');
const output = path.join(root, 'public/assets/site-v1');
const digest = content => createHash('sha256').update(content).digest('hex').slice(0, 16);
export async function buildWeb() {
  const modules = (await fs.readdir(path.join(web, 'modules'))).filter(f => f.endsWith('.js')).sort();
  const moduleCode = await Promise.all(modules.map(f => fs.readFile(path.join(web, 'modules', f), 'utf8')));
  const baseCss = (await fs.readdir(path.join(web, 'styles'))).filter(f => f.endsWith('.css') && f !== 'integration.css');
  // The original styles are layered base -> layout -> charcoal/red overrides.
  const layer = f => f.startsWith('style-d2-') ? 1 : f.startsWith('style-red-') ? 2 : 0;
  baseCss.sort((a, b) => layer(a) - layer(b) || a.localeCompare(b, 'en', { numeric: true }));
  baseCss.push('integration.css');
  const cssCode = (await Promise.all(baseCss.map(f => fs.readFile(path.join(web, 'styles', f), 'utf8')))).join('\n');
  const images = [];
  for (const file of (await fs.readdir(path.join(web, 'img'))).sort()) images.push([file, await fs.readFile(path.join(web, 'img', file))]);
  const fonts = [];
  for (const file of (await fs.readdir(path.join(web, 'fonts')).catch(() => [])).sort()) fonts.push([file, await fs.readFile(path.join(web, 'fonts', file))]);
  // Knowledge-base data and icon sprites are fetched on demand by the knowledge-base pages.
  const kb = [];
  for (const sub of ['kb', 'kb/img']) {
    const dir = path.join(web, sub);
    for (const file of (await fs.readdir(dir).catch(() => [])).sort())
      if (/\.(?:json|webp)$/.test(file)) kb.push([`${sub}/${file}`, await fs.readFile(path.join(dir, file))]);
  }  const artworkRevision = digest(Buffer.concat([...images, ...fonts, ...kb].map(([, data]) => data)));
  const assetRoot = '/assets/site-v1';
  const imageRoot = `${assetRoot}/art-${artworkRevision}`;
  const replaceAssets = s => s.replaceAll('__SITE_ASSETS__', imageRoot);
  const prefix = `import './web/client-data.js';\nimport {LIVE, GAMES, gameFromSearch, createGameFetch} from './web/game-context.js';\nimport {createCountryHydrator, playerLabelHtml} from './web/player-countries.js';\nimport {timelineDisplayCode} from './web/catalog-display.js';\nimport {applyCatalogBuild} from './web/catalog-build.js';\n`;
  const result = await build({
    stdin: { contents: prefix + '(function () {\n"use strict";\n' + replaceAssets(moduleCode.join('\n')) + '\n})();', resolveDir: root, sourcefile: 'web-client.js' },
    absWorkingDir: root, tsconfigRaw: {},
    plugins: [{ name: 'workspace-sources', setup(builder) {
      builder.onResolve({ filter: /^\./ }, args => ({ path: path.resolve(args.resolveDir || root, args.path), namespace: 'web' }));
      builder.onLoad({ filter: /.*/, namespace: 'web' }, async args => ({
        contents: await fs.readFile(args.path, 'utf8'), loader: args.path.endsWith('.json') ? 'json' : args.path.endsWith('.html') ? 'text' : 'js', resolveDir: path.dirname(args.path)
      }));
    } }],
    bundle: true, write: false, minify: true, charset: 'utf8', target: 'es2022', format: 'iife', legalComments: 'none', logLevel: 'silent'
  });
  const js = result.outputFiles[0].contents;
  const css = (await transform(replaceAssets(cssCode), { loader: 'css', minify: true, charset: 'utf8', legalComments: 'none' })).code;
  const jsFile = `app-${digest(js)}.js`, cssFile = `style-${digest(css)}.css`;
  await fs.mkdir(path.join(output, `art-${artworkRevision}/img`), { recursive: true });
  for (const [name, data] of images) await fs.writeFile(path.join(output, `art-${artworkRevision}/img`, name), data);
  if (fonts.length) await fs.mkdir(path.join(output, `art-${artworkRevision}/fonts`), { recursive: true });
  for (const [name, data] of fonts) await fs.writeFile(path.join(output, `art-${artworkRevision}/fonts`, name), data);
  if (kb.length) await fs.mkdir(path.join(output, `art-${artworkRevision}/kb/img`), { recursive: true });
  for (const [name, data] of kb) await fs.writeFile(path.join(output, `art-${artworkRevision}`, name), data);
  await fs.writeFile(path.join(output, jsFile), js);
  await fs.writeFile(path.join(output, cssFile), css);
  const template = await fs.readFile(path.join(web, 'index.html'), 'utf8');
  const html = replaceAssets(template).replace('<!--STYLES-->', `<link rel="stylesheet" href="${assetRoot}/${cssFile}">`)
    .replace('<!--SCRIPTS-->', `<script src="${assetRoot}/${jsFile}" defer></script>`);
  await fs.writeFile(path.join(root, 'public/index.html'), html);
  for (const name of await fs.readdir(output)) {
    if (/^(?:app|style)-[a-f0-9]{16}\.(?:js|css)$/.test(name) && name !== jsFile && name !== cssFile) {
      await fs.unlink(path.join(output, name));
    }
  }
  return { jsFile, cssFile, artworkRevision, modules: modules.length };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) console.log(JSON.stringify(await buildWeb()));
