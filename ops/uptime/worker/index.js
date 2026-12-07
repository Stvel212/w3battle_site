// w3battle-uptime: a small Worker, apart from the site's w3rank-api, that checks from Cloudflare's
// side what runs on the Hetzner server: the ru.w3battle.net mirror and the DNS result receiver
// (through Cloudflare's resolver, as players' resolvers reach it). The site itself is watched from
// the Hetzner server; here it is probed only to say whether a mirror failure is the site's own.
// A check failing FAILS runs in a row is down; each change of the set of down checks is posted to
// Discord once as coloured cards (red: down, green: back, orange: test or the mirror failing only
// because the site does), and posted again on the next run until Discord accepts it. A red card
// mentions the user in UPTIME_PING. State lives in KV and is written only when it changes.

const UA = 'w3battle-site';
const FAILS = 2; // the cron runs every 2 minutes
const ZONE = 'results.w3battle.net';
const TITLE = '☁️ Cloudflare';
const RED = 0xe74c3c, GREEN = 0x2ecc71, ORANGE = 0xe67e22;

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
  ['ru', 'Зеркало', 'ru.w3battle.net', () => http('https://ru.w3battle.net/', page)],
  ['dns', 'DNS-приёмник', 'results.w3battle.net', dns],
];

const embed = (heading, items, color, note = '') => ({
  title: TITLE, color, timestamp: new Date().toISOString(),
  description: `**${heading}**\n${items.join('\n')}${note ? '\n-# ' + note : ''}`.slice(0, 4000),
});

async function post(env, embeds, ping = false) {
  const hook = String(env.UPTIME_DISCORD_WEBHOOK || '').trim();
  if (!hook.startsWith('https://discord.com/api/webhooks/')) return console.log('UPTIME_DISCORD_WEBHOOK is not set'), false;
  const user = String(env.UPTIME_PING || '').trim();
  const payload = { username: 'w3battle uptime', embeds, allowed_mentions: { parse: [] } };
  if (ping && /^\d+$/.test(user)) payload.content = `<@${user}>`, payload.allowed_mentions = { users: [user] };
  try {
    const response = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify(payload) });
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
    Promise.all(CHECKS.map(([, , , check]) => check())),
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
  const fell = [], rose = [];
  for (const [key, name, where] of CHECKS) {
    if (down.includes(key) && !state.told.includes(key)) fell.push(`- **${name}** \`${where}\`: ${state.errors[key]}, ${minutes(now - state.since[key])}`);
    else if (state.told.includes(key) && !down.includes(key)) rose.push(`- **${name}** \`${where}\`: лежал ~${minutes(now - (state.since[key] ?? now))}`);
  }
  const checks = CHECKS.map(([, name, where]) => `- **${name}** \`${where}\` (Hetzner)`);
  if (!state.started) {
    // The first run: one card that also proves the webhook works.
    if (await post(env, [embed('Мониторинг запущен', checks, ORANGE, 'Проверка раз в 2 минуты; сообщение после 2 неудач подряд.')])) state.started = true;
  }
  if (await env.UPTIME.get('test')) {
    // A sample of the three colours, asked for by putting the KV key "test"; removed once sent.
    const sent = await post(env, [
      embed('Тест мониторинга', checks, ORANGE),
      embed('Не отвечает (пример)', ['- **DNS-приёмник** `results.w3battle.net`: резолвер Cloudflare: Status 2, 4 мин'], RED),
      embed('Снова работает (пример)', ['- **DNS-приёмник** `results.w3battle.net`: лежал ~6 мин'], GREEN),
    ], true);
    if (sent) await env.UPTIME.delete('test');
  }
  const cards = [];
  let ping = false;
  if (fell.length) {
    // Only the mirror down while the site itself fails: the site is the cause, and the Hetzner side reports it in red.
    const siteOnly = site && down.every(key => key === 'ru');
    cards.push(siteOnly
      ? embed('Не отвечает', fell, ORANGE, `Сам сайт w3battle.net тоже не открывается (${site}): скорее всего, дело в сайте, а не в зеркале.`)
      : embed('Не отвечает', fell, RED));
    ping = !siteOnly;
  }
  if (rose.length) cards.push(embed('Снова работает', rose, GREEN));
  if (cards.length && await post(env, cards, ping)) {
    state.told = down;
    for (const key of Object.keys(state.since)) if (!(key in state.fails)) delete state.since[key];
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
