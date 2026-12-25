/* people.js: the people who stand before the painting and move. Each of them (.p, with data-k) is a still with the film of the same moment laid over it, so that nothing jumps.
   The main page and the head of the series page use it; frame.js runs first. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const hand = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1), (max-height: 470px)'), UA = navigator.userAgent, net = navigator.connection || {};
/* a film with a clear background: Safari, the iPhone and every app on a Mac or an iPad that shows pages with Apple's own engine read one kind, Chrome, Edge and Firefox another; a visitor who saves data keeps the still */
const apple = /iPhone|iPad|iPod/.test(UA) || (/AppleWebKit/.test(UA) && !/Chrom|Android/.test(UA)), kind = apple ? '.mp4' : '.webm', stills = window.frame.calm || net.saveData;
/* paused: everything was told to stand still; quick, slow: what the line has shown so far; after: called as soon as one more film is there */
const P = window.people = { hand, net, apple, kind, stills, paused: false, quick: false, slow: false, after() {} };
try { P.paused = sessionStorage.getItem('still') === '1'; } catch (e) {}

/* after n pictures of a film have really stood on the screen */
const shown = (v, n, f) => { if (!v.requestVideoFrameCallback) { v.addEventListener('timeupdate', f, { once: true }); return; } const go = () => n-- > 1 ? v.requestVideoFrameCallback(go) : f(); v.requestVideoFrameCallback(go); };

/* watches a film come in. may: the line is sure to bring its rest in time, so that nobody ever stops in the middle; all: it is there, or the line is so fast that the others may load too; weak: it would take long (called once) */
const loaded = v => v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0;
function watch(v, may, all, weak) {
  const L = []; let ok = false, rests = 0; const id = setInterval(() => {
    if (!v.isConnected || v.error) { clearInterval(id); return; } const d = v.duration, b = loaded(v), t = performance.now() / 1000; L.push([t, b]); if (L.length > 25) L.shift();
    const r = (b - L[0][1]) / (t - L[0][0]) || 0, lack = d * (1 - .85 * r) - b; rests = v.networkState === 1 ? rests + 1 : 0; const here = b > d - .25 || v.played.length && v.readyState > 2 && (rests > 7 || L.length > 24 && b === L[0][1]);
    if (!ok && (here || b > (r > 3 ? .5 : 2) && lack < 0)) { ok = true; P.quick = r > 3 || here && L.length < 12; may(); }
    if (ok) { if (here || r > 3) { clearInterval(id); all(); } }
    else if (weak && L.length > 24 && lack > 4 * r && (r || v.played.length)) { L.length = 0; const w = weak; weak = null; w(); }
  }, 80);
}

/* ---- people: the film starts at the very picture that stands there, and goes round without an end ---- */
function film(p) {
  if (stills) return null; if (p.v) return p.v; if (p.bad > 2) { if (performance.now() - p.fell < 4000) return null; p.bad = 0; }      /* three times in vain: a pause, then once more */
  const v = p.v = document.createElement('video'); v.muted = v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true;
  /* the light film wherever the window does not show more than it holds, and on a slow line */
  p.full = P.quick; p.light = hand.matches || P.slow || $('img', p).getBoundingClientRect().height * devicePixelRatio < 800; const load = () => { v.src = `/assets/home/m/${p.dataset.k}${p.light ? '-s' : ''}${kind}`; }; load();
  v.addEventListener('error', () => { if (p.v !== v) return; p.bad = (p.bad || 0) + 1; p.fell = performance.now(); drop(p); if (p.want) run(p); }); p.append(v);
  /* it may start, and does so at once, and a phone begins to load; but it waits at its first picture until the line is sure */
  v.addEventListener('playing', () => { if (!p.sure) v.pause(); else if (!p.up) { p.up = true; shown(v, 2, () => { p.classList.add('on'); shown(v, 2, () => p.classList.add('off')); }); } });
  watch(v, () => { p.sure = true; if (p.want) run(p); }, () => { p.full = true; P.after(); }, p.light ? null : () => { P.slow = p.light = true; load(); if (p.want) run(p); });
  return v;
}
/* whoever is no longer on the page makes room */
function drop(p) { const v = p.v; p.v = null; p.sure = p.up = p.full = false; p.classList.remove('on', 'off'); v.removeAttribute('src'); v.load(); v.remove(); }
const later = new Set();
function run(p) { const v = film(p); if (!v || P.paused) return; later.delete(p); const q = v.play(); if (q) q.catch(() => { if (p.want && p.v === v) later.add(p); }); }
function move(p, on) { if (stills || p.want === on && !later.has(p)) return; p.want = on; if (on) run(p); else { later.delete(p); if (p.v) p.v.pause(); } }
/* a phone that will not play by itself starts with the first touch */
addEventListener('pointerup', () => later.forEach(p => move(p, true)), { passive: true });
const again = () => { if (!document.hidden) $$('.p').forEach(p => { if (p.want && p.v && p.v.paused && !P.paused) p.v.play().catch(() => {}); }); };
document.addEventListener('visibilitychange', again);
/* the line was gone for a while and is back: whoever stood still because of it moves again */
addEventListener('online', () => $$('.p').forEach(p => { p.bad = 0; if (p.want && !p.v) run(p); }));
/* a page the browser has kept comes back with films that count as running but stand still: they are started anew */
addEventListener('pageshow', e => { if (!e.persisted) return; $$('.p video').forEach(v => v.pause()); again(); });
Object.assign(P, { shown, watch, film, drop, run, move });

/* everything can be made to stand still, for those who need it; the choice holds for the visit */
const still = $('#still');
if (still) {
  const label = () => { still.textContent = P.paused ? 'Play the moving pictures' : 'Pause the moving pictures'; };
  if (stills) still.remove(); else {
    label(); still.addEventListener('click', () => { try { sessionStorage.setItem('still', P.paused ? '0' : '1'); } catch (e) {} dispatchEvent(new CustomEvent('still', { detail: !P.paused })); });
    /* also from the letter window, whose picture has a button of its own */
    addEventListener('still', e => { P.paused = !!e.detail; label(); $$('.p').forEach(p => { if (p.v) { if (P.paused) p.v.pause(); else if (p.want) p.v.play().catch(() => {}); } }); });
  }
}
})();
