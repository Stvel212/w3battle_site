import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

// The icons fixed by hand on the Races pages (tools/kb-icon-pins.json) are still on the
// sprites: a rebuild or a merge that put another picture over one fails here, before a deploy.
// `node tools/kb-icon-pins.mjs apply` puts them back.
let sharp = null;
try { sharp = createRequire(import.meta.url)("sharp"); } catch {}

test("the icons fixed by hand are still on the races' sprites", { skip: !sharp && "sharp is not installed" }, async () => {
  const { checkPins, readPins, LOST } = await import("../tools/kb-icon-pins.mjs");
  assert.ok((await readPins()).length >= 7, "the pinned icons are listed");
  const lost = (await checkPins()).filter((c) => c.diff > LOST).map((c) => `${c.version} ${c.race} ${c.name} (${c.key}): ${c.why || Math.round(c.diff)}`);
  assert.deepEqual(lost, [], "run: node tools/kb-icon-pins.mjs apply");
});
