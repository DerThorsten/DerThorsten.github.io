// Renders the lists of the page from src/content/: the featured cards and the
// career and education timelines. Everything else is plain HTML in index.html.

import {
  items, richText, featured, title, period, venueTag, year, KIND_LABEL,
  pointingAt, pointedFrom, imageOf, focusOf,
} from '../data.js';
import { tilePicture } from './tiles.js';
import { el, $, richNodes } from './dom.js';
import { chips } from './chips.js';
import { showItem } from './dialog.js';

// --- Featured -------------------------------------------------------------------

function cardMeta(item) {
  // No years here: papers show only their venue, talks their event.
  const where = item.kind === 'publications' ? item.venue.short : venueTag(item);
  return [KIND_LABEL[item.kind], where].filter(Boolean).join(' · ');
}

/** The card's picture: the item's image, or a tile composition when it has none. */
function cardPicture(item) {
  const src = imageOf(item);
  const box = el('span', { className: 'feature-pic', 'aria-hidden': 'true' });
  const [fx, fy] = focusOf(item);
  if (src) box.append(el('img', { src, alt: '', loading: 'lazy', decoding: 'async', style: `object-position: ${fx * 100}% ${fy * 100}%` }));
  else box.innerHTML = tilePicture(item.id);
  return box;
}

function renderFeatured() {
  // A click anywhere on the card opens the dialog, except on a link in the text (links
  // cannot sit inside a <button>, so the card is a plain list item).
  $('#featured-cards').replaceChildren(...featured().map((item, i) => el('li', {
    className: `feature kind-${item.kind}`,
    onclick: (e) => { if (!e.target.closest('a, .textlink')) showItem(item); },
  },
  cardPicture(item),
  el('span', { className: 'feature-no', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
  el('span', { className: 'shape', 'aria-hidden': 'true' }),
  el('span', { className: 'feature-meta' }, cardMeta(item)),
  el('button', { type: 'button', className: 'feature-title linklike' }, title(item)),
  el('p', { className: 'feature-text' }, item.description ? richNodes(richText(item.description), showItem) : item.venue.name))));
}

// --- Career and education timelines ---------------------------------------------

// The kinds of entries listed under a job or degree, in this order.
const GROUPS = { software: 'Software', publications: 'Publications', talks: 'Talks', blog: 'Blog posts' };

/** Entries that belong to a job or degree: its own publications plus everything whose
 *  context it is. A job linked to degrees (`education:`, the university jobs) also gets
 *  all of theirs: publications, software, talks, posts. */
function stationItems(station) {
  const seen = new Set();
  const fromDegrees = (station.education || []).flatMap((id) => [...pointedFrom(id), ...pointingAt(id)]);
  return [...pointedFrom(station.id), ...pointingAt(station.id), ...fromDegrees]
    .filter((it) => it.kind in GROUPS && !seen.has(it.id) && seen.add(it.id))
    .sort((a, b) => year(b) - year(a));
}

/** The entries of a job or degree as chips, grouped by kind. */
function groupedChips(list) {
  const groups = Object.keys(GROUPS)
    .map((kind) => [kind, list.filter((it) => it.kind === kind)])
    .filter(([, l]) => l.length);
  if (!groups.length) return null;
  return el('dl', { className: 'groups' }, groups.flatMap(([kind, l]) => [
    el('dt', {}, GROUPS[kind]),
    el('dd', {}, chips(l)),
  ]));
}

function renderStations(list, stations) {
  $(list).replaceChildren(...stations.map((s) => el('li', { className: `station station-${s.kind}` },
    el('p', { className: 'station-period' }, period(s)),
    el('div', { className: 'station-body' },
      el('h3', {}, el('button', { type: 'button', className: 'linklike', onclick: () => showItem(s) }, title(s))),
      el('p', { className: 'station-org' }, s.organisation ?? s.institution),
      el('p', { className: 'station-desc' }, richNodes(richText(s.text), showItem)),
      groupedChips(stationItems(s))))));
}

export function renderPage() {
  renderFeatured();
  renderStations('#career-list', items.employment);
  renderStations('#education-list', items.education);
}
