const EMOJI = [
  ["smileys", "😀", [
    "😀 grin smile|улыбка радость", "😃 smiley happy|улыбка счастье", "😄 smile laugh|смех улыбка", "😁 beaming grin|ухмылка зубы",
    "😆 laughing xd|ржу смех", "😅 sweat smile|пот неловко", "🤣 rofl rolling|ору катаюсь", "😂 joy tears lol|слёзы смех лол",
    "🙂 slight smile|улыбка", "🙃 upside down|перевёрнутый", "😉 wink|подмигивание", "😊 blush|румянец мило",
    "😇 innocent angel|ангел", "🥰 hearts love|влюблён", "😍 heart eyes|сердечки глаза", "🤩 star struck|звёзды восторг",
    "😘 kiss|поцелуй", "😋 yum tasty|вкусно", "😛 tongue|язык", "😜 wink tongue|дразнит",
    "🤪 zany crazy|безумный", "😝 squint tongue|кривляется", "🤑 money|деньги", "🤗 hug|обнимашки",
    "🤭 oops hand|ой", "🤫 shush quiet|тихо", "🤔 thinking hmm|думаю хм", "🤐 zipper mouth|молчу",
    "🤨 raised eyebrow|бровь подозрение", "😐 neutral|нейтрально", "😑 expressionless|без эмоций", "😶 no mouth|нет слов",
    "😏 smirk|ухмылка", "😒 unamused|недоволен", "🙄 eye roll|закатил глаза", "😬 grimace|гримаса",
    "😌 relieved|облегчение", "😔 pensive|задумчив грусть", "😪 sleepy|сонный", "😴 sleeping zzz|сплю",
    "😷 mask sick|маска болею", "🤒 fever|температура", "🤢 nauseated|тошнит", "🤮 vomit|блюю",
    "🥵 hot|жарко", "🥶 cold freeze|холодно мороз", "😵 dizzy|голова кругом", "🤯 mind blown|взрыв мозга",
    "🤠 cowboy|ковбой", "🥳 party|праздник вечеринка", "😎 cool sunglasses|круто очки", "🤓 nerd|ботан",
    "🧐 monocle|монокль", "😕 confused|растерян", "😟 worried|переживаю", "🙁 frown|грустно",
    "😮 open mouth wow|ого", "😯 hushed|удивлён", "😲 astonished|изумлён", "😳 flushed|покраснел",
    "🥺 pleading|умоляю", "😦 frowning|хмурый", "😧 anguished|страдание", "😨 fearful|страшно",
    "😰 anxious sweat|тревога", "😥 sad relieved|фух", "😢 cry|плачу", "😭 sob|рыдаю",
    "😱 scream|крик ужас", "😖 confounded|мучение", "😣 persevere|терплю", "😞 disappointed|разочарован",
    "😓 downcast sweat|устал", "😩 weary|изнемог", "😫 tired|устал", "🥱 yawn|зеваю",
    "😤 triumph huff|пыхтит", "😡 rage|ярость", "😠 angry|злой", "🤬 cursing|мат ругань",
    "😈 devil smile|чертёнок", "👿 imp|бес", "💀 skull dead|череп умер", "☠️ skull crossbones|смерть",
    "💩 poop|какашка", "🤡 clown|клоун", "👹 ogre|огр", "👺 goblin|гоблин",
    "👻 ghost|призрак", "👽 alien|пришелец", "👾 invader game|пиксель", "🤖 robot bot|робот бот"]],
  ["people", "👍", [
    "👍 thumbs up like|лайк класс", "👎 thumbs down dislike|дизлайк", "👌 ok|окей", "🤌 pinched|итальянец",
    "✌️ victory peace|мир победа", "🤞 fingers crossed|удачи", "🤟 love you|люблю", "🤘 rock|рок",
    "🤙 call me|позвони", "👈 left|налево", "👉 right|направо", "👆 up|вверх",
    "👇 down|вниз", "☝️ point up|внимание", "✋ hand stop|стоп", "👋 wave hi bye|привет пока",
    "🖐️ hand five|пять", "🖖 vulcan|вулкан", "👏 clap|аплодисменты", "🙌 raise hands|ура",
    "👐 open hands|руки", "🤲 palms|ладони", "🤝 handshake gg|рукопожатие", "🙏 pray thanks please|спасибо пожалуйста",
    "✊ fist|кулак", "👊 punch|удар", "🤛 left fist|кулак", "🤜 right fist|кулак",
    "💪 muscle strong|сила мышцы", "🦾 robot arm|протез", "🖕 middle finger|фак", "✍️ writing|пишу",
    "👀 eyes look|глаза смотрю", "👁️ eye|глаз", "🧠 brain|мозг", "👅 tongue|язык",
    "👶 baby|малыш", "🧒 child|ребёнок", "👦 boy|мальчик", "👧 girl|девочка",
    "🧑 person|человек", "👨 man|мужчина", "👩 woman|женщина", "🧓 old|пожилой",
    "🙋 raise hand|я", "🙅 no|нет", "🙆 ok gesture|окей", "🤷 shrug|пожимаю плечами",
    "🤦 facepalm|рукалицо", "🙇 bow|поклон", "💁 tipping hand|инфа", "🧙 mage wizard|маг волшебник",
    "🧛 vampire|вампир", "🧟 zombie undead|зомби нежить", "🧝 elf|эльф", "🧌 troll|тролль",
    "🥷 ninja|ниндзя", "🦸 hero|герой", "🦹 villain|злодей", "👑 crown king|корона король"]],
  ["game", "⚔️", [
    "⚔️ swords fight|мечи бой", "🗡️ dagger|кинжал", "🛡️ shield|щит", "🏹 bow arrow|лук стрела",
    "🪓 axe|топор", "🔨 hammer|молот", "🪄 wand magic|палочка магия", "🔮 crystal ball|шар",
    "🏆 trophy win|кубок победа", "🥇 gold first|золото первый", "🥈 silver second|серебро", "🥉 bronze third|бронза",
    "🏅 medal|медаль", "🎖️ military medal|орден", "🎮 game controller|игра геймпад", "🕹️ joystick|джойстик",
    "🎲 dice random|кубик рандом", "♟️ chess|шахматы", "🎯 target|цель", "🧩 puzzle|пазл",
    "🔥 fire lit|огонь", "💥 boom|взрыв", "⚡ lightning|молния", "❄️ snow frost|снег мороз",
    "🌪️ tornado|торнадо", "☄️ comet|комета", "💣 bomb|бомба", "🧨 dynamite|динамит",
    "🏰 castle|замок", "🗼 tower|башня", "⛏️ pick|кирка", "💰 gold money bag|золото мешок",
    "💎 gem|кристалл", "🪙 coin|монета", "🧪 potion|зелье", "📜 scroll|свиток",
    "🗺️ map|карта", "🧭 compass|компас", "⏳ hourglass|песочные часы", "⏰ alarm|будильник",
    "🐉 dragon|дракон", "🐲 dragon face|дракон", "🦄 unicorn|единорог", "🐺 wolf|волк",
    "🦅 eagle|орёл", "🕷️ spider|паук", "🐍 snake|змея", "🦂 scorpion|скорпион",
    "🐗 boar|кабан", "🦇 bat|летучая мышь", "🐻 bear|медведь", "🐸 frog|лягушка",
    "🐱 cat|кот", "🐶 dog|собака", "🦊 fox|лиса", "🐼 panda|панда",
    "🐔 chicken|курица", "🐧 penguin|пингвин", "🐢 turtle slow|черепаха", "🐌 snail|улитка"]],
  ["food", "🍕", [
    "🍺 beer|пиво", "🍻 cheers|за победу", "🍷 wine|вино", "🥂 toast|бокалы",
    "☕ coffee|кофе", "🍵 tea|чай", "🧃 juice|сок", "🥤 drink|напиток",
    "🍕 pizza|пицца", "🍔 burger|бургер", "🍟 fries|картошка", "🌭 hotdog|хотдог",
    "🌮 taco|тако", "🍣 sushi|суши", "🍜 ramen|лапша", "🍝 pasta|паста",
    "🍩 donut|пончик", "🍪 cookie|печенье", "🎂 cake birthday|торт", "🍰 cake|пирожное",
    "🍫 chocolate|шоколад", "🍿 popcorn|попкорн", "🍎 apple|яблоко", "🍌 banana|банан",
    "🍉 watermelon|арбуз", "🍓 strawberry|клубника", "🥩 meat|мясо", "🍗 drumstick|ножка",
    "🧀 cheese|сыр", "🥚 egg|яйцо", "🥕 carrot|морковь", "🌶️ pepper hot|перец"]],
  ["symbols", "❤️", [
    "❤️ red heart love|сердце любовь", "🧡 orange heart|оранжевое сердце", "💛 yellow heart|жёлтое сердце", "💚 green heart|зелёное сердце",
    "💙 blue heart|синее сердце", "💜 purple heart|фиолетовое сердце", "🖤 black heart|чёрное сердце", "🤍 white heart|белое сердце",
    "💔 broken heart|разбитое сердце", "💕 two hearts|сердечки", "💯 hundred|сто", "💢 anger|злость",
    "💤 zzz sleep|сон", "💨 dash fast|быстро", "💫 dizzy star|звёздочка", "💬 speech|сообщение",
    "✅ check yes|да галочка", "❌ cross no|нет крестик", "❓ question|вопрос", "❗ exclamation|восклицание",
    "‼️ double exclamation|внимание", "⚠️ warning|внимание", "🚫 forbidden|запрещено", "⛔ no entry|нельзя",
    "⭐ star|звезда", "🌟 glowing star|сияет", "✨ sparkles|блёстки", "🎉 tada party|ура праздник",
    "🎊 confetti|конфетти", "🎁 gift|подарок", "🔔 bell|колокол", "📢 loudspeaker|объявление",
    "🆗 ok button|ок", "🆕 new|новое", "🔝 top|топ", "🆘 sos|помогите",
    "➕ plus|плюс", "➖ minus|минус", "♻️ recycle|снова", "🔁 repeat|повтор",
    "🇷🇺 russia|россия", "🇺🇦 ukraine|украина", "🇧🇾 belarus|беларусь", "🇰🇿 kazakhstan|казахстан",
    "🇩🇪 germany|германия", "🇫🇷 france|франция", "🇺🇸 usa|сша", "🇧🇷 brazil|бразилия",
    "🇵🇱 poland|польша", "🇹🇷 turkey|турция", "🇨🇳 china|китай", "🇰🇷 korea|корея"]]
].map(([id, icon, list]) => ({ id, icon, items: list.map((s) => {
  const i = s.indexOf(" "), [en, ru] = s.slice(i + 1).split("|");
  return { e: s.slice(0, i), en: en.split(" "), ru: ru.split(" ") };
}) }));
const EMOJI_ALL = EMOJI.flatMap((c) => c.items);
const EMOJI_RECENT_KEY = "chatEmojiRecent";
function emojiRecent() {
  try {
    const list = JSON.parse(store.get(EMOJI_RECENT_KEY) || "[]");
    return Array.isArray(list) ? list.filter((e) => typeof e === "string" && e.length <= 16).slice(0, 24) : [];
  } catch {
    return [];
  }
}
function emojiRemember(e) {
  store.set(EMOJI_RECENT_KEY, JSON.stringify([e, ...emojiRecent().filter((x) => x !== e)].slice(0, 24)));
}
function emojiName(item) {
  return (lang === "ru" ? item.ru : item.en)[0];
}
function emojiMatch(item, q) {
  return item.en.some((w) => w.startsWith(q)) || item.ru.some((w) => w.startsWith(q));
}
const EMOJI_ONLY = /^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\uFE0F|\u200D|\p{Emoji_Modifier}|\s)+$/u;
function emojiOnly(text) {
  return EMOJI_ONLY.test(text) && [...text.replace(/\s/g, "")].filter((c) => /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(c)).length <= 6;
}
function emojiGrid(items) {
  return items.map((it) => `<button type="button" class="emo" data-emo="${esc(it.e)}" title="${esc(":" + emojiName(it) + ":")}">${it.e}</button>`).join("");
}
function emojiBody(q) {
  if (q) {
    const found = EMOJI_ALL.filter((it) => emojiMatch(it, q));
    return found.length ? `<div class="emogrid">${emojiGrid(found)}</div>` : `<p class="muted small emonone">${t("chat.emoji.none")}</p>`;
  }
  const recent = emojiRecent().map((e) => EMOJI_ALL.find((it) => it.e === e) || { e, en: [""], ru: [""] });
  const cats = recent.length ? [{ id: "recent", items: recent }, ...EMOJI] : EMOJI;
  return cats.map((c) => `<h4 class="emoh" id="emo-${c.id}">${t("chat.emoji.cat." + c.id)}</h4><div class="emogrid">${emojiGrid(c.items)}</div>`).join("");
}
function emojiPicker(input) {
  const wrap = $("#chemo"), btn = $("#chemobtn");
  if (!wrap || !btn || !input) return;
  const pop = document.createElement("div");
  pop.className = "emopop", pop.id = "chemopop", pop.hidden = !0, pop.setAttribute("role", "dialog"), pop.setAttribute("aria-label", t("chat.emoji.title"));
  pop.innerHTML = `<input type="search" class="emosearch" placeholder="${esc(t("chat.emoji.search"))}" aria-label="${esc(t("chat.emoji.search"))}">
    <div class="emotabs">${[{ id: "recent", icon: "🕘" }, ...EMOJI].map((c) => `<button type="button" class="emotab" data-tab="${c.id}" title="${esc(t("chat.emoji.cat." + c.id))}">${c.icon}</button>`).join("")}</div>
    <div class="emobody"></div>`;
  wrap.appendChild(pop);
  const search = pop.querySelector(".emosearch"), body = pop.querySelector(".emobody");
  const draw = () => {
    body.innerHTML = emojiBody(search.value.trim().toLowerCase().replace(/^:/, ""));
    pop.querySelector('[data-tab="recent"]').hidden = !emojiRecent().length;
  };
  const close = () => {
    pop.hidden = !0, btn.setAttribute("aria-expanded", "false"), document.removeEventListener("pointerdown", outside, !0);
  };
  const outside = (e) => wrap.contains(e.target) || close();
  btn.setAttribute("aria-expanded", "false");
  btn.onclick = () => {
    if (!pop.hidden) return close(), input.focus();
    search.value = "", draw(), pop.hidden = !1, btn.setAttribute("aria-expanded", "true"), document.addEventListener("pointerdown", outside, !0), search.focus();
  };
  search.oninput = draw;
  pop.onkeydown = (e) => {
    e.key === "Escape" && (e.preventDefault(), close(), input.focus());
  };
  pop.querySelector(".emotabs").onclick = (e) => {
    const tab = e.target.closest("[data-tab]");
    if (!tab) return;
    search.value && (search.value = "", draw());
    const head = body.querySelector("#emo-" + tab.dataset.tab);
    head && (body.scrollTop = head.offsetTop);
  };
  body.onclick = (e) => {
    const b = e.target.closest("[data-emo]");
    if (!b) return;
    emojiInsert(input, b.dataset.emo);
    e.shiftKey || close();
  };
}
function emojiInsert(input, e) {
  const max = +input.maxLength > 0 ? +input.maxLength : 300;
  if (input.value.length + e.length > max) return;
  const s = input.selectionStart ?? input.value.length, end = input.selectionEnd ?? s;
  input.setRangeText(e, s, end, "end"), input.focus(), emojiRemember(e);
}
function emojiShortcodes(input) {
  input.addEventListener("input", () => {
    const pos = input.selectionStart ?? input.value.length, before = input.value.slice(0, pos);
    const m = before.match(/(^|\s):([\p{L}\d_]{2,20}):$/u);
    if (!m) return;
    const q = m[2].toLowerCase(), it = EMOJI_ALL.find((x) => x.en[0] === q || x.ru[0] === q) || EMOJI_ALL.find((x) => emojiMatch(x, q));
    if (!it) return;
    const from = pos - m[2].length - 2;
    input.setRangeText(it.e, from, pos, "end"), emojiRemember(it.e);
  });
}
