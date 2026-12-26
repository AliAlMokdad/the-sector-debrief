/* audience.js: the audience dashboard in its frame on /audience/. It is kept on its own site and tells this page how high it is.
   On a large window the frame is as high as the dashboard, so that only the page scrolls. On a phone the dashboard has the whole screen under the bar and scrolls by itself. */
(() => {
'use strict';
const HOME = 'https://alialmokdad.github.io', KEEP = 'sd-audience', VIEW = 'sd-audience-view', DEEP = 'sd-audience-deep', small = matchMedia('(max-width: 640px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const frame = () => document.getElementById('audience-frame');
let part = location.hash.slice(1), settle = 0;          // a part of the dashboard to go to (/audience/#map), once the dashboard can say where it is
let heard = null;                                       // the frame that has already reported: it stands, whatever becomes of the question whether it is there
let late = 0;                                           // the place on the page to come back to: the page grows after it has opened
let deep = 0, now = 0;                                  // on a phone the dashboard scrolls by itself: how far down one was, for coming back and for a refresh
let card = '', held = 0;                                // the part of the dashboard on the screen: kept when a phone is turned or unfolded

/* on a phone an open region of the dashboard is a step, and its open list of countries another one: Back closes them, one after the other */
let depth = 0, onward = false; const step = () => +(history.state && history.state.list) || 0, N = window.navigation;
if (N && N.addEventListener) N.addEventListener('currententrychange', e => { onward = !!e.from && e.from.index >= 0 && N.currentEntry.index > e.from.index; });
addEventListener('popstate', () => {
  if (location.hash === '#contact') return;          // the letter lies over the dashboard: what is open there stays open
  const d = step(); if (d > depth) {          // a step that was left behind when the page was built anew: Forward goes on over it to the page after it, and where there is none one stays
    if (N && N.currentEntry) history.go(onward && N.canGoForward ? 1 : -d); else try { history.replaceState({ ...history.state, list: undefined }, ''); } catch (e) {} return; }
  if (d === depth) return; depth = d; try { frame().contentWindow.postMessage({ type: 'sd-audience-shut', to: d }, HOME); } catch (e) {} });

let view = 'all'; const VIEWS = ['all', 'video', 'audio', 'website'];          // the open tab: kept when a phone is turned, and over a refresh
/* without the dashboard the page says its number in words */
const none = () => { const k = document.documentElement.classList; k.remove('one-screen'); k.add('no-board'); };
/* it was only slow, or the phone was turned and it is asked for again */
const back = () => { const k = document.documentElement.classList; if (k.contains('no-board')) { k.remove('no-board'); k.toggle('one-screen', small.matches); } };

/* the line was gone when the frame was asked for: as soon as its page can be had the board comes after all */
let tries = 0, soon = 0;
const again = ms => { clearTimeout(soon); soon = setTimeout(() => { const f = frame(), mine = () => frame() === f && heard !== f; if (!mine()) return; fetch(f.dataset.src.split('#')[0], { mode: 'no-cors', cache: 'no-store' }).then(() => { if (mine()) open(); }, () => { if (mine()) again(Math.min(30000, 2000 * 2 ** ++tries)); }); }, ms); };
addEventListener('online', () => { if (document.documentElement.classList.contains('no-board') && heard !== frame()) again(300); });

/* always a new frame with its address already in place: a frame that is sent somewhere later becomes a step in the history,
   and the browser's Back would then lead from one state of the dashboard to another instead of to the page before */
function open() {
  { const s = step(); depth = 0; if (s) history.go(-s); }          // after a refresh, or with the phone turned, nothing is open any more: the steps for it are taken back, so that the next Back leads to the page before
  const f = frame(), c = f.cloneNode(false); c.removeAttribute('style'); c.name = 'audience-' + Date.now().toString(36);          // a name of its own: when Back or Forward loads this page anew, Safari would otherwise put the empty frame it remembers in its place
  const low = innerWidth > 1180 && innerHeight < Math.max(727, 764 + (innerWidth - 1440) * .383) + 14;          // a low window: the number, the map and the weeks of the year come together, so that they are on the screen at once
  c.src = f.dataset.src.replace('#all', (small.matches ? '?standalone=1' + (deep ? '&y=' + deep : '') + '#' : low ? '?h=' + innerHeight + '#' : '#') + view); deep = 0;
  c.addEventListener('load', () => { setTimeout(ask, 120); setTimeout(ask, 900); }, { once: true });
  f.replaceWith(c); back(); document.documentElement.classList.toggle('one-screen', small.matches);
  if (window.AbortController) { const stop = new AbortController(), t = setTimeout(() => stop.abort(), 9000); fetch(c.src.split('#')[0], { mode: 'no-cors', signal: stop.signal }).then(() => clearTimeout(t), e => { if (frame() !== c || heard === c) return; none(); again(e && e.name === 'AbortError' ? 30000 : 2000); }); }          // a frame does not say that its page is missing
}
function ask() {
  const f = frame(), here = part && part !== 'contact' && document.getElementById(part);          // a part of this page itself (/audience/#listen): it has moved down with the dashboard
  if (here) { to(here.getBoundingClientRect().top + scrollY, 'instant'); if (!settle) settle = setTimeout(() => { part = ''; settle = 0; }, 1500); return; }
  if (part && part !== 'contact' && f.contentWindow) try { f.contentWindow.postMessage({ type: 'sd-audience-where', what: part, now: !!held }, HOME); } catch (e) {}
}
const to = (y, how) => scrollTo({ top: Math.max(0, y), behavior: how || (calm.matches ? 'auto' : 'smooth') });

addEventListener('message', e => {
  const f = frame(), d = e.data; if (e.origin !== HOME || !d || typeof d !== 'object' || e.source !== f.contentWindow) return;
  const at = () => f.getBoundingClientRect().top + scrollY + d.top;
  if (d.type === 'sd-audience-none') return none(); heard = f; back();
  if (d.type === 'sd-audience-at') { if (typeof d.what === 'string' && /^[a-z-]{0,24}$/.test(d.what) && (small.matches || !part)) { card = d.what; now = small.matches && d.y > 0 ? Math.round(d.y) : 0; if (small.matches && held) { part = ''; held = 0; } } return; }
  if (d.type === 'sd-audience-view' && VIEWS.includes(d.view)) { if (d.view !== view) now = 0; view = d.view; try { sessionStorage.setItem(VIEW, view); } catch (e) {} return; }
  if (d.type === 'sd-audience-list') { const is = step(); depth = Number.isInteger(d.deep) ? Math.max(0, Math.min(2, d.deep)) : d.open ? 1 : 0; if (depth > is) try { for (let k = is + 1; k <= depth; k++) history.pushState({ ...history.state, list: k }, ''); } catch (e) {} else if (depth < is) history.go(depth - is); return; }
  if (d.type === 'sd-audience-long') { if (small.matches && d.height > 0) { f.style.setProperty('--tall', Math.ceil(d.height) + 'px'); f.style.setProperty('--wide', innerWidth + 'px'); } return; }          // for paper only: css/pages.css
  if (d.type === 'sd-audience-height' && Number.isFinite(d.height) && d.height > 0 && !small.matches) {
    const h = Math.ceil(d.height) + 'px', other = f.style.height !== h; f.style.height = h; if (late) { to(late, 'instant'); setTimeout(() => { late = 0; }, 1500); } if (other) ask();          // it answers every question with its height as well: only another height is a reason to ask again
  } else if (d.type === 'sd-audience-pos' && Number.isFinite(d.top) && part && d.what === part) {
    to(at() - 80, held ? 'instant' : ''); if (!settle) settle = setTimeout(() => { part = ''; settle = held = 0; }, 1500);
  } else if (d.type === 'sd-audience-scroll' && Number.isFinite(d.top) && !small.matches) {          // a country was chosen on the map: its row comes to the middle of the window
    late = 0; to(at() - Math.max(0, (innerHeight - (d.height || 40)) / 2));
  }
});

/* coming back, or a refresh: the same place as before */
const way = (performance.getEntriesByType('navigation')[0] || {}).type;
if (way === 'back_forward' || way === 'reload') try { late = +sessionStorage.getItem(KEEP) || 0; if (small.matches) deep = now = +sessionStorage.getItem(DEEP) || 0; const v = sessionStorage.getItem(VIEW); if (VIEWS.includes(v)) view = v; } catch (e) {}
if (late) { history.scrollRestoration = 'manual'; part = ''; }
addEventListener('pagehide', () => { try { sessionStorage.setItem(KEEP, Math.round(scrollY)); sessionStorage.setItem(DEEP, small.matches ? now : 0); } catch (e) {} });
['wheel', 'touchstart', 'keydown'].forEach(t => addEventListener(t, () => { late = 0; part = ''; }, { passive: true }));

/* on a large window this page scrolls and the dashboard does not: it is asked which of its parts stands there */
let quiet = 0; addEventListener('scroll', () => { if (small.matches) return; clearTimeout(quiet); quiet = setTimeout(() => { const f = frame(); if (heard === f) try { f.contentWindow.postMessage({ type: 'sd-audience-what', y: innerHeight * .4 - f.getBoundingClientRect().top }, HOME); } catch (e) {} }, 160); }, { passive: true });

addEventListener('hashchange', () => { part = location.hash.slice(1); ask(); });

open();
/* Safari and Firefox say a moment after 'resize' that the phone was turned */
let was = small.matches; const turned = () => { if (small.matches === was || matchMedia('print').matches) return; was = small.matches; part = card; held = card ? 1 : 0; clearTimeout(settle); settle = 0; open(); };
addEventListener('resize', turned);
/* a style sheet that came late moves the frame: Chrome then no longer draws what stands fixed in it (the tabs at the foot of a phone) until the frame is drawn anew */
let stood = frame().getBoundingClientRect().top; addEventListener('resize', () => { const f = frame(), t = f.getBoundingClientRect().top; if (small.matches && t !== stood) { f.style.transform = 'translateZ(0)'; setTimeout(() => { f.style.transform = ''; }, 60); } stood = t; });
if (small.addEventListener) small.addEventListener('change', turned);
})();
