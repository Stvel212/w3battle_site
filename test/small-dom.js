// A small document for the tests that need more of a page than its text: what is open, where the focus is, which elements
// were replaced. It reads the markup the site's code writes and answers the calls that code makes. No layout: an element
// has a box when it is in the page and nothing around it is hidden.
const VOID = /^(area|br|hr|img|input|link|meta|path|source|use|circle|rect|stop|line|polyline)$/;
const names = { "'": '&#39;', '"': '&quot;', '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const plain = text => text.replace(/&(?:quot|amp|lt|gt|#39);/g, code => Object.keys(names).find(sign => names[sign] === code));
const coded = text => String(text).replace(/["&<>]/g, sign => names[sign]);
const kebab = key => 'data-' + key.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());

class Node {
  constructor(document, tag) {
    Object.assign(this, { ownerDocument: document, tagName: tag.toUpperCase(), attributes: new Map(), childNodes: [], parentNode: null, style: {}, heard: {}, scrollTop: 0 });
    this.dataset = new Proxy({}, { get: (_, key) => this.getAttribute(kebab(key)) ?? undefined, set: (_, key, value) => (this.setAttribute(kebab(key), value), true),
      has: (_, key) => this.hasAttribute(kebab(key)), deleteProperty: (_, key) => (this.removeAttribute(kebab(key)), true) });
    const list = () => (this.getAttribute('class') || '').split(/\s+/).filter(Boolean), put = all => this.setAttribute('class', all.join(' '));
    this.classList = { contains: name => list().includes(name), add: (...more) => put([...new Set([...list(), ...more])]), remove: (...less) => put(list().filter(name => !less.includes(name))),
      toggle: (name, on = !list().includes(name)) => (this.classList[on ? 'add' : 'remove'](name), on) };
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  removeAttribute(name) { this.attributes.delete(name); }
  hasAttribute(name) { return this.attributes.has(name); }
  toggleAttribute(name, on = !this.hasAttribute(name)) { on ? this.setAttribute(name, '') : this.removeAttribute(name); return on; }
  get children() { return this.childNodes.filter(node => node instanceof Node); }
  get firstElementChild() { return this.children[0] ?? null; }
  get parentElement() { return this.parentNode; }
  get isConnected() { return this === this.ownerDocument.documentElement || !!this.parentNode?.isConnected; }
  get textContent() { return this.childNodes.map(node => node instanceof Node ? node.textContent : node.text).join(''); }
  set textContent(text) { this.replaceChildren({ text: String(text) }); }
  get innerHTML() { return this.childNodes.map(node => node instanceof Node ? node.outerHTML : coded(node.text)).join(''); }
  set innerHTML(html) { const made = new Node(this.ownerDocument, 'div'); parse(made, String(html)); this.replaceChildren(...made.childNodes); }
  get outerHTML() {
    const tag = this.tagName.toLowerCase(), open = tag + [...this.attributes].map(([name, value]) => ` ${name}="${coded(value)}"`).join('');
    return VOID.test(tag) ? `<${open}>` : `<${open}>${this.innerHTML}</${tag}>`;
  }
  set outerHTML(html) { this.insertAdjacentHTML('beforebegin', html), this.remove(); }
  contains(node) { for (; node; node = node.parentNode) if (node === this) return true; return false; }
  // An element that leaves the page takes the focus with it, as in a browser.
  detach(node) {
    const { ownerDocument: page } = this;
    if (node instanceof Node && node.contains(page.focused) && page.focused !== page.body) page.focused = page.body;
    page.changes++, this.childNodes = this.childNodes.filter(child => child !== node), node.parentNode = null;
  }
  remove() { this.parentNode?.detach(this); }
  replaceChildren(...nodes) { [...this.childNodes].forEach(node => this.detach(node)), this.append(...nodes); }
  append(...nodes) { nodes.forEach(node => this.insertBefore(node, null)); }
  insertBefore(node, next) {
    node.parentNode?.detach(node), node.parentNode = this, this.ownerDocument.changes++;
    this.childNodes.splice(next ? this.childNodes.indexOf(next) : this.childNodes.length, 0, node);
    return node;
  }
  insertAdjacentHTML(where, html) {
    const made = new Node(this.ownerDocument, 'div'), [into, next] = { beforebegin: [this.parentNode, this], afterbegin: [this, this.childNodes[0]], beforeend: [this], afterend: [this.parentNode, this.parentNode?.childNodes[this.parentNode.childNodes.indexOf(this) + 1]] }[where];
    parse(made, html), [...made.childNodes].forEach(node => into.insertBefore(node, next));
  }
  matches(selector) { return selector.split(',').some(one => fits(this, one.trim().split(/\s+/))); }
  closest(selector) { for (let node = this; node; node = node.parentNode) if (node.matches(selector)) return node; return null; }
  querySelectorAll(selector) { return this.children.flatMap(node => [...node.matches(selector) ? [node] : [], ...node.querySelectorAll(selector)]); }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  getClientRects() { for (let node = this; node; node = node.parentNode) if (node.hidden) return []; return this.isConnected ? [{}] : []; }
  getBoundingClientRect() { return { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }; }
  addEventListener(name, listener) { (this.heard[name] ||= []).push(listener); }
  // Calls the listeners from here up to the document, `on…` of each element among them.
  dispatch(name, more = {}) {
    let stopped = false;
    const event = { type: name, target: this, isTrusted: true, defaultPrevented: false, preventDefault() { event.defaultPrevented = true; }, stopPropagation() { stopped = true; }, ...more };
    for (let node = this; node && !stopped; node = node.parentNode ?? (node === this.ownerDocument ? null : this.ownerDocument)) node['on' + name]?.(event), node.heard[name]?.forEach(listener => listener(event));
    return event;
  }
  focus() {
    const page = this.ownerDocument;
    if (!this.getClientRects().length || page.focused === this) return;
    const left = page.focused;
    page.focused = this, left?.onblur?.({ target: left }), this.onfocus?.({ target: this }), this.dispatch('focusin');
  }
  press(name = 'click', more) { this.dispatch('pointerdown'); return this.dispatch(name, { button: 0, detail: 1, ...more }); }
}
for (const [key, name = key] of [['id'], ['className', 'class'], ['title'], ['href'], ['type']]) Object.defineProperty(Node.prototype, key, { get() { return this.getAttribute(name) ?? ''; }, set(value) { this.setAttribute(name, value); } });
for (const name of ['hidden', 'inert', 'disabled']) Object.defineProperty(Node.prototype, name, { get() { return this.hasAttribute(name); }, set(on) { on ? this.setAttribute(name, '') : this.removeAttribute(name); } });

function parse(into, html) {
  let at = into;
  for (const [, comment, close, open, attributes, text] of html.matchAll(/(<!--[\s\S]*?-->)|<\/([\w-]+)\s*>|<([\w-]+)((?:\s+[\w:-]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*\/?>|([^<]+)/g)) {
    if (comment) continue;
    if (text) at.append({ text: plain(text) });
    // A closing tag without its opening one is left out, as a browser does it.
    else if (close) { for (let node = at; node !== into; node = node.parentNode) if (node.tagName === close.toUpperCase()) { at = node.parentNode; break; } }
    else {
      const node = new Node(into.ownerDocument, open);
      for (const [, name, quoted, single, bare] of attributes.matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) node.setAttribute(name, plain(quoted ?? single ?? bare ?? ''));
      at.append(node), VOID.test(open) || (at = node);
    }
  }
}
// One selector: its last part has to fit the element, the parts before it something around it, or right before it (`+`).
function fits(node, parts) {
  if (!simple(node, parts.at(-1))) return false;
  if (parts.length === 1) return true;
  if (parts.at(-2) === '+') { const all = node.parentNode?.children || [], before = all[all.indexOf(node) - 1]; return !!before && fits(before, parts.slice(0, -2)); }
  for (let around = node.parentNode; around; around = around.parentNode) if (fits(around, parts.slice(0, -1))) return true;
  return false;
}
function simple(node, part) {
  const pieces = part.match(/^[\w-]+|\*|#[\w-]+|\.[\w-]+|\[[^\]]+\]|:empty|:not\([^)]+\)/g) || [];
  if (pieces.join('') !== part) throw new Error('the small document does not know the selector ' + part);
  return pieces.every(piece => {
    if (piece === '*') return true;
    if (piece[0] === '#') return node.getAttribute('id') === piece.slice(1);
    if (piece[0] === '.') return node.classList.contains(piece.slice(1));
    if (piece === ':empty') return !node.childNodes.length;
    if (piece[0] === ':') return !simple(node, piece.slice(5, -1));
    if (piece[0] !== '[') return node.tagName === piece.toUpperCase();
    const [, name, sign, value] = /^\[([\w-]+)(?:([\^]?=)"?([^"]*)"?)?\]$/.exec(piece), own = node.getAttribute(name);
    return own !== null && (!sign || (sign === '=' ? own === value : own.startsWith(value)));
  });
}
// `html`: what stands in the body. `changes` counts what was put in or taken out since, for the tests' MutationObserver.
export function smallDocument(html = '') {
  const page = { heard: {}, hidden: false, changes: 0, createElement: tag => new Node(page, tag), addEventListener: Node.prototype.addEventListener,
    getElementById: id => page.querySelector('#' + id), querySelector: selector => page.querySelectorAll(selector)[0] ?? null,
    querySelectorAll: selector => page.documentElement.querySelectorAll(selector), get activeElement() { return page.focused; } };
  page.documentElement = new Node(page, 'html'), page.body = new Node(page, 'body');
  page.documentElement.append(page.body), page.body.innerHTML = html, page.focused = page.body;
  return page;
}
