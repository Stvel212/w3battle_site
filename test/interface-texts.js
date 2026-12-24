// Finds the texts the page's code shows through the catalogue of translations (web/translations/interface.json), for
// test/web-translations.test.js. The code writes the Russian and the English text side by side, uiText("Да", "Yes");
// the other languages find theirs by the English one.
//
// The code is read token by token, as JavaScript is: most of the pages are templates inside templates, where a search by
// regular expressions loses the texts. A call that this cannot make out is reported, never passed over.

const SPACE = /(?:\s+|\/\/.*|\/\*[^]*?\*\/)+/y, NAME = /[\w$\u0400-\u04ff]+/y, SIGN = /\?\?|\?\.(?!\d)|=>|\.\.\.|[^]/y;
const STRING = /'(?:[^'\\\n]+|\\[^])*'|"(?:[^"\\\n]+|\\[^])*"/y, TEMPLATE = /(?:[^`\\$]+|\\[^]|\$(?!\{))*/y;
const REGEXP = /\/(?:[^/\\[\n]|\\.|\[(?:[^\]\\\n]|\\.)*\])+\/[a-z]*/y;
// A slash after one of these words, or after a sign that closes no bracket, starts a regular expression; else it divides.
const WORD_BEFORE_REGEXP = /^(?:return|typeof|case|in|of|do|else|void|delete|throw|new|await|yield)$/;
const CLOSED_BY = { '(': ')', '[': ']', '{': '}' };

const lineOf = (source, at) => source.slice(0, at).split('\n').length;
// What a string says: the escapes in it are left to JavaScript.
const spoken = (quote, inside) => inside.includes('\\') ? Function(`return ${quote}${inside}${quote}`)() : inside;

// The tokens of the code: `text` (a string, or a template with nothing inserted), `template` (each of its insertions is
// a list of its own, `text` is the rest of it), `name`, `sign`, `regexp`. Each knows the bracket it stands in (`within`).
// An opening bracket knows how many tokens on it is closed (`span`), and where in the file that is (`until`).
export function tokens(source) {
  let at = 0;
  const take = pattern => {
    pattern.lastIndex = at;
    const found = pattern.exec(source);
    if (found) at = pattern.lastIndex;
    return found?.[0];
  };
  const unread = (what, where) => { throw new Error(`line ${lineOf(source, where)}: ${what}`); };
  const divides = before => before && (before.kind === 'sign' ? ')]}'.includes(before.value) : !WORD_BEFORE_REGEXP.test(before.value));

  // To the end of the file, or to the brace that ends an insertion of a template.
  function code(inserted) {
    const list = [], open = [], began = at;
    for (;;) {
      take(SPACE);
      const start = at, sign = source[at];
      let token;
      if (at >= source.length) {
        if (inserted || open.length) unread('a bracket is not closed', open.length ? list[open.at(-1)].at : began);
        return list;
      }
      if (sign === '`') token = template();
      else if (sign === '"' || sign === "'") {
        const string = take(STRING) ?? unread('a string is not closed', start);
        token = { kind: 'text', text: spoken(sign, string.slice(1, -1)) };
      } else if (sign === '/' && !divides(list.at(-1))) {
        if (!take(REGEXP)) unread('a regular expression is not closed', start);
        token = { kind: 'regexp' };
      } else {
        const name = take(NAME);
        token = name ? { kind: 'name', value: name } : { kind: 'sign', value: take(SIGN) };
        if (!name && ')]}'.includes(token.value)) {
          if (inserted && !open.length && token.value === '}') return list;
          const opened = open.pop();
          if (opened === undefined || CLOSED_BY[list[opened].value] !== token.value) unread(`"${token.value}" closes nothing`, start);
          Object.assign(list[opened], { span: list.length - opened, until: start });
        }
      }
      list.push(Object.assign(token, { at: start, end: at, within: open.length ? list[open.at(-1)] : undefined }));
      if (token.kind === 'sign' && Object.hasOwn(CLOSED_BY, token.value)) open.push(list.length - 1);
    }
  }
  function template() {
    const start = at++, texts = [], insertions = [];
    for (;;) {
      texts.push(spoken('`', take(TEMPLATE)));
      if (source[at] === '`') break;
      if (source[at] !== '$') unread('a template is not closed', start);
      at += 2;
      insertions.push(code(true));
    }
    at++;
    return { kind: insertions.length ? 'template' : 'text', text: texts.join(''), insertions };
  }
  return code(false);
}

