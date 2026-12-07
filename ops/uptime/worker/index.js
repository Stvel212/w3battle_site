// w3battle-uptime: a small Worker, apart from the site's w3rank-api, that checks from Cloudflare's
// side what runs on the Hetzner server: the ru.w3battle.net mirror and the DNS result receiver
// (through Cloudflare's resolver, as players' resolvers reach it). The site itself is watched from
// the Hetzner server; here it is probed only to say whether a mirror failure is the site's own.
// A check failing FAILS runs in a row is down; each change of the set of down checks is posted to
// Discord once, and posted again on the next run until Discord accepts it. State lives in KV and is
// written only when it changes.

const UA = 'w3battle-site';
const SOURCE = 'Cloudflare';
const FAILS = 2; // the cron runs every 2 minutes
const ZONE = 'results.w3battle.net';

async function http(url, check) {
  try {
    const response = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'manual', signal: AbortSignal.timeout(20000) });
    const body = await response.text();
    if (response.status !== 200) return `HTTP ${response.status}`;
    return check(body);
  } catch (error) {
    return `${error.name}: ${String(error.message).slice(0, 120)}`;
  }
}

const page = body => body.slice(0, 2000).toLowerCase().includes('<html') ? null : `не та страница (${body.length} байт)`;

async function dns() {
  // A random name in the zone: the receiver answers NXDOMAIN with its own SOA and stores nothing.
  // SERVFAIL (Status 2) or no SOA means Cloudflare's resolver could not reach ns1.w3battle.net.
  const name = `uptime-${crypto.randomUUID().slice(0, 12)}.${ZONE}`;
  try {
    const response = await fetch(`https://cloudflare-dns.com/dns-query?name=${name}&type=A`, {
      headers: { 'User-Agent': UA, Accept: 'application/dns-json' }, signal: AbortSignal.timeout(20000) });
    if (!response.ok) return `DoH HTTP ${response.status}`;
    const answer = await response.json();
    const soa = (answer.Authority || []).some(r => r.type === 6 && String(r.data).includes('hostmaster.' + ZONE));
    return answer.Status === 3 && soa ? null : `резолвер Cloudflare: Status ${answer.Status}${soa ? '' : ', нет SOA приёмника'}`;
  } catch (error) {
    return `${error.name}: ${String(error.message).slice(0, 120)}`;
  }
}

const CHECKS = [
  ['ru', 'Зеркало https://ru.w3battle.net/ (Hetzner)', () => http('https://ru.w3battle.net/', page)],
  ['dns', 'DNS-приёмник results.w3battle.net (Hetzner)', dns],
];

async function post(env, text) {
  const hook = String(env.UPTIME_DISCORD_WEBHOOK || '').trim();
  if (!hook.startsWith('https://discord.com/api/webhooks/')) return console.log('UPTIME_DISCORD_WEBHOOK is not set'), false;
  try {
    const response = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify({ content: text.slice(0, 1900), username: 'w3battle uptime', allowed_mentions: { parse: [] } }) });
    if (!response.ok) console.log('Discord', response.status);
    return response.ok;
  } catch (error) {
    return console.log('Discord', error.name), false;
  }
}

const minutes = ms => `${Math.max(1, Math.round(ms / 60000))} мин`;

async function run(env) {
  const before = await env.UPTIME.get('state');
  const state = before ? JSON.parse(before) : { fails: {}, since: {}, errors: {}, told: [], started: false };
  const now = Date.now();
  const [results, site] = await Promise.all([
    Promise.all(CHECKS.map(([, , check]) => check())),
    http('https://w3battle.net/', page),
  ]);
  CHECKS.forEach(([key], i) => {
    if (results[i]) {
      state.fails[key] = (state.fails[key] || 0) + 1;
      state.since[key] ??= now;
      state.errors[key] = results[i];
    } else {
      delete state.fails[key], delete state.errors[key];
      if (!state.told.includes(key)) delete state.since[key];
    }
  });
  const down = Object.keys(state.fails).filter(key => state.fails[key] >= FAILS);
  const lines = [];
  for (const [key, label] of CHECKS) {
    if (down.includes(key) && !state.told.includes(key)) lines.push(`🔴 **${label}** не отвечает (${minutes(now - state.since[key])}): ${state.errors[key]}`);
    else if (state.told.includes(key) && !down.includes(key)) lines.push(`🟢 **${label}** снова работает (лежал ~${minutes(now - (state.since[key] ?? now))})`);
  }
  if (!state.started) {
    // The first run: one message that also proves the webhook works.
    if (await post(env, `🧪 [${SOURCE}] w3battle: мониторинг запущен. Проверки: ${CHECKS.map(c => c[1]).join(', ')}.`)) state.started = true;
  }
  if (lines.length) {
    if (down.includes('ru') && site) lines.push(`-# Сам сайт w3battle.net отсюда тоже не открывается (${site}): скорее всего, дело в сайте, а не в зеркале.`);
    if (await post(env, `[${SOURCE}] w3battle\n${lines.join('\n')}`)) {
      state.told = down;
      for (const key of Object.keys(state.since)) if (!(key in state.fails)) delete state.since[key];
    }
  }
  const after = JSON.stringify(state);
  if (after !== before) await env.UPTIME.put('state', after);
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(run(env));
  },
  async fetch() {
    return new Response('Not found', { status: 404 });
  },
};
