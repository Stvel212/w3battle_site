// The staff's log (/admin/log, and its last actions on the overview): who, what, to whom or what, and
// the details in words. A record keeps its details as the server wrote them (web_audit, src/); how each
// action writes them is beside its reader in LOG_READ. A record no reader fits (an action not known
// here, an older or a cut text) is shown as recorded. Everything a record holds goes through esc().

// The log's kinds (filters on the log page), as the server knows them.
const LOG_KINDS = ["team", "moderation", "balance", "forum", "tours", "names", "tiers", "games", "store"];
// Whose actions: everybody's, people's, the site's own.
const LOG_BY = ["", "people", "auto"];
const LOG_COPY = {
  "by.": ["Все авторы", "Everyone"], "by.people": ["Люди", "People"], "by.auto": ["Система", "System"], byLabel: ["Чьи действия", "Whose actions"],
  system: ["Система", "System"], other: ["другое действие", "another action"], organizer: ["как организатор", "as the organizer,"],
  report: ["Репорт", "The report"], reports: ["Репорты", "Reports"], punishment: ["Наказание", "Punishment"], byAppeal: ["по апелляции, репорт #{n}", "on an appeal, report #{n}"],
  answer: ["Ответ модератора", "Moderator's answer"], platform: ["Площадка", "Platform"], muted: ["с мутом на сайте", "with a mute on the site"],
  reason: ["Причина", "Reason"], term: ["Срок", "Term"], until: ["До", "Until"], minutes: ["{n} мин", "{n} min"], fromLobby: ["Из лобби", "From the lobby of"], bot: ["бота {n}", "bot {n}"],
  message: ["Сообщение", "Message"], topic: ["Тема", "Topic"], toSection: ["В раздел", "To section"], sections: ["Категорий: {a}, разделов: {b}", "Categories: {a}, sections: {b}"],
  title: ["Название", "Title"], item: ["Товар", "Store item"], forever: ["бессрочно", "permanent"], days: ["{n} дн.", "{n} days"],
  proposals: ["Предложений", "Proposals"], group: ["Группа", "Group"], noGroup: ["без группы", "no group"], patch: ["Патч", "Patch"], voting: ["Голосование", "Voting"],
  noLimit: ["без срока", "no time limit"], closed: ["закрыто", "closed"], viaTrello: ["через Trello", "through Trello"],
  winner: ["Победитель", "Winner"], player: ["игрок {n}", "player {n}"], previous: ["До этого", "Before that"],
  "was.void": ["игра без результата", "the game had no result"], "was.disputed": ["результат оспорен", "the result was disputed"],
  noResult: ["Не пришёл результат от", "No result came from"], countedLoss: ["засчитано поражение", "counted as a loss"],
  proof: ["Подтверждение", "Proof"], cards: ["совпала итоговая статистика двух игроков: победителя и проигравшего ({p})", "two players sent the same final statistics: the winner and a loser ({p})"],
  ballots: ["Пришло результатов", "Results received"], ofFour: ["{n} из 4", "{n} of 4"],
  seasonReset: ["Оба рейтинга начаты заново с 1500 MMR: три калибровочные игры и новые рекорды сезона.", "Both ratings start again from 1500 MMR, with three placement games and new season records."],
  matches: ["Пересчитано игр", "Games recounted"], ofW3c: ["из них W3Champions: {n}", "{n} of them W3Champions"], formula: ["Формула", "Formula"],
  lengths: ["Знаков в тексте", "Characters in the text"], players: ["Игроков", "Players"], file: ["Файл", "File"], size: ["{n} МБ", "{n} MB"], forBot: ["Бот", "Bot"],
  post: ["Сообщение в Discord", "The Discord message"], maps: ["Карты", "Maps"], when: ["Когда", "When"], "mode.empty": ["при пустом лобби", "when the lobby is empty"], "mode.immediate": ["сразу", "at once"],
  look: ["Вид", "Look"], label: ["Свой тег", "Own tag"], tour: ["турнир", "tournament"],
};
const logT = (key, vars) => {
  const c = LOG_COPY[key], s = c ? uiText(c[0], c[1]) : key;
  return vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "") : s;
};
// An action in words. The organizer's own actions on a tournament are "tour.org.…"; one not known says so, with its code.
// The Moderation section adds its actions to every dictionary in English (MOD_ACTS): those are translated here.
const adActLabel = (action) => {
  const own = action.startsWith("tour.org."), k = "adm.act." + (own ? action.replace("org.", "") : action).replaceAll(".", "_"), s = t(k);
  return s !== k ? (own ? logT("organizer") + " " : "") + uiText(s, s) : `${logT("other")} (${action})`;
};
// Details as recorded, a balance proposal's number shown as one ("22: text" -> "#22 · text"),
// its card line ({{{"n": title, "i": icon}}}) as the title and its tooltip markup as text.
// The record keeps the text's first 120 characters, so the card line or a tag may be cut short.
const adDetails = (e) => {
  const s = String(e.details || "");
  if (!/^balance/.test(e.action)) return s;
  return s.replace(/^(\d+): /, "#$1 · ")
    .replace(/\{\{\{.*?(?:\}\}\}|$)\s*/, (m) => { const n = /"n":"((?:[^"\\]|\\.)*)"?/.exec(m); return n ? n[1].replace(/\\(.)/g, "$1") + " — " : ""; })
    .replace(/<br\s*\/?>/gi, " ").replace(/<\/?[a-z][^>]*(?:>|$)/gi, "")
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim().replace(/ (—|·)$/, "");
};
// One detail: its name and its value, already HTML; and one without a name.
const logPart = (key, html) => `<span class="lgp"><span class="lgk">${logT(key)}:</span> ${html}</span>`;
const logPlain = (html) => `<span class="lgp">${html}</span>`;
const logText = (key, text) => text ? logPart(key, esc(text)) : "";
const logPlatform = (p) => ({ w3c: "W3Champions", bnet: "Battle.net", bot: logT("forBot") })[p] || esc(p);
// What a member of the staff answered on a report. A line they quoted from the game's chat ("Name#123: …")
// stands apart: it is the player's words as the moderator put them, not the moderator's own.
function logAnswer(text, target) {
  if (!text) return "";
  const at = target ? text.toLowerCase().indexOf(" " + target.toLowerCase() + ":") : -1;
  const lines = (at > 0 ? text.slice(0, at) + "\n" + text.slice(at + 1) : text).split(/\n+/).map((x) => x.trim()).filter(Boolean);
  return `<span class="lgp lgans"><span class="lgk">${logT("answer")}:</span>${lines.map((line) => {
    const q = /^([^\s#:]{1,32}#\d{3,12}):\s*(.+)$/u.exec(line);
    return q ? `<q class="lgq"><b>${esc(q[1])}</b>: ${esc(q[2])}</q>` : `<span>${esc(line)}</span>`;
  }).join("")}</span>`;
}
// "a 3-day mute + a permanent ban", as src/web-moderation-punish.js writes terms. Until December 28, 2026 it wrote two
// warnings of one decision both.
const logTerm = (text) => (text === "a warning + a warning" ? "a warning" : text).split(" + ").map((x) => {
  if (x === "a warning") return modTerm(0);
  const m = /^a (?:(\d+)-day|permanent) (mute|ban)$/.exec(x);
  return m ? modTermFor(m[1] ? +m[1] : -1, "", m[2]) : esc(x);
}).join(" + ");
// A game's player by slot: their name when the server found the game, their number when not.
const logSlot = (e, slot, names) => {
  const bt = names?.[slot] ?? e.match?.players?.[slot];
  return bt ? `<b>${esc(nameOfTag(bt))}</b>` : `<b>${logT("player", { n: Number.isInteger(slot) ? slot + 1 : "?" })}</b>`;
};
const nameOfTag = (bt) => String(bt).split("#")[0];
const logJson = (s) => {
  try {
    const d = JSON.parse(s);
    return d && typeof d === "object" && !Array.isArray(d) ? d : null;
  } catch {
    return null;
  }
};
// "22: text" of the lists that name a record by its number.
const logNumbered = (e, s) => {
  const m = /^(\d+): ([^]*)$/.exec(s);
  return m && logPlain(`#${m[1]}`) + logText("title", m[2]);
};
const logBalance = (key) => (e, s) => {
  const m = /^(\d+): ([^]*)$/.exec(s);
  return m && logPlain(`#${m[1]}`) + (m[2] ? logPart(key, esc(m[2])) : "");
};
const logMute = (e, s) => {
  const m = /^(-?\d+) minutes(?:: ([^]*))?$/.exec(s);
  if (!m) return null;
  const n = +m[1], known = MUTE_OPTS.find(([x]) => x === n);
  return (n > 0 ? logPart("term", known ? t("adm.dur." + known[1]) : logT("minutes", { n })) : "") + logText("reason", m[2]);
};
const logReport = (e, s) => {
  const m = /^#(\d+)(?: ([^]*))?$/.exec(s);
  return m && logPart("report", "#" + m[1]) + logAnswer(m[2], e.target);
};
const logGameBan = (e, s) => {
  const m = /^(site|lobby)(?: (\S+))?: ([^]*?)(?: until (\d{4}-\d\d-\d\dT[\d:.]+Z))?$/.exec(s);
  return m && (m[1] === "lobby" ? logPart("fromLobby", logT("bot", { n: esc((m[2] || "").replace(/^bot/, "")) })) : "")
    + (m[4] ? logPart("until", esc(fdateFull(Date.parse(m[4])))) : "") + logText("reason", m[3]);
};
const logRecount = (e, s) => {
  const m = /^(?:(\S+) -> (\S+), )?(\d+) matches, (\d+) W3Champions$/.exec(s);
  return m && (m[1] ? logPart("formula", `${mmrModelName(m[1])} → ${mmrModelName(m[2])}`) : "") + logPart("matches", `${m[3]}, ${logT("ofW3c", { n: m[4] })}`);
};
const logHostMap = (e, s) => {
  const m = /^([^]*) (empty|immediate)$/.exec(s);
  return m && logText("file", m[1]) + logPart("when", logT("mode." + m[2]));
};
const logReason = (e, s) => logText("reason", s), logTopic = (e, s) => logText("topic", s), logItem = (e, s) => logText("item", s);
const logTrello = (s) => { const m = /^(\d+): trello ([^]+)$/.exec(s); return m && { id: m[1], who: m[2] }; };
const LOG_READ = {
  mute: logMute, unmute: logMute, ban: logMute,
  "chat.delete": (e, s) => /^\d+$/.test(s) && logPart("message", "#" + s),
  "report.new": logReport, "report.work": logReport, "report.resolved": logReport, "report.rejected": logReport,
  "appeal.granted": logReport, "appeal.denied": logReport,
  // "#5, #6 w3c: a 3-day mute + a 1-day ban, muted": the reports, the platform, the terms.
  "punish.give": (e, s) => {
    const m = /^(#\d+(?:, #\d+)*) (\w+): (.*?)(, muted)?$/.exec(s);
    return m && logPart(m[1].includes(",") ? "reports" : "report", m[1]) + logPart("platform", logPlatform(m[2])) + logPart("punishment", logTerm(m[3]) + (m[4] ? ", " + logT("muted") : ""));
  },
  "punish.auto": (e, s) => {
    const m = /^(\w+): (.*?)(, muted)?$/.exec(s);
    return m && logPart("platform", logPlatform(m[1])) + logPart("punishment", logTerm(m[2]) + (m[3] ? ", " + logT("muted") : ""));
  },
  // Its number is the punishment's own, not a report's.
  "punish.cancel": (e, s) => {
    const m = /^#(\d+): (.*?)(?: \(appeal #(\d+)\))?$/.exec(s);
    return m && logPart("punishment", logTerm(m[2])) + (m[3] ? logPlain(logT("byAppeal", { n: m[3] })) : "");
  },
  "rules.save": (e, s) => {
    const m = /^(\w+): ru (\d+), en (\d+)$/.exec(s);
    return m && logPart("platform", logPlatform(m[1])) + logPart("lengths", `RU ${m[2]}, EN ${m[3]}`);
  },
  "history.import": (e, s) => { const m = /^(\d+) players$/.exec(s); return m && logPart("players", m[1]); },
  "game_ban.ban": logGameBan, "game_ban.unban": logGameBan,
  "forum.pin": logTopic, "forum.unpin": logTopic, "forum.lock": logTopic, "forum.unlock": logTopic, "forum.delete": logTopic,
  "forum.deltopic": logTopic, "forum.delpost": logTopic, "forum.edit": logTopic,
  "forum.move": (e, s) => { const m = /^([^]*) -> (\S+)$/.exec(s); return m && logText("topic", m[1]) + logText("toSection", m[2]); },
  "forum.sections": (e, s) => { const m = /^(\d+) categories, (\d+) sections$/.exec(s); return m && logPlain(logT("sections", { a: m[1], b: m[2] })); },
  "balance.group": (e, s) => { const m = /^(\d+): ([^]*)$/.exec(s); return m && logPlain("#" + m[1]) + logPart("group", m[2] ? esc(m[2]) : logT("noGroup")); },
  // Here the number is how many proposals the group has.
  "balance.group_rename": (e, s) => { const m = /^(\d+): ([^]*)$/.exec(s); return m && logText("group", m[2]) + logPart("proposals", m[1]); },
  "balance.days": (e, s) => {
    const m = /^(\d+): (no limit|closed|\d+)$/.exec(s);
    return m && logPlain("#" + m[1]) + logPart("voting", m[2] === "no limit" ? logT("noLimit") : m[2] === "closed" ? logT("closed") : logT("days", { n: m[2] }));
  },
  "balance.patch": logBalance("patch"), "balance.done_patch": logBalance("patch"),
  "devboard.delete": logNumbered, "tierlist.pin": logNumbered, "tierlist.unpin": logNumbered, "tierlist.delete": logNumbered, "build.delete": logNumbered,
  "tiercard.clear": (e, s) => logText("title", s),
  "store.create": logItem, "store.edit": logItem,
  "store.grant": (e, s) => {
    const m = /^([^]*) · (?:(\d+) days|permanent)$/.exec(s);
    return m && logText("item", m[1]) + logPart("term", m[2] ? logT("days", { n: m[2] }) : logT("forever"));
  },
  "store.revoke": (e, s) => { const m = /^([^]*?) · ([^]*)$/.exec(s); return m && logText("item", m[1]) + logText("reason", m[2]); },
  "changelog.file": (e, s) => {
    const m = /^(w3c|bnet|bot) ([^]*) (\d+)$/.exec(s);
    return m && logPart("platform", logPlatform(m[1])) + logPart("file", `${esc(m[2])}, ${logT("size", { n: (m[3] / 1048576).toFixed(1) })}`);
  },
  "changelog.file_delete": (e, s) => logPart("platform", logPlatform(s)),
  "changelog.discord_test": (e, s) => LOG_READ["changelog.discord"](e, s),
  "changelog.discord": (e, s) => /^https:\/\/(?:\w+\.)?discord\.com\/[\w/]+$/.test(s) && logPlain(`<a href="${esc(s)}" target="_blank" rel="noopener">${logT("post")}</a>`),
  "mmr.rebuild": logRecount, "mmr.model": logRecount,
  "match.annul": logReason, "match.restore": logReason,
  // One of the four results of a hosted game never came; the winner's final statistics and the same ones
  // from a player who lost prove it, and the missing one counts as a loss (migrations/0101).
  "match.corroborated_result": (e, s) => {
    const d = logJson(s);
    return d && Number.isInteger(d.winner_slot) && logPart("winner", logSlot(e, d.winner_slot))
      + logPart("noResult", `${logSlot(e, d.missing_slot)}, ${logT("countedLoss")}`)
      + (d.method === "matching_final_cards" ? logPart("proof", logT("cards", { p: logSlot(e, d.witness_slot) })) : "")
      + (Number.isInteger(d.received_ballots) ? logPart("ballots", logT("ofFour", { n: d.received_ballots })) : "");
  },
  // An admin's own decision on a game left without a result (migrations/0114).
  "match.manual_result": (e, s) => {
    const d = logJson(s), was = d && d.previous_state && typeof d.previous_state === "object" ? d.previous_state : {};
    const names = Array.isArray(was.players) ? Object.fromEntries(was.players.filter((p) => p && p.battletag).map((p) => [p.slot, p.battletag])) : null;
    return d && Number.isInteger(d.winner_slot) && logPart("winner", logSlot(e, d.winner_slot, names)) + logText("reason", typeof d.reason === "string" ? d.reason : "")
      + (LOG_COPY["was." + was.status] ? logPart("previous", logT("was." + was.status)) : "");
  },
  "season.started": (e, s) => s.startsWith("Both pools reset to 1500 MMR") && logPlain(logT("seasonReset")),
  "ranked_maps": (e, s) => {
    const kinds = { mmr: 1, legacy: 1, list: 1 };
    return logPart("maps", esc(s).replace(/\[(\w+)\] ?/g, (m, k) => kinds[k] ? `(${t("adm.ranked." + k)}) ` : m));
  },
  "host_bot.apply": logHostMap, "host_bot.rollback": logHostMap, "host_bot.cancel": () => "",
  "name.style": (e, s) => {
    const own = / ?"([^"]*)"$/.exec(s), look = (own ? s.slice(0, own.index) : s).split(" ").filter(Boolean).map((x) => {
      if (/^#[0-9a-f]{6}$/.test(x)) return `<i class="lgc" style="background:${x}"></i>${x}`;
      const k = ["chat.fx.e." + x, "chat.tag." + x].find((y) => /^[a-z]+$/.test(x) && t(y) !== y);
      return k ? t(k) : esc(x);
    });
    return (look.length ? logPart("look", look.join(", ")) : "") + (own ? logText("label", own[1]) : "");
  },
};
// The details as HTML: read in words; an object nobody reads by its names and values; else as recorded.
function logDetails(e) {
  const s = String(e.details || "");
  if (!s) return "";
  const trello = /^balance\./.test(e.action) && !e.by && logTrello(s);
  if (trello) return logPlain("#" + trello.id) + logPlain(logT("viaTrello"));
  let html = null;
  try {
    html = Object.hasOwn(LOG_READ, e.action) ? LOG_READ[e.action](e, s) : null;
  } catch {
  }
  if (typeof html === "string") return html;
  const d = logJson(s);
  if (d) return Object.entries(d).filter(([, v]) => v !== null && typeof v !== "object").map(([k, v]) => logPlain(`${esc(k.replaceAll("_", " "))}: ${esc(String(v))}`)).join("");
  return logPlain(esc(adDetails(e)));
}
// Who did it: a player, the site itself, or a member of the Trello board.
const logWho = (e) => {
  if (e.by) return adWho(e.by);
  const trello = /^balance\./.test(e.action) && logTrello(String(e.details || ""));
  return `<span class="lgsys">${trello ? "Trello: " + esc(trello.who) : logT("system")}</span>`;
};
// A logged game action names a match, a tournament's its tournament, a store item's edit the
// item (its title is in the details), a Trello one the board, a changelog's the map version,
// the auto-moderation's switch the platform, the rules' edit the rules page, the season's prizes and
// the lists nothing, every other action (a report's too: the player reported) a player.
const adTarget = (e) => {
  const x = String(e.target || ""), a = e.action;
  if (!x || /^(streamers|season\.prizes|ranked_maps|mmr\.model)$/.test(a)) return "";
  if (a.startsWith("match.")) return `<a href="${href("match", x)}" title="${esc(x)}">#${esc(e.match?.number ?? x.slice(0, 8))}</a>`;
  if (a.startsWith("tour.")) return e.tour ? `<a href="/tournament/${encodeURIComponent(e.tour.id)}">${esc(e.tour.title || "#" + e.tour.id)}</a>` : /^\d+$/.test(x) ? `<b>#${x}</b>` : "";
  if (/^store\.(create|edit)$/.test(a)) return `<a href="/admin/store">→</a>`;
  if (a === "rules.save") return `<a href="/moderation">→</a>`;
  if (a === "history.import") return `<a href="/admin/moderation/history">→</a>`;
  if (a === "news.delete") return `<b>#${esc(x)}</b>`;
  if (a.startsWith("host_bot.")) return `<b>${logT("bot", { n: esc(x.replace(/^bot/, "")) })}</b>`;
  // A name with no number is no player's page: a version, a board, a platform, an unknown action's own.
  return /^(balance\.trello|changelog\.|punish\.auto_o|season\.)/.test(a) || !/#\d+$/.test(x) ? `<b>${esc(x)}</b>` : adWho(x);
};
const logAct = (e) => `<b class="mgact a-${esc(e.action.split(".")[0])}">${esc(adActLabel(e.action))}</b>`;
const logFeed = (list) => list.length ? `<ul class="mgfeed">${list.map((e) => `<li><span>${logWho(e)} ${logAct(e)} ${adTarget(e)}</span><span class="lgd small"><span class="lgt">${adTime(e.at)}</span>${logDetails(e)}</span></li>`).join("")}</ul>`
  : `<p class="muted">${t("adm.logEmpty")}</p>`;
const logTable = (list) => list.length ? `<div class="tablewrap"><table class="mgt lgtable"><thead><tr><th>${t("adm.when")}</th><th>${t("adm.who")}</th><th>${t("adm.action")}</th><th>${t("adm.target")}</th><th>${t("adm.details")}</th></tr></thead><tbody>${list.map((e) =>
  `<tr><td class="nowrap small">${adTime(e.at)}</td><td>${logWho(e)}</td><td>${logAct(e)}</td><td>${adTarget(e)}</td><td class="small mgwrap"><div class="lgd">${logDetails(e)}</div></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">${t("adm.logEmpty")}</div>`;
