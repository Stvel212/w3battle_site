import test from "node:test";
import assert from "node:assert/strict";
import { parseMmd, tokenize } from "../src/mmd.js";
const roster = [
  { slot: 0, game_name: "Name With\\Slash" },
  { slot: 1, game_name: "第二名" },
];
test("MMD v1 escaping, Unicode and unrelated standard commands preserve the terminal flags", () => {
  assert.deepEqual(tokenize("init pid 0 Name\\ With\\\\Slash"), [
    "init",
    "pid",
    "0",
    "Name With\\Slash",
  ]);
  const data = parseMmd(
    [
      "init version 1 1",
      "init pid 0 Name\\ With\\\\Slash",
      "init pid 1 第二名",
      "DefVarP bonus string none track",
      'VarP 0 bonus = "hello\\ world"',
      "custom x y",
      "Blank",
      "FlagP 0 winner",
      "FlagP 1 loser",
    ],
    0,
    roster,
  );
  assert.deepEqual(data, {
    outcome: "WIN",
    voidReason: null,
    observations: { 0: "WIN", 1: "LOSS" },
  });
});
test("unsupported versions, unknown flags, mismatched roster and conflicting results fail closed", () => {
  for (const messages of [
    ["init version 2 1", "FlagP 0 winner"],
    ["FlagP 0 unknown"],
    ["FlagP 4 winner"],
    ["init pid 0 Wrong", "FlagP 0 winner"],
    ["FlagP 0 winner", "FlagP 0 loser"],
    ["FlagP 0 winner", "FlagP 1 winner"],
    ["FlagP 0 leaver"],
    ["FlagP 0 winner\\"],
    ["FlagP 0 winner\n"],
    ["GetRank 1"],
  ])
    assert.throws(() => parseMmd(messages, 0, roster));
});
test("messages can arrive in a different order without changing the canonical ballot", () => {
  const lines = [
    "FlagP 3 loser",
    "FlagP 0 winner",
    "FlagP 2 loser",
    "FlagP 1 loser",
  ];
  assert.deepEqual(
    parseMmd(lines, 0, roster),
    parseMmd([...lines].reverse(), 0, roster),
  );
});
test("prototype property names are not MMD outcomes", () => {
  for (const flag of ["constructor", "__proto__", "toString"])
    assert.throws(
      () => parseMmd(["FlagP 0 " + flag], 0, roster),
      /invalid_mmd_flag/,
    );
});
