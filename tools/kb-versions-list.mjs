// web/kb/versions.json: the version picker's list, newest first. Each tool that
// writes earlier versions (tools/kb-versions.mjs, tools/kb-map-versions.mjs) adds
// its own and keeps the others.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../web/kb/versions.json');
// "1.58c fix8" -> [1, 58, "c", 8]
const parts = (v) => { const m = /^(\d+)\.(\d+)([a-z]*)(?:\s*fix(\d+))?/.exec(v) || []; return [+m[1], +m[2], m[3] || '', +(m[4] || 0)]; };
const newer = (a, b) => { const [x, y] = [parts(a), parts(b)]; for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] < y[i] ? 1 : -1; return 0; };

export async function addVersions(versions, fields = {}) {
  const old = JSON.parse(await fs.readFile(file, 'utf8').catch(() => '{}'));
  const history = [...new Set([...(old.history || []), ...versions])].sort(newer);
  await fs.writeFile(file, JSON.stringify({ ...old, ...fields, history }, null, 1) + '\n');
}
