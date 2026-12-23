// Read the CSS colours (src/styles/tokens.css) for the canvas layers, so the
// bubbles follow the current theme.

import { theme } from '../prefs.js';

export function tokens() {
  const css = getComputedStyle(document.documentElement);
  const v = (name) => css.getPropertyValue(name).trim();
  return {
    bg: v('--bg'),
    text: v('--text'),
    accent: v('--accent'),
    red: v('--red'),
    blue: v('--blue'),
    yellow: v('--yellow'),
    surface2: v('--surface-2'),
    kind: (k) => v(`--kind-${k}`),
    onKind: (k) => v(`--on-kind-${k}`),
    secondKind: (k) => v(`--second-kind-${k}`),
  };
}

/** Re-run `fn` whenever the theme changes (after the CSS has applied). */
export function onLookChange(fn) {
  theme.onChange(() => requestAnimationFrame(() => fn(tokens())));
}
