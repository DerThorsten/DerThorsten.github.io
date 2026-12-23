// Bubbles behind the hero. Each bubble holds one entry (paper, software or
// post). They float around a "home"
// spot, the pointer pushes them like a water current, and a click opens the entry.
// Next to them, a pyramid of tiles (blocks.js) stands under gravity, just to play
// with. A double-click (double-tap) outside a bubble sets off an explosion.
// Physics: Box2D (Wasm) with zero gravity (bodies get their own forces); rendering: PixiJS.

import { Application, Assets, Circle, Container, Graphics, Sprite } from 'pixi.js';
import { createWorld, PPM } from '../physics.js';
import { items, isFeatured, shortLabel, venueTag, imageOf, videoOf, focusOf, KIND_LABEL } from '../data.js';
import { tokens, onLookChange } from '../canvas/tokens.js';
import { bubbleTexture, pictureLayer } from './texture.js';
import { blockLook, blockTexture, pyramid } from './blocks.js';

const HOME_SPRING = 0.9;  // 1/s², pull back to the home spot
const WANDER = 0.8;       // m/s², gentle drifting
const CURRENT_R = 110;    // px, reach of the pointer "current"
const CURRENT = 0.35;     // share of a fast swipe's velocity passed on to the bubbles
const SWIPE = 6;
// Phones: bigger bubbles that drop in from above and fall under real gravity,
// piling up around the text.
const PHONE = '(max-width: 760px)';
const PHONE_GRAVITY = 16;  // m/s²
const PHONE_SIZE = 1.45;   // bubble size factor on phones          // m/s, slower pointer movement does not push anything
const BLOCK_GRAVITY = 16;  // m/s², the pyramid's blocks fall (also on desktops)
const BLAST_R = 240;       // px, reach of an explosion
const BLAST_V = 14;        // m/s, speed given to a body right at the centre
const DOUBLE_TAP = { ms: 320, px: 40 };

const PYRAMID_ROWS = { desktop: 7, phone: 5 };
const ICON = { publications: 'paper', software: 'code', blog: 'post' };

/** The entries that become bubbles, with their size factor (featured ones are bigger) and icon. */
function bubbleItems() {
  return [...items.publications, ...items.software, ...items.blog]
    .map((it) => ({ item: it, size: isFeatured(it) ? 1.6 : 1, icon: ICON[it.kind] }));
}

