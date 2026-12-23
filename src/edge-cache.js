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
// for themselves when the mark is gone without an answer or is older than `patience` seconds.
const patience = 10;
const place = (name) => new Request("https://w3battle.net/shared-answers" + name);
const mark = (name) => new Request("https://w3battle.net/shared-reads" + name);
const kept = (body, seconds) => new Response(body, { headers: {
  "Cache-Control": `public, max-age=${seconds}`, "X-Read-At": String(Date.now()) } });
const young = (entry, seconds) => !!entry && Date.now() - Number(entry.headers.get("X-Read-At")) < seconds * 1000;

// The reads under way in this instance, by name.
const reading = new Map();

// ctx is the request's own: with it the read is finished and kept even if this visitor leaves.
export async function shared(name, seconds, read, ctx) {
  const edge = globalThis.caches?.default;
  if (!edge) return read();
  const look = async () => {
    const hit = await edge.match(place(name));
    return young(hit, seconds) ? hit.text() : null;
  };
  // A mark is left to go out by itself, so it must be gone before the answer it led to is.
  const wait = Math.min(patience, seconds);
  const readHere = () => reading.has(name) && Date.now() - reading.get(name).since < wait * 1000;
  // Short waits first: a read of some milliseconds should not cost the others a tenth of a second.
  let waited = 0;
  const patient = () => waited < wait * 1000;
  const pause = () => {
    const ms = Math.min(100, 10 + waited / 4);
    waited += ms;
    return new Promise((done) => setTimeout(done, ms));
  };
  let answer = await look();
  while (answer === null && readHere() && patient()) {
    await pause();
    if (!readHere()) answer = await look();
  }
  if (answer !== null) return answer;
  // Nothing is awaited between the check above and this line, so an instance has one reader.
  const mine = { since: Date.now() };
  reading.set(name, mine);
  const work = (async () => {
    try {
      while (patient() && young(await edge.match(mark(name)), wait)) {
        await pause();
        const others = await look();
        if (others !== null) return others;
      }
      const marked = edge.put(mark(name), kept("", wait)).catch(() => {});
      try {
        const body = await read();
        await edge.put(place(name), kept(body, seconds));
        return body;
      } catch (error) {
        await marked;
        await edge.delete(mark(name));
        throw error;
      }
    } finally {
      if (reading.get(name) === mine) reading.delete(name);
    }
  })();
  ctx?.waitUntil?.(work.catch(() => {}));
  return work;
}
