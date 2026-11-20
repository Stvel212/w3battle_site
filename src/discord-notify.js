import { DEFAULT_GAME } from './web-common.js';
import { webIdentity } from './web-auth-identity.js';
import { notifyItems } from './web-notify.js';
import { botToken, sendDm, writeSetting } from './data-health.js';

// A user's setting: the bell's notifications (answers, votes, verdicts on their proposals,
// their builds marked useful) also come to them as a Discord direct message from the site's
// bot. Turned on and off on their profile, with Discord linked; what happened before it was
// turned on is not sent. Every few minutes the cron sends each one what is new since the last
// message, in one message, in the language they turned it on in.
const MAX_LINES = 10, SITE = 'https://w3battle.net';

export async function discordNotifySetting(db, env, user, change, now) {
  if (change) {
    const on = change.on && !!user.discord_id;
    await db.batch([db.prepare(`UPDATE web_users SET discord_notify=?,discord_notify_lang=?,
      discord_notified_at=CASE WHEN ?=1 AND discord_notify=0 THEN ? ELSE discord_notified_at END WHERE id=?`)
      .bind(on ? 1 : 0, change.lang === 'ru' ? 'ru' : 'en', on ? 1 : 0, now, user.id)]);
    user = { ...user, discord_notify: on ? 1 : 0 };
  }
  return { on: !!user.discord_notify && !!user.discord_id, available: !!botToken(env), linked: !!user.discord_id };
}

const T = {
  en: { head: n => `🔔 W3Battle: ${n} new`, reply: 'answered you on', comment: 'commented on your proposal', voteFor: 'voted for your proposal',
    voteAgainst: 'voted against your proposal', accepted: 'Voting closed, accepted:', rejected: 'Voting closed, rejected:', verdict: 'marked your proposal',
    done: 'done in patch', useful: 'marked your build useful:', more: n => `…and ${n} more`, off: 'Turn these off on your profile on the site.' },
  ru: { head: n => `🔔 W3Battle: новых ${n}`, reply: 'ответ вам в', comment: 'комментарий к вашему предложению', voteFor: 'голос «за» ваше предложение',
    voteAgainst: 'голос «против» вашего предложения', accepted: 'Голосование закрыто, принято:', rejected: 'Голосование закрыто, отклонено:', verdict: 'отметка вашего предложения',
    done: 'сделано в патче', useful: 'ваша сборка отмечена полезной:', more: n => `…и ещё ${n}`, off: 'Отключить можно в профиле на сайте.' } };
const VERDICT = { en: { wontfix: "won't do", next: 'next patch', backlog: 'backlog', cancel_other: 'cancelled, another proposal taken', cancel_expired: 'cancelled, voting expired', cancelled: 'cancelled', rejected: 'rejected' }, ru: { wontfix: 'не будет', next: 'в следующий патч', backlog: 'в бэклог', cancel_other: 'отменено, взято другое', cancel_expired: 'отменено, истекло голосование', cancelled: 'отменено', rejected: 'отказано' } };
const short = (s, n = 70) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
// "bob voted for…" in English; in Russian "bob — голос «за»…", with no verb to agree with bob.
// A proposal named as the site names it: the title its card chose ({{{"n": …}}} on its first
// line), else its first line of text, markup taken off.
export function titleOf(text) {
  const t = String(text || ""), m = /^\{\{(\{.*\})\}\}\n?/.exec(t);
  let meta = {};
  if (m) try { meta = JSON.parse(m[1]) || {}; } catch {}
  const plain = (m ? t.slice(m[0].length) : t).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, " ").split("\n")
    .map(l => l.replace(/\s+/g, " ").trim()).find(Boolean) || "";
  return String(meta.n || "").trim() || plain;
}
const who = (n, lang) => n.by ? n.by.split('#')[0] + (lang === 'ru' ? ' —' : '') : '';

export function lineOf(n, lang) {
  const t = T[lang] || T.en;
  if (n.kind === 'useful') return `• ${who(n, lang)} ${t.useful} «${short(n.build.title)}» — <${SITE}/builds/${n.build.id}>`;
  const p = `«${short(titleOf(n.proposal.text))}» — <${SITE}/balance#p${n.proposal.id}>`;
  if (n.kind === 'closed') return `• ${t[n.result]} ${p}`;
  if (n.kind === 'verdict') return `• ${who(n, lang)} ${t.verdict} (${(VERDICT[lang] || VERDICT.en)[n.text] || n.text}): ${p}`;
  if (n.kind === 'done') return `• ${t.done} ${short(n.text, 20)}: ${p}`;
  const verb = n.kind === 'vote' ? (n.vote === 'for' ? t.voteFor : t.voteAgainst) : t[n.kind];
  return `• ${who(n, lang)} ${verb}: ${p}`;
}

export function messageOf(items, lang) {
  const t = T[lang] || T.en, lines = items.slice(0, MAX_LINES).map(n => lineOf(n, lang));
  items.length > MAX_LINES && lines.push(t.more(items.length - MAX_LINES));
  return [t.head(items.length), ...lines, '', `-# ${t.off}`].join('\n').slice(0, 1990);
}

// Run by the cron. Returns how many users were written to. Each run is written down
// (web_settings 'discord_notify_run': when, how many had it on, sent, and Discord's answer
// for each that failed), for the admins' Data tab.
export async function sendDiscordNotifications(db, env, now, dm = sendDm) {
  if (!botToken(env)) return 0;
  // Written first too, so a run that breaks on the way still shows it began, and why it broke.
  await writeSetting(db, "discord_notify_run", { at: now, running: true });
  try {
    return await sendAll(db, env, now, dm);
  } catch (e) {
    await writeSetting(db, "discord_notify_run", { at: now, error: String(e && e.message || e).slice(0, 300) }).catch(() => {});
    throw e;
  }
}

async function sendAll(db, env, now, dm) {
  const { results } = await db.prepare(`SELECT * FROM web_users WHERE discord_notify=1 AND discord_id IS NOT NULL LIMIT 200`).all();
  let sent = 0, news = 0;
  const failed = [];
  for (const row of results) {
    const user = webIdentity(row, env);
    const items = (await notifyItems({ db, now, game: DEFAULT_GAME }, user, 0, row.discord_notified_at)).reverse();
    if (!items.length) continue;
    news++;
    // Moved on even when Discord refuses (DMs closed): the same news is never retried in a loop.
    const upTo = Math.min(now, Math.max(...items.map(i => i.at)));
    try {
      await dm(env, row.discord_id, messageOf(items, row.discord_notify_lang));
      sent++;
    } catch (e) {
      console.error('w3ladder_discord_notify_failed');
      failed.push({ bt: row.battletag, why: String(e && e.message || 'failed').slice(0, 60) });
    }
    await db.batch([db.prepare('UPDATE web_users SET discord_notified_at=MAX(discord_notified_at,?) WHERE id=?').bind(upTo, row.id)]);
  }
  await writeSetting(db, 'discord_notify_run', { at: now, on: results.length, news, sent, failed: failed.slice(0, 20) });
  return sent;
}
