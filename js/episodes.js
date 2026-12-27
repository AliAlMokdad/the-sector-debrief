// ═══════════════════════════════════════════════════
// THE SECTOR DEBRIEF · Episodes (/episodes/)
// The page is written by scripts/build-pages.js, which also puts window.EP into it from js/data.js.
// Pictures and films: assets/episodes. What each file is, and how to make them for a new episode, is in the project's README.
// ═══════════════════════════════════════════════════
(() => {
'use strict';
if (document.querySelector('ul.plain')) return;       // this script came too late: the plain list has taken its place
/* a page from before the new website that this browser has kept for a few minutes: it is fetched once more, with everything that belongs to it */
if (!document.getElementById('bar')) {
  let go = false; try { go = !sessionStorage.getItem('anew'); sessionStorage.setItem('anew', '1'); } catch (e) {}
  if (go) location.reload(); else document.documentElement.classList.remove('wait');
  return;
}
const EP = window.EP, N = EP.length, by = n => EP.find(e => e.n === n);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 760px), (max-height: 500px) and (pointer: coarse)');
const upright = matchMedia('(max-width: 760px) and (max-aspect-ratio: 1/1)'), narrow = matchMedia('(max-width: 520px) and (max-aspect-ratio: 1/1)'), bill = document.getElementById('bill'), billPic = document.getElementById('billPic');
const mouse = matchMedia('(hover: hover) and (pointer: fine)');
const keyed = el => { try { return el.matches(':focus-visible'); } catch (e) { return true; } };      // Safari before 15.4 does not know the word
/* everything can be made to stand still, for those who need it; the choice holds for the visit, on every page */
let halted = false; try { halted = sessionStorage.getItem('still') === '1'; } catch (e) {}
const pad = n => String(n).padStart(2, '0');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* one sentence each, taken from the episode's own description */
const LINE = {
  15: 'Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad look back on a year of The Sector Debrief, with no guest and no plan.',
  14: 'Around 1,500 volunteers on the ground, vendors reassessed almost weekly, and the decision to innovate.',
  13: 'His rule: when you ask me to do more, tell me also what to stop.',
  12: 'Act, as a verb, has two meanings. You can take action, or you can be an actor in a performance.',
  11: 'St John never had to localise, because it was locally led by design, and Susan is candid about what that costs.',
  10: 'While the sector talked about what to cut, this became a space for what could be.',
  9: 'What do you tell someone about a career in humanitarian and development work now that the old pathway in has broken?',
  8: 'What risk actually is once you stop treating it as compliance.',
  7: 'Ali Al Mokdad opens with a Sunday morning at his door. A family with two children, collecting donations for an NGO.',
  6: 'What is civil society for, and why are people no longer experiencing it as a public good?',
  5: 'Identity and positionality, and how individuals present themselves in different spaces.',
  4: 'Three decades of experience distilled into a conversation on balancing authenticity with institutional survival.',
  3: 'Values under stress, and the uncomfortable but necessary changes the sector keeps deferring.',
  2: 'What \u201csector\u201d actually encompasses, and whether it still holds relevance.',
  1: 'This won\u2019t be a polished podcast. It will be honest.'
};
const TONE = { 1: '#2e1733', 2: '#1f1840', 3: '#2f1338', 4: '#2d1c2c', 5: '#241c3c', 6: '#2a1b36', 7: '#30152f', 8: '#2e1738', 9: '#241a3a', 10: '#291c3a', 11: '#1a2340', 12: '#2a1a38', 13: '#271b3c', 14: '#311730', 15: '#2e1834' };
/* the painted grounds of the cards in the row of episodes (ground-0 to -7), and their colour until the picture is there. By the episode's number: warm and cool take turns, and a new episode has its ground by itself */
const SHADES = ['#2d4b6f', '#72372c', '#485416', '#533674', '#085158', '#702940', '#333993', '#94400b'];
/* The films, one line for each episode: a line taken out leaves that episode with its still picture.
   cut: seconds where the picture moves to another person. face: where each of them sits, % of the width.
   tall: the same seconds in the upright film NN-top.mp4, which opens the page on a phone; only the newest episode needs it. */
const FILM = {
  15: { cut: [2.68, 7.28], face: [50, 44, 47], tall: [2.8, 5.8] },
  14: { cut: [4.4, 7.6, 10.8], face: [49, 54, 57, 50] },
  13: { cut: [4.4, 7.6], face: [45, 51, 52] },
  12: { cut: [4.4, 7.6], face: [56, 50, 54] },
  11: { cut: [4.4, 7.6, 10.8], face: [48, 58, 49, 55] },
  10: { cut: [4.4, 7.6, 10.8], face: [61, 46, 58, 58] },
  9: { cut: [4.4, 7.6], face: [53, 58, 54] },
  8: { cut: [4.4, 7.6, 10.8], face: [49, 58, 58, 53] },
  7: { cut: [4.4, 7.6], face: [58, 56, 53] },
  6: { cut: [4.4, 7.6], face: [58, 58, 47] },
  5: { cut: [4.4, 7.6, 10.8], face: [58, 45, 55, 56] },
  4: { cut: [4.4, 7.6, 10.8], face: [59, 58, 51, 54] },
  3: { cut: [4.4, 7.6], face: [53, 58, 56] },
  2: { cut: [4.4, 7.6], face: [50, 58, 57] },
  1: { cut: [4.6, 9.2], face: [57, 60, 56] }
};
/* how close the big picture is: size, and how far it moves up, so no face ends behind the row */
const NEAR = { 15: [0.88, 0], 14: [0.66, 0.03], 13: [0.81, 0.13], 12: [0.77, 0.12], 11: [0.7, 0.08], 10: [0.66, 0], 9: [0.75, 0], 8: [0.73, 0], 7: [0.9, 0.05], 6: [0.88, 0], 5: [0.67, 0.02], 4: [0.67, 0], 3: [0.75, 0], 2: [0.68, 0], 1: [0.76, 0] };
const OPEN = { 15: 0.52, 12: 1.48, 6: 8.08, 3: 1.92, 2: 1 };      // seconds: where a film begins, when its picture is not its first moment
const faces = n => (FILM[n] || { face: [50] }).face, mean = n => faces(n).reduce((a, b) => a + b) / faces(n).length / 100;
const part = (n, t, of = 'cut') => ((FILM[n] || {})[of] || []).filter(c => t >= c - .02).length;
function aim(n, k, box) {                       // which part of a wide picture a narrower window shows, so the face stays in the middle
  const f = faces(n), c = f[Math.min(k, f.length - 1)] / 100, v = box.clientWidth / box.clientHeight / (16 / 9);
  box.style.setProperty('--px', v < .99 ? Math.min(100, Math.max(0, (c - v / 2) / (1 - v) * 100)) + '%' : '50%');
}
/* a new episode works before its pictures are made: it shows its YouTube picture and stands still */
const HOME = location.pathname, BASE = '/assets/episodes/', V = '?v=7', made = n => n in TONE, tone = n => TONE[n] || '#2a1a38';
const m = (n, k) => made(n) ? `${BASE}${pad(n)}-${k}.webp${V}` : `https://i.ytimg.com/vi/${by(n).youtube}/maxresdefault.jpg`, mv = (n, k = '') => `${BASE}${pad(n)}${k}.mp4${V}`, dim = (n, k) => m(made(n) ? n : EP.find(e => made(e.n)).n, k);
const line = e => LINE[e.n] || (/^.{20,}?[.!?](?=\s|$)/.exec(e.description.trim()) || [e.description])[0];
const day = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const month = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const size = t => t.length <= 20 ? '' : t.length <= 38 ? 'm' : t.length <= 62 ? 'l' : 'x';
const theme = t => t === 'Localization' ? 'Localisation' : t;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.2v15.6L20 12z"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const nice = t => t.replace(/'/g, '\u2019');
const ttl = s => esc(s).replace(/ of The Sector Debrief/, '\u00a0of <span class="nw" translate="no">The Sector Debrief</span>');
const facts = e => `<p class="facts"><b>Episode ${e.n}${e.guest ? ' with ' + esc(nice(e.guest)) : ''}</b><span><span>${day(e.date)}</span><span>${esc(e.duration)}</span></span></p>`;

/* ---------- the room: one tiny picture per speaker, blurred when it was made, so nothing is blurred here ---------- */
const room = $('#room'); let lit = '', roomN = 0, roomT;
function light(n, wait = 0, who = part(n, OPEN[n] || 0)) {
  clearTimeout(roomT); roomN = n;
  roomT = setTimeout(() => {
    const k = who ? `l${who + 1}` : 'l', key = n + k; if (lit === key) return; lit = key;
    const d = new Image(); d.className = 'lit'; d.alt = ''; d.src = dim(n, k);
    d.decode().catch(() => {}).then(() => {
      if (lit !== key) return; room.append(d); d.offsetWidth; d.classList.add('on');
      $$('.lit', room).slice(0, -1).forEach(o => { clearTimeout(o._t); o._t = setTimeout(() => o.remove(), 1100); });
    });
  }, wait);
}
const follow = (n, t, box, of) => { const k = part(n, t, of); if (box._k === k) return; box._k = k; if (n === roomN) light(n, 0, k); if (phone.matches && of === 'cut') aim(n, k, box); };

/* ---------- one film at a time ---------- */
function film(src) {
  const v = document.createElement('video');
  v.muted = v.defaultMuted = true; v.playsInline = true; v.loop = true; v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
  v.src = src; return v;
}
let kept = null;                                // the next film, loading while the hand is on its card
function keep(n, k) { const s = mv(n, thin() ? '-s' : k); if (!FILM[n] || kept && kept.s === s || on && on.n === n) return; if (kept) drop(kept.v); kept = { s, v: film(s) }; }
function drop(v) { if (!v) return; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
let on = null, left = { n: 0, t: 0, at: 0 };        // the film playing now, and where the last one stopped
let held = null;                                    // the film of the big picture: it stops where it is, and goes on from there
const thin = () => { const c = navigator.connection; return c && (c.saveData ? 2 : /2g|3g/.test(c.effectiveType) ? 1 : 0); };
function run(box, n, k) {
  const tall = k === '-top', of = tall ? 'tall' : 'cut'; if (on && on.box === box && on.k === k) return;
  hush(); if (held && held.box === box && !still.matches && !halted) { on = held; held = null; box._k = -1; on.v.play().catch(() => {}); return; }
  const slow = thin(), series = n === 'series'; if (!box || halted || !series && !FILM[n] || still.matches || slow === 2 || (series || tall) && slow || tall && !FILM[n].tall) return;      // the still picture stays when a film cannot or should not play
  const s = series ? `${BASE}series${k}.mp4${V}` : mv(n, slow ? '-s' : k), ready1 = kept && kept.s === s, v = ready1 ? kept.v : film(s); if (ready1) kept = null; on = { box, v, n, k }; box._k = -1; if (tall) box.style.removeProperty('--px'); box.append(v);
  const from = series || tall ? 0 : left.n === n && performance.now() - left.at < 2600 ? left.t : OPEN[n] || 0; if (from) { const go = () => { v.currentTime = from; }; if (v.readyState) go(); else v.addEventListener('loadedmetadata', go, { once: true }); }
  let there = !from;                              // the first picture shown is the one asked for
  const mine = () => on && on.v === v, up = () => { if (!mine() || v.classList.contains('on')) return; v.classList.add('on'); if (box._a) setTimeout(() => { if (mine()) settle(box._a); }, 500); }, each = (_, f) => { if (!mine()) return; if (!there && Math.abs(f.mediaTime - from) > .4) return void v.requestVideoFrameCallback(each); there = true; up(); if (FILM[n] && FILM[n][of]) { follow(n, f.mediaTime, box, of); v.requestVideoFrameCallback(each); } };
  if (v.requestVideoFrameCallback) { v.requestVideoFrameCallback(each); v.addEventListener('playing', () => setTimeout(up, 260), { once: true }); }   // shown once there is a picture to show
  else { v.addEventListener('playing', () => setTimeout(up, 60), { once: true }); if (FILM[n] && FILM[n][of]) v.addEventListener('timeupdate', () => { if (mine()) follow(n, v.currentTime, box, of); }); }
  v.play().catch(() => {});
}
const letGo = () => { if (held) drop(held.v); held = null; };
function hush(hold) {                           // hold: the picture stops where it is and leaves with its card
  if (!on) return; const { v, n, k, box } = on; if (k !== '-top') left = { n, t: v.currentTime, at: performance.now() }; v.pause();
  if (stage.contains(box) && v.classList.contains('on') && !still.matches && !phone.matches) { held = on; on = null; return; } on = null;
  if (!hold) v.classList.remove('on'); setTimeout(() => drop(v), hold ? 520 : 440);
}
function grab(box) {                            // the frame on screen right now, so a card grows without a jump
  const v = box && $$('video.on', box).filter(o => !o.closest('.heads')).pop(); if (!v || !v.videoWidth) return null;
  const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0); c.card = v.classList.contains('once'); return c;
}
const seen = (el, part = .5) => {
  if (!el || !el.isConnected) return false; const r = el.getBoundingClientRect();
  return r.height > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= r.height * part;
};
let grown = null, decideT;
const laid = () => { const l = $('#contact'); return !!l && l.hasAttribute('open') || document.documentElement.classList.contains('menu-open'); };      // the letter window or the phone's menu (js/frame.js) lies over the page
['frame:open', 'frame:gone', 'frame:menu'].forEach(k => addEventListener(k, () => decide(0)));
const decide = (w = 60) => { clearTimeout(decideT); decideT = setTimeout(choose, w); };
function choose() {
  if (!awake()) nap(); else wake();
  if (document.hidden || !cinema.hidden || !finder.hidden || laid()) return hush();
  if (!sheet.hidden) { const b = $('.hero .mv', sheet); return sheet.classList.contains('there') && seen(b, .35) ? run(b, shown, '') : hush(); }
  if (grown) return run($('.mv', grown), +grown.dataset.n, devicePixelRatio > 1.2 ? '' : '-s');
  if (phone.matches) return seen(billPic, .3) ? thin() ? hush() : run($('.pan', billPic), EP[0].n, narrow.matches ? '-top' : '') : teaser();
  if (seen(stage, .4)) return run($('.scene .mv', scenes), EP[0].n, '');
  teaser();
}
const teaser = () => seen(reel, .5) ? run(reel, 'series', upCard.matches ? '-t' : '') : hush();
document.addEventListener('visibilitychange', () => decide());
addEventListener('scroll', () => decide(120), { passive: true });
addEventListener('resize', () => { armed = null; ungrow(); decide(200); });

/* ---------- the cards are alive: each film plays once, and comes to rest on its own picture ---------- */
const CARD = new Set(EP.map(e => e.n).filter(made));           // an episode taken out of this list keeps its cards as pictures
const AGAIN = 6000, ended = {}, bad = new Set(), miss = {}, acts = new Set();
let beat = 0, ready = false, barred = false;       // barred: the browser will not start a film before a touch
const calm = () => halted || still.matches || thin() > 0, awake = () => !document.hidden && sheet.hidden && cinema.hidden && finder.hidden && !laid();
const eyes = new IntersectionObserver(l => l.forEach(x => {
  const a = x.target._a; if (!a) return; const r = x.intersectionRatio;
  if (r >= .6 && !a.seen) { a.seen = performance.now(); a.due = rested(a); tend(); }
  else if (r < .6 && a.seen) { a.seen = 0; a.due = false; }
  if (r === 0) settle(a);
}), { threshold: [0, .6] });
const rested = a => performance.now() - (ended[a.key] || -1e6) >= AGAIN;
const fits = a => CARD.has(a.n) && !bad.has(a.key) && !calm() && !barred && a.el.isConnected && (!a.when || a.when());
const busy = () => [...acts].filter(a => a.st === 'play').length + (on ? 1 : 0), room4 = () => busy() < (phone.matches ? 3 : 11);
function live(el, n, k, when) { const a = { el, n, key: `${pad(n)}-${k}`, when, v: null, st: '', seen: 0, due: false }; el._a = a; acts.add(a); eyes.observe(el); return el; }
const twin = a => [...acts].some(o => o !== a && o.key === a.key && o.st === 'play');
const tend = (w = 0) => { if (!beat) beat = setTimeout(turn, w); };
function turn() {                               // one starts, the next follows a moment later, left to right and top to bottom
  beat = 0; if (!ready || !awake() || grown || !room4()) return;
  const t = performance.now(), all = [...acts].filter(a => a.due && a.st !== 'play' && fits(a)), list = all.filter(a => rested(a) && !twin(a)); if (!list.length) return void (all.length && tend(700));      // the same film is never on the screen twice at once
  const spot = new Map(list.map(a => { const r = a.el.getBoundingClientRect(); return [a, Math.round(r.top / 24) * 1e5 + r.left]; })), a = list.sort((x, y) => spot.get(x) - spot.get(y))[0];
  const w = 240 - (t - a.seen); if (w > 0) return tend(w);      // a card that only flies past does not load anything
  begin(a); tend(phone.matches ? 180 : 70);
}
function begin(a) {
  a.due = false; a.st = 'play'; let v = a.v; const mine = () => a.v === v && a.st === 'play';
  if (!v) {
    v = a.v = document.createElement('video'); v.className = 'once'; v.muted = v.defaultMuted = true; v.playsInline = true; v.preload = 'none'; v.disablePictureInPicture = true; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
    v.addEventListener('ended', () => { if (a.v === v) rest(a); }); v.addEventListener('error', () => { if (a.v !== v) return; free(a); if ((miss[a.key] = (miss[a.key] || 0) + 1) > 2) bad.add(a.key); else { a.due = !!a.seen; tend(1200); } decide(0); });
    v.src = `${BASE}${a.key}.mp4${V}`; $('img', a.el).after(v);
  } else if (v.currentTime) v.currentTime = 0;
  const up = () => { if (mine()) { clearTimeout(a.t); v.classList.add('on'); } };
  if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(up); else v.addEventListener('playing', () => setTimeout(up, 60), { once: true });
  clearTimeout(a.t); a.t = setTimeout(() => { if (mine() && !v.classList.contains('on')) { free(a); tend(); decide(0); } }, 9000);      // too slow: the picture stays
  v.play().catch(e => { if (e.name === 'NotAllowedError') { barred = true; free(a); decide(0); } });
}
function rest(a) {
  if (hot === a && !grown && awake()) { a.v.currentTime = 0; a.v.play().catch(() => {}); return; }      // still pointed at: once more, from the same picture
  a.st = 'rest'; ended[a.key] = performance.now(); tend(); if (opened() === a.el) decide(0); }
function settle(a) {                            // back to the picture
  if (!a.v) return; if (a.st === 'play' || a.st === 'nap') ended[a.key] = performance.now(); clearTimeout(a.t); a.st = ''; a.v.pause(); a.v.classList.remove('on'); if (a.v.currentTime) a.v.currentTime = 0; tend(300);
}
function free(a) { clearTimeout(a.t); a.st = ''; const v = a.v; a.v = null; drop(v); }
function bury(box) { acts.forEach(a => { if (box.contains(a.el)) { eyes.unobserve(a.el); free(a); acts.delete(a); } }); }
function again(a) { if (a && ready && a.st !== 'play' && !grown && awake() && fits(a) && rested(a) && !twin(a) && room4()) begin(a); }
let hot = null, hotT;
function heat(a) {                              // the card under the hand
  if (hot === a) return; hot = a; clearTimeout(hotT); if (!a) return; const n = a.n;
  if (grown && !grown.contains(a.el)) ungrow();      // the card that was open gives way at once
  if (!calm()) hotT = setTimeout(() => keep(n, a.el.closest('.card') && devicePixelRatio <= 1.2 ? '-s' : ''), a.el.closest('.card') ? 0 : 180);
  if (!ready || !awake() || grown || a.st === 'play' || !fits(a)) return;
  acts.forEach(o => { if (o !== a && o.key === a.key && o.st === 'play') settle(o); });
  for (const o of acts) { if (room4()) break; if (o !== a && o.st === 'play') settle(o); }
  begin(a);
}
const opened = () => grown ? $('.mv', grown) : null;
function nap() { acts.forEach(a => { if (a.st === 'play') { a.st = 'nap'; a.v.pause(); } }); }
function wake() { acts.forEach(a => { if (a.st === 'nap') { if (a.seen && fits(a)) { a.st = 'play'; a.v.play().catch(() => {}); } else settle(a); } }); tend(); }
function tidy() {                               // what no longer fits stops, what is more than a screen away is let go
  const W = innerWidth, H = innerHeight;
  acts.forEach(a => { if (!a.v) return; if (!fits(a)) return a.when && !calm() ? settle(a) : free(a); const r = a.el.getBoundingClientRect(); if (!r.width || r.right < -W || r.left > 2 * W || r.bottom < -H || r.top > 2 * H) free(a); });
}
let tidyT; const sweep = () => { clearTimeout(tidyT); tidyT = setTimeout(tidy, 500); };
addEventListener('scroll', sweep, { passive: true }); addEventListener('resize', sweep); still.addEventListener('change', () => { letGo(); tidy(); hush(); decide(); });
{ const b = $('#still'), label = () => { b.textContent = halted ? 'Play the moving pictures' : 'Pause the moving pictures'; };
  if (still.matches) b.remove(); else { label(); b.addEventListener('click', () => { try { sessionStorage.setItem('still', halted ? '0' : '1'); } catch (e) {} dispatchEvent(new CustomEvent('still', { detail: !halted })); }); }
  addEventListener('still', x => {                 // also from the letter window, whose picture has a button of its own
    halted = !!x.detail; label(); if (halted) { hush(); letGo(); acts.forEach(a => { if (a.st) settle(a); }); } else { acts.forEach(a => { a.due = !!a.seen; }); tend(); decide(0); }
  }); }
['pointerup', 'keydown'].forEach(k => addEventListener(k, () => { if (on && on.v.paused) on.v.play().catch(() => {}); if (!barred) return; barred = false; acts.forEach(a => { a.due = !!a.seen; }); tend(); decide(); }, { passive: true }));

/* ---------- pieces ---------- */
const scene = n => `<div class="box mv" style="--face:${mean(n)};--k:${(NEAR[n] || [1])[0]};--up:${(NEAR[n] || [1, 0])[1]};background-image:url(${m(n, 'w')})"><img src="${m(n, 'b')}" alt=""></div>`;
const words = (e, h = 'h2') => `<${h} class="${size(e.title)}">${ttl(e.title)}</${h}>${facts(e)}<p class="line">${esc(line(e))}</p>`;
function say(box, html, wait = 200) {           // old words go first, the new ones arrive after the picture
  clearTimeout(box._t); box.classList.add('late'); box.classList.remove('in'); box.classList.add('out');
  box._t = setTimeout(() => { box.innerHTML = html; box.classList.remove('out'); box.offsetWidth; box.classList.add('in'); }, still.matches ? 0 : wait);
}

/* ---------- the stage: the newest episode ---------- */
const stage = $('#stage'), scenes = $('#scenes'), wordsBox = $('#words');
/* the middle button, or Ctrl or Cmd with a click: the page of the episode in a new tab */
const aside = (ev, e) => { if (!(ev.button === 1 || ev.ctrlKey || ev.metaKey)) return false; ev.preventDefault(); window.open(`/episodes/${e.slug}/`, '_blank', 'noopener'); return true; };
/* the title under a card: whole, in two lines. A long one is set a little smaller; one that still will not go
   keeps its first phrase here and is whole everywhere else */
const first = t => t.split(/, |\. /)[0].replace(/\.$/, ''), LEAD = { 8: 'Rethinking Risk Management' };
function fit(list = $$('.cap b')) {
  const low = phone.matches && Math.min(innerWidth, innerHeight + 1) <= 391 && (innerWidth <= 370 || innerHeight <= 500) ? 12 : 13;
  list.forEach(b => {
    const e = by(+b.dataset.t); if (!e || !b.offsetWidth) return;
    const set = t => {                          // true when it goes into two lines
      b.style.fontSize = ''; b.textContent = t; let f = parseFloat(getComputedStyle(b).fontSize); const over = () => b.offsetHeight > f * 1.2 * 2.4;
      while (f > low && over()) b.style.fontSize = (f = Math.max(low, f - .5)) + 'px'; return !over();
    };
    if (!set(e.title)) set(LEAD[e.n] || first(e.title));
  });
}
function newest() {
  const e = EP[0], c = document.createElement('div'); c.className = 'scene'; c.innerHTML = scene(e.n); scenes.textContent = ''; scenes.append(c); c.offsetWidth; c.classList.add('on');
  say(wordsBox, words(e), 0); light(e.n); decide(300);
}
/* over the film the bar is clear; it gets its ground before the words of the film reach it */
const film1 = () => { const h = $('h2', bill); return h ? Math.min(bill.offsetHeight * .5, bill.offsetHeight - (bill.getBoundingClientRect().bottom - h.getBoundingClientRect().top) - $('#bar').offsetHeight - 24) : 6; };
let wT; const place = () => { wT = 0; if (document.body.style.position) return; $('#bar').classList.toggle('over', scrollY <= (phone.matches ? film1() : 60)); };
addEventListener('scroll', () => { if (!wT) wT = requestAnimationFrame(place); }, { passive: true });
$('#stAbout').addEventListener('click', () => open(EP[0].n, $('.scene .box', scenes)));
$('#stWatch').addEventListener('click', () => watch(EP[0].n));
/* ---------- the phone: the newest episode fills the screen, then rows under the thumb ---------- */
{ const e = EP[0]; bill.style.setProperty('--tone', tone(e.n));
  billPic.innerHTML = `<span class="pan mv"><picture><source media="${narrow.media}" srcset="${m(e.n, 'top')}"><img ${phone.matches ? 'fetchpriority="high"' : 'loading="lazy"'} src="${m(e.n, 'b')}" alt=""></picture></span>`;
  $('#billWords').innerHTML = `<h2 class="${size(e.title)}">${ttl(e.title)}</h2>${facts(e)}`; }
$('#hdWatch').addEventListener('click', () => watch(EP[0].n));
[billPic, $('#hdAbout')].forEach(b => b.addEventListener('click', () => open(EP[0].n, null)));

/* ---------- what is coming ---------- */
narrow.addEventListener('change', () => { hush(); decide(200); });      // the phone is folded or unfolded while the film runs
const upCard = upright, soon = document.createElement('section');
soon.className = 'soon'; soon.setAttribute('aria-labelledby', 'soonT');
soon.innerHTML = `<div class="reel mv"><img alt="" decoding="async"></div>
  <div class="tale"><p class="when">Coming late January 2027</p><h2 id="soonT">Practicing <em>Tomorrow\u2019s</em> Humanity</h2><p class="sub">Conversations with those building what comes next.</p></div><a class="whole" href="/practicing-tomorrows-humanity/" tabindex="-1" aria-hidden="true"></a>
  <div class="acts"><a class="watch" href="/practicing-tomorrows-humanity/announcement/">Read the announcement</a><a class="about" href="/practicing-tomorrows-humanity/">About the series</a></div>
  <div class="with"><span class="marks"><img src="/assets/series/sd-badge.webp" width="64" height="64" alt="The Sector Debrief" loading="lazy"><img src="/assets/series/chl-logo-white.svg" width="196" height="64" alt="Centre for Humanitarian Leadership" loading="lazy"></span></div>`;
const reel = $('.reel', soon), reelStill = () => { $('img', reel).src = `${BASE}series${upCard.matches ? '-t' : ''}.webp${V}`; };
{ const o = new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)) { reelStill(); o.disconnect(); upCard.addEventListener('change', () => { reelStill(); hush(); decide(200); }); } }, { rootMargin: '130% 0px' }); o.observe(reel); }
{ const o = new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)) { soon.classList.add('in'); o.disconnect(); } }, { threshold: .35 }); o.observe(soon); }

