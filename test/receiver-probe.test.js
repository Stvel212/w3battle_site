import test from "node:test";
import assert from "node:assert/strict";
import { receiverStatus } from "../src/receiver-probe.js";

const env = { RECEIVER_ZONE: "results.w3battle.net" };
const soa = (name) => ({ name, type: 6, TTL: 0, data: "ns1.w3battle.net. hostmaster.results.w3battle.net. 1 3600 600 86400 0" });
const resolver = (answer, ok = true) => async (url, init) => {
  assert.match(url, /^https:\/\/cloudflare-dns\.com\/dns-query\?name=hc-[0-9a-f]{16}\.results\.w3battle\.net&type=A$/);
  assert.equal(init.headers.Accept, "application/dns-json");
  return { ok, json: async () => answer };
};

test("the receiver counts as connected only when its own zone answers NXDOMAIN", async () => {
  assert.equal(await receiverStatus({}), "not_configured");
  assert.equal(await receiverStatus(env, resolver({ Status: 3, Authority: [soa("results.w3battle.net")] })), "connected");
  assert.equal(await receiverStatus(env, resolver({ Status: 3, Authority: [soa("results.w3battle.net.")] })), "connected");
  // SERVFAIL: the resolver could not reach the receiver.
  assert.equal(await receiverStatus(env, resolver({ Status: 2 })), "unreachable");
  // NXDOMAIN from a parent zone means the delegation is gone.
  assert.equal(await receiverStatus(env, resolver({ Status: 3, Authority: [soa("w3battle.net")] })), "unreachable");
  assert.equal(await receiverStatus(env, resolver({}, false)), "unknown");
  assert.equal(await receiverStatus(env, async () => { throw new Error("offline"); }), "unknown");
});
