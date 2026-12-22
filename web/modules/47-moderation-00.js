// The Moderation page (/moderation, /moderation/w3c, /moderation/bnet, /moderation/report,
// /moderation/report/<battletag>, /moderation/report/game/<game>): the rules of each platform (W3Champions, Battle.net), which everyone reads, and reports, which a signed-in player files on another player and
// then follows. The staff handle the reports and the admins write the rules in the admin panel
// (/admin/moderation, web/modules/47-moderation-01.js).
const MOD_PLATFORMS = ["w3c", "bnet"], MOD_PLATFORM_NAME = { w3c: "W3Champions", bnet: "Battle.net" };
// The platform last looked at is kept for the visitor; W3Champions until one is chosen.
// opened: the reports opened in the queue, by id; they stay open while it is drawn again.
const MOD = { opened: new Set(), queue: { status: "new", platform: "", q: "", page: 1 }, platform: MOD_PLATFORMS.includes(store.get("modpf")) ? store.get("modpf") : "w3c" };
// The section's phrases, Russian and English; the other languages take the English one through the
// catalogue where it holds it. The section's own name is the menu's (nav.moderation, below).
const MOD_COPY = {
  eyebrow: ["Правила и репорты", "Rules and reports"],
  rules: ["Правила", "Rules"],
  reports: ["Репорты", "Reports"],
  report: ["Пожаловаться", "Report"],
  gameReport: ["Репорт", "Report"],
  gameReportTip: ["Пожаловаться на игрока из этой игры", "Report a player of this game"],
  fromGame: ["Репорт по игре {g}: выберите игрока из неё.", "A report from game {g}: choose a player of it."],
  choosePlayer: ["Выберите игрока", "Choose the player"],
  toQueue: ["Очередь репортов", "Reports queue"],
  rulesNone: ["Правила для этой платформы пока не опубликованы.", "The rules for this platform have not been published yet."],
  platform: ["Платформа", "Platform"],
  choose: ["Выберите платформу", "Choose the platform"],
  rulesUpdated: ["Обновлено {d}", "Updated {d}"],
  rulesEdit: ["Редактировать правила", "Edit the rules"],
  needLogin: ["Войдите через Battle.net, чтобы отправить репорт и следить за своими репортами.", "Sign in with Battle.net to file a report and follow your reports."],
  formTitle: ["Пожаловаться на игрока", "Report a player"],
  formLead: ["Опишите, что произошло. Репорт рассматривает команда сайта. Если его решат против игрока, он увидит текст репорта и сможет подать апелляцию, но не узнает, кто его отправил.", "Describe what happened. The site's staff consider a report. If it is resolved against the player, they see its text and may appeal, but are not told who filed it."],
  player: ["Игрок", "Player"],
  playerPh: ["BattleTag, например Name#1234", "BattleTag, for example Name#1234"],
  reason: ["Причина", "Reason"],
  reasons: ["Нарушения: можно отметить несколько", "Offences: tick one or more"],
  match: ["Игра (необязательно)", "Game (optional)"],
  matchPh: ["Ссылка на страницу своей игры: платформа возьмётся из неё", "A link to the page of a game of yours: the platform is taken from it"],
  notInGame: ["Вы не играли в этой игре: пожаловаться по игре может только её участник.", "You did not play in this game: only a player of a game can report from it."],
  text: ["Что произошло", "What happened"],
  textPh: ["Когда и что именно сделал игрок: от 10 знаков", "When and what exactly the player did: 10 characters or more"],
  limit: ["Не больше {n} репортов в сутки и один открытый репорт на игрока.", "No more than {n} reports a day and one open report on a player."],
  send: ["Отправить репорт", "Send the report"],
  sent: ["Репорт отправлен. Статус появится в списке ниже.", "The report is sent. Its status will show in the list below."],
  mine: ["Мои репорты", "My reports"],
  mineNone: ["Вы ещё не отправляли репортов.", "You have not filed any reports yet."],
  overturned: ["Решение отменено по апелляции игрока.", "The decision was overturned on the player's appeal."],
  against: ["Репорты на меня", "Reports on me"],
  againstLead: ["Репорты, которые команда сайта решила против вас. По каждому можно один раз подать апелляцию: её рассмотрит другой модератор, не тот, кто решил репорт.", "Reports the site's staff resolved against you. Each can be appealed once: another moderator than the one who decided the report will answer."],
  appeal: ["Апелляция", "Appeal"],
  appealPh: ["Почему решение неверное: от 10 знаков", "Why the decision is wrong: 10 characters or more"],
  appealOnce: ["Апелляция подаётся один раз.", "An appeal is sent once."],
  appealSend: ["Подать апелляцию", "Send the appeal"],
  appealAnswer: ["Ответ на апелляцию", "The answer to the appeal"],
  appealAnswerPh: ["Ответ игроку на апелляцию: он его увидит", "An answer to the player's appeal: they will see it"],
  appealGrant: ["Удовлетворить апелляцию", "Grant the appeal"],
  appealDeny: ["Отклонить апелляцию", "Deny the appeal"],
  appealOther: ["Апелляцию рассматривает другой модератор: не тот, кто решил этот репорт или подал его.", "Another moderator answers this appeal: not the one who decided this report or filed it."],
  appealWaits: ["Пока апелляция не рассмотрена, статус репорта не меняется.", "Until the appeal is answered the report's status stays."],
  "a.open": ["На рассмотрении", "Waiting"],
  "a.granted": ["Удовлетворена", "Granted"],
  "a.denied": ["Отклонена", "Denied"],
  "s.appeal": ["Апелляции", "Appeals"],
  past: ["История наказаний", "Punishment history"],
  pastLeadBnet: ["Только Battle.net: наказания, выданные на сайте по репортам, и репорты, по которым они выданы. Под Battle.net-репортом в очереди видно, наказывали ли игрока раньше.", "Battle.net only: the punishments given on the site on reports, and the reports they were given on. Under a Battle.net report in the queue the moderator sees whether the player was punished before."],
  pastWasBnet: ["Наказаний на Battle.net: {n}", "Battle.net punishments: {n}"],
  pastLead: ["Только W3Champions. Игроки, получившие бан или мут от модераторов в Discord-канале #w3c-reports до раздела «Модерация» на сайте, и наказания W3Champions, выданные на сайте с тех пор: наказания и репорты на них. Строка модератора «Report Ник#…» тоже считается наказанием. Под W3C-репортом в очереди видно, наказывали ли игрока раньше.", "W3Champions only. The players banned or muted by the moderators in the #w3c-reports Discord channel before the site's Moderation section, and the W3Champions punishments given on the site since: the punishments and the reports on them. A moderator's «Report Name#…» line counts as a punishment too. Under a W3C report in the queue the moderator sees whether the player was punished before."],
  pastImport: ["Загрузить историю из файла", "Bring the history in from a file"],
  pastImportHint: ["Файл w3c-reports-players.json из папки .local/discord на компьютере владельца. Новая загрузка заменяет прежнюю.", "The file w3c-reports-players.json from the .local/discord folder on the owner's computer. A new file replaces the one before."],
  pastImportGo: ["Загрузить", "Bring in"],
  pastChoose: ["Сначала выберите файл.", "Choose the file first."],
  pastProgress: ["Загружено {n} из {all}", "{n} of {all} brought in"],
  pastDone: ["История загружена: игроков {n}.", "The history is in: {n} players."],
  pastSkipped: ["Пропущено записей с ником не по форме: {n}.", "Left out for a name that is not a BattleTag: {n}."],
  pastLoaded: ["Загружено: игроков {n}, из них наказанных {p} ({who}, {d}).", "Brought in: {n} players, {p} of them punished ({who}, {d})."],
  pastNothing: ["История ещё не загружена.", "No history has been brought in yet."],
  pastNone: ["Такого игрока в истории нет.", "There is no such player in the history."],
  pastPunished: ["Наказаний: {n}", "Punishments: {n}"],
  pastReports: ["Репортов: {n}, от {k} игроков", "Reports: {n}, from {k} players"],
  pastPassed: ["отметок модераторов: {n}", "moderators' notes: {n}"],
  pastReasons: ["Что писали", "What was written"],
  pastMessages: ["Сообщения из Discord ({n})", "Messages from Discord ({n})"],
  pastFiles: ["Файлы", "Files"],
  pastAnswer: ["В ответ на репорт:", "In answer to the report:"],
  pastBefore: ["Раньше", "Before"],
  pastWasN: ["Наказаний в W3C: {n}", "W3C punishments: {n}"],
  pastPunishedOne: ["Наказан", "Punished"],
  pastDiscord: ["в Discord репортов: {n} от {k} игроков", "reports in Discord: {n} from {k} players"],
  pastSite: ["на сайте репортов: {n}, решено {r}", "reports on the site: {n}, resolved {r}"],
  pastMore: ["подробнее", "more"],
  answer: ["Ответ команды", "The staff's answer"],
  game: ["Игра", "Game"],
  noGame: ["без игры", "no game"],
  reportedOn: ["пожаловался на", "reported"],
  appealPill: ["Апелляция", "Appeal"],
  cardOpen: ["Открыть", "Open"],
  cardClose: ["Свернуть", "Close"],
  // A reason by the rules' section (§): each a tag of its own colour (web/styles/moderation.css).
  "r.manipulation": ["§2 Манипуляция", "§2 Manipulation"],
  "r.teaming": ["§3 Тиминг, снайпинг", "§3 Preteaming, sniping"],
  "r.remake": ["§4 Отказ от ремейка", "§4 Remaking"],
  "r.leave": ["§5 Лив, AFK", "§5 Leaving, AFK"],
  "r.insult": ["§6 Токсичность, оскорбления", "§6 Toxicity, insults"],
  "r.smurf": ["§7 Смурф, обход бана", "§7 Smurfing, ban evasion"],
  "r.pause": ["§8 Паузы", "§8 Pausing"],
  "r.cheat": ["Читы, баги", "Cheats, bugs"],
  "r.other": ["Другое", "Other"],
  "s.new": ["Новый", "New"],
  "s.work": ["В работе", "In work"],
  "s.resolved": ["Решён", "Resolved"],
  "s.rejected": ["Отклонён", "Rejected"],
  "s.all": ["Все", "All"],
  queueNone: ["Репортов с таким статусом нет.", "There are no reports with this status."],
  search: ["Игрок, автор или текст", "Player, author or text"],
  from: ["от {who}", "from {who}"],
  on: ["на {who}", "on {who}"],
  reportOn: ["Репорт на игрока", "Report on"],
  yourText: ["Что вы написали", "What you wrote"],
  handled: ["{who}, {d}", "{who}, {d}"],
  answerPh: ["Решение по репорту: его увидят автор репорта и, если репорт решён, игрок, на которого он подан", "The decision on the report: its author sees it, and so does the reported player once it is resolved"],
  take: ["Взять в работу", "Take in work"],
  resolve: ["Решён", "Resolved"],
  reject: ["Отклонить", "Reject"],
  reopen: ["Вернуть в новые", "Back to new"],
  saveAnswer: ["Сохранить ответ", "Save the answer"],
  punish: ["Мут или бан", "Mute or ban"],
  saved: ["Сохранено", "Saved"],
  rulesHint: ["Разметка как в Discord: ## заголовок, * пункт списка, **жирный**, > цитата, ссылки https://. Игроки видят текст своего языка; если его нет, показывается другой.", "Markup as in Discord: ## heading, * list item, **bold**, > quote, https:// links. Players see the text of their language; without one, the other is shown."],
  rulesRu: ["Правила на русском", "The rules in Russian"],
  rulesEn: ["Правила на английском", "The rules in English"],
  preview: ["Предпросмотр", "Preview"],
  rulesBy: ["Последняя правка: {who}, {d}", "Last edited by {who}, {d}"],
  rulesAdmins: ["Правила пишут админы.", "The rules are written by the admins."],
  saveFor: ["Сохранить правила {p}", "Save the {p} rules"],
  bellNew: ["{who} отправил репорт на {p}", "{who} filed a report on {p}"],
  bellResolved: ["Ваш репорт на {p} рассмотрен: решён", "Your report on {p} is decided: resolved"],
  bellAgainst: ["Репорт на вас рассмотрен: {r}. Можно подать апелляцию", "A report on you was resolved: {r}. You can appeal"],
  bellAppealNew: ["{who} подал апелляцию на репорт #{n}", "{who} appealed report #{n}"],
  bellAppealGranted: ["Ваша апелляция по репорту #{n} удовлетворена", "Your appeal on report #{n} is granted"],
  bellAppealDenied: ["Ваша апелляция по репорту #{n} отклонена", "Your appeal on report #{n} is denied"],
  bellRejected: ["Ваш репорт на {p} рассмотрен: отклонён", "Your report on {p} is decided: rejected"],
  "e.not_signed_in": ["Войдите через Battle.net.", "Sign in with Battle.net."],
  "e.muted": ["Пока действует мут, это недоступно.", "This is not available while you are muted."],
  "e.forbidden": ["Недостаточно прав.", "You do not have the rights for this."],
  "e.bad_battletag": ["Укажите BattleTag целиком, с номером: Name#1234.", "Give the whole BattleTag, with its number: Name#1234."],
  "e.user_not_found": ["Такого игрока нет ни на сайте, ни в рейтинге.", "There is no such player on the site or in the ladder."],
  "e.self": ["На себя пожаловаться нельзя.", "You cannot report yourself."],
  "e.bad_text": ["Опишите, что произошло: от 10 до 2000 знаков.", "Describe what happened: 10 to 2000 characters."],
  "e.bad_reason": ["Выберите причину.", "Choose a reason."],
  "e.bad_platform": ["Выберите платформу: W3Champions или Battle.net.", "Choose the platform: W3Champions or Battle.net."],
  "e.invalid_match_id": ["Не похоже на номер игры или ссылку на неё.", "This does not look like a game's number or a link to one."],
  "e.match_not_found": ["Такой игры нет.", "There is no such game."],
  "e.not_in_game": ["Пожаловаться по игре может только тот, кто в ней играл. Уберите игру или укажите свою.", "Only a player of a game can report from it. Remove the game or name one of yours."],
  "e.target_not_in_game": ["Этот игрок не играл в указанной игре.", "This player did not play in the game named."],
  "e.report_open": ["Ваш репорт на этого игрока ещё рассматривается.", "Your report on this player is still being considered."],
  "e.rate_limited": ["На сегодня репортов достаточно. Попробуйте завтра.", "That is enough reports for today. Try again tomorrow."],
  "e.bad_answer": ["Ответ слишком длинный: до 500 знаков.", "The answer is too long: up to 500 characters."],
  "e.bad_rules": ["Текст слишком длинный: до 20 000 знаков на язык.", "The text is too long: up to 20,000 characters a language."],
  "e.rules_changed": ["Правила уже изменил кто-то другой. Обновите страницу.", "Someone else has changed the rules. Reload the page."],
  "e.report_changed": ["Репорт уже изменил кто-то другой. Список обновлён.", "Someone else has changed the report. The list is read again."],
  "e.appeal_exists": ["Апелляция по этому репорту уже подана.", "This report has been appealed already."],
  "e.appeal_open": ["По репорту ждёт апелляция: сначала её должен рассмотреть другой модератор.", "An appeal on this report waits: another moderator answers it first."],
  "e.no_appeal": ["Апелляция уже рассмотрена или её нет.", "The appeal has been answered already, or there is none."],
  "e.same_moderator": ["Апелляцию рассматривает другой модератор, не тот, кто решил репорт.", "An appeal is answered by another moderator than the one who decided the report."],
  "e.own_report": ["Апелляцию по своему репорту рассматривает другой модератор.", "An appeal on a report of your own is answered by another moderator."],
  "e.bad_history": ["Файл не подходит: нужен w3c-reports-players.json.", "The file does not fit: w3c-reports-players.json is needed."],
  "e.report_not_found": ["Такого репорта нет.", "There is no such report."],
  "e.already_punished": ["По этому репорту наказание уже выдано.", "A punishment has been given on this report already."],
  "e.punished": ["По репорту выдано наказание: сначала отмените его.", "A punishment was given on this report: take it back first."],
  "e.already_cancelled": ["Наказание уже отменено.", "The punishment has been taken back already."],
  "e.bad_term": ["Такого срока для этой платформы нет: на W3Battle не больше 7 дней.", "There is no such term on this platform: W3Battle allows 7 days at most."],
  "e.forbidden": ["Это может только администратор.", "Only an admin may do this."],
  punRec: ["Рекомендация", "Recommended"],
  punNth: ["нарушение №{n}", "offence no. {n}"],
  punBefore: ["раньше", "before"],
  punTerm: ["Срок наказания", "The term"],
  punKind: ["Мут или бан", "Mute or ban"],
  punGive: ["Наказать", "Punish"],
  w3cProfile: ["Профиль на W3Champions", "W3Champions profile"],
  pastShown: ["и ещё {n}", "and {n} more"],
  punW3c: ["Выдаётся на W3Champions, сайт только записывает.", "Given on W3Champions; the site records it."],
  punBnet: ["Мут на сайте: чат, форум, турниры. Играть не запрещает.", "A site mute: chat, forum, tournaments. It does not stop them playing."],
  punNoAccount: ["У игрока нет аккаунта на сайте: наказание только записывается.", "The player has no account on the site: the punishment is only recorded."],
  secProof: ["Доказательства", "Evidence"],
  secPast: ["История игрока", "The player's past"],
  secDecision: ["Решение", "Decision"],
  noProof: ["Ни игры, ни реплея не приложено.", "Neither a game nor a replay is attached."],
  punScale: ["Шкала наказаний", "The scale of punishments"],
  tabCount: ["Новых жалоб: {n}, апелляций: {a}", "New reports: {n}, appeals: {a}"],
  tpl: ["Шаблон", "Template"],
  tplRule: ["Нарушение правила", "Rule broken"],
  "tpl.noproof": ["Нет доказательств", "No evidence"],
  "tpl.none": ["Нарушения нет", "No breach"],
  ruleReport: ["Пожаловаться", "Report"],
  stats: ["Статистика", "Statistics"],
  statDays: ["{n} дней", "{n} days"],
  statAll: ["Всё время", "All time"],
  statWho: ["Модератор", "Moderator"],
  statResolved: ["Решено", "Resolved"],
  statRejected: ["Отклонено", "Rejected"],
  statGiven: ["Наказаний", "Punishments"],
  statCancelled: ["отменено {n}", "{n} taken back"],
  statJudged: ["Апелляций рассмотрено", "Appeals answered"],
  statOverturned: ["Решений отменено апелляцией", "Decisions overturned"],
  statWait: ["Среднее время до решения", "Average time to decide"],
  statSum: ["Подано жалоб за период: {f}. Ждут решения сейчас: {w}, апелляций: {a}. Среднее время до решения: {t}.", "Reports filed in the period: {f}. Waiting now: {w}, appeals: {a}. Average time to decide: {t}."],
  statNone: ["За этот период решений нет.", "No decisions in this period."],
  statLead: ["Время до решения — от подачи жалобы до решения по ней. «Решений отменено апелляцией» — жалобы этого модератора, где другой модератор удовлетворил апелляцию.", "The time to decide runs from the report's filing to the decision. «Decisions overturned»: this moderator's reports where another one granted the appeal."],
  min: ["мин", "min"],
  hrs: ["ч", "h"],
  dys: ["дн", "d"],
  punAlso: ["Закрыть этим же наказанием другие жалобы на игрока (один случай — одно нарушение)", "Close the player's other reports with the same punishment (one case, one offence)"],
  punSameGame: ["та же игра", "the same game"],
  punSameDay: ["в тот же день", "the same day"],
  punMutedNow: ["Сейчас у игрока мут на сайте до {d}", "The player is muted on the site until {d}"],
  punMutedNowEver: ["Сейчас у игрока мут на сайте навсегда", "The player is muted on the site for good"],
  punGiven: ["Наказание", "Punishment"],
  punTakenBack: ["снято", "taken back"],
  filedBy: ["Репорт подал: {who}", "Filed by {who}"],
  punAuto: ["автомодерация", "auto-moderation"],
  punMuted: ["мут до {d}", "muted until {d}"],
  punCancel: ["Отменить", "Take back"],
  punCancelAsk: ["Отменить наказание? Мут, который оно выдало, снимется.", "Take the punishment back? The mute it gave is lifted."],
  punCancelled: ["отменено ({who}, {d})", "taken back ({who}, {d})"],
  autoTitle: ["Автомодерация W3Battle", "W3Battle auto-moderation"],
  autoHint: ["если на игрока за 7 дней пожаловались 3 разных игрока из 2 разных игр, сайт сам наказывает по шкале (не больше 7 дней). Команду сайта не трогает, апелляция остаётся.", "when 3 different players from 2 different games report a player within 7 days, the site punishes by the scale itself (7 days at most). Never the staff; the appeal stays."],
  autoOn: ["Автомодерация W3Battle включена.", "The W3Battle auto-moderation is on."],
  autoTurnedOn: ["Автомодерация W3Battle включена.", "The W3Battle auto-moderation is on."],
  autoTurnedOff: ["Автомодерация W3Battle выключена.", "The W3Battle auto-moderation is off."],
  replay: ["Реплей", "Replay"],
  replayLink: ["Ссылка на реплей W3Champions (необязательно)", "A link to the W3Champions replay (optional)"],
  replayFile: ["Реплей игры, файл .w3g (обязательно)", "The game's replay, a .w3g file (required)"],
  pickFile: ["Выбрать файл", "Choose file"],
  noFile: ["Файл не выбран", "No file chosen"],
  replayFileTip: ["Папка Replays в документах Warcraft III, до 16 МБ", "The Replays folder in your Warcraft III documents, up to 16 MB"],
  replayGone: ["файл удалён через 3 месяца после решения", "the file was removed three months after the decision"],
  sending: ["Отправляем…", "Sending…"],
  punLocked: ["Изменить может {r} или выше", "{r} or higher may change it"],
  "e.higher_rank": ["Это наказание выдал старший по рангу: изменить его может он или выше.", "A higher rank gave this punishment: they or higher may change it."],
  modOn: ["Модерирует", "Moderates"],
  modBoth: ["Обе платформы", "Both platforms"],
  modOnly: ["Вы модерируете только {p}.", "You moderate {p} only."],
  modOnSet: ["{n} модерирует: {p}", "{n} moderates: {p}"],
  "e.other_platform": ["Это другая платформа: вы её не модерируете.", "That is another platform: you do not moderate it."],
  more: ["+ Ещё игрок", "+ Another player"],
  moreTip: ["Нарушили двое из этой же игры? Добавьте второго: на каждого будет свой репорт, игра и реплей общие.", "Two players of the same game? Add the other: each gets a report of its own, the game and the replay are shared."],
  moreTitle: ["Игрок {n}", "Player {n}"],
  moreRemove: ["Убрать", "Remove"],
  sentMany: ["Отправлено репортов: {n}. Статус появится в списке ниже.", "{n} reports sent. Their status will show in the list below."],
  "e.same_player_twice": ["Один и тот же игрок указан дважды.", "The same player is given twice."],
  uploading: ["Загружаю реплей…", "Uploading the replay…"],
  chat: ["Чат реплея", "The replay's chat"],
  chatW3c: ["Загрузить с W3Champions", "Load from W3Champions"],
  gameShow: ["Показать игру", "Show the game"],
  gameHide: ["Скрыть игру", "Hide the game"],
  gameMissing: ["Игра не найдена в истории.", "The game is not in the history."],
  gameOpen: ["Страница игры", "The game's page"],
  chatShow: ["Чат реплея ({n})", "The replay's chat ({n})"],
  chatNone: ["в чате нет сообщений", "no messages in the chat"],
  chatEvery: ["Все сообщения ({n})", "All messages ({n})"],
  chatOnly: ["Только {p} ({n})", "Only {p} ({n})"],
  chatNoTarget: ["Игрока {p} в реплее нет: проверьте, тот ли это реплей.", "{p} is not in this replay: check it is the right one."],
  chatAll: ["Все", "All"],
  chatGameTime: ["Время игры", "Game time"],
  chatRealTime: ["Реальное время", "Real time"],
  chatLeft: ["вышел из игры", "left the game"],
  "leave.lost": ["проиграл", "lost"],
  "leave.won": ["победил", "won"],
  "leave.draw": ["ничья", "draw"],
  "leave.left": ["вышел", "left"],
  "leave.disconnected": ["отключился", "disconnected"],
  "leave.observer": ["наблюдатель", "observer"],
  replayGet: ["Скачать реплей", "Download the replay"],
  chatAllies: ["Союзники", "Allies"],
  chatObs: ["Наблюдатели", "Observers"],
  chatHidden: ["не всем: союзникам или лично", "not to all: allies or a whisper"],
  chatTo: ["лично {p}", "to {p}"],
  chatCut: ["Чат очень длинный: показано его начало.", "The chat is very long: its beginning is shown."],
  "e.replay_required": ["Для игры на Battle.net приложите реплей (.w3g).", "A Battle.net game needs its replay (.w3g)."],
  "e.replay_not_found": ["Реплея нет: W3Champions его не отдаёт (бывает в первые часы после игры) или игра не найдена.", "No replay: W3Champions does not give it (it may take a few hours after the game) or the game is not found."],
  "e.replay_bad": ["Реплей повреждён или не читается.", "The replay is damaged or cannot be read."],
  "e.bad_replay_link": ["Нужна ссылка https на w3champions.com.", "A https link to w3champions.com is needed."],
  "e.replay_type": ["Это не реплей Warcraft III (.w3g).", "This is not a Warcraft III replay (.w3g)."],
  "e.replay_too_large": ["Реплей больше 16 МБ.", "The replay is over 16 MB."],
  "e.replay_exists": ["Реплей к этому репорту уже загружен.", "A replay has been uploaded for this report already."],
  "e.report_decided": ["Репорт уже рассмотрен.", "The report has been decided already."],
  "e.other": ["Не получилось. Попробуйте ещё раз.", "It did not work. Try again."],
};
function modT(key, vars) {
  const c = MOD_COPY[key], s = c ? uiText(c[0], c[1]) : key;
  return vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : "") : s;
}
// The menu's entry and the admin panel's tab in every language; what the log calls the staff's actions here.
const MOD_NAV = { ru: "Модерация", en: "Moderation", uk: "Модерація", de: "Moderation", fr: "Modération", pl: "Moderacja", "pt-BR": "Moderação", sr: "Модерација", ko: "규칙 및 신고", zh: "规则与举报" };
const MOD_ACTS = { history_import: ["загрузил историю игроков", "brought in the players' history"], appeal_granted: ["удовлетворил апелляцию", "granted an appeal"], appeal_denied: ["отклонил апелляцию", "denied an appeal"], report_work: ["взял репорт в работу", "took a report in work"], report_resolved: ["решил репорт", "resolved a report"], report_rejected: ["отклонил репорт", "rejected a report"], report_new: ["вернул репорт в новые", "moved a report back to new"], rules_save: ["изменил правила", "edited the rules"], punish_give: ["наказал по репорту", "punished on a report"], punish_cancel: ["отменил наказание", "took a punishment back"], punish_auto: ["наказала по автомодерации", "punished by auto-moderation"], punish_auto_on: ["включил автомодерацию", "turned the auto-moderation on"], punish_auto_off: ["выключил автомодерацию", "turned the auto-moderation off"] };
for (const [locale, dictionary] of Object.entries(window.I18N)) {
  const label = MOD_NAV[locale] || MOD_NAV.en;
  dictionary.nav = { ...dictionary.nav, moderation: label };
  dictionary.adm = { ...dictionary.adm, tabs: { ...dictionary.adm?.tabs, moderation: label },
    act: { ...dictionary.adm?.act, ...Object.fromEntries(Object.entries(MOD_ACTS).map(([k, v]) => [k, v[locale === "ru" ? 0 : 1]])) } };
}
const MOD_REASONS = ["manipulation", "teaming", "remake", "leave", "insult", "smurf", "pause", "cheat", "other"], MOD_STATUSES = ["new", "work", "resolved", "rejected"];
const MODERR = (e) => MOD_COPY["e." + (e && e.message)] ? modT("e." + e.message) : modT("e.other");
const modIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="M12 8v5M12 16h.01"/></svg>';
const modPlatform = (p) => `<span class="pill modpf mp-${esc(p)}">${MOD_PLATFORM_NAME[p] || esc(p)}</span>`;
// The platforms' switch, the one shown pressed; `all` adds "All" in front (the staff's queue).
const modPlatformSwitch = (on, all) => `<div class="filters seg modpfs" role="group" aria-label="${esc(modT("platform"))}">${[...(all ? [""] : []), ...MOD_PLATFORMS].map((p) => `<button type="button" data-platform="${p}" aria-pressed="${on === p}">${p ? MOD_PLATFORM_NAME[p] : modT("s.all")}</button>`).join("")}</div>`;
const modReason = (k) => `<span class="pill modrs mr-${esc(k)}">${modT("r." + k)}</span>`;
// Every offence a report names: one, or several (toxicity and leaving, say).
const modReasons = (r) => (r.reasons && r.reasons.length ? r.reasons : [r.reason]).map(modReason).join("");
// The form's offences: tick one or several; `asked` comes ticked.
const modReasonPick = (asked, name) => `<fieldset class="modreasons" data-reasons><legend>${modT("reasons")}</legend>${MOD_REASONS.map((k) => `<label class="modrpick"><input type="checkbox" name="${name}" value="${k}"${k === asked ? " checked" : ""}><span class="pill modrs mr-${k}">${modT("r." + k)}</span></label>`).join("")}</fieldset>`;
const modPicked = (box) => [...box.querySelectorAll("[data-reasons] input:checked")].map((x) => x.value);
const modStatus = (s) => `<span class="pill modst ms-${esc(s)}">${modT("s." + s)}</span>`;
const modDay = (ms) => `<span title="${esc(fdateFull(ms))}">${fdate(ms)}</span>`;
// The player's page on W3Champions, where a W3Champions punishment is given (asked by ERS, 2026-12-04).
const modW3c = (bt, cls = "modw3c") => `<a class="${cls}" href="https://w3champions.com/player/${encodeURIComponent(bt)}" target="_blank" rel="noopener noreferrer" title="${esc(modT("w3cProfile"))}">${cls === "modw3c" ? "W3C" : esc(modT("w3cProfile"))} ↗</a>`;
const modPlayer = (bt) => `<a href="${href("player", bt)}" class="fwho">${playerLabel(bt)}</a><span class="muted small">${esc(tagNum(bt))}</span>`;
async function MODAPI(pathq, body) {
  const r = await fetch("/moderation/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const err = new Error(j && j.error || "other");
    throw err.status = r.status, err;
  }
  return j;
}
// The button in a row of the player's own games (the profile): the report form opens with the game,
// its platform and its other players to choose from.
const MOD_FLAG = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 17V3.5M5 4h9.5l-2 3 2 3H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const modGameReport = (m) => `<a class="rpbtn hmreport" href="${href("moderation", "report", "game", m.id)}" title="${esc(modT("gameReportTip"))}" aria-label="${esc(modT("gameReportTip"))}">${MOD_FLAG}<span>${modT("gameReport")}</span></a>`;
// The rules in the visitor's language: Russian for Russian, English for every other; the other one when that is empty.
const modRulesText = (rules) => lang === "ru" ? rules.ru || rules.en : rules.en || rules.ru;
// A report as its author sees it.
// The player reported first and large with the status beside it, then the report's details in one quiet line,
// what the author wrote and the staff's answer each under its own heading; a stripe in the status' colour.
// A report's punishment as a pill: the term, mute or ban; struck through once taken back.
const modTermPill = (r) => r.punishment ? `<span class="pill modterm${r.punishment.cancelled ? " off" : ""}"${r.punishment.cancelled ? ` title="${esc(modT("punTakenBack"))}"` : ""}>${modGivenTerm(r.punishment, r.reason)}</span>` : "";
function modOwnCard(r) {
  return `<article class="modcard modown mst-${esc(r.status)}">
    <div class="modown-top"><div class="modown-who"><span class="modown-cap">${modT("reportOn")}</span><span class="modown-name">${modPlayer(r.target)}</span></div>${modStatus(r.status)}</div>
    <div class="modown-meta"><span class="muted">#${r.id}</span>${modPlatform(r.platform)}${modReasons(r)}${modTermPill(r)}<span class="muted modcard-d">${modDay(r.created)}</span></div>
    <div class="modown-part"><span class="modown-cap">${modT("yourText")}</span><p class="modtext">${esc(r.text)}</p>
    ${r.match ? `<p class="small">${modT("game")}: <a href="${href("match", r.match)}">${esc(r.match)}</a></p>` : ""}${modReplay(r, "p")}</div>
    ${r.answer ? `<div class="modown-part modown-answer"><span class="modown-cap">${modT("answer")}</span><p>${esc(r.answer)}</p></div>` : ""}
    ${r.overturned ? `<p class="small muted">${modT("overturned")}</p>` : ""}</article>`;
}
// Both platforms' rules come in one answer: the switch draws the other one from it, without asking again.
async function modRulesTab(box, here) {
  const d = await MODAPI("rules");
  if (!here()) return;
  const draw = () => {
    const rules = d.platforms[MOD.platform], text = modRulesText(rules);
    box.innerHTML = `${modPlatformSwitch(MOD.platform)}<section class="panel modbox">${text ? `<div class="md">${mdHtml(text)}</div>` : `<div class="empty">${modT("rulesNone")}</div>`}
      <div class="modfoot">${rules.updated && text ? `<span class="muted small">${modT("rulesUpdated", { d: esc(fdateFull(rules.updated)) })}</span>` : "<span></span>"}
        ${d.canEdit ? `<a class="btn ghost2" href="/admin/moderation/rules">${modT("rulesEdit")}</a>` : ""}</div></section>`;
    // Each section that is a reason, with its button to the form (web/modules/47-moderation-05.js).
    modRulesReport(box, MOD.platform);
    box.querySelectorAll("[data-platform]").forEach((b) => b.onclick = () => {
      MOD.platform = b.dataset.platform, store.set("modpf", MOD.platform), history.replaceState(history.state, "", "/moderation/" + MOD.platform), draw();
    });
  };
  draw();
}
async function modReportTab(box, here, target, gameId) {
  // Until the sign-in is known the page waits: it is drawn again when it is (web/modules/99-boot-00.js).
  if (!AUTH.checked) return;
  if (!AUTH.user) {
    box.innerHTML = `<section class="panel modbox"><p>${modT("needLogin")}</p>${bnetButton(!0)}</section>`;
    return;
  }
  // From a game: the game as the page's history has it, for its number, its platform and its players.
  const [d, games] = await Promise.all([MODAPI("mine"), gameId ? Promise.resolve(loadMatches(!0)).catch(() => []) : []]);
  if (!here()) return;
  // A game the visitor did not play in is not taken into the form: the server would refuse it.
  const found = gameId ? (games || []).find((m) => m.id === gameId) : null, outsider = !!found && !found.players.some((x) => sameTag(x.tag, me()));
  const game = outsider ? null : found, others = game ? game.players.filter((x) => x.tag && !sameTag(x.tag, me())) : [];
  // A rule's button names the reason and platform in the address.
  const platform = game ? (matchPool(game) === "w3c" ? "w3c" : "bnet") : modAsked("platform", MOD_PLATFORMS), asked = modAsked("reason", MOD_REASONS);
  MOD.ask = null;
  // Reports resolved against the visitor come first: an appeal is what they came for (web/modules/47-moderation-02.js).
  box.innerHTML = `${d.against.length ? `<section class="panel modbox"><h2>${modT("against")}</h2><p class="muted">${modT("againstLead")}</p><div id="modagainst" class="modcards"></div></section>` : ""}
    <section class="panel modbox"><h2>${modT("formTitle")}</h2><p class="muted">${modT("formLead")}</p>
      ${outsider ? `<p class="modgame modwarn">${modT("notInGame")}</p>` : ""}${game ? `<p class="modgame">${modT("fromGame", { g: `<a href="${href("match", game.id)}"><b>${esc(String(gameNo(game) ?? "") || game.id)}</b></a>` })}</p>` : ""}
      <form class="modform" id="modform">
        <label class="tf"><span>${modT("player")}</span>${others.length ? `<select name="battletag" required><option value="">${modT("choosePlayer")}</option>${others.map((x) => `<option value="${esc(x.tag)}">${esc(x.tag)}</option>`).join("")}</select>`
          : `<input name="battletag" maxlength="64" required autocomplete="off" placeholder="${esc(modT("playerPh"))}" value="${esc(target || "")}">`}</label>
        <label class="tf"><span>${modT("platform")}</span><select name="platform" required><option value="">${modT("choose")}</option>${MOD_PLATFORMS.map((k) => `<option value="${k}"${k === platform ? " selected" : ""}>${MOD_PLATFORM_NAME[k]}</option>`).join("")}</select></label>
        <div class="tf modwide">${modReasonPick(asked, "reason")}</div>
        <label class="tf"><span>${modT("match")}</span><input name="match" maxlength="300" autocomplete="off" placeholder="${esc(modT("matchPh"))}" value="${esc(outsider ? "" : gameId || "")}"></label>
        <label class="tf modwide" data-rp="w3c"><span>${modT("replayLink")}</span><input name="replay" type="url" maxlength="500" autocomplete="off" placeholder="https://w3champions.com/match/…"></label>
        <label class="tf modwide" data-rp="bnet"><span>${modT("replayFile")}</span><span class="modfile"><input name="replayfile" type="file" accept=".w3g" class="modfile-in"><span class="btn ghost2 small modfile-btn" aria-hidden="true">${modT("pickFile")}</span><span class="modfile-name muted">${modT("noFile")}</span></span><small class="muted">${modT("replayFileTip")}</small></label>
        <label class="tf modwide"><span>${modT("text")}</span><textarea name="text" rows="5" minlength="10" maxlength="2000" required placeholder="${esc(modT("textPh"))}"></textarea></label>
        <div class="modwide modmore"><button type="button" class="btn ghost2" data-more>${modT("more")}</button><span class="muted small">${modT("moreTip")}</span></div>
        <div class="modsend modwide"><span class="muted small">${modT("limit", { n: d.perDay })}</span><p class="modmsg" role="status"></p><button type="submit" class="btn primary">${modT("send")}</button></div>
      </form></section>
    <section class="panel modbox"><h2>${modT("mine")}</h2><div id="modmine"></div></section>`;
  const list = $("#modmine"), form = $("#modform"), msg = form.querySelector(".modmsg");
  const drawMine = () => list.innerHTML = d.reports.length ? d.reports.map(modOwnCard).join("") : `<div class="empty">${modT("mineNone")}</div>`;
  drawMine(), d.against.length && modAgainst($("#modagainst"), d.against), modReplayField(form), modMoreWire(form, others);
  form.onsubmit = async (e) => {
    e.preventDefault();
    const f = form.elements, button = form.querySelector("[type=submit]");
    button.disabled = !0, msg.textContent = "", msg.className = "modmsg";
    try {
      // A Battle.net report's replay goes up first; the report names it.
      const bnet = f.platform.value === "bnet";
      bnet && (msg.textContent = modT("uploading"));
      const stage = bnet ? await modReplayStage(form) : null;
      // The other players of the form go with the first, each a report of its own.
      const picked = modPicked(form.querySelector(".tf > [data-reasons]").parentElement), more = modMoreItems(form);
      if (!picked.length || more.some((x) => !x.reasons.length)) throw new Error("bad_reason");
      const first = { battletag: f.battletag.value.trim(), reason: picked[0], reasons: picked, text: f.text.value };
      const r = await MODAPI("report", { ...(more.length ? { reports: [first, ...more] } : first), platform: f.platform.value, match: f.match.value.trim(), replay: f.platform.value === "w3c" ? f.replay.value.trim() : "", stage });
      const made = r.reports || [r.report];
      d.reports.unshift(...made.slice().reverse()), drawMine(), form.reset(), modMoreClear(form), game || (f.battletag.value = ""), msg.textContent = made.length > 1 ? modT("sentMany", { n: made.length }) : modT("sent"), msg.className = "modmsg ok";
    } catch (err) {
      msg.textContent = MODERR(err);
    }
    button.disabled = !1;
  };
}
pages.moderation = async function(tab, target, gameId) {
  const report = tab === "report";
  MOD_PLATFORMS.includes(tab) && (MOD.platform = tab);
  const at = curPath(), here = () => route.current === "moderation" && curPath() === at;
  app.innerHTML = `<div class="wrap"><main class="page modpage">
    <header class="mghead"><div><span class="eyebrow">${modT("eyebrow")}</span><h1>${t("nav.moderation")}</h1></div>
      ${isStaff() ? `<a class="btn ghost2" href="/admin/moderation">${modT("toQueue")}</a>` : ""}</header>
    <nav class="mgtabs" role="tablist"><a role="tab" href="/moderation" aria-selected="${!report}">${modT("rules")}</a><a role="tab" href="/moderation/report" aria-selected="${report}">${modT("reports")}</a></nav>
    <div id="modbody">${loadingBox()}</div></main></div>`;
  document.title = `${modT(report ? "reports" : "rules")} — ${t("nav.moderation")} — W3Battle`;
  try {
    await (report ? modReportTab($("#modbody"), here, target === "game" ? "" : target, target === "game" ? gameId : "") : modRulesTab($("#modbody"), here));
  } catch {
    here() && ($("#modbody").innerHTML = errorBox());
  }
};
// The platform a member of the staff moderates (the Team tab sets it): a name, and its select.
const modPlatName = (p) => p ? MOD_PLATFORM_NAME[p] : modT("modBoth");
const modPlatSelect = (on, attrs) => `<select ${attrs}>${["", ...MOD_PLATFORMS].map((p) => `<option value="${p}"${(on || "") === p ? " selected" : ""}>${modPlatName(p)}</option>`).join("")}</select>`;
