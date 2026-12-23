// The detail dialog: one renderer per kind of entry. "Related" chips switch the
// dialog to the linked entry, so visitors can wander through the cross-references.

import { richText, related, isMe, period, venueTag, imageOf, KIND_LABEL } from '../data.js';
import { el, extLink, richNodes } from './dom.js';
import { chips } from './chips.js';

let dlg, body;

const LINK_LABEL = {
  repo: 'Code', website: 'Website', org: 'Organisation', pdf: 'PDF', doi: 'DOI', url: 'Link',
  page: 'Talk page', slides: 'Slides', video: 'Video',
};
const ROLE = {
  author: 'Author', 'co-author': 'Co-author', architect: 'Architect',
  'lead-developer': 'Lead developer', contributor: 'Contributor',
};
const FORMAT = {
  talk: 'Talk', 'lightning-talk': 'Lightning talk', 'maintainers-track': 'Maintainers track',
  oral: 'Oral presentation',
};

function links(item) {
  const out = Object.entries(item.links || {})
    .map(([k, v]) => extLink(k === 'doi' ? `https://doi.org/${v}` : v, LINK_LABEL[k]));
  if (item.url) out.push(extLink(item.url, 'Read the post'));
  return out.length ? el('p', { className: 'links' }, out) : null;
}

const kicker = (...parts) => el('p', { className: 'kicker' }, parts.filter(Boolean).join(' · '));
const badge = (text) => el('span', { className: 'badge' }, text);
const section = (heading, content) => (content ? [el('h3', {}, heading), content] : []);
// Running text, with its links (a link to another entry switches the dialog to it).
const rich = (text) => richNodes(richText(text), showItem);
const para = (text, cls) => (text ? el('p', { className: cls }, rich(text)) : null);
const list = (arr) => (arr?.length ? el('ul', {}, arr.map((x) => el('li', {}, rich(x)))) : null);

function authors(pub) {
  const names = pub.authors.map((a) => {
    const [family, given] = a.split(', ');
    const name = `${given} ${family}`;
    return isMe(a) ? el('strong', {}, name) : name;
  });
  return el('p', { className: 'authors' }, names.flatMap((n, i) => (i ? [', ', n] : [n])));
}

const RENDER = {
  publications(p) {
    return [
      el('p', { className: 'kicker' }, `Publication · ${venueTag(p)}`,
        isMe(p.authors[0]) ? badge('First author') : null,
        p.oral ? badge('Oral') : null),
      el('h2', {}, p.title),
      authors(p),
      para(p.venue.name, 'venue'),
      ...section('Abstract', p.abstract ? el('p', { className: 'abstract' }, p.abstract) : null),
      links(p),
    ];
  },
  software(s) {
    return [
      kicker('Software', s.role.map((r) => ROLE[r]).join(', ')),
      el('h2', {}, s.name),
      para(s.description, 'lead'),
      ...section('My contribution', para(s.contribution)),
      ...section('What it makes possible', list(s.enables)),
      para(s.recognition),
      links(s),
    ];
  },
  talks(t) {
    return [
      kicker(FORMAT[t.format], t.event, t.date, t.location),
      el('h2', {}, t.title),
      t.co_speakers ? el('p', { className: 'authors' }, el('strong', {}, 'Thorsten Beier'), `, ${t.co_speakers.join(', ')}`) : null,
      para(t.description, 'lead'),
      links(t),
    ];
  },
  blog(b) {
    return [
      kicker('Blog post', b.blog, b.date, ROLE[b.role]),
      el('h2', {}, b.title),
      para(b.description, 'lead'),
      links(b),
    ];
  },
  employment(j) {
    return [
      kicker('Position', period(j), j.location),
      el('h2', {}, j.title),
      el('p', { className: 'org' }, j.organisation),
      para(j.text, 'lead'),
    ];
  },
  education(e) {
    return [
      kicker('Education', period(e), e.location),
      el('h2', {}, e.degree),
      el('p', { className: 'org' }, e.institution),
      el('p', {}, `${e.thesis.type}: `, el('em', {}, e.thesis.title)),
      para(e.text, 'lead'),
    ];
  },
};

export function showItem(item) {
  dlg.dataset.kind = item.kind;
  const rel = related(item.id);
  const src = imageOf(item);
  body.replaceChildren(
    ...(src ? [el('img', { className: 'dialog-pic', src, alt: '', decoding: 'async' })] : []),
    ...RENDER[item.kind](item).filter(Boolean),
    ...section('Related', rel.length ? chips(rel) : null),
  );
  body.scrollTop = 0;
  if (!dlg.open) dlg.showModal();
}

export function initDialog(root) {
  dlg = root;
  body = dlg.querySelector('.dialog-body');
  dlg.querySelector('.dialog-close').addEventListener('click', () => dlg.close());
  // Close on a click on the backdrop, but only if the press also started there:
  // on touch screens the click that follows the tap that opened the dialog would
  // otherwise land on the fresh backdrop and close it right away.
  let downOnBackdrop = false;
  dlg.addEventListener('pointerdown', (e) => { downOnBackdrop = e.target === dlg; });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg && downOnBackdrop) dlg.close();
    downOnBackdrop = false;
  });
}
