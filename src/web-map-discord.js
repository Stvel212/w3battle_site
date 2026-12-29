import { ApiError, audit } from './web-common.js';
import { SERVER_EMOJI, raceEmoji, raceName } from './web-map-emoji.js';

// A published changelog posted to the community's Discord through a webhook (the
// secret DISCORD_CHANGELOG_WEBHOOK): a first message with the version, the date and
// the download link, then each section as a coloured embed. An embed's text holds
// 4096 characters, a message 10 embeds and 6000 characters of them; a longer section
// goes on in the next embed, marked as continued. The testers' channel has a webhook of its own
// (the secret DISCORD_CHANGELOG_TEST_WEBHOOK).
const HOOK = /^https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\/\d{5,25}\/[\w-]{20,100}$/;
const EMBED_TEXT = 4000, MESSAGE_TEXT = 5800, MESSAGE_EMBEDS = 10;
const SECTIONS = [['global', '🌐', 0x6fa8dc], ['buffs', '⬆️', 0x57b26a], ['nerfs', '⬇️', 0xd9534f],
  ['reworks', '🔄', 0xc58af9], ['fixes', '🛠️', 0xe8a33d], ['other', '📝', 0x8a8f98]];
const LABELS = {
  ru: { global: 'Глобальные изменения', buffs: 'Баффы', nerfs: 'Нерфы', reworks: 'Реворки', fixes: 'Исправления багов', other: 'Прочее', tech: 'Технические изменения',
    cont: 'продолжение', download: 'Скачать карту' },
  en: { global: 'Global changes', buffs: 'Buffs', nerfs: 'Nerfs', reworks: 'Reworks', fixes: 'Bug fixes', other: 'Other', tech: 'Technical changes',
    cont: 'continued', download: 'Download the map' },
};

// The map's files on the site, one link per platform; else the post that carries it.
const downloads = (c, L) => c.links?.length ? c.links.map(([label, url]) => `📥 **${L.download} (${label}):** <${url}>`)
  : c.download ? [`📥 **${L.download}:** <${c.download}>`] : [];

