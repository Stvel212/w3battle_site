// The part of the style sheet that the page itself needs before any of the site's code has run: every rule that
// can apply to an element written in web/index.html (the header, the home page's carried top, the footer), in
// the order of the whole sheet. The page asks for this part in its head and for the whole sheet at its end, so
// the first frame waits for a tenth of the styles; the whole sheet, coming after, repeats these rules in the
// same order, which leaves every element styled exactly as by the whole sheet alone.
//
// A rule is taken when nothing in its selector rules the page's own elements out: each of its steps names only
// tags, classes and ids that the page (or the script in its head, which sets classes on <html>) writes. A step
// on html, body or :root may carry any class, since those are states set later. What stands inside :not(),
// :is(), :has(), :where() and attribute tests is not looked at. That takes a few rules too many, never one too few.

const skipTo = (s, i, close) => {
  let depth = 1; const open = close === '}' ? '{' : close === ')' ? '(' : '[';
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '/' && s[i + 1] === '*') { i = s.indexOf('*/', i + 2) + 1; if (i <= 0) return s.length; }
    else if (c === '"' || c === "'") { for (i++; i < s.length && s[i] !== c; i++) if (s[i] === '\\') i++; }
    else if (c === open) depth++;
    else if (c === close && --depth === 0) return i;
  }
  return s.length;
};
// Top-level pieces of a style sheet: [prelude, body] for a block, [statement] for a statement such as @import.
export function readCss(s, from = 0, to = s.length) {
  const out = []; let i = from;
  while (i < to) {
    while (i < to && /\s/.test(s[i])) i++;
    if (i >= to) break;
    if (s[i] === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? to : e + 2; continue; }
    const start = i; let j = i;
    for (; j < to; j++) {
      const c = s[j];
      if (c === '/' && s[j + 1] === '*') { const e = s.indexOf('*/', j + 2); j = e < 0 ? to : e + 1; }
      else if (c === '"' || c === "'") { for (j++; j < to && s[j] !== c; j++) if (s[j] === '\\') j++; }
      else if (c === '(') j = skipTo(s, j + 1, ')');
      else if (c === '[') j = skipTo(s, j + 1, ']');
      else if (c === '{' || c === ';' || c === '}') break;
    }
    if (j >= to || s[j] !== '{') { if (s.slice(start, j).trim()) out.push({ statement: s.slice(start, j).trim() }); i = j + 1; continue; }
    const close = skipTo(s, j + 1, '}');
    out.push({ prelude: s.slice(start, j).trim(), body: s.slice(j + 1, close) });
    i = close + 1;
  }
  return out;
}
export const splitTop = (text, separator) => {
  const parts = []; let depth = 0, last = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '(' || c === '[') depth++; else if (c === ')' || c === ']') depth--;
    else if (c === '"' || c === "'") { for (i++; i < text.length && text[i] !== c; i++) if (text[i] === '\\') i++; }
    else if (depth === 0 && separator(c)) { parts.push(text.slice(last, i)); last = i + 1; }
  }
  parts.push(text.slice(last)); return parts;
};
const bare = step => { let s = step.replace(/\/\*[\s\S]*?\*\//g, ''), prev; do { prev = s; s = s.replace(/\[[^\[\]]*\]/g, ' ').replace(/::?[\w-]+\([^()]*\)/g, ' '); } while (s !== prev); return s; };

// What the page writes: its tags, classes and ids, and the words of the script in its head.
export function pageNames(html, headScript = '') {
  const tags = new Set(['*']), classes = new Set(), ids = new Set();
  for (const [, tag, attrs] of html.matchAll(/<([a-zA-Z][\w-]*)\b([^>]*)>/g)) {
    tags.add(tag.toLowerCase());
    for (const [, value] of attrs.matchAll(/\bclass\s*=\s*"([^"]*)"/g)) for (const name of value.split(/\s+/)) name && classes.add(name);
    for (const [, value] of attrs.matchAll(/\bid\s*=\s*"([^"]*)"/g)) value && ids.add(value);
  }
  for (const [, , word] of headScript.matchAll(/(['"`])([A-Za-z_][\w-]*)\1/g)) classes.add(word);
  return { tags, classes, ids };
}
export function mayApply(selector, names) {
  for (const raw of splitTop(selector.trim(), c => c === '>' || c === '+' || c === '~' || /\s/.test(c))) {
    const step = bare(raw).trim();
    if (!step) continue;
    const tag = (step.match(/^[a-zA-Z][\w-]*|^\*/) || [''])[0].toLowerCase();
    if (tag === 'html' || tag === 'body' || /:root\b/.test(raw)) continue;
    if (tag && !names.tags.has(tag)) return false;
    for (const [, kind, name] of step.matchAll(/([.#])(-?[A-Za-z_][\w-]*)/g)) if (!(kind === '.' ? names.classes : names.ids).has(name)) return false;
  }
  return true;
}
export function criticalCss(css, html, headScript = '') {
  const names = pageNames(html, headScript), frames = new Map();
  const take = text => { let out = '';
    for (const piece of readCss(text)) {
      if (piece.statement !== undefined) { if (/^@(charset|import|namespace)\b/.test(piece.statement)) out += piece.statement + ';\n'; continue; }
      const { prelude, body } = piece;
      if (/^@(media|supports|container|layer)\b/.test(prelude)) { const inner = take(body); if (inner) out += prelude + '{\n' + inner + '}\n'; continue; }
      if (/^@(-[\w]+-)?keyframes\b/.test(prelude)) { frames.set(prelude.split(/\s+/)[1], prelude + '{' + body + '}\n'); continue; }
      if (prelude.startsWith('@')) { out += prelude + '{' + body + '}\n'; continue; }
      // A rule with rules inside it is taken whole when its own selector may apply.
      const kept = splitTop(prelude, c => c === ',').map(x => x.trim()).filter(selector => selector && mayApply(selector, names));
      if (kept.length) out += kept.join(',') + '{' + body + '}\n';
    }
    return out; };
  let out = take(css);
  // The animations those rules name.
  for (const [name, text] of frames) if (new RegExp('animation[^;{}]*[\\s:,]' + name.replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&') + '(?![\\w-])').test(out)) out += text;
  return out;
}
