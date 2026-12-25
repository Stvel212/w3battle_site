export const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const countryCode = value => typeof value === 'string' && /^[A-Z]{2}$/.test(value) ? value : null;
const tagKey = tag => String(tag || '').toLowerCase();

export function countryFlag(code, language = 'en') {
  const cc = countryCode(code);
  if (!cc) return '';
  let label = cc;
  try { label = new Intl.DisplayNames([language], { type: 'region' }).of(cc); } catch {}
  return `<img class="cflag" src="/assets/flags-v1/${cc.toLowerCase()}.svg" width="20" height="15" alt="${escapeHtml(label)}" title="${escapeHtml(label)}" loading="lazy">`;
}

export function playerLabelHtml(tag, code, language = 'en') {
  const full = String(tag || '');
  if (!full) return '—';
  return `<span class="player-label" data-player-tag="${escapeHtml(full)}"><span data-country-flag>${countryFlag(code, language)}</span><span class="player-name">${escapeHtml(full.split('#')[0])}</span>${full.toLowerCase() === "deadnoobs#21401" ? '<img class="nickname-pikachu" src="/assets/profile/pikachu-jump-v1.gif" width="26" height="26" alt="Pikachu">' : ""}</span>`;
}

// Only explicit player labels are hydrated; arbitrary page text is never scanned.
export function createCountryHydrator({ fetcher, now = Date.now, language = () => 'en', ttl = 300000 }) {
  const cache = new Map(), pending = new Map();
  let scheduled = null;
  function remember(tag, code) {
    if (tag && countryCode(code)) cache.set(tagKey(tag), { code, at: now() });
  }
  function lookup(tag) {
    const value = cache.get(tagKey(tag));
    return value && now() - value.at < ttl ? value : null;
  }
  function paint(label, code) {
    if (!label.isConnected) return;
    const slot = label.querySelector('[data-country-flag]');
    if (!slot) return;
    const html = countryFlag(code, language());
    if (slot.innerHTML !== html) slot.innerHTML = html;
    label.dataset.countryHydrated = String(now());
  }
  async function flush() {
    // Asked for while another request was on its way (a page is drawn twice when it opens): what that one has answered is
    // not asked for again.
    const jobs = [...pending.values()].filter(({ tag, labels }) => {
      const known = lookup(tag);
      if (known) labels.forEach(label => paint(label, known.code));
      return !known;
    });
    pending.clear();
    try {
      for (let i = 0; i < jobs.length; i += 50) {
        const batch = jobs.slice(i, i + 50), params = new URLSearchParams();
        batch.forEach(job => params.append('tag', job.tag));
        try {
          const response = await fetcher('/community/players?' + params, { headers: { Accept: 'application/json' } });
          if (!response.ok) throw new Error('country_lookup_failed');
          const data = await response.json();
          if (!Array.isArray(data.players)) throw new Error('invalid_country_response');
          const found = new Map(data.players.map(p => [tagKey(p.battletag), countryCode(p.country_code)]));
          for (const job of batch) {
            const code = found.get(tagKey(job.tag)) || null;
            cache.set(tagKey(job.tag), { code, at: now() });
            job.labels.forEach(label => paint(label, code));
          }
        } catch {
          // A failed request leaves known flags intact and retries on a later render.
          batch.forEach(job => job.labels.forEach(label => {
            label.dataset.countryHydrated = String(now() - ttl + 30000);
          }));
        }
      }
    } finally {
      scheduled = null;
      if (pending.size) scheduled = Promise.resolve().then(flush);
    }
  }
  function hydrate(root) {
    for (const label of root.querySelectorAll('.player-label[data-player-tag]')) {
      if (label.dataset.countryHydrated && now() - Number(label.dataset.countryHydrated) < ttl) continue;
      const tag = label.dataset.playerTag, cached = lookup(tag);
      if (cached) { paint(label, cached.code); continue; }
      if (!tag || !tag.includes('#')) { paint(label, null); continue; }
      const key = tagKey(tag), job = pending.get(key) || { tag, labels: new Set() };
      job.labels.add(label);
      pending.set(key, job);
      label.dataset.countryHydrated = String(now());
    }
    return run();
  }
  function run() {
    if (pending.size && !scheduled) scheduled = Promise.resolve().then(flush);
    return scheduled || Promise.resolve();
  }
  // Asks for the countries of players before their names are drawn: a flag put in later pushes the name aside.
  async function ask(tags) {
    for (const tag of tags) if (tag?.includes('#') && !lookup(tag) && !pending.has(tagKey(tag))) pending.set(tagKey(tag), { tag, labels: new Set() });
    // What is asked for while another request is on its way goes with the next one.
    await run(), await run();
  }
  return { remember, lookup, hydrate, ask };
}