/* ---------- the row of episodes: the title on a colour, and under it everyone who speaks, small and equal ---------- */
/* the portraits are one picture and one short film: the circles are cut out here, each a little over the one before it */
const D = 160, STEP = 138, RING = 7, cast = n => faces(n).length, MASK = {};
const mask = k => MASK[k] = MASK[k] || (() => {
  const w = D + (k - 1) * STEP, c = [...Array(k).keys()].map(i => `<circle cx="${D / 2 + i * STEP}" cy="80" r="${D / 2 + RING}" fill="#000"/><circle cx="${D / 2 + i * STEP}" cy="80" r="${D / 2 - 1}" fill="#fff"/>`).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${D}"><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${D}">${c}</mask><rect width="${w}" height="${D}" mask="url(#m)"/></svg>`).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')}")`;
})();
const brief = e => size(e.title) === 'x' ? LEAD[e.n] || first(e.title) : e.title;      // the longest titles: their first phrase here, whole in the opened card
const tile = e => `<img class="ground" src="/assets/episodes/ground-${e.n % 8}.webp" alt="" loading="lazy" width="640" height="691"><span class="no">Ep ${e.n}</span><b class="${size(brief(e))}">${ttl(brief(e))}</b>` + (made(e.n) ? `<span class="heads" style='--w:${(D + (cast(e.n) - 1) * STEP) / D};-webkit-mask-image:${mask(cast(e.n))};mask-image:${mask(cast(e.n))}'><img src="${m(e.n, 't')}" alt="" loading="lazy" width="${D + (cast(e.n) - 1) * STEP}" height="${D}"></span>` : '');
const spotOf = el => { const r = el.getBoundingClientRect(); if (!el.classList.contains('tile')) return r; const h = r.width * .5625, top = r.top + (r.height - h) / 2; return { left: r.left, top, width: r.width, height: h, bottom: top + h }; };      // where a wide picture leaves a card and comes back to it

