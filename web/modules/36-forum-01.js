function bb(src) {
  const codes = [];
  let s = esc(src).replace(/\[code\]([\s\S]*?)\[\/code\]/gi, (_, c) => (codes.push(c.replace(/^\n+|\n+$/g, "")), `\0${codes.length - 1}\0`));
  const url = (u) => /^https?:\/\/[^\s<>"']+$/i.test(u) ? u : null;
  s = s.replace(/\[url=([^\]\s]{4,300})\]([\s\S]*?)\[\/url\]/gi, (m, u, txt) => url(u) ? `<a href="${u}" target="_blank" rel="noopener nofollow ugc">${txt}</a>` : m).replace(/\[url\](https?:\/\/[^\s[<]{4,300})\[\/url\]/gi, (m, u) => `<a href="${u}" target="_blank" rel="noopener nofollow ugc">${u}</a>`).replace(/(^|[\s(>])(https?:\/\/[^\s<[\]]{4,300})/g, (m, pre, u) => `${pre}<a href="${u.replace(/[.,!?)]+$/, "")}" target="_blank" rel="noopener nofollow ugc">${u.replace(/[.,!?)]+$/, "")}</a>${u.match(/[.,!?)]+$/) ? u.match(/[.,!?)]+$/)[0] : ""}`);
  for (const [tg, h] of [["b", "strong"], ["i", "em"], ["u", "u"], ["s", "s"]]) s = s.replace(new RegExp(`\\[${tg}\\]([\\s\\S]*?)\\[\\/${tg}\\]`, "gi"), `<${h}>$1</${h}>`);
  for (let k = 0; k < 6; k++) {
    const before = s;
    if (s = s.replace(/\[quote(?:=([^\]\n]{1,40}))?\]((?:(?!\[quote)[\s\S])*?)\[\/quote\]/gi, (_, who, body) => `<blockquote class="fq">${who ? `<cite>${who} ${t("forum.wrote")}</cite>` : ""}${body.replace(/^\n+|\n+$/g, "")}</blockquote>`).replace(/\[spoiler(?:=([^\]\n]{1,60}))?\]((?:(?!\[spoiler)[\s\S])*?)\[\/spoiler\]/gi, (_, ttl, body) => `<details class="fsp"><summary>${ttl || t("forum.spoiler")}</summary><div>${body.replace(/^\n+|\n+$/g, "")}</div></details>`), s === before) break;
  }
  return s = s.replace(/(^|[\s(>])((?:(?:w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#\d{1,6})\b/gi, (m, pre, label, at, all) => {
    // A bare #N right after a source word ("Custom game (#12)") is never a bot lobby.
    const ref = gameRefOf(label), named = ref?.src === "bot" && /\b(?:w3c|w3champions?|custom)(?:\s+game)?\W*$/i.test(all.slice(0, at) + pre);
    const g = !named && MS.list && MS.list.find((x) => isGame(x, ref));
    return g ? `${pre}<a href="${href("match", g.id)}" class="fgame">${label}</a>` : m;
  }), s = s.replace(/\n/g, "<br>").replace(/(<\/(?:blockquote|details)>)(?:<br>){1,2}/g, "$1"), s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<pre class="fcode">${codes[+i]}</pre>`);
}