const is = (token, value) => token?.kind === 'sign' && token.value === value;
const isName = (token, value) => token?.kind === 'name' && (value === undefined || token.value === value);
const LETTER = /\p{L}/u, CYRILLIC = /[\u0400-\u04ff]/;
const russian = token => CYRILLIC.test(token?.text ?? '');
const english = token => LETTER.test(token?.text ?? '') && !CYRILLIC.test(token.text);

// The list, and the lists of everything inserted into its templates.
function* lists(list) {
  yield list;
  for (const token of list) for (const insertion of token.insertions ?? []) yield* lists(insertion);
}
// What stands between a bracket and the one that closes it.
const inside = (list, open) => list.slice(open + 1, open + list[open].span);
// The list cut at a sign; what stands in brackets of its own is not looked into.
function cut(list, value) {
  const parts = [[]];
  for (let i = 0; i < list.length; i++) {
    if (is(list[i], value)) { parts.push([]); continue; }
    const end = i + (list[i].span ?? 0);
    parts.at(-1).push(...list.slice(i, end + 1));
    i = end;
  }
  return parts;
}
// What an expression can come to: both sides of a choice (n === 1 ? "game" : "games"), else the expression itself.
function outcomes(list) {
  let choice = -1, nested = 0;
  for (let i = 0; i < list.length; i += (list[i].span ?? 0) + 1) {
    if (is(list[i], '?')) { if (choice < 0) choice = i; else nested++; }
    else if (is(list[i], ':') && choice >= 0) {
      if (nested) nested--;
      else return [...outcomes(list.slice(choice + 1, i)), ...outcomes(list.slice(i + 1))];
    }
  }
  return [list];
}

// The names uiText goes by in a file. "const say = uiText" and "const say = (ru, en) => uiText(ru, en)" give it another
// one, good to the end of the block it stands in; outside every block, for all the files.
function namesIn(list, everywhere) {
  const names = [...everywhere].map(name => ({ name, from: 0, until: Infinity })), renamed = new Set();
  const known = token => isName(token) && names.some(x => x.name === token.value && x.from <= token.at && token.at <= x.until);
  const written = part => part.map(x => x.value).join();
  // The name is declared there, "const a = 1, say = uiText": what a parameter or a property is given is not followed.
  const declared = (level, i) => {
    const { within } = level[i];
    while (i >= 0 && level[i] !== within && !is(level[i], ';')) {
      if (level[i].within === within && /^(?:const|let|var)$/.test(level[i].value)) return true;
      i--;
    }
    return false;
  };
  for (let count; count !== names.length;) {
    count = names.length;
    for (const level of lists(list)) level.forEach((token, i) => {
      if (!isName(token) || !is(level[i + 1], '=')) return;
      let given = i + 2;
      const parameters = is(level[given], '(') && inside(level, given);
      if (parameters && is(level[given + level[given].span + 1], '=>')) given += level[given].span + 2;
      if (!known(level[given]) || renamed.has(level[given]) || !declared(level, i)) return;
      const called = is(level[given + 1], '(');
      if (parameters ? !called || written(parameters) !== written(inside(level, given + 1)) : called) return;
      renamed.add(level[given]);
      const { within } = token;
      names.push({ name: token.value, from: within?.at ?? 0, until: within?.until ?? Infinity, everywhere: level === list && !within });
    });
  }
  return { known, renamed, everywhere: names.filter(x => x.everywhere).map(x => x.name) };
}