/* ---------- the rows ---------- */
const ROWS = [
  ['All episodes', EP, 't'],
  ['With guests', EP.filter(e => e.guest), 'g']
];
const rows = $('#rows');
let given = false;                                 // focus handed back after closing: the card has it, but does not open again
const hand = el => { given = true; el.focus({ preventScroll: true }); given = false; };
let growT, armed = null, spot = null;              // a card grows for a hand that moves to it, not when the page slides under a resting pointer
const moved = p => !!spot && (p.clientX !== spot[0] || p.clientY !== spot[1]);
addEventListener('pointermove', p => {
  if (p.pointerType === 'mouse' && moved(p)) { const c = p.target.closest && p.target.closest('.card'); heat(c && c._live || null); }
  spot = [p.clientX, p.clientY];
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => heat(null));
addEventListener('scroll', () => { if (grown && !seen(grown, .25)) ungrow(); }, { passive: true });      // an opened card that has left the screen closes, so the rest can play
ROWS.forEach(([name, list, pic]) => {
  const s = document.createElement('section'); s.className = 'row' + (pic === 't' ? ' tall' : ''); s.setAttribute('aria-label', name);
  s.innerHTML = `<h2>${name}</h2><div class="rail"><div class="track"></div>
    <button class="nudge l" type="button" tabindex="-1" aria-label="Back along ${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg></button>
    <button class="nudge r" type="button" tabindex="-1" aria-label="Further along ${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg></button></div>`;
  const track = $('.track', s);
  list.forEach(e => {
    const c = document.createElement('div'); c.className = 'card'; c.dataset.n = e.n;
    c.innerHTML = `${pic === 't' ? `<div class="pic tile" aria-hidden="true" style="--ground:${SHADES[e.n % 8]}">${tile(e)}</div>` : `<div class="pic mv"><img src="${m(e.n, pic)}" alt="" loading="lazy" width="800" height="450"></div>`}
      <a class="hit" href="/episodes/${e.slug}/" draggable="false"><span class="sr">Open episode ${e.n}, ${esc(e.title)}${e.guest ? ', with ' + esc(nice(e.guest)) : ''}</span></a>
      ${pic === 't' ? '' : `<p class="cap" aria-hidden="true"><b data-t="${e.n}">${ttl(e.title)}</b><span class="by">${esc(nice(e.guest || ''))}</span></p>`}`;
    const small = pic === 't' ? $('.heads', c) : $('.pic', c), film = c._live = small ? live(small, e.n, pic)._a : null;
    $('.hit', c).addEventListener('click', x => { if (x.metaKey || x.ctrlKey || x.shiftKey || x.altKey) return; x.preventDefault(); open(e.n, phone.matches ? null : grown === c ? $('.mv', c) : $('.pic', c)); if (from) from = $('.pic', c); });
    if (mouse.matches) {
      c.addEventListener('pointermove', p => { if (p.pointerType === 'mouse' && armed !== c && grown !== c && moved(p)) { armed = c; point(c, grown ? 200 : 320); } });
      c.addEventListener('pointerleave', () => { armed = null; clearTimeout(growT); if (grown === c) growT = setTimeout(ungrow, 90); });
    }
    /* _w: only the window lost the focus, and hands it back to the card later: no step of the keyboard. _k: the keyboard stands on this card */
    $('.hit', c).addEventListener('focus', x => { const h = x.target; if (h._w) return void (h._w = false); if (given || !keyed(h)) return; c.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: still.matches ? 'auto' : 'smooth' }); if (!phone.matches) { h._k = true; heat(film); point(c, 420); } });
    $('.hit', c).addEventListener('blur', x => { const h = x.target; h._w = document.activeElement === h; h._k = false; clearTimeout(growT); if (hot === film) heat(null); if (grown === c) ungrow(); });
    track.append(c);
  });
  const l = $('.nudge.l', s), r = $('.nudge.r', s);
  const ends = () => { l.classList.toggle('can', track.scrollLeft > 8); r.classList.toggle('can', track.scrollLeft < track.scrollWidth - track.clientWidth - 8); };
  let midT; const middle = () => {                 // on the phone, the card that comes to rest in the middle plays again
    if (!phone.matches || !seen(track, .5)) return; const c = track.getBoundingClientRect(), x = c.left + c.width / 2, d = o => { const r = o.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - x); };
    again([...track.children].reduce((a, b) => d(b) < d(a) ? b : a)._live);
  };
  track.addEventListener('scroll', () => {
    ends(); sweep(); if (grown) { armed = null; ungrow(); } clearTimeout(midT);
    midT = setTimeout(() => { middle(); const f = document.activeElement; if (f && f._k && !grown && !phone.matches && track.contains(f)) point(f.closest('.card'), 60); }, 180);      // the row has slid under the keyboard: now its card opens
  }, { passive: true });
  let goal = null, goalT;
  [[l, -1], [r, 1]].forEach(([b, d]) => b.addEventListener('click', () => {            // a page at a time, always landing on the edge of a card
    const w = $('.card', track).offsetWidth + parseFloat(getComputedStyle(track).columnGap), g = parseFloat(getComputedStyle(track).paddingLeft), page = Math.max(1, Math.floor((track.clientWidth - g) / w));
    ungrow(); goal = Math.min(track.scrollWidth - track.clientWidth, Math.max(0, (Math.round((goal === null ? track.scrollLeft : goal) / w) + d * page) * w));      // a second press counts from where the first one leads
    clearTimeout(goalT); goalT = setTimeout(() => { goal = null; }, 700); track.scrollTo({ left: goal, behavior: still.matches ? 'auto' : 'smooth' });
  }));
  rows.append(s); requestAnimationFrame(ends); addEventListener('resize', ends);
  if (pic === 't') rows.append(soon);                                     // straight after the episodes, before the guests
});
const point = (c, w) => { clearTimeout(growT); growT = setTimeout(() => grow(c), w); };
function grow(c) {
  if (grown === c || phone.matches || !sheet.hidden || !cinema.hidden || !finder.hidden) return; if (grown) ungrow();
  const t = !!$('.tile', c), w = c.offsetWidth, h = t ? c.offsetHeight : w * .5625, W = Math.max(w * (t ? 1.36 : 1.16), Math.min(w * 1.5, 440)), r = c.getBoundingClientRect(), g = parseFloat(getComputedStyle(c.parentNode).paddingLeft);
  const dx = Math.min(Math.max(r.left - (W - w) / 2, g), document.documentElement.clientWidth - g - W) - r.left;
  const e = by(+c.dataset.n);
  if (!$('.big', c)) {
    const b = document.createElement('div'); b.className = 'big';
    b.innerHTML = `${t ? `<div class="mv" style="background-image:url(${m(e.n, 'w')})"><img src="${m(e.n, 'b')}" alt=""></div>` : ''}<h3>${ttl(e.title)}</h3>${facts(e)}<p class="line">${esc(line(e))}</p>`;
    const go = document.createElement('button'); go.className = 'go'; go.type = 'button'; go.tabIndex = -1; go.setAttribute('aria-label', 'Watch episode ' + e.n); go.innerHTML = PLAY;
    go.addEventListener('mousedown', x => x.preventDefault()); go.addEventListener('click', () => { hand($('.hit', c)); watch(e.n); });      // the focus stays with the card, or it would close under the press
    c.insertBefore(b, c.firstChild); c.append(go); b.offsetWidth;
  }
  c.style.setProperty('--aw', w + 'px'); c.style.setProperty('--ah', c.offsetHeight + 'px'); c.style.setProperty('--bw', W + 'px'); c.style.setProperty('--sc', W / w); c.style.setProperty('--dx', dx + 'px');
  const tall = $('.big', c).offsetHeight, top = Math.max(76, Math.min(t ? r.top + (h - tall) / 2 : r.top - (W * .5625 - h) * .3, innerHeight - tall - 14));      // whole on the screen: clear of the header, clear of the foot
  { const k = c.parentNode, more = Math.max(0, r.top - top - 340), less = Math.max(0, top + tall - r.top - c.offsetHeight - 230);      // room for a card that opens far above or below its row
    k.style.padding = more || less ? `${360 + more}px var(--g) ${260 + less}px` : ''; k.style.margin = more || less ? `${-360 - more}px 0 ${-260 - less}px` : ''; }
  c.style.setProperty('--dy', top - r.top + 'px'); c.style.setProperty('--bh', tall + 'px'); c.style.setProperty('--sy', tall / h); $('.big', c).offsetWidth;
  c.closest('.row').classList.add('lift'); c.classList.add('grown'); grown = c; over(r.left + dx, r.left + dx + W, top);
  decide(120);
}
/* what an opened card would lie over in the big picture steps back meanwhile: no half button looks out from under it */
function over(x0, x1, y) { $$('#words>*,.acts', stage).forEach(o => { const q = o.getBoundingClientRect(); o.classList.toggle('under', !!x1 && q.bottom > y && q.right > x0 && q.left < x1); }); }
function ungrow() {
  if (!grown) return; const c = grown, row = c.closest('.row'); grown = null; hush();
  c.classList.remove('grown'); c.classList.add('last'); over(); tend(400);
  setTimeout(() => { c.classList.remove('last'); if (!grown || grown.closest('.row') !== row) { row.classList.remove('lift'); c.parentNode.style.padding = c.parentNode.style.margin = ''; } }, 320); decide(340);
}

