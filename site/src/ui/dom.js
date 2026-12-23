// Tiny DOM helpers.

/** el('a', {href, className}, child, 'text', …) */
export function el(tag, props = {}, ...children) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'dataset') Object.assign(n.dataset, v);
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k in n && k !== 'role') n[k] = v;
    else n.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c != null && c !== false) n.append(c);
  return n;
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Parts from data.js richText() as DOM: URLs open in a new tab, entries call openItem. */
export const richNodes = (parts, openItem) => parts.map((part) => {
  if (part.url) return extLink(part.url, part.text, { className: 'textlink' });
  if (part.item) return el('button', { type: 'button', className: 'linklike textlink', onclick: () => openItem(part.item) }, part.text);
  return part.text;
});

/** An external link that opens in a new tab. */
export const extLink = (href, text, props = {}) =>
  el('a', { href, target: '_blank', rel: 'noopener', ...props }, text, el('span', { className: 'ext', 'aria-hidden': 'true' }, ' ↗'));
