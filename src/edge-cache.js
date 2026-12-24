// An answer every visitor gets alike is kept at the edge for a few seconds, so the visitors
// one data centre serves share one read of the database instead of each making their own:
// the database works on one query at a time, and the pages ask for these answers on a timer.
// The moment of the read is kept with the answer and checked here, since the edge is free to
// hold an entry longer than it was asked to.
//
// The answer is there only when its read has ended, and the edge does not hold back those who ask
// during it: eight visitors at once read the season's table, the ranking and the days eight times
// over, and the database refused everybody for seconds ("D1 DB is overloaded", a 503 here). So a
// read under way is marked, in this instance of the worker and at the edge for the data centre's
// other instances, and who finds the mark waits for the answer. Nobody waits on the reader itself,
// which may end with its own visitor's request: the others look again by their own timers, and read
// for themselves when the mark is gone without an answer or `patience` seconds have passed.
//
// A mark takes some milliseconds to reach the other instances, and those who ask within them all
// begin. So a read is given `alone`, to await right before its heavy statement: by then their marks
// have arrived too, the last one stands, and whoever left another waits for its owner's answer.
// The light reads that come first, for the ratings to be settled, take about as long anyway. It is
// no lock: where one mark is much longer on its way than another, two read, and that is all.
const patience = 10;
// The longest `alone` takes, in milliseconds: at an edge slower than that a second read is cheaper.
const agreeing = 500;
const place = (name) => new Request("https://w3battle.net/shared-answers" + name);
const mark = (name) => new Request("https://w3battle.net/shared-reads" + name);
const kept = (body, seconds, more) => new Response(body, { headers: {
  "Cache-Control": `public, max-age=${seconds}`, "X-Read-At": String(Date.now()), ...more } });
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

// The reads under way in this instance, by name.
const reading = new Map();
// When a request first asked here, by its ctx: its patience is one for all the answers it needs.
const asked = new WeakMap();
// What `alone` ends a read with when another instance has it.
const taken = new Error("another instance has this read");

// For what a visitor changes: the write takes away the answer kept from before it, and whoever asks
// next in this data centre reads anew. It promises no more than that: another data centre keeps its
// answer for its seconds, and a read that began before the write may still leave what it found. What
// its writer has to see at once is read for them, not taken from here.
export const forget = (name) => globalThis.caches?.default?.delete(place(name)).catch(() => {});

// ctx is the request's own: with it the read is finished and kept even if this visitor leaves, and
// the visitor has the answer without waiting for it to be kept.
export async function shared(name, seconds, read, ctx) {
  const edge = globalThis.caches?.default;
  if (!edge) return read(async () => {});
  // An edge that fails has nothing: it costs a read, not the visitor's answer.
  const find = async (key, seconds) => {
    const entry = await edge.match(key).catch(() => null);
    return entry && Date.now() - Number(entry.headers.get("X-Read-At")) < seconds * 1000 ? entry : null;
  };
  const look = async () => {
    const answer = await find(place(name), seconds);
    return answer ? answer.text().catch(() => null) : null;
  };
  // Whose read is under way: at the edge by the mark, here by the note of it. A reader that is gone
  // takes neither away, so both are good for `patience` seconds only.
  const reader = async () => (await find(mark(name), patience))?.headers.get("X-Reader");
  const readHere = () => reading.has(name) && Date.now() - reading.get(name).since < patience * 1000;
  if (ctx && !asked.has(ctx)) asked.set(ctx, Date.now());
  const began = asked.get(ctx) ?? Date.now();
  const patient = () => Date.now() - began < patience * 1000;
  // Short waits first: a read of some milliseconds should not cost the others a tenth of a second.
  let step = 0;
  const pause = () => {
    step = Math.min(100, step * 1.25 || 10);
    return sleep(step);
  };
  let keeping, unmark;
  const turn = async () => {
    const own = crypto.randomUUID(), since = Date.now();
    const marked = edge.put(mark(name), kept("", patience, { "X-Reader": own }))
      .then(() => Date.now() - since, () => 0);
    unmark = async () => {
      await marked;
      if (await reader() === own) await edge.delete(mark(name));
    };
    const body = await read(async () => {
      if (!patient()) return;
      const took = await Promise.race([marked, sleep(agreeing)]);
      // Nobody gives way without a mark there: it would come later, and stand for no read.
      if (took === undefined) return;
      // Whoever had not seen this mark yet has left their own by then: it takes them as long.
      const rest = since + Math.min(2 * took + 10, agreeing) - Date.now();
      if (rest > 0) await sleep(rest);
      // No mark at all: another's came on top of this one and went when its answer was there, or
      // the edge keeps no marks.
      const last = await reader();
      if (last !== own && (last || await look() !== null)) throw taken;
    });
    keeping = edge.put(place(name), kept(body, seconds));
    return body;
  };
  let answer = await look();
  while (answer === null && readHere() && patient()) {
    await pause();
    // Whose patience ends here looks too: another instance may have answered meanwhile.
    if (!readHere() || !patient()) answer = await look();
  }
  if (answer !== null) return answer;
  // Nothing is awaited between the check above and this line, so an instance has one reader.
  const mine = { since: Date.now() };
  reading.set(name, mine);
  const work = (async () => {
    for (let first = true; ; first = false) {
      // A mark is taken away when the answer is there: looked for in this order, one of them is found.
      const busy = patient() && !!await reader();
      const others = first ? null : await look();
      if (others !== null) return others;
      if (busy) await pause();
      else try {
        return await turn();
      } catch (error) {
        if (error !== taken) throw error;
      }
    }
  })();
  // This instance's others look for the answer when it is there to be found. The mark is taken away
  // whether it is or not: nobody need wait for a read that failed or an answer the edge did not keep.
  const done = work.catch(() => {}).then(() => keeping).catch(() => {}).then(() => {
    if (reading.get(name) === mine) reading.delete(name);
    return unmark?.();
  }).catch(() => {});
  if (ctx?.waitUntil) ctx.waitUntil(done);
  else await done;
  return work;
}