/* ---------- the episode panel ---------- */
const sheet = $('#sheet'), veil = $('#veil'), finder = $('#finder'), cinema = $('#cinema');
/* whoever comes back stands where they were. Safari gives a card or a button that is pressed no focus, so what was pressed last is remembered */
let pressed = null; addEventListener('click', e => { pressed = e.target.closest && e.target.closest('a,button'); }, true);
const here = () => document.activeElement && document.activeElement !== document.body ? document.activeElement : pressed;
const TITLE = document.title; let shown = 0, want = 0, from = null, back = null, keptY = 0, keptW = 0, keptE = null, locked = false;
function lockPage(y) {                          // nothing behind an open sheet can move
  const mid = y && !locked && [...document.elementsFromPoint(innerWidth / 2, innerHeight / 2)].find(x => x !== $('#main') && $('#main').contains(x)) || null;
  [$('#main'), $('#bar'), $('.end'), $('#skip'), $('#still')].forEach(o => { if (o) o.inert = y; }); if (locked === y) return; locked = y; const h = document.documentElement, b = document.body;
  if (y) {
    const w = innerWidth - h.clientWidth, e = here(), r = e && $('#main').contains(e) && e.getBoundingClientRect(); keptY = scrollY; keptW = innerWidth;
    keptE = r && r.height && r.bottom > 0 && r.top < innerHeight ? e : mid; h.style.overflow = 'hidden';
    if (phone.matches) b.style.cssText = `position:fixed;left:0;right:0;top:${-keptY}px`; else if (w) { b.style.paddingRight = w + 'px'; h.style.setProperty('--sbw', w + 'px'); }
  } else { h.style.overflow = ''; h.style.removeProperty('--sbw'); const p = b.style.position; b.style.cssText = ''; if (p) scrollTo(0, keptY); putBack();
    if (p && innerWidth !== keptW && keptE && keptE.isConnected) { const c = keptE.closest('.card,.bill') || keptE, r = c.getBoundingClientRect(); if (r.height) scrollTo(0, scrollY + r.top - Math.max(70, (innerHeight - r.height) / 2)); } }      // the phone was turned meanwhile: the number belongs to the other side, the card does not
}
const slim = () => sheet.style.setProperty('--sbs', sheet.offsetWidth - sheet.clientWidth + 'px');      // the panel's own scrollbar takes room: measured while the panel is there
function fill(n) {
  const e = by(n); shown = n; document.title = `${e.title} | The Sector Debrief`;
  const listen = `<a href="https://open.spotify.com/${e.spotify ? 'episode/' + e.spotify : 'show/1igMsRaLcEY9DN64GBDKbW'}" target="_blank" rel="noopener">Spotify</a><a href="https://podcasts.apple.com/podcast/id1861790994${e.apple ? '?i=' + e.apple : ''}" target="_blank" rel="noopener">Apple Podcasts</a>`;
  sheet.innerHTML = `<div class="bar"><button class="shut" type="button" aria-label="Close">${CROSS}</button></div><div class="page" style="--tone:${tone(n)}">
    <div class="hero"><div class="scene">${scene(n)}</div>
      <div class="say"><div class="words late"><h2 id="shTitle" class="${size(e.title)}">${ttl(e.title)}</h2>${facts(e)}<p class="line">${esc(line(e))}</p>
        <div class="acts"><button class="watch" type="button">${PLAY}Watch</button><a class="about" href="/episodes/${e.slug}/${e.transcript ? '#transcript' : ''}">${e.transcript ? 'Read the transcript' : 'The episode page'}</a></div></div></div></div>
    <div class="body"><p class="tell">${esc(e.description.trim())}</p>
      <dl class="side">${e.guest ? `<dt>Guest</dt><dd>${esc(nice(e.guest))}${e.role ? '<br>' + esc(e.role) : ''}</dd>` : ''}<dt>Themes</dt><dd>${e.themes.map(t => `<button type="button" data-t="${esc(theme(t))}">${esc(theme(t))}</button>`).join('')}</dd><dt>Listen</dt><dd>${listen}</dd></dl></div>
    <div class="others"><h3>Other episodes</h3><ol>${EP.filter(o => o.n !== n).map(o => `<li><button class="other" type="button" data-n="${o.n}"><img src="${m(o.n, 'g')}" alt="" loading="lazy" width="800" height="450"><div><strong>${ttl(o.title)}</strong><em${o.guest ? '' : ' class="solo"'}>${o.guest ? `${esc(nice(o.guest))}<i>, </i>` : ''}<i>${esc(o.duration)}</i></em><span>${esc(line(o))}</span></div><em>${esc(o.duration)}</em></button></li>`).join('')}</ol></div>
  </div>`;
  slim();
  $('.watch', sheet).onclick = () => watch(n); $('.shut', sheet).onclick = () => history.back();
  $$('.side [data-t]', sheet).forEach(b => b.onclick = () => find(b.dataset.t));
  $$('.other', sheet).forEach(b => b.onclick = () => { const k = +b.dataset.n; history.replaceState({ v: 'ep', n: k }, '', HOME + '#episode-' + k); swap(k); });
}
const tall = matchMedia('(min-width: 761px) and (max-aspect-ratio: 1/1)');
const glide = { duration: 400, easing: 'cubic-bezier(.32,.72,0,1)' };
/* a picture wider than the panel ends where the panel ends, and gets there on its way: its edges go straight from the card's to the panel's, or back. Measured in the picture's own size, which grows meanwhile */
const beyond = (p, h) => { const r = p.right - h.right, l = h.left - p.left; return r > .5 || l > .5 ? [Math.max(0, r), Math.max(0, l)] : null; };
const cut = ([r, l], v = 1) => `inset(0 ${r * v}px 0 ${l * v}px round ${l ? 20 * v : 0}px ${r ? 20 * v : 0}px 0 0)`;
const edged = (past, s, out) => Array.from({ length: 11 }, (_, i) => { const e = i / 10; return { clipPath: cut(past, (out ? 1 - e : e) / (s + (1 - s) * e)) }; });
function flyer(n, a, b, { opt, pic, was, into, soft } = {}) {   // one picture, from where it was to where it will be
  const f = document.createElement('div'), hero = into && into.getBoundingClientRect(); f.className = 'flyer';
  f.style.cssText = `left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px;background-image:url(${m(n, 'w')});${hero ? `--L:${b.left - hero.left}px;--tone:${tone(n)}` : ''}`;
  const past = hero && beyond(b, hero); if (past) f.style.clipPath = cut(past);
  if (pic) f.append(pic); else f.innerHTML = `<img src="${m(n, 'b')}" alt="">${was ? `<img class="was" src="${was}" alt="">` : ''}`;
  if (into) { if (soft) f.classList.add('soft'); else if (!tall.matches) f.classList.add('melts'); into.insertBefore(f, $('.say', into)); } else document.body.append(f);
  if (past) f.animate(edged(past, a.width / b.width), { ...glide, ...opt });
  return [f, f.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})` }, { transform: 'none' }], { ...glide, ...opt })];
}
function open(n, el, push = true) {
  if (sheet._end) sheet._end(true); if (!sheet.hidden) return; want = 0; back = here(); from = el; const a = el && spotOf(el), pic = grab(el), im = el && $('img', el), was = im && /-g\./.test(im.src) ? im.src : null; ungrow(); clearTimeout(growT); hush(); nap();
  fill(n); lockPage(true); sheet.inert = false; veil.hidden = sheet.hidden = false; slim(); sheet.scrollTop = 0; sheet.classList.remove('on', 'there');
  if (push) history.pushState({ v: 'ep', n }, '', HOME + '#episode-' + n);
  const w = $('.words', sheet), there = () => { if (shown !== n || !sheet.classList.contains('on')) return; sheet.classList.add('there'); decide(40); }, move = !still.matches, fly = move && !phone.matches && a && a.width;
  sheet.classList.toggle('rise', move && !fly); sheet.style.removeProperty('--pull');
  veil.offsetWidth; sheet.offsetWidth; veil.classList.add('on'); sheet.classList.add('on'); light(n, 120); $('.shut', sheet).focus({ preventScroll: true });
  if (!fly) { setTimeout(there, move && phone.matches ? 400 : 0); setTimeout(() => w.classList.add('in'), move ? 200 : 0); return; }
  const soft = !!el.closest('.stage'), [f, an] = flyer(n, a, $('.hero .box', sheet).getBoundingClientRect(), { pic, was, soft, into: $('.hero', sheet) });
  if (soft) { from = null; f.animate([{ opacity: 0 }, { opacity: 1 }], 200); }
  setTimeout(() => { if (!sheet.hidden) w.classList.add('in'); }, 320);            // the words come as the picture settles
  const land = () => { f.remove(); sheet.removeEventListener('scroll', land); }; sheet.addEventListener('scroll', land);
  an.finished.catch(() => {}).then(() => {
    there(); let gone = 0; const off = () => { if (!gone++) f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: pic && pic.card ? 300 : 80, fill: 'forwards' }).finished.then(land); };
    if (!pic) return setTimeout(off, 40); const t = setInterval(() => { const v = $('.hero video.on', sheet); if (!v) return; clearInterval(t); if (!pic.card) v.style.transition = 'none'; setTimeout(off, pic.card ? 420 : 16); }, 20); setTimeout(() => { clearInterval(t); off(); }, 1300);
  });
}
function swap(n) {
  want = n; hush(); const p = $('.page', sheet);
  p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still.matches ? 1 : 200, fill: 'forwards' }).finished.then(() => {
    if (want !== n || !shown) return;             // closed, or another one asked for, in the meantime
    want = 0; fill(n); from = null; sheet.scrollTop = 0; sheet.classList.remove('rise'); sheet.classList.add('on', 'there'); light(n);
    $('.page', sheet).animate([{ opacity: 0 }, { opacity: 1 }], { duration: still.matches ? 1 : 300 });
    setTimeout(() => $('.words', sheet).classList.add('in'), 120); $('.shut', sheet).focus({ preventScroll: true }); decide(300);
  });
}
let veilT;
function clear(dark) {                          // dark: something else comes at once, so the veil goes on from the darkness it has
  sheet.hidden = true; clearTimeout(veilT); if (dark) veilT = setTimeout(() => { if (!veil.classList.contains('on')) veil.hidden = true; }, 420); else veil.hidden = true;
  sheet.classList.remove('on', 'there', 'rise', 'held'); sheet.style.removeProperty('--pull'); sheet.style.pointerEvents = ''; sheet.innerHTML = '';
}
function shut() {
  if (sheet.hidden || !shown) return; const n = shown, src = from && from.isConnected ? from : null, a = $('.hero .box', sheet).getBoundingClientRect(), near = sheet.scrollTop < a.height * .5, pic = grab($('.hero .mv', sheet)); hush();
  veil.classList.remove('on'); sheet.style.pointerEvents = 'none'; light(EP[0].n, 60); lockPage(false); shown = want = 0; document.title = TITLE; const b = src && spotOf(src), left = [];
  const done = dark => { if (sheet._end !== done) return; sheet._end = null; clear(dark === true); left.forEach(x => x.cancel ? x.cancel() : x.remove()); decide(120); }; sheet._end = done;      // called early when a panel is wanted again before this one has gone
  if (phone.matches) { sheet.classList.remove('held', 'on'); setTimeout(() => done(), still.matches ? 0 : 400); }              // down, from wherever the finger left it
  else if (b && b.width && near && b.bottom > 0 && b.top < innerHeight && !still.matches) {
    const hero = $('.hero', sheet).getBoundingClientRect(), [f, an] = flyer(n, a, b, { pic }), card = src.classList.contains('tile');
    if (!tall.matches) { const s = a.width / b.width; f.style.setProperty('--tone', tone(n)); f.style.setProperty('--C', hero.width / s + 'px'); f.style.setProperty('--L', (a.left - hero.left) / s + 'px'); f.classList.add('leaves'); const past = beyond(a, hero); if (past) f.animate(edged(past, s, 1), glide); }      // it leaves as soft as it stood there, and clears on the way
    left.push(f, sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }));
    $('.hero .scene', sheet).style.visibility = 'hidden'; $$('.say,.body,.others', sheet).forEach(x => x.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: 'forwards' }));      // the picture flies alone
    if (card) f.animate([{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0, offset: .9 }, { opacity: 0 }], { duration: glide.duration, fill: 'forwards' });                          // and melts into the paint of its card
    an.finished.then(() => { if (sheet._end !== done) return; left.shift(); if (card) f.remove(); else f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }).finished.then(() => f.remove()); done(); });
  } else { const w = sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: still.matches ? 1 : 300, fill: 'forwards' }); left.push(w); w.finished.then(() => done(), () => {}); }
  if (back && back.isConnected) hand(back);
}
const away = () => { if (shown) history.back(); };
/* beside the panel: only a press that begins there. Words marked with the mouse may end there */
let down = null; sheet.addEventListener('pointerdown', e => { down = e.target; });
veil.addEventListener('click', away); sheet.addEventListener('click', e => { if (e.target === sheet && down === sheet) away(); });
sheet.addEventListener('scroll', () => decide(120), { passive: true });      // its film stops out of sight and comes back
/* the phone: a finger takes the sheet down from its top */
let grip = null;
sheet.addEventListener('touchstart', e => { if (grip && grip.on) letgo(); grip = phone.matches && e.touches.length === 1 && sheet.scrollTop <= 0 && shown ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp, d: 0, on: false } : null; }, { passive: true });
sheet.addEventListener('touchmove', e => {
  if (!grip) return; const t = e.touches[0], y = t.clientY - grip.y, x = Math.abs(t.clientX - grip.x);
  if (!grip.on) { if (y < -4 || x > 10 && x > y) { grip = null; return; } if (y < 6) return; grip.on = true; sheet.classList.add('held'); }
  e.preventDefault(); grip.v = (y - grip.d) / Math.max(1, e.timeStamp - grip.t); grip.d = Math.max(0, y); grip.t = e.timeStamp;
  sheet.style.setProperty('--pull', grip.d + 'px'); veil.style.opacity = Math.max(.2, 1 - grip.d / innerHeight);
}, { passive: false });
const letgo = () => {
  if (!grip || !grip.on) return void (grip = null); const { d, v } = grip; grip = null; veil.style.opacity = '';
  if (d > innerHeight * .2 || d > 24 && v > .5) away(); else { sheet.classList.remove('held'); sheet.style.removeProperty('--pull'); }
};
sheet.addEventListener('touchend', letgo); sheet.addEventListener('touchcancel', letgo);

/* ---------- watch, inside the page ---------- */
let wback = null;
let playing = 0;
function watch(n, push = true) {
  if (cinema._end) cinema._end(); if (sheet._end) sheet._end(true); const e = by(n); playing = n; if (!cinema.contains(document.activeElement)) wback = here(); ungrow(); clearTimeout(growT); hush(); nap();
  cinema.innerHTML = `<img class="wash" src="${dim(n, 'l')}" alt=""><div class="screen" style="background-image:url(${m(n, 'w')})"><iframe title="${esc(e.title)}" src="https://www.youtube-nocookie.com/embed/${e.youtube}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen onload="this.classList.add('here')"></iframe></div>
    <div class="below"><div><p>${ttl(e.title)}</p>${facts(e)}</div><button type="button">Close</button></div>`;
  cinema.setAttribute('aria-label', `Watch episode ${n}, ${e.title}`);
  cinema.hidden = false; cinema.offsetWidth; cinema.classList.add('on'); if (sheet.hidden) lockPage(true); sheet.inert = true;
  if (push) history.pushState({ v: 'watch', n }, '', HOME + '#watch-' + n);
  const b = $('.below button', cinema); b.onclick = () => history.back(); b.focus({ preventScroll: true });
}
function leave() {
  if (cinema.hidden || !cinema.classList.contains('on')) return; cinema.classList.remove('on'); if (full()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  const f = $('iframe', cinema); if (f) f.remove();
  sheet.inert = false; if (sheet.hidden) lockPage(false);
  const t = setTimeout(cinema._end = () => { clearTimeout(t); cinema._end = null; cinema.hidden = true; cinema.innerHTML = ''; decide(80); }, still.matches ? 0 : 400);
  if (wback && wback.isConnected) hand(wback);
}
const full = () => document.fullscreenElement || document.webkitFullscreenElement;

/* ---------- find ---------- */
let fback = null;
const people = EP.filter(e => e.guest).map(e => e.guest), themes = [...new Set(EP.flatMap(e => e.themes.map(theme)))].sort((a, b) => a.localeCompare(b, 'en'));
const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u2019']/g, '').replace(/is(e|es|ed|ing|ation|ations)\b/g, 'iz$1');
finder.innerHTML = `<form class="ask" role="search"><input type="search" id="q" autocomplete="off" spellcheck="false" aria-label="Name, theme or title" placeholder="Name, theme or title"><button class="shut" type="button" aria-label="Close">${CROSS}</button></form>
  <div class="look"><div class="names"><div><h3>People</h3><p class="flow">${people.map(p => `<button type="button" aria-pressed="false" data-q="${esc(p)}">${esc(nice(p))}</button>`).join('')}</p></div><div><h3>Themes</h3><p class="flow">${themes.map(p => `<button type="button" aria-pressed="false" data-q="${esc(p)}">${esc(p)}</button>`).join('')}</p></div></div>
  <div class="hits">${EP.map(e => `<button type="button" data-n="${e.n}"><img src="${m(e.n, 'g')}" alt="" loading="lazy" width="800" height="450"><b>${ttl(e.title)}</b><i>${e.guest ? esc(nice(e.guest)) : month(e.date)}</i></button>`).join('')}<p class="none" hidden>No episode found. The essays are on the <a href="/blog/">Blog</a>.</p></div></div><p class="sr" id="count" role="status"></p>`;
const q = $('#q'), hay = Object.fromEntries(EP.map(e => [e.n, ' ' + flat([e.title, e.guest || '', (e.guest || '').replace(/['\u2019]/g, ' '), (e.hosts || ['Kim Kucinskas', 'Thomas Jepson-Lay', 'Ali Al Mokdad']).join(' '), e.themes.map(theme).join(' '), e.themes.join(' '), e.description].join(' ')).replace(/[^a-z0-9]+/g, ' ')]));
let tellT = 0;
function sift() {
  const v = flat(q.value.trim()), exact = themes.find(t => flat(t) === v), num = /^(?:#|ep(?:isode)?\.?)?\s*(\d{1,2})$/.exec(v); let c = 0;
  $$('.hits button', finder).forEach(b => { const e = by(+b.dataset.n), ok = !v || (num ? e.n === +num[1] : exact ? e.themes.some(t => theme(t) === exact) || (hay[e.n] + ' ').includes(' ' + v.replace(/[^a-z0-9]+/g, ' ') + ' ') : v.split(/[^a-z0-9]+/).every(w => hay[e.n].includes(' ' + w) || w.length > 4 && w.endsWith('s') && hay[e.n].includes(' ' + w.slice(0, -1)))); b.hidden = !ok; c += ok; });
  finder.classList.toggle('asked', !!v); clearTimeout(tellT); tellT = setTimeout(() => { $('#count').textContent = !v ? '' : c === 1 ? '1 episode' : c ? c + ' episodes' : 'No episode found'; }, 500); $('.none', finder).hidden = c > 0; $$('.names button', finder).forEach(b => b.setAttribute('aria-pressed', String(!!v && flat(b.dataset.q) === v)));
  clearTimeout(askT); askT = setTimeout(note, 350); const h = history.state; if (h && h.v === 'find') said[h.id] = q.value;
}
q.addEventListener('input', () => { sift(); if (phone.matches) finder.scrollTop = 0; }); $('.ask', finder).addEventListener('submit', e => { e.preventDefault(); const r = q.value.trim() && $('.hits button:not([hidden])', finder); if (r) r.focus(); });
$$('.names button', finder).forEach(b => b.onclick = () => { q.value = flat(q.value.trim()) === flat(b.dataset.q) ? '' : b.dataset.q; sift(); if (phone.matches) { q.blur(); finder.scrollTop = 0; } });
/* a result opens as a step of its own: Back comes to the results again */
$$('.hits button', finder).forEach(b => b.onauxclick = ev => { if (ev.button === 1) aside(ev, by(+b.dataset.n)); });
$$('.hits button', finder).forEach(b => b.onclick = ev => {
  const n = +b.dataset.n; if (aside(ev, by(n))) return; note(); findY = finder.scrollTop; finder.hidden = true; finder.classList.remove('on'); sheet.inert = false; history.pushState({ v: 'ep', n }, '', HOME + '#episode-' + n);
  if (sheet.hidden) { lockPage(false); open(n, null, false); back = $('#findOpen'); } else show(n);
});
$('.ask .shut', finder).onclick = () => { note(); history.back(); };
const asked = v => HOME + (v.trim() ? '?search=' + encodeURIComponent(v.trim()) : '#find'); let askT, findY = 0; const said = {};      // the words of every search on this visit, as they were typed
const note = () => { clearTimeout(askT); const s = history.state; if (s && s.v === 'find' && s.q !== q.value && finder.classList.contains('on')) history.replaceState({ ...s, q: q.value }, '', asked(q.value)); };      // the address follows the words, so a search can be shared
const show = n => { want = 0; hush(); fill(n); from = null; sheet.scrollTop = 0; sheet.classList.remove('rise'); sheet.classList.add('on', 'there'); $('.words', sheet).classList.add('in'); light(n); $('.shut', sheet).focus({ preventScroll: true }); decide(60); };      // another episode in the open panel, at once
function find(v = '', push = true, over = sheet.hidden ? 0 : shown) {      // over: the episode whose panel lies under the search
  if (finder._end) finder._end(); if (sheet._end) sheet._end(true); fback = here(); ungrow(); clearTimeout(growT); q.value = v; sift(); hush(); nap(); finder.hidden = false; finder.scrollTop = push ? 0 : findY; finder.offsetWidth; finder.classList.add('on'); if (sheet.hidden) lockPage(true); sheet.inert = true;
  if (push) history.pushState({ v: 'find', q: v, over, id: Date.now() }, '', asked(v)); (phone.matches && v ? $('.ask .shut', finder) : q).focus({ preventScroll: true });
  if (!sheet.hidden && over !== shown) setTimeout(() => {                  // back from a result: what lay under the search before lies there again
    if (!finder.classList.contains('on') || sheet.hidden || !shown) return;
    if (over) { want = 0; fill(over); sheet.scrollTop = 0; $('.words', sheet).classList.add('in'); } else { shown = want = 0; document.title = TITLE; veil.classList.remove('on'); clear(); }
    light(over || EP[0].n);
  }, still.matches ? 0 : 320);
}
function unfind() {
  if (finder.hidden || finder._end) return; clearTimeout(askT); finder.classList.remove('on'); sheet.inert = false; if (sheet.hidden) lockPage(false); const t = setTimeout(finder._end = () => { clearTimeout(t); finder._end = null; finder.hidden = true; decide(); }, still.matches ? 0 : 300);
  const to = fback && fback.isConnected && fback !== document.body && !finder.contains(fback) ? fback : sheet.hidden ? $('#findOpen') : $('.shut', sheet); if (to) to.focus({ preventScroll: true });
}
$('#findOpen').addEventListener('click', () => find()); if (window.sought) setTimeout(() => { if (finder.hidden && sheet.hidden) find(); }, 0);      // pressed before this script was there

/* ---------- back, escape, arrows ---------- */
history.scrollRestoration = 'manual'; window.ownPlace = true;                 // the page is put back by hand, exactly where it was; js/frame.js, which comes after, leaves it so
const called = () => {                             // what an address asks for: #episode-9, #watch-9, #<the episode's name>, #find, ?search=words
  const m = /^(?:(episode|watch)-(\d+)|([a-z0-9-]+))$/.exec(location.hash.slice(1)), e = m && (m[2] ? by(+m[2]) : EP.find(o => o.slug === m[3])), w = (new URLSearchParams(location.search).get('search') || '').trim();
  return e ? { v: m[1] === 'watch' ? 'watch' : 'ep', n: e.n } : w || m && m[3] === 'find' ? { v: 'find', q: w } : null;
};
addEventListener('popstate', () => {
  let s = history.state; if (!s && (s = called())) history.replaceState(s, '', location.href); s = s || {};      // an address typed while the page is open
  if (s.v !== 'watch') leave(); if (s.v !== 'find') unfind();
  if (s.v === 'ep') { if (sheet.hidden || sheet._end) open(s.n, null, false); else if ((want || shown) !== s.n) swap(s.n); }
  else if (s.v !== 'watch' && s.v !== 'find') shut();
  if (s.v === 'watch' && (cinema.hidden || cinema._end || playing !== s.n)) watch(s.n, false);
  if (s.v === 'find' && (finder.hidden || finder._end)) find((s.id in said ? said[s.id] : s.q) || '', false, s.over || 0);
});
const up = el => !el.hidden && !el._end;               // open, and not on its way out
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (full()) return; if (up(cinema) || up(finder) || up(sheet)) { e.preventDefault(); if (!up(cinema) && up(finder)) note(); history.back(); } else ungrow(); return; }
  const top = up(cinema) ? cinema : up(finder) ? finder : up(sheet) ? sheet : null;
  if (e.key === 'Tab' && top) {
    const f = $$('button,a[href],input,iframe', top).filter(x => x.offsetParent !== null || x.offsetWidth); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    return;
  }
  if (top || laid() || phone.matches || /INPUT|TEXTAREA/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
  const row = e.target.closest && e.target.closest('.track');
  if (row && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    const d = e.key === 'ArrowRight' ? 1 : -1; e.preventDefault();
    const h = $$('.hit', row), k = h.indexOf(e.target); if (h[k + d]) h[k + d].focus({ preventScroll: true });
  }
});
/* ---------- begin ---------- */
/* coming back from another page, or a refresh: the same episode, the same place. The browser often keeps the page as it was; this is for when it does not */
const KEEP = 'sd-episodes', way = (performance.getEntriesByType('navigation')[0] || {}).type; let kept0 = null, whole0 = false;
addEventListener('pagehide', () => { try { sessionStorage.setItem(KEEP, JSON.stringify({ y: Math.round(locked && phone.matches ? keptY : scrollY), x: $$('.track', rows).map(t => t.scrollLeft) })); } catch (e) {} });
addEventListener('pageshow', e => { if (e.persisted) decide(0); });
if (way === 'back_forward' || way === 'reload') try { kept0 = JSON.parse(sessionStorage.getItem(KEEP)); } catch (e) {}
const putBack = () => { if (!kept0 || locked) return; $$('.track', rows).forEach((t, i) => { t.style.scrollSnapType = 'none'; t.scrollLeft = (kept0.x || [])[i] || 0; t.style.scrollSnapType = ''; }); scrollTo(0, kept0.y || 0); if (whole0) kept0 = null; };          // refreshed with a panel or the search open: it is done when that closes
const start = () => { fit(); letGo(); if (phone.matches) { scenes.innerHTML = ''; light(EP[0].n); decide(300); } else newest(); };
start(); putBack(); place(); let sizeT; addEventListener('resize', () => { clearTimeout(sizeT); sizeT = setTimeout(fit, 80); });
phone.addEventListener('change', start); document.fonts.addEventListener('loadingdone', () => fit());
/* the page appears once, whole: letters and first picture together */
{ const im = phone.matches ? $('img', billPic) : $('.box img', scenes), first = Promise.all([document.fonts.ready, im.decode().catch(() => {})]), late = new Promise(f => setTimeout(f, 1500));
  Promise.race([first, late]).then(() => { fit(); whole0 = true; putBack(); place(); document.documentElement.classList.remove('wait'); setTimeout(() => { ready = true; tend(); }, phone.matches ? 350 : 900); }); }      // the big picture has the line to itself first
document.addEventListener('pointerover', e => { const c = e.target.closest && e.target.closest('.tall .card'); if (c && !phone.matches && by(+c.dataset.n)) new Image().src = m(+c.dataset.n, 'b'); }, { passive: true });
{ const s = history.state;
  if (s && s.v === 'ep' && by(s.n)) open(s.n, null, false);                      // came back to an open panel, player or search: its step is there already
  else if (s && s.v === 'watch' && by(s.n)) watch(s.n, false);
  else if (s && s.v === 'find') find(s.q || '', false);
  else { const c = called(); if (location.hash && location.hash !== '#contact' || /[?&]search=/.test(location.search)) history.replaceState(null, '', HOME); if (c) c.v === 'find' ? find(c.q) : c.v === 'watch' ? watch(c.n) : open(c.n, null); } }
})();
