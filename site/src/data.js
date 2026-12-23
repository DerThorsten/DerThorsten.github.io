// The content (src/content/*.js) indexed by id, with the cross-references between
// entries resolved in both directions.

import employment from './content/employment.js';
import education from './content/education.js';
import software from './content/software.js';
import publications from './content/publications.js';
import talks from './content/talks.js';
import blog from './content/blog.js';
import focus from './content/focus.js';

// The kinds of entries, in the order used for "related" chips.
export const KINDS = ['employment', 'education', 'software', 'publications', 'talks', 'blog'];
export const KIND_LABEL = {
  employment: 'Position', education: 'Education', software: 'Software',
  publications: 'Publication', talks: 'Talk', blog: 'Blog post',
};

// The cards of the "Featured work" section; these entries also get the big bubbles.
const FEATURED = [
  'sw-emscripten-forge', 'sw-webgym', 'sw-pyjs', 'beier2017multicut', 'sw-pyb2d3', 'sw-xeus-lite',
  'post-reticulate',
];

export const byId = new Map();
export const items = { employment, education, software, publications, talks, blog };
for (const kind of KINDS) {
  for (const it of items[kind]) {
    it.kind = kind;
    byId.set(it.id, it);
  }
}

// Fields that hold ids of other entries.
const REF_FIELDS = ['publications', 'publication', 'software', 'education', 'context'];

// forward[id] = ids this entry points to; backward[id] = ids pointing here.
const forward = new Map();
const backward = new Map();
const push = (map, key, val) => {
  if (!map.has(key)) map.set(key, []);
  if (!map.get(key).includes(val)) map.get(key).push(val);
};
for (const it of byId.values()) {
  for (const ref of REF_FIELDS.flatMap((field) => it[field] ?? [])) {
    if (!byId.has(ref)) throw new Error(`content: ${it.id} points to unknown id '${ref}'`);
    push(forward, it.id, ref);
    push(backward, ref, it.id);
  }
}

/** All entries linked to `id`, in either direction, sorted by kind. A paper about a piece of
 *  software (the software lists it under `publications`) also gets everything linked to
 *  that software: its degrees and jobs, talks, posts and other papers. */
export function related(id) {
  const direct = [...(forward.get(id) || []), ...(backward.get(id) || [])];
  const ids = new Set(direct);
  if (byId.get(id)?.kind === 'publications') {
    for (const sw of direct.filter((i) => byId.get(i).kind === 'software')) {
      for (const i of [...(forward.get(sw) || []), ...(backward.get(sw) || [])]) ids.add(i);
    }
  }
  ids.delete(id);
  return [...ids].map((i) => byId.get(i)).sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind));
}

/** Entries pointing at `id` (e.g. all talks whose context is a job). */
export const pointingAt = (id) => (backward.get(id) || []).map((i) => byId.get(i));
/** Entries `id` points at (e.g. a job's publications). */
export const pointedFrom = (id) => (forward.get(id) || []).map((i) => byId.get(i));

// --- Links in text -----------------------------------------------------------------
//   [text](https://...)   a link to a URL
//   [[sw-xeus-lite]]      a link to another entry (opens its dialog), with its name as the text
const LINK = /\[\[([^\]\s]+)\]\]|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** A text as parts: {text}, {text, url} or {text, item}. */
export function richText(text = '') {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    if (m[1]) parts.push({ text: shortLabel(byId.get(m[1])), item: byId.get(m[1]) });
    else parts.push({ text: m[2], url: m[3] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

// Pictures: src/images/<id>.webp belongs to the entry with that id. Animated pictures
// also have a small MP4 copy, which plays inside the bubbles.
const byName = (files, ext) => Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(ext, ''), url]),
);
const images = byName(import.meta.glob('./images/*.webp', { eager: true, query: '?url', import: 'default' }), '.webp');
const videos = byName(import.meta.glob('./images/*.mp4', { eager: true, query: '?url', import: 'default' }), '.mp4');
export const imageOf = (item) => images[item.id] ?? null;
export const videoOf = (item) => videos[item.id] ?? null;
/** Where the picture's crops centre: [x, y] as fractions, and optionally the bubble's zoom. */
export const focusOf = (item) => focus[item.id] ?? [0.5, 0.5];

export const isFeatured = (item) => FEATURED.includes(item.id);
export const featured = () => FEATURED.map((id) => byId.get(id));

export const isMe = (author) => author === 'Beier, Thorsten';

/** Title of any entry, e.g. a paper's title or a job's title. */
export const title = (item) => item.title ?? item.degree ?? item.name;

/** A short label for chips and bubbles. */
export function shortLabel(item) {
  if (item.kind === 'publications') return item.short_title || item.title;
  if (item.kind === 'employment') return item.organisation;
  return title(item);
}

/** "ECCV 2016"-style tag for publications and talks. */
export function venueTag(item) {
  if (item.kind === 'publications') return `${item.venue.short} ${item.year}`;
  if (item.kind === 'talks') return item.event;
  return '';
}

/** The year an entry happened; software takes the start of its job or degree. */
export function year(item) {
  if (item.year) return item.year;
  if (item.date) return Number(item.date.slice(0, 4));
  if (item.start) return item.start;
  const context = byId.get(item.context?.[0]);
  return context ? year(context) : null;
}

/** "2014 – 2018", "2026 – today". */
export const period = (item) => `${item.start} – ${item.end ?? 'today'}`;
