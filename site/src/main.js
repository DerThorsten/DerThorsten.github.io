import '@fontsource-variable/jost';
import './styles/tokens.css';
import './styles/base.css';

import { initThemeSwitch } from './prefs.js';
import { byId } from './data.js';
import { $ } from './ui/dom.js';
import { initDialog, showItem } from './ui/dialog.js';
import { renderPage } from './ui/page.js';
import { initTiles } from './ui/tiles.js';

initThemeSwitch($('#theme-switch'));
initDialog($('#detail'));
renderPage();
initTiles($('#tile-band-top'), 1);
initTiles($('#tile-band-mid'), 2);
initTiles($('#tile-band-featured'), 3);
initTiles($('#tile-band-bottom'), 0);

// Deep links: /#<id> opens that entry, e.g. #beier2017multicut.
function openFromHash() {
  const item = byId.get(decodeURIComponent(location.hash.slice(1)));
  if (item) showItem(item);
}
addEventListener('hashchange', openFromHash);
openFromHash();

// The canvas gimmicks (PixiJS + Box2D, the biggest part of the code) are loaded
// only after the page is drawn, as a separate chunk, so the text never waits for
// them; if WebGL or Wasm fail, the page still works without them.
import('./bubbles/bubbles.js')
  .then(({ createBubbles }) => createBubbles($('#bubbles'), { onSelect: showItem, avoid: [$('#hero-text')], tip: $('#bubble-tip') }))
  .then(() => document.body.classList.add('bubbles-ready'))
  .catch((err) => console.error('bubbles:', err));
