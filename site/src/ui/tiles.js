// A band of geometric tiles: one row of squares, each with a background colour and
// one motif (quarter circle, half circle, circle, ring, triangle, two quarters) in a
// random rotation. Colours are the design's CSS variables, so the theme switch
// recolours the tiles. A tile depends only on its position, so the band stays the
// same on resize and reload; a wider window just shows more tiles.

// Background colours, weighted towards the paper tones so the band stays calm.
const BACKGROUNDS = ['--bg', '--bg', '--bg', '--surface-2', '--surface-2', '--text', '--red', '--blue', '--yellow'];
const FOREGROUNDS = ['--red', '--blue', '--yellow', '--text', '--bg'];

// Motifs in a unit square (rotated about its centre); [path, weight].
const MOTIFS = [
  ['M0,0L1,0A1,1 0 0 1 0,1Z', 3], // quarter circle in a corner
  ['M0,0A.5,.5 0 0 0 1,0Z', 2], // half circle on an edge
  ['M0,.5a.5,.5 0 1 0 1,0a.5,.5 0 1 0 -1,0Z', 2], // circle
  ['M.2,.5a.3,.3 0 1 0 .6,0a.3,.3 0 1 0 -.6,0Z', 1], // small circle
  ['M0,.5a.5,.5 0 1 0 1,0a.5,.5 0 1 0 -1,0ZM.28,.5a.22,.22 0 1 0 .44,0a.22,.22 0 1 0 -.44,0Z', 1], // ring
  ['M0,0L1,0L0,1Z', 2], // triangle (half the square)
  ['M0,0L.5,0A.5,.5 0 0 1 0,.5ZM1,1L.5,1A.5,.5 0 0 1 1,.5Z', 1], // two quarter circles
  ['', 1], // plain
];
const TOTAL = MOTIFS.reduce((sum, [, w]) => sum + w, 0);

/** A random number in [0, 1) that depends only on the two integers. */
function random(a, b) {
  let h = Math.imul(a, 374761393) ^ Math.imul(b, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function tile(col, seed, size) {
  const pick = (list, n) => list[Math.floor(random(col, seed * 16 + n) * list.length)];
  const bg = pick(BACKGROUNDS, 0);
  const fg = pick(FOREGROUNDS.filter((c) => c !== bg && !(bg === '--surface-2' && c === '--bg')), 1);
  let r = random(col, seed * 16 + 2) * TOTAL;
  const [motif] = MOTIFS.find(([, w]) => (r -= w) < 0);
  const turn = Math.floor(random(col, seed * 16 + 3) * 4) * 90;
  const x = col * size;
  return `<rect x="${x}" width="${size}" height="${size}" style="fill:var(${bg})"/>`
    + (motif ? `<g transform="translate(${x} 0) scale(${size}) rotate(${turn} .5 .5)">`
      + `<path fill-rule="evenodd" d="${motif}" style="fill:var(${fg})"/>${spin(col, seed)}</g>` : '');
}

const stillMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Every now and then the motif turns a quarter: each tile with its own period (7-16 s)
 *  and moment. */
function spin(col, seed) {
  if (stillMotion) return '';
  const period = 7 + 9 * random(col, seed * 16 + 5);
  const at = random(col, seed * 16 + 6) * 0.9;
  return `<animateTransform attributeName="transform" type="rotate" additive="sum" accumulate="sum"`
    + ` dur="${period.toFixed(1)}s" repeatCount="indefinite" calcMode="spline"`
    + ` keyTimes="0;${at.toFixed(3)};${(at + 0.08).toFixed(3)};1" values="0 .5 .5;0 .5 .5;90 .5 .5;90 .5 .5"`
    + ` keySplines="0 0 1 1;0.5 0 0.3 1;0 0 1 1"/>`;
}

/** One row of `cols` square tiles of `size` px as an SVG string. */
function tileRow(cols, size, seed) {
  const tiles = Array.from({ length: cols }, (_, col) => tile(col, seed, size)).join('');
  return `<svg width="${cols * size}" height="${size}">${tiles}</svg>`;
}

/** A small tile composition for an item without a picture: 6 x 3 tiles, stable per id
 *  (the same tiles as the bands, seeded by the id), filling its box like a cover image. */
export function tilePicture(id) {
  let seed = 7;
  for (const ch of id) seed = (Math.imul(seed, 31) + ch.charCodeAt(0)) | 0;
  const rows = [0, 1, 2].map((r) => `<g transform="translate(0 ${r})">`
    + Array.from({ length: 6 }, (_, col) => tile(col, seed + r * 101, 1)).join('') + '</g>');
  return `<svg viewBox="0 0 6 3" preserveAspectRatio="xMidYMid slice">${rows.join('')}</svg>`;
}

/** Fills `band` with one row of square tiles as high as the band (its CSS height),
 *  and keeps it filled on resize. Different `seed`s give different sequences. */
export function initTiles(band, seed = 0) {
  let cols = 0;
  function draw() {
    const size = band.clientHeight;
    const needed = Math.ceil(band.clientWidth / size);
    if (!size || needed === cols) return;
    cols = needed;
    band.innerHTML = tileRow(cols, size, seed);
  }
  new ResizeObserver(draw).observe(band);
  draw();
}
