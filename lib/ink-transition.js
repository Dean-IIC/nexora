/*! ink-transition: adds an organic "ink bleed" reveal to a site's EXISTING theme toggle.
 *  Zero dependencies. Does NOT own, change or add any theme, colour, markup or toggle:
 *  it only watches the site's own switch and animates the moment it changes.
 *
 *  How it works: on a real click of the toggle it pauses that click, asks the browser to snapshot
 *  the old page (View Transitions API), replays the click so the site's own code switches theme,
 *  waits for the DOM to settle, then reveals the new snapshot through a spreading ink-shaped clip-path.
 *  Unsupported browsers or reduced-motion users get the site's normal instant switch, untouched.
 *
 *  Usage: import { initInkTransition } from './ink-transition.js';
 *         initInkTransition({ toggleSelector: '#theme-toggle' });
 */
const AUTO_SELECTOR = [
  '[data-theme-toggle]', '[data-toggle-theme]', '#theme-toggle', '#dark-mode-toggle', '#darkModeToggle',
  '.theme-toggle', '.dark-mode-toggle', '.theme-switch', '.mode-toggle',
  '[aria-label*="theme" i]', '[aria-label*="dark mode" i]', '[aria-label*="light mode" i]', '[title*="theme" i]',
].join(',');

// Subtree attributes worth watching for a theme change (kept narrow to avoid animation noise).
const WATCH = ['class', 'data-theme', 'data-bs-theme', 'data-mode', 'data-color-scheme', 'data-color-mode', 'href', 'media'];

const DEFAULTS = {
  toggleSelector: null, // exact selector of the site's existing toggle(s); null = best-effort auto-detect
  duration: 900,        // ms
  points: 72,           // polygon vertices (edge smoothness)
  wobble: 0.09,         // edge irregularity as a fraction of radius
  settleMs: 80,         // wait this long after the last theme-related DOM change before revealing
  maxWaitMs: 400,       // if the site's handler changes nothing within this time, cancel the effect
};

const STYLE_ID = 'ink-transition-style';
// Only touches the view-transition pseudo-elements, plus a short-lived switch-window rule (see below).
const CSS = `
::view-transition-group(root){animation:none}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal;display:block}
html.ink-switching *,html.ink-switching *::before,html.ink-switching *::after{transition:none!important}
`;

let cfg, active = null, replaying = false, bound = false;
const root = document.documentElement;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Precomputed clip-path keyframes: a noisy blob growing from (x, y) until it covers the viewport.
function inkFrames(x, y, frames = 48) {
  const w = innerWidth, h = innerHeight, n = cfg.points;
  const maxR = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.15; // overshoot: noise can't leave gaps
  const ph = [Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28];
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const out = [];
  for (let f = 0; f <= frames; f++) {
    const t = f / frames, e = ease(t), amp = cfg.wobble * Math.sqrt(1 - e); // edge smooths as it spreads
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, k = a + t * 2.2; // slow drift = fluid motion
      const noise = (Math.sin(k * 3 + ph[0]) + 0.6 * Math.sin(k * 5 + ph[1]) + 0.4 * Math.sin(k * 8 + ph[2])) / 2;
      const r = maxR * e * (1 + amp * noise);
      pts.push(`${(x + Math.cos(a) * r).toFixed(1)}px ${(y + Math.sin(a) * r).toFixed(1)}px`);
    }
    out.push(`polygon(${pts.join(',')})`);
  }
  return out;
}

// Resolves true once the site's own code has changed the DOM (and gone quiet), false if nothing changed.
function waitForChange() {
  return new Promise((resolve) => {
    let settle, hard, changed = false;
    const done = (v) => { a.disconnect(); b.disconnect(); clearTimeout(settle); clearTimeout(hard); resolve(v); };
    const bump = () => { changed = true; clearTimeout(settle); settle = setTimeout(() => done(true), cfg.settleMs); };
    const a = new MutationObserver(bump), b = new MutationObserver(bump);
    a.observe(root, { attributes: true });                       // <html> class/style/data-*
    if (document.body) a.observe(document.body, { attributes: true }); // <body> class/style/data-*
    b.observe(root, { attributes: true, subtree: true, attributeFilter: WATCH }); // wrapper classes, stylesheet swaps
    hard = setTimeout(() => done(changed), cfg.maxWaitMs);
  });
}

function run(e, target) {
  const r = target.getBoundingClientRect();
  const keyboard = e.detail === 0 || (!e.clientX && !e.clientY);
  const x = keyboard ? r.left + r.width / 2 : e.clientX;
  const y = keyboard ? r.top + r.height / 2 : e.clientY;
  const init = { bubbles: true, cancelable: true, composed: true, view: window, detail: e.detail, clientX: e.clientX, clientY: e.clientY,
    screenX: e.screenX, screenY: e.screenY, ctrlKey: e.ctrlKey, shiftKey: e.shiftKey, altKey: e.altKey, metaKey: e.metaKey, button: e.button };

  root.classList.add('ink-switching');
  const vt = document.startViewTransition(async () => {
    const changed = waitForChange(); // observe BEFORE the site's handler runs
    replaying = true;
    try { target.dispatchEvent(new MouseEvent('click', init)); } finally { replaying = false; }
    if (!(await changed)) vt.skipTransition(); // not a theme switch after all: drop the effect
  });
  active = vt;
  vt.ready
    .then(() => root.animate({ clipPath: inkFrames(x, y) },
      { duration: cfg.duration, easing: 'linear', pseudoElement: '::view-transition-new(root)' }))
    .catch(() => { /* skipped or interrupted */ });
  vt.finished.catch(() => {}).finally(() => { root.classList.remove('ink-switching'); if (active === vt) active = null; });
}

function onClick(e) {
  if (replaying || !e.isTrusted || e.defaultPrevented || e.button > 0) return;
  if (!document.startViewTransition || reduced()) return; // fall through: site behaves exactly as before
  const target = e.target;
  if (!target?.closest) return;
  const el = target.closest(cfg.toggleSelector || AUTO_SELECTOR);
  if (!el) return;
  if (active) { active.skipTransition(); return; } // user clicked again mid-effect: let the site switch instantly
  e.preventDefault();            // also reverts a checkbox/switch; the replayed click re-applies it
  e.stopImmediatePropagation();  // the site's handler must not run until the old snapshot exists
  run(e, target);
}

export function initInkTransition(options = {}) {
  cfg = { ...DEFAULTS, ...options };
  if (!document.getElementById(STYLE_ID)) {
    const s = document.createElement('style');
    s.id = STYLE_ID; s.textContent = CSS; document.head.appendChild(s);
  }
  if (!bound) { document.addEventListener('click', onClick, true); bound = true; } // capture: runs before site handlers
  return { destroy() { document.removeEventListener('click', onClick, true); bound = false; document.getElementById(STYLE_ID)?.remove(); } };
}