// The technical list goes to Discord only when asked for, after the rest.
const TECH = ['tech', '🧰', 0x5aa6a0];
// Its race headings one level down, its kinds bold, under its own heading.
// The draft's notes for the editor ("-# Draft from git…", "> Patch notes changed…") stay out.
const techLines = text => String(text || '').replace(/^(-#|>)\s.*\n*/gm, '').trim().split('\n').map(l => l.replace(/^##\s+(.+)$/, (_, h) => `### ${h.replace(/\*\*/g, '')}`)
  .replace(/^###\s+(.+)$/, (m, h) => /^### /.test(l) ? `**${h}**` : m));

// The races section: a block per "## Race" heading, its lines as written ("### Bug
// Fixes" and the like inside); lines before any race heading go with what belongs to none.
export function raceBlocks(text) {
  const blocks = new Map();
  let race = '';
  for (const line of String(text || '').split('\n')) {
    const h = /^#{1,2}\s+(.+)$/.exec(line);
    if (h) {
      race = raceName(h[1]);
      blocks.has(race) || blocks.set(race, []);
      continue;
    }
    const ls = blocks.get(race) || blocks.set(race, []).get(race);
    (line.trim() || ls.length) && ls.push(line);
  }
  for (const [race, ls] of blocks) {
    for (; ls.length && !ls.at(-1).trim(); ) ls.pop();
    ls.length || blocks.delete(race);
  }
  return blocks;
}
const RACE_COLOR = 0xc58af9;
// A race's embed stripe, by its name without spaces; a race not listed keeps the common colour.
const RACE_COLORS = { BloodElf: 0xd9383a, Demon: 0x3fae49, Draconid: 0xf28c28, Dwarf: 0xc9a27a, Gnoll: 0x8b5a2b, Goblin: 0xf2d230,
  Murloc: 0x5bc0eb, Naga: 0x1abc9c, NightElf: 0x2e9b57, Rogue: 0xc0392b, Satyr: 0x9b59b6, Tauren: 0xc9a27a, Undead: 0x3b6fd4,
  Venthyr: 0xb22234, Arakkoa: 0x8e5bd0 };
const raceColor = race => RACE_COLORS[String(race || '').replace(/[^A-Za-z0-9]/g, '')] ?? RACE_COLOR;

export function webhookUrl(env, channel = 'main') {
  const hook = String((channel === 'test' ? env.DISCORD_CHANGELOG_TEST_WEBHOOK : env.DISCORD_CHANGELOG_WEBHOOK) || '').trim();
  return HOOK.test(hook) ? hook : null;
}

// Pieces of at most `max` characters, broken between lines (a longer line between words).
function pieces(text, max) {
  const out = [];
  let cur = '';
  for (let line of text.split('\n')) {
    for (; line.length > max; ) {
      const cut = line.lastIndexOf(' ', max), at = cut > max / 2 ? cut : max;
      cur && (out.push(cur), cur = ''), out.push(line.slice(0, at)), line = line.slice(at).trimStart();
    }
    cur && cur.length + 1 + line.length > max ? (out.push(cur), cur = line) : cur = cur ? cur + '\n' + line : line;
  }
  cur.trim() && out.push(cur);
  return out.map(p => p.trim()).filter(Boolean);
}

export function discordMessages(c, lang = 'ru', tech = false, emojis = {}) {
  const L = LABELS[lang] || LABELS.ru, day = new Date(c.released).toISOString().slice(0, 10);
  const content = [`# Survival Chaos Reborn ${c.version}${c.title ? ' — ' + c.title : ''}`, `-# ${day}`,
    ...downloads(c, L)].join('\n');
  const embeds = [];
  // Embeds draw no headings: a heading inside is bold there.
  // A race's embed carries its emoji: a server emoji code goes in its title (Discord shows it there); the name form (:Murloc:)
  // is for the preview and the text to paste by hand, in `emoji` (taken off before the webhook gets the message).
  const add = (title, text, color, race = '') => pieces(text.replace(/^#{1,3}\s+(.+)$/gm, (_, h) => `**${h.replace(/\*\*/g, '')}**`), EMBED_TEXT)
    .forEach((description, i) => {
      const em = race ? raceEmoji(emojis, race) : '', code = SERVER_EMOJI.test(em.trim());
      embeds.push({ title: `${code ? em : ''}${title}${i ? ` (${L.cont})` : ''}`, description, color, ...(race ? { race, emoji: code ? '' : em } : {}) });
    });
  // What belongs to no race, the races one embed each, older versions' sections, the technical list.
  const first = ['global', 'fixes'], keys = [...SECTIONS.filter(([k]) => first.includes(k)), ['races'],
    ...SECTIONS.filter(([k]) => !first.includes(k)), ...(tech ? [TECH] : [])];
  for (const [key, emoji, color] of keys) {
    if (!c.sections[key]) continue;
    if (key === 'races') for (const [race, ls] of raceBlocks(c.sections.races)) add(race || L.other, ls.join('\n').trim(), raceColor(race), race);
    else add(`${emoji} ${L[key]}`, c.sections[key], color);
  }
  const messages = [{ content, embeds: [] }];
  let size = 0;
  for (const e of embeds) {
    const n = e.title.length + e.description.length, last = messages[messages.length - 1];
    if (last.embeds.length >= MESSAGE_EMBEDS || (last.embeds.length && size + n > MESSAGE_TEXT)) messages.push({ embeds: [e] }), size = n;
    else last.embeds.push(e), size += n;
  }
  return messages;
}

// The changelog as the community posts it by hand: plain text by race (a race's
// heading with its server emoji, then a sub-heading per kind of change), what belongs
// to no race first, in messages of at most 2000 characters (a webhook's limit, Nitro
// or not), a continued race repeating its heading.
const KIND = { ru: { global: 'Глобальные изменения', buffs: 'Баффы', nerfs: 'Нерфы', reworks: 'Реворки', fixes: 'Исправления багов', other: 'Прочее' },
  en: { global: 'Global Changes', buffs: 'Buffs', nerfs: 'Nerfs', reworks: 'Reworks', fixes: 'Bug Fixes', other: 'Other Changes' } };
export function plainMessages(c, lang = 'ru', { role = '', emojis = {}, limit = 2000, tech = false } = {}) {
  const max = limit - 10;
  const L = LABELS[lang] || LABELS.ru, K = KIND[lang] || KIND.ru, races = new Map();
  for (const [key] of SECTIONS) {
    let race = '';
    for (const line of String(c.sections[key] || '').split('\n')) {
      const h = /^#{1,3}\s+(.+)$/.exec(line);
      if (h) {
        race = raceName(h[1]);
        continue;
      }
      const kinds = races.get(race) || races.set(race, new Map()).get(race), ls = kinds.get(key) || kinds.set(key, []).get(key);
      (line.trim() || ls.length) && ls.push(line);
    }
  }
  const head = [`# Survival Chaos Reborn ${c.version}${c.title ? ' — ' + c.title : ''}`, ...(role ? [`<@&${role}>`] : []),
    ...downloads(c, L)].join('\n');
  // A race's own block first, then what older versions' sections say of it.
  const blocks = [], own = raceBlocks(c.sections.races);
  const order = [...new Set(['', ...own.keys(), ...races.keys()])].filter(r => races.has(r) || own.has(r));
  for (const race of order) {
    const kinds = races.get(race) || new Map(), title = race ? `## ${raceEmoji(emojis, race)}**${race}**` : '';
    const body = race && own.has(race) ? [...own.get(race), ''] : [];
    for (const [key] of SECTIONS) {
      const ls = (kinds.get(key) || []).join('\n').trim();
      ls && body.push(race ? `### ${K[key]}` : `## **${K[key]}**`, ls, '');
    }
    // Lines of the races section before any race heading: after what belongs to none.
    !race && own.has('') && body.push(...own.get(''), '');
    body.length && blocks.push({ title, lines: body.join('\n').trim().split('\n') });
  }
  tech && c.sections.tech && blocks.push({ title: `## ${TECH[1]} **${L.tech}**`, lines: techLines(c.sections.tech) });
  const messages = [];
  let cur = head + '\n';
  for (const { title, lines } of blocks) {
    let open = !title;
    for (const line of [...(title ? [title] : []), ...lines]) {
      const add = (cur ? '\n' : '') + (line === title && cur && !cur.endsWith('\n') ? '\n' : '') + line;
      if (cur.length + add.length > max) {
        messages.push(cur.trim());
        cur = open && title && line !== title ? `${title} (${L.cont})\n${line}` : line;
      } else cur += add;
      open = !0;
    }
  }
  cur.trim() && messages.push(cur.trim());
  return messages.flatMap((m) => pieces(m, max)).map((content) => ({ content }));
}

async function send(hook, body, roles = []) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(`${hook}?wait=true`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, allowed_mentions: { parse: [], roles } }) });
    if (response.status === 429 && attempt < 2) {
      const wait = Math.min(5, Number((await response.json().catch(() => ({}))).retry_after) || 1);
      await new Promise(resolve => setTimeout(resolve, wait * 1000));
      continue;
    }
    if (!response.ok) throw new ApiError(502, 'discord_failed');
    return response.json();
  }
}

