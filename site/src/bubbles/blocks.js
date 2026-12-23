// The pyramid of tiles in the hero: square blocks with the same motifs as the tile
// bands (ui/tiles.js), but always on a coloured background so they stand out on
// the paper. They have no content; they are just there to be pushed around.

import { Container, Graphics, Rectangle } from 'pixi.js';

// Motifs in a square of s px (y down); each draws one filled shape. Drawn in
// pixels, not in a unit square, so Pixi gives the curves enough segments.
const MOTIFS = [
  (g, s) => g.moveTo(0, 0).lineTo(s, 0).arc(0, 0, s, 0, Math.PI / 2).closePath(), // quarter circle
  (g, s) => g.moveTo(0, 0).arc(s / 2, 0, s / 2, Math.PI, 0, true).closePath(), // half circle on an edge
  (g, s) => g.circle(s / 2, s / 2, s / 2), // circle
  (g, s) => g.circle(s / 2, s / 2, s * 0.3), // small circle
  (g, s) => g.poly([0, 0, s, 0, 0, s]), // triangle
  (g, s) => g.moveTo(0, 0).lineTo(s / 2, 0).arc(0, 0, s / 2, 0, Math.PI / 2).closePath()
    .moveTo(s, s).lineTo(s / 2, s).arc(s, s, s / 2, Math.PI, Math.PI * 1.5).closePath(), // two quarters
];
const BACKGROUNDS = ['text', 'red', 'blue', 'yellow', 'surface2'];
const FOREGROUNDS = ['red', 'blue', 'yellow', 'text', 'bg'];

/** The look of block i: background, motif colour, motif and rotation (stable per i). */
export function blockLook(i) {
  // A small hash, so the pyramid looks the same on every visit.
  const rand = (n) => {
    let h = Math.imul(i + 1, 374761393) ^ Math.imul(n + 7, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const bg = BACKGROUNDS[Math.floor(rand(0) * BACKGROUNDS.length)];
  const fgs = FOREGROUNDS.filter((c) => c !== bg && !(bg === 'surface2' && c === 'bg'));
  return {
    bg,
    fg: fgs[Math.floor(rand(1) * fgs.length)],
    motif: Math.floor(rand(2) * MOTIFS.length),
    turn: Math.floor(rand(3) * 4),
  };
}

/** A texture of one block, `size` px wide; `colors` maps the colour names to CSS colours. */
export function blockTexture(renderer, size, look, colors) {
  const tile = new Container();
  const g = new Graphics().rect(0, 0, size, size).fill(colors[look.bg]);
  const motif = new Graphics();
  MOTIFS[look.motif](motif, size);
  motif.fill(colors[look.fg]);
  // Rotate the motif in quarter turns about the tile's centre.
  motif.pivot.set(size / 2, size / 2);
  motif.position.set(size / 2, size / 2);
  motif.rotation = (look.turn * Math.PI) / 2;
  // A hairline black border, also in the dark theme (it separates the tiles).
  const border = new Graphics().rect(0, 0, size, size).stroke({ color: '#151515', width: 0.75, alignment: 1 });
  tile.addChild(g, motif, border);
  const texture = renderer.generateTexture({
    target: tile,
    frame: new Rectangle(0, 0, size, size),
    resolution: Math.min(3, (window.devicePixelRatio || 1) * 1.5),
    antialias: true,
  });
  tile.destroy({ children: true });
  return texture;
}

/** Block centres of a pyramid with `rows` rows, standing on (right, bottom), in px. */
export function pyramid(rows, size, right, bottom) {
  const out = [];
  for (let row = 0; row < rows; row++) {
    const n = rows - row;
    const left = right - n * size - (row * size) / 2;
    for (let i = 0; i < n; i++) out.push({ x: left + (i + 0.5) * size, y: bottom - (row + 0.5) * size });
  }
  return out;
}
