// Chips: small buttons for an entry. Clicking one opens it in the detail dialog.
// Publications carry their venue tag, e.g. "Multicut (Nature Methods 2017)".

import { shortLabel, venueTag } from '../data.js';
import { el } from './dom.js';
import { showItem } from './dialog.js';

function chip(item) {
  const tag = item.kind === 'publications' ? venueTag(item) : '';
  return el('button', {
    type: 'button',
    className: `chip chip-${item.kind}`,
    onclick: () => showItem(item),
  }, shortLabel(item), tag ? el('span', { className: 'chip-tag' }, ` (${tag})`) : null);
}

export const chips = (list) => el('div', { className: 'chips' }, list.map(chip));