// `files` is [name, source] of each file, `languages` those a table of all the languages has to have. Answers with
//   texts      what is shown by its row of the catalogue: { file, line, text, russian }. `text` is the English one, or the
//              Russian one of a call that gives no other;
//   elsewhere  calls whose text is not written in them: { file, line, code }, the code that stands in the text's place;
//   tables     { ru: …, en: … } that hold the texts of the languages themselves, and what each lacks: { file, line, lacks };
//   choices    a Russian and an English text chosen between by a condition: { file, line, text }.
export function interfaceTexts(files, languages) {
  const found = { texts: [], elsewhere: [], tables: [], choices: [] }, everywhere = new Set(['uiText']);
  const read = files.map(([file, source]) => {
    try { return { file, source, list: tokens(source) }; } catch (error) { throw new Error(`${file}, ${error.message}`); }
  });
  for (let count; count !== everywhere.size;) {
    count = everywhere.size;
    for (const { list } of read) for (const name of namesIn(list, everywhere).everywhere) everywhere.add(name);
  }
  for (const { file, source, list } of read) {
    const { known, renamed } = namesIn(list, everywhere), shown = new Set();
    for (const level of lists(list)) level.forEach((token, i) => {
      const before = level[i - 1], after = level[i + 1];
      const add = (kind, what, at = token.at) => found[kind].push({ file, line: lineOf(source, at), ...what });
      const show = (text, beside) => {
        const [first] = text;
        if (text.length !== 1 || first.kind !== 'text')
          add('elsewhere', { code: first ? source.slice(first.at, text.at(-1).end).replace(/\s+/g, ' ') : '' }, first?.at);
        else if (LETTER.test(first.text)) add('texts', { text: first.text, russian: beside }, first.at);
        shown.add(first);
      };
      // Code taken for a text or for a regular expression by mistake would hide the calls in it.
      if (/\b(?:uiText|UI_TEXT)\(/.test(token.kind === 'regexp' ? source.slice(token.at, token.end) : token.text ?? ''))
        throw new Error(`${file}, line ${lineOf(source, token.at)}: a call stands inside a text or a regular expression`);

      // UI_TEXT is what uiText calls, with the language before the two texts. A name that is not called is handed on as it
      // is, and shows texts this does not see; the key of an object, the name of a function and what is assigned are none.
      const first = isName(token, 'UI_TEXT') ? 1 : 0, key = is(after, ':') && (is(before, '{') || is(before, ','));
      if ((first || known(token) && !is(before, '.')) && !renamed.has(token) && !key && !isName(before, 'function') && !is(after, '=')) {
        const given = is(after, '(') ? cut(inside(level, i + 1), ',').slice(first) : [[token]];
        for (const text of outcomes(given[1]?.length ? given[1] : given[0])) show(text, given[0].find(russian)?.text);
      }
      // The pairs of a table, or of the call of another function, whatever takes them from there: a text in Russian and
      // the next one in English.
      if (is(token, '[') || is(token, '(')) cut(inside(level, i), ',').reduce((ru, en) => {
        const beside = outcomes(ru).find(text => text.length === 1 && russian(text[0]))?.[0].text;
        if (beside) for (const text of outcomes(en)) if (text.length === 1 && english(text[0]) && !shown.has(text[0])) show(text, beside);
        return en;
      });

      if (is(token, '?') && is(level[i + 2], ':')) {
        const other = level[i + 3];
        if (russian(after) && english(other)) add('choices', { text: other.text });
        if (english(after) && russian(other)) add('choices', { text: after.text });
      }

      if (is(token, '{')) {
        const entries = new Map(cut(inside(level, i), ',').filter(entry => is(entry[1], ':'))
          .map(([name, , ...value]) => [name.value ?? name.text, value]));
        // One string may hold several texts, "Menu|Matches|Sign in".
        const count = language => [...lists(entries.get(language) ?? [])].flat().flatMap(x => x.kind === 'text' ? x.text.split('|') : [])
          .filter(text => LETTER.test(text)).length;
        if (entries.has('ru') && entries.get('en')?.some(english))
          add('tables', { lacks: languages.filter(language => count(language) !== count('en')) });
      }
    });
  }
  return found;
}
