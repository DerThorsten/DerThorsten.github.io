// The theme (light/dark): ?theme=… in the URL, then the saved choice, then the system
// setting. The current value lives on <html data-theme>.

const THEMES = ['light', 'dark'];

function load() {
  const q = new URLSearchParams(location.search).get('theme');
  if (THEMES.includes(q)) return q;
  try {
    const saved = localStorage.getItem('pref-theme');
    if (THEMES.includes(saved)) return saved;
  } catch { /* storage unavailable */ }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

let current = load();
const listeners = new Set();
document.documentElement.dataset.theme = current;

export const theme = {
  get: () => current,
  set(value) {
    if (value === current) return;
    current = value;
    try { localStorage.setItem('pref-theme', value); } catch { /* storage unavailable */ }
    document.documentElement.dataset.theme = value;
    for (const fn of listeners) fn(value);
  },
  onChange(fn) { listeners.add(fn); },
};

/** Wires the Light/Dark buttons (<button data-theme="…">) inside `group`. */
export function initThemeSwitch(group) {
  const buttons = [...group.querySelectorAll('button')];
  const mark = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === current)));
  buttons.forEach((b) => b.addEventListener('click', () => theme.set(b.dataset.theme)));
  theme.onChange(mark);
  mark();
}