// The messages a changelog makes, for the webhook (2000 characters a message) or to
// copy by hand (4000 with Nitro).
export function previewMessages(c, { lang, format = 'plain', role = '', emojis = {}, limit = 2000, tech = false }) {
  if (role && !/^\d{5,25}$/.test(role)) throw new ApiError(400, 'bad_role');
  if (!emojis || typeof emojis !== 'object' || Array.isArray(emojis) || Object.keys(emojis).length > 60) throw new ApiError(400, 'bad_emoji');
  const messages = format === 'embeds' ? discordMessages(c, lang, tech, emojis) : plainMessages(c, lang, { role, emojis, limit, tech });
  // An embed message names the role in its first message too.
  role && format === 'embeds' && (messages[0].content += `\n<@&${role}>`);
  return messages;
}

// Posts the changelog to the channel chosen; a version already posted there goes again only when asked to.
export async function postChangelog(ctx, c, { channel = 'main', lang, again, format = 'plain', role = '', emojis = {}, tech = false }) {
  // The webhook gets the embeds without the preview's own marks.
  const messages = previewMessages(c, { lang, format, role, emojis, tech }).map(m => m.embeds ? { ...m, embeds: m.embeds.map(({ race, emoji, ...e }) => e) } : m);
  const hook = webhookUrl(ctx.env, channel), action = channel === 'test' ? 'changelog.discord_test' : 'changelog.discord';
  if (!hook) throw new ApiError(503, 'no_webhook');
  const posted = await ctx.db.prepare(`SELECT details FROM web_audit WHERE game_id=? AND action=? AND target=?
    ORDER BY id DESC LIMIT 1`).bind(ctx.game, action, c.version).first();
  if (posted && !again) throw new ApiError(409, 'already_posted');
  let first = null;
  for (const message of messages) {
    const sent = await send(hook, message, role ? [role] : []);
    first ||= sent;
  }
  // The link to the first message needs the server the webhook posts in.
  const info = await fetch(hook).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const link = info.guild_id && first?.channel_id && first?.id
    ? `https://discord.com/channels/${info.guild_id}/${first.channel_id}/${first.id}` : '';
  await audit(ctx, action, c.version, link);
  return { ok: true, link };
}