export async function createBubbles(host, { onSelect, avoid, tip }) {
  const app = new Application();
  await app.init({
    resizeTo: host,
    backgroundAlpha: 0,
    antialias: true,
    resolution: Math.min(2, window.devicePixelRatio || 1),
    autoDensity: true,
  });
  host.appendChild(app.canvas);
  // Let the page scroll on touch devices when the finger starts on the canvas.
  app.renderer.events.autoPreventDefault = false;
  app.canvas.style.touchAction = 'pan-y';

  const phys = await createWorld();
  const coarse = matchMedia('(pointer: coarse)').matches; // touch screen
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Phones fall under gravity, unless the visitor prefers reduced motion.
  const falling = () => matchMedia(PHONE).matches && !reduceMotion;
  const specs = bubbleItems();
  let bubbles = [];
  let blocks = [];          // { body, sprite, size, look }
  let reserved = [];        // areas the bubbles' homes avoid (the pyramid), like text
  let walls = null;
  let tok = tokens();
  const pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, t: 0 };

  const W = () => app.screen.width;
  const H = () => app.screen.height;

  // Base radius: the bubbles together cover a fixed share of the hero.
  // The bubbles together cover a share of the space the text leaves free (so they
  // get smaller on phones, where the text takes most of the hero).
  function baseRadius() {
    const textArea = textRects().reduce((a, b) => a + (b.x1 - b.x0) * (b.y1 - b.y0), 0);
    const area = Math.max(W() * H() - textArea, W() * H() * 0.2) * 0.22;
    const weight = specs.reduce((s, b) => s + b.size * b.size, 0);
    const r = Math.sqrt(area / (Math.PI * weight));
    return falling() ? Math.max(18, Math.min(40, r * PHONE_SIZE)) : Math.max(12, Math.min(36, r));
  }

  // Home spots: random, but outside the text (all `avoid` elements). Where there is
  // no room beside the text (phones), the bubbles gather below it.
  // The text the bubbles float around: one box per line of text and per link or
  // button (not one box for the whole block), so bubbles can drift into ragged
  // line ends, between paragraphs and into the margins.
  const TEXT_PAD = 8;       // px around each line
  function textRects() {
    const h = host.getBoundingClientRect();
    const rects = [];
    const add = (r) => {
      if (r.width && r.height) {
        rects.push({
          x0: r.left - h.left - TEXT_PAD, y0: r.top - h.top - TEXT_PAD,
          x1: r.right - h.left + TEXT_PAD, y1: r.bottom - h.top + TEXT_PAD,
        });
      }
    };
    for (const el of avoid || []) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent.trim()) continue;
        range.selectNodeContents(node);
        for (const r of range.getClientRects()) add(r);
      }
      for (const box of el.querySelectorAll('a, button')) add(box.getBoundingClientRect());
    }
    return rects;
  }

  // Home spots: random places where a bubble does not touch any text.
  function homes(rs) {
    const rects = [...textRects(), ...reserved];
    const free = (x, y, r) => rects.every((b) => x + r < b.x0 || x - r > b.x1 || y + r < b.y0 || y - r > b.y1);
    // How much a bubble at (x, y) would overlap the text.
    const overlap = (x, y, r) => rects.reduce((a, b) => a
      + Math.max(0, Math.min(x + r, b.x1) - Math.max(x - r, b.x0))
      * Math.max(0, Math.min(y + r, b.y1) - Math.max(y - r, b.y0)), 0);
    return rs.map((r) => {
      let best = null;
      for (let i = 0; i < 200; i++) {
        const x = r + Math.random() * (W() - 2 * r);
        const y = r + Math.random() * (H() - 2 * r);
        if (free(x, y, r)) return { x, y };
        const o = overlap(x, y, r);
        if (!best || o < best.o) best = { x, y, o };
      }
      return { x: best.x, y: best.y }; // no free spot left: the least overlapping one
    });
  }

  function setWalls() {
    if (walls) phys.remove(walls);
    const w = W() / PPM, h = H() / PPM, t = 1;
    walls = phys.body({ dynamic: false });
    phys.box(walls, w / 2 + t, t / 2, w / 2, h + t / 2);
    if (falling()) {
      // Open at the top, so the bubbles can drop in; the side walls reach up high.
      // Side walls from the bottom edge up to 4 heights above the top (the falling queue).
      phys.box(walls, t / 2, 2.5 * h, -t / 2, -1.5 * h);
      phys.box(walls, t / 2, 2.5 * h, w + t / 2, -1.5 * h);
    } else {
      phys.box(walls, w / 2 + t, t / 2, w / 2, -t / 2);
      phys.box(walls, t / 2, h / 2 + t, -t / 2, h / 2);
      phys.box(walls, t / 2, h / 2 + t, w + t / 2, h / 2);
    }
  }

  // Invisible walls around the text: one static box per line and per button.
  let textWalls = null;
  function setTextWalls() {
    if (textWalls) phys.remove(textWalls);
    textWalls = phys.body({ dynamic: false });
    const rects = textRects();
    for (const { x0, y0, x1, y1 } of rects) {
      phys.box(textWalls, (x1 - x0) / 2 / PPM, (y1 - y0) / 2 / PPM, (x0 + x1) / 2 / PPM, (y0 + y1) / 2 / PPM, 0,
        { restitution: 0.6, friction: 0.1 });
    }
    // The text reflowed (fonts loaded, resize): bubbles that are
    // now caught in the text, or whose home is, move to a free spot.
    const hits = (x, y, r) => rects.some((b) => x + r > b.x0 && x - r < b.x1 && y + r > b.y0 && y - r < b.y1);
    for (const b of bubbles) {
      const p = b.body.GetPosition();
      if (hits(p.x * PPM, p.y * PPM, b.r) || hits(b.home.x, b.home.y, b.r)) {
        b.home = homes([b.r])[0];
        // Phones: drop it in again from above; elsewhere: move it to a free spot.
        const to = falling() ? { x: b.home.x, y: -2 * b.r } : b.home;
        phys.setPosition(b.body, to.x / PPM, to.y / PPM);
        phys.setVelocity(b.body, 0, 0);
      }
    }
  }

  // A bubble: its icon disc (sprite); the picture (once loaded) lies under the disc and
  // shows when the disc pops away (hover, dragging; see sync).
  function bake(b) {
    const old = b.sprite.texture;
    const kind = b.spec.item.kind;
    const media = b.spec.media; // the picture's texture (image or video), once loaded
    b.sprite.texture = bubbleTexture(app.renderer, { r: b.r, color: tok.kind(kind), onColor: tok.onKind(kind), second: tok.secondKind(kind), icon: b.spec.icon });
    if (old && old !== b.sprite.texture) old.destroy(true);
    clearPicture(b);
    if (media) b.picture = pictureLayer(b.view, { r: b.r, texture: media, focus: focusOf(b.spec.item) });
  }

  // The picture's sprites; the shared media texture itself stays (other builds use it).
  function clearPicture(b) {
    for (const c of b.picture || []) c.destroy();
    b.picture = null;
  }

  // --- The pyramid -------------------------------------------------------------
  function blockColors() {
    return { text: tok.text, red: tok.red, blue: tok.blue, yellow: tok.yellow, surface2: tok.surface2, bg: tok.bg };
  }
  function bakeBlock(k) {
    const old = k.sprite.texture;
    k.sprite.texture = blockTexture(app.renderer, k.size, k.look, blockColors());
    if (old && old !== k.sprite.texture) old.destroy(true);
  }
  function buildBlocks() {
    const phone = matchMedia(PHONE).matches;
    const rows = phone ? PYRAMID_ROWS.phone : PYRAMID_ROWS.desktop;
    const size = Math.round(phone ? 26 : Math.max(24, Math.min(40, W() * 0.028)));
    const right = W() - (phone ? 10 : Math.round(W() * 0.1));
    const bottom = H();
    // Keep the bubbles' homes away from it (a margin of one block).
    reserved = [{ x0: right - (rows + 1) * size, y0: bottom - (rows + 1) * size, x1: right + size, y1: H() }];
    pyramid(rows, size, right, bottom).forEach((p, i) => {
      const body = phys.body({ x: p.x / PPM, y: p.y / PPM, damping: 0.05, angularDamping: 0.2 });
      phys.box(body, size / 2 / PPM, size / 2 / PPM, 0, 0, 0, { density: 1, friction: 0.6, restitution: 0.05 });
      const sprite = new Sprite();
      sprite.anchor.set(0.5);
      sprite.eventMode = 'static';
      sprite.cursor = 'grab';
      const k = { body, sprite, size, look: blockLook(i) };
      sprite.on('pointerdown', (e) => startDrag(k, e));
      bakeBlock(k);
      app.stage.addChild(sprite);
      blocks.push(k);
    });
  }

  // --- Explosion ---------------------------------------------------------------
  // Every bubble and block within BLAST_R gets pushed away from (x, y) (px), the
  // closer the harder; blocks also start to spin. A ring shows where it went off.
  function explode(x, y) {
    for (const b of [...bubbles, ...blocks]) {
      const p = b.body.GetPosition();
      const dx = p.x * PPM - x, dy = p.y * PPM - y;
      const d = Math.hypot(dx, dy);
      if (d > BLAST_R) continue;
      const v = BLAST_V * (1 - d / BLAST_R);
      const m = b.body.GetMass();
      const ux = d > 1 ? dx / d : Math.random() - 0.5, uy = d > 1 ? dy / d : -1;
      phys.impulse(b.body, ux * v * m, (uy * v - 2) * m); // a little upwards, too
      if (!b.spec) b.body.ApplyAngularImpulse((Math.random() - 0.5) * v * m * 0.3, true);
    }
    if (reduceMotion) return;
    const ring = new Graphics();
    ring.position.set(x, y);
    app.stage.addChild(ring);
    const t0 = performance.now();
    const grow = () => {
      const t = (performance.now() - t0) / 350;
      ring.clear();
      if (t >= 1) { app.ticker.remove(grow); ring.destroy(); return; }
      ring.circle(0, 0, 12 + t * BLAST_R * 0.6).stroke({ color: tok.accent, width: 4 * (1 - t), alpha: 1 - t });
    };
    app.ticker.add(grow);
  }
  const onBubble = (x, y) => bubbles.some((b) => {
    const p = b.body.GetPosition();
    return Math.hypot(p.x * PPM - x, p.y * PPM - y) < b.r + 4;
  });
  const hero = host.parentElement;
  const isControl = (el) => el.closest?.('a, button, input, select, textarea');
  hero.addEventListener('dblclick', (e) => {
    if (isControl(e.target)) return;
    const { x, y } = local(e);
    if (onBubble(x, y)) return;
    getSelection?.().removeAllRanges(); // a double-click on text selects a word
    explode(x, y);
  });
  // Touch: mobile browsers do not send dblclick reliably, so count the taps here.
  let lastTap = null;
  hero.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'touch' || isControl(e.target)) return;
    const { x, y } = local(e);
    const now = performance.now();
    if (lastTap && now - lastTap.t < DOUBLE_TAP.ms && Math.hypot(x - lastTap.x, y - lastTap.y) < DOUBLE_TAP.px) {
      lastTap = null;
      if (!onBubble(x, y)) explode(x, y);
    } else lastTap = { x, y, t: now };
  });

  function build() {
    endDrag(null); // the joint must go before its bodies
    for (const b of bubbles) {
      phys.remove(b.body);
      clearPicture(b);
      b.sprite.destroy({ texture: true, textureSource: true });
      b.view.destroy();
    }
    for (const k of blocks) { phys.remove(k.body); k.sprite.destroy({ texture: true, textureSource: true }); }
    bubbles = [];
    blocks = [];
    reserved = [];
    setWalls();
    setTextWalls();
    buildBlocks();
    const r0 = baseRadius();
    const rs = specs.map((s) => r0 * s.size);
    const hs = homes(rs);
    const drop = falling();
    specs.forEach((spec, i) => {
      const r = rs[i];
      const home = hs[i];
      // Phones: start above the top edge, one after another, and fall in, left of the
      // pyramid (so it is not buried under the pile).
      const right = Math.max(2 * r + 1, (reserved[0]?.x0 ?? W()) - 4);
      const start = drop ? { x: r + Math.random() * (right - 2 * r), y: -r - i * 2.2 * r } : home;
      const body = phys.body({ x: start.x / PPM, y: start.y / PPM, damping: drop ? 0.25 : 1.4, angularDamping: 2 });
      phys.circle(body, r / PPM, { density: 0.5, restitution: 0.6, friction: 0.1 });
      // A bubble: a container (moved, scaled, clicked) with the baked disc and, once
      // loaded, the picture on top (Pixi only allows children on containers).
      const view = new Container();
      const sprite = new Sprite();
      sprite.anchor.set(0.5);
      view.addChild(sprite);
      view.eventMode = 'static';
      view.cursor = 'pointer';
      // Fingers are less precise than a mouse: a slightly larger target on touch screens.
      view.hitArea = new Circle(0, 0, r + (coarse ? 8 : 0));
      const b = { spec, r, body, view, sprite, home, phase: Math.random() * 100, hover: false };
      view.on('pointerdown', (e) => startDrag(b, e));
      view.on('pointerover', () => { b.hover = true; if (!dragging) showTip(b); });
      view.on('pointerout', () => { b.hover = false; tip.hidden = true; });
      bake(b);
      app.stage.addChild(view);
      bubbles.push(b);
    });
    // Dev only: ?bubblesim=6 simulates the first seconds at once (headless screenshots).
    const sim = import.meta.env.DEV && Number(new URLSearchParams(location.search).get('bubblesim'));
    for (let i = 0; i < (sim || 0) / DT; i++) { forces(i * DT); phys.step(DT); }
    sync();
  }

  function showTip(b) {
    const it = b.spec.item;
    const tag = venueTag(it);
    tip.textContent = `${shortLabel(it)}${tag ? ` (${tag})` : ''} · ${KIND_LABEL[it.kind]}`;
    tip.hidden = false;
    placeTip(b);
  }
  function placeTip(b) {
    const p = b.body.GetPosition();
    tip.style.left = `${Math.min(W() - 10, Math.max(10, p.x * PPM))}px`;
    tip.style.top = `${p.y * PPM - b.r - 8}px`;
  }

  // --- Dragging: a mouse joint pulls the bubble towards the pointer ---------------
  // A short press without moving opens the entry instead.
  // A tap (not a drag) opens the entry. Fingers wobble more and press longer than
  // a mouse, so touch gets more tolerance.
  const TAP = { mouse: { slop: 6, ms: 400 }, touch: { slop: 14, ms: 700 } };
  let dragging = null;      // { b, joint, x0, y0, t0, moved }

  const local = (e) => {
    const h = host.getBoundingClientRect();
    return { x: e.clientX - h.left, y: e.clientY - h.top };
  };

  function startDrag(b, e) {
    if (b.spec) b.spec.seen = true; // a touch (or click) on a bubble reveals its picture right away (blocks have no spec)
    const { x, y } = local(e.nativeEvent ?? e);
    const tap = (e.pointerType ?? e.nativeEvent?.pointerType) === 'mouse' ? TAP.mouse : TAP.touch;
    dragging = { b, joint: phys.drag(walls, b.body, x / PPM, y / PPM), x0: x, y0: y, t0: performance.now(), moved: false, tap };
    tip.hidden = true;
    host.style.cursor = 'grabbing';
  }

  function endDrag(e) {
    if (!dragging) return;
    const { b, joint, t0, moved, tap } = dragging;
    joint.end();
    dragging = null;
    host.style.cursor = '';
    if (!e || !b.spec) return; // blocks have nothing to open
    if (!moved && performance.now() - t0 < tap.ms) onSelect(b.spec.item);
    else {
      // Dropped somewhere new: that is where it floats from now on.
      const p = b.body.GetPosition();
      b.home = {
        x: Math.min(W() - b.r, Math.max(b.r, p.x * PPM)),
        y: Math.min(H() - b.r, Math.max(b.r, p.y * PPM)),
      };
    }
  }

  addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const { x, y } = local(e);
    if (Math.hypot(x - dragging.x0, y - dragging.y0) > dragging.tap.slop) dragging.moved = true;
    dragging.joint.move(x / PPM, y / PPM);
  });
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', () => endDrag(null));

  // --- Pointer current ---------------------------------------------------------
  host.parentElement.addEventListener('pointermove', (e) => {
    const h = host.getBoundingClientRect();
    const x = e.clientX - h.left, y = e.clientY - h.top, t = performance.now();
    const dt = Math.max(1, t - pointer.t) / 1000;
    pointer.vx = (x - pointer.x) / dt / PPM;
    pointer.vy = (y - pointer.y) / dt / PPM;
    Object.assign(pointer, { x, y, t });
  });
  host.parentElement.addEventListener('pointerleave', () => { pointer.x = -1e4; pointer.y = -1e4; });

  // --- Simulation --------------------------------------------------------------
  function forces(time) {
    // The blocks: plain gravity.
    for (const k of blocks) {
      if (dragging?.b === k) continue;
      phys.force(k.body, 0, BLOCK_GRAVITY * k.body.GetMass());
    }
    for (const b of bubbles) {
      // The dragged bubble only follows its mouse joint.
      if (dragging?.b === b) continue;
      // The bubble under the pointer holds still, so it is easy to click.
      if (b.hover && !dragging) { phys.setVelocity(b.body, 0, 0); continue; }
      const p = b.body.GetPosition();
      const m = b.body.GetMass();
      if (falling()) {
        // Phones: plain gravity, no home spot, no drifting.
        phys.force(b.body, 0, PHONE_GRAVITY * m);
        continue;
      }
      let ax = HOME_SPRING * (b.home.x / PPM - p.x);
      let ay = HOME_SPRING * (b.home.y / PPM - p.y);
      const wander = reduceMotion ? 0 : WANDER;
      ax += wander * Math.sin(time * 0.37 + b.phase);
      ay += wander * Math.cos(time * 0.29 + b.phase * 1.7);
      // Only a fast swipe stirs the bubbles, along the swipe; aiming at one does not.
      const d = Math.hypot(p.x * PPM - pointer.x, p.y * PPM - pointer.y);
      const fresh = performance.now() - pointer.t < 100;
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (d < CURRENT_R && fresh && speed > SWIPE) {
        const k = (1 - d / CURRENT_R) * CURRENT * 8;
        ax += k * pointer.vx;
        ay += k * pointer.vy;
      }
      phys.force(b.body, ax * m, ay * m);
    }
  }

  function sync() {
    for (const k of blocks) {
      const p = k.body.GetPosition();
      k.sprite.position.set(p.x * PPM, p.y * PPM);
      k.sprite.rotation = k.body.GetAngle();
    }
    for (const b of bubbles) {
      const p = b.body.GetPosition();
      b.view.position.set(p.x * PPM, p.y * PPM);
      const target = b.hover ? 1.12 : 1;
      b.view.scale.set(b.view.scale.x + (target - b.view.scale.x) * 0.2);
      // The icon disc pops (grows and fades) to show the picture under it, once the
      // bubble has been pointed at or touched; it then stays open.
      if (b.hover || dragging?.b === b) b.spec.seen = true;
      const open = b.picture && b.spec.seen ? 1 : 0;
      b.open = (b.open ?? 0) + (open - (b.open ?? 0)) * 0.2;
      b.sprite.scale.set(1 + 0.5 * b.open);
      b.sprite.alpha = 1 - b.open;
      if (b.hover) placeTip(b);
    }
  }

  const DT = 1 / 60;
  let acc = 0, time = 0;
  // Reduced motion (e.g. "Remove animations" on Android): no drifting on their own,
  // but the bubbles still react to the visitor (dragging, nudging) and settle back.
  app.ticker.add((ticker) => {
    acc += Math.min(ticker.deltaMS / 1000, 0.1);
    while (acc >= DT) { forces(time); phys.step(DT); acc -= DT; time += DT; }
    sync();
  });

  // Only animate while the hero is visible.
  new IntersectionObserver(([e]) => (e.isIntersecting ? app.ticker.start() : app.ticker.stop()))
    .observe(host);

  // The text changes size when fonts load.
  let textTimer = null;
  const textObserver = new ResizeObserver(() => {
    clearTimeout(textTimer);
    textTimer = setTimeout(setTextWalls, 100);
  });
  for (const el of avoid || []) textObserver.observe(el);

  // Pixi's resizeTo only follows window resizes; the hero also grows when fonts load
  // or the text changes, so resize the canvas with it (then rebuild the world).
  let resizeTimer = null;
  new ResizeObserver(() => {
    app.resize();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 150);
  }).observe(host);

  onLookChange((t) => { tok = t; for (const b of bubbles) bake(b); for (const k of blocks) bakeBlock(k); });

  build();

  // Pictures load in the background; a bubble shows its icon until its picture is there.
  // Animated pictures play from their small MP4 copy (a still image with reduced motion).
  for (const spec of specs) {
    const video = !reduceMotion && videoOf(spec.item);
    const url = video || imageOf(spec.item);
    if (!url) continue;
    const asset = video ? { src: url, data: { autoPlay: true, loop: true, muted: true, playsinline: true } } : url;
    Assets.load(asset).then((texture) => {
      spec.media = texture;
      for (const b of bubbles) if (b.spec === spec) bake(b);
    }, () => {});
  }
  return { rebuild: build };
}
