// Bubble textures, baked once per bubble (and again when the theme changes):
// a disc split into the kind's colour (left) and a second colour (a segment on the
// right), with the icon on the kind's colour; one part of the icon is in the
// second colour as an accent. The item's picture lies under this disc and shows when
// the disc pops away (bubbles.js).

import { Container, Graphics, Rectangle, Sprite } from 'pixi.js';
import { drawIcon } from '../canvas/icons.js';

const SPLIT = 0.2; // the second colour starts this far right of the centre (times r)

// The disc in the kind's colour, the segment right of x = SPLIT * r in `second`.
function split(g, r, color, second) {
  g.circle(0, 0, r).fill(color);
  const a = Math.acos(SPLIT); // half the angle of the segment
  g.moveTo(SPLIT * r, -Math.sin(a) * r).arc(0, 0, r, -a, a).closePath().fill(second);
}

/** The picture of a bubble (an image or a playing video texture), added at the bottom
 *  of `parent`: clipped to the circle, centred on its focus point [fx, fy] (as far as
 *  the circle stays covered), zoomed by focus[2] (1: the picture just covers the circle;
 *  below 1 more of it shows). Same rule as the preview in tools/templates/images/review.html.
 *  Returns the added children. */
export function pictureLayer(parent, { r, texture, focus }) {
  const sprite = new Sprite(texture);
  const { width: w, height: h } = texture;
  const scale = ((2 * r) / Math.min(w, h)) * (focus[2] ?? 1);
  // Anchor on the focus point, kept far enough from the edges to cover the whole circle
  // (only possible while the picture is larger than the circle in that direction).
  const clamp = (f, size) => (size * scale >= 2 * r
    ? Math.min(1 - r / (size * scale), Math.max(r / (size * scale), f)) : f);
  sprite.anchor.set(clamp(focus[0], w), clamp(focus[1], h));
  sprite.scale.set(scale);
  // A white disc behind it, for pictures zoomed out below the circle's size.
  const back = new Graphics().circle(0, 0, r).fill('#ffffff');
  const mask = new Graphics().circle(0, 0, r).fill('#ffffff');
  sprite.mask = mask;
  const layer = [back, sprite, mask];
  layer.forEach((c, i) => parent.addChildAt(c, i));
  return layer;
}

/** Returns a texture of size 2r x 2r (plus margin), centred on the bubble: the icon disc. */
export function bubbleTexture(renderer, { r, color, onColor, second, icon }) {
  const g = new Graphics();
  split(g, r, color, second);
  // The icon in the middle of the kind's colour (left of the segment).
  const iconG = new Graphics();
  drawIcon(iconG, icon, r * 0.74, onColor, Math.max(1.5, r * 0.075), second);
  iconG.position.set(-0.28 * r, 0);
  const c = new Container();
  c.addChild(g, iconG);
  const m = 2;
  const texture = renderer.generateTexture({
    target: c,
    frame: new Rectangle(-r - m, -r - m, 2 * (r + m), 2 * (r + m)),
    resolution: Math.min(3, (window.devicePixelRatio || 1) * 1.5),
    antialias: true,
  });
  c.destroy({ children: true });
  return texture;
}
