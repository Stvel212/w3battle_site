// Two separate ratings: W3Ladder (hosting-bot lobbies and custom games) and
// W3Champions. The visitor picks one; the choice is kept and every rating, game
// list and statistics view follows it. LB stays the W3Ladder rating used for
// badges and ranks across the site.
const POOLS = ["ladder", "w3c"], POOL = { cur: store.get("pool") === "w3c" ? "w3c" : "ladder", lb: {}, at: {} };
const matchPool = (m) => m && m.src === "w3c" ? "w3c" : "ladder", inPool = (m) => matchPool(m) === POOL.cur;
const readPool = () => POOL.loading ||= lbPages("/v1/leaderboard?pool=w3c&limit=100").then((all) => (POOL.at.w3c = Date.now(), POOL.lb.w3c = all))
  .finally(() => { POOL.loading = null; });
// The copy held is given at once and a newer one read behind it (heldCopy, web/modules/10-data-04.js).
function loadLadderPool(pool = POOL.cur, newer) {
  return pool !== "w3c" ? loadLadder(newer) : heldCopy(POOL.lb.w3c, POOL.at.w3c, readPool, newer);
}
// The ladders of the page read again whatever their age, for the timer that keeps the home page current.
const readLadders = () => Promise.all([readLadder(), POOL.cur === "w3c" ? readPool() : null]);
const poolLb = (m) => matchPool(m) === "w3c" ? POOL.lb.w3c || null : LB;
function poolSwitch() {
  return `<div class="poolbar"><span class="lbl" aria-hidden="true">${t("pool.label")}</span><div class="seg poolsw" role="radiogroup" aria-label="${esc(t("pool.label"))}" title="${esc(t("pool.hint"))}">${POOLS.map((p) => `<button type="button" role="radio" data-pool="${p}" aria-checked="${POOL.cur === p}" aria-pressed="${POOL.cur === p}">${t("pool." + p)}</button>`).join("")}</div></div>`;
}
// Re-render the current page in place: the visitor stays where they were.
function setPool(p) {
  if (!POOLS.includes(p) || p === POOL.cur) return;
  POOL.cur = p, store.set("pool", p);
  updatePoolQuery(p);
  if(route.current === "home"){pages.home(true);return;}
  route({preserveScroll:true});
}
function updatePoolQuery(pool) {
  if(!window.W3_NEW_DESIGN||!POOLS.includes(pool))return;
  const params=new URLSearchParams(location.search);
  if(!params.has('pool'))return;
  params.set('pool',pool);
  history.replaceState(history.state,'',location.pathname+'?'+params+location.hash);
}
function navigationPool(page) {
  if(!window.W3_NEW_DESIGN||!['ladder','matches'].includes(page))return;
  const pool=new URLSearchParams(location.search).get('pool');
  if(!POOLS.includes(pool))return;
  POOL.cur=pool;store.set('pool',pool);
  if(page==='ladder')SV.pool=pool;
  if(page==='matches'){MF.kind='games';MF.page=1;}
}
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-pool]");
  b && (e.preventDefault(), setPool(b.dataset.pool));
});
