// Small vector icons drawn with PixiJS Graphics, centred at (0, 0) with size `s`.
// `accent` (optional) colours one part of an icon: the first line of the page, the
// slash of the code sign, the first line of the speech bubble.
// Used inside the bubbles (bubbles.js picks the icon per kind of entry).

export const ICONS = {
  paper(g, s, color, w, accent = color) {
    g.roundRect(-0.34 * s, -0.44 * s, 0.68 * s, 0.88 * s, 0.08 * s).stroke({ color, width: w });
    g.moveTo(-0.2 * s, -0.2 * s).lineTo(0.2 * s, -0.2 * s).stroke({ color: accent, width: w * 1.1 });
    for (const y of [0, 0.2]) g.moveTo(-0.2 * s, y * s).lineTo(0.2 * s, y * s);
    g.stroke({ color, width: w * 0.8 });
  },
  code(g, s, color, w, accent = color) {
    g.moveTo(-0.18 * s, -0.25 * s).lineTo(-0.42 * s, 0).lineTo(-0.18 * s, 0.25 * s);
    g.moveTo(0.18 * s, -0.25 * s).lineTo(0.42 * s, 0).lineTo(0.18 * s, 0.25 * s);
    g.stroke({ color, width: w, cap: 'round', join: 'round' });
    g.moveTo(0.08 * s, -0.32 * s).lineTo(-0.08 * s, 0.32 * s).stroke({ color: accent, width: w * 1.1, cap: 'round' });
  },
  post(g, s, color, w, accent = color) {
    g.roundRect(-0.42 * s, -0.32 * s, 0.84 * s, 0.56 * s, 0.12 * s).stroke({ color, width: w });
    g.moveTo(-0.15 * s, 0.24 * s).lineTo(-0.25 * s, 0.42 * s).lineTo(0.02 * s, 0.24 * s).stroke({ color, width: w, join: 'round' });
    g.moveTo(-0.24 * s, -0.12 * s).lineTo(0.24 * s, -0.12 * s).stroke({ color: accent, width: w, cap: 'round' });
    g.moveTo(-0.24 * s, 0.04 * s).lineTo(0.24 * s, 0.04 * s).stroke({ color, width: w * 0.8, cap: 'round' });
  },
  mic(g, s, color, w) {
    g.roundRect(-0.14 * s, -0.42 * s, 0.28 * s, 0.5 * s, 0.14 * s).stroke({ color, width: w });
    g.arc(0, -0.05 * s, 0.26 * s, 0, Math.PI).stroke({ color, width: w });
    g.moveTo(0, 0.21 * s).lineTo(0, 0.4 * s).moveTo(-0.15 * s, 0.4 * s).lineTo(0.15 * s, 0.4 * s);
    g.stroke({ color, width: w, cap: 'round' });
  },
  robot(g, s, color, w) {
    g.roundRect(-0.32 * s, -0.22 * s, 0.64 * s, 0.5 * s, 0.1 * s).stroke({ color, width: w });
    g.circle(-0.13 * s, 0.02 * s, 0.06 * s).circle(0.13 * s, 0.02 * s, 0.06 * s).fill(color);
    g.moveTo(0, -0.22 * s).lineTo(0, -0.38 * s).stroke({ color, width: w });
    g.circle(0, -0.42 * s, 0.05 * s).fill(color);
  },
  star(g, s, color) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = (i % 2 ? 0.2 : 0.45) * s;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.poly(pts).fill(color);
  },
};

export function drawIcon(g, name, s, color, w, accent = color) {
  (ICONS[name] || ICONS.star)(g, s, color, w, accent);
}
