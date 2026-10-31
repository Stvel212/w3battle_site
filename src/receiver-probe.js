// The map reaches the DNS receiver only through public resolvers, so health asks
// one (DNS over HTTPS) about a fresh name in the receiver's zone. No cache can
// answer it: the receiver answers NXDOMAIN, a dead or unreachable one SERVFAIL.
export async function receiverStatus(env, fetcher = fetch) {
  const zone = env.RECEIVER_ZONE;
  if (!zone) return "not_configured";
  const label = "hc-" + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
  const url = `https://cloudflare-dns.com/dns-query?name=${label}.${zone}&type=A`;
  try {
    const response = await fetcher(url, {
      headers: { Accept: "application/dns-json" },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return "unknown";
    const answer = await response.json();
    // NXDOMAIN with the zone's own SOA proves the receiver itself replied.
    const soa = (answer.Authority ?? []).some((r) => r.type === 6 && r.name.replace(/\.$/, "") === zone);
    return answer.Status === 3 && soa ? "connected" : "unreachable";
  } catch {
    return "unknown";
  }
}
