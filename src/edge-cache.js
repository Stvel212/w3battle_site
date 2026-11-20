// An answer every visitor gets alike is kept at the edge for a few seconds, so the visitors
// one data centre serves share one read of the database instead of each making their own:
// the database works on one query at a time, and the pages ask for these answers on a timer.
// The moment of the read is kept with the answer and checked here, since the edge is free to
// hold an entry longer than it was asked to.
const place = (name) => new Request("https://w3battle.net/shared-answers" + name);
const kept = (body, seconds) => new Response(body, { headers: {
  "Cache-Control": `public, max-age=${seconds}`, "X-Read-At": String(Date.now()) } });

export async function shared(name, seconds, read) {
  const edge = globalThis.caches?.default;
  if (!edge) return read();
  const hit = await edge.match(place(name));
  if (hit && Date.now() - Number(hit.headers.get("X-Read-At")) < seconds * 1000) return hit.text();
  const body = await read();
  await edge.put(place(name), kept(body, seconds));
  return body;
}

// Puts an answer that was read for another reason in the place of the kept one.
export async function keep(name, seconds, body) {
  const edge = globalThis.caches?.default;
  if (edge) await edge.put(place(name), kept(body, seconds));
}
