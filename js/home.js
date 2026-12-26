/* home.js: the main page. The bar's menu and the letter window come from frame.js, which runs first. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const calm = !root.classList.contains('run'), upright = matchMedia('(max-aspect-ratio: 1/1), (max-width: 760px) and (min-height: 471px), (max-width: 600px)');
/* the people and their films: people.js */
const P = window.people, { hand, net, apple, kind, stills, shown, watch, film, drop, move } = P;
/* the bar's menu, the letter window and what is laid over the page are the same on every page: frame.js */
const F = window.frame, { hush, shutMenu, openD, closeD, leave, bare } = F;
/* a finger on the glass: one sweep brings one picture. The browser lets the sweep run out exactly there (scroll snapping), so it is one movement, and the page never rests between two */
const sweeps = !calm && matchMedia('(pointer: coarse)').matches && !!window.CSS && CSS.supports('scroll-snap-stop', 'always'), snaps = () => root.classList.contains('sweeps'); if (sweeps) root.classList.add('sweeps', 'finger');
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (p, a, b) => clamp((p - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
/* soft sets off and comes to rest gently; land sets off gently and takes its time to come to rest */
const soft = t => t * t * (3 - 2 * t), land = t => 1 - Math.pow(1 - Math.pow(t, 1.5), 3), lead = (t, n) => 1 - Math.pow(1 - t, n);

/* ---- the cover sets itself: the name rises and parks at the side, then each figure stands behind the three and takes its place ---- */
const stage = $('#stage'), mast = $('#mast'), M = $$('span', mast), spine = $('#spine'), brand = $('#bar .mark span'), big = $$('#big b'), fore = $$('#fore b'), noun = $$('#noun b'), sums = $$('#sums li'), cast = $('#cast'), three = $$('.p', cast), wall = $('.wall', stage), vig = $('#vig'), dusk = $('#dusk'), say = $('#say'), bar = $('#bar');
const words = e => { e.innerHTML = e.textContent.trim().split(' ').map(w => `<span>${w}</span>`).join(' '); return $$('span', e); };
const S = words(spine); brand.innerHTML = brand.textContent.split(' ').map(w => `<i>${w}</i>`).join(' '); const B = $$('i', brand);
let H = 0, U = 0, PU = 0, G, T, cur = 0, tgt = 0, last = 0, busy = false;
const TL = { hinge: [.02, .47], size: [.03, .42], line: [.03, .42], climb: [.34, .48], swing: [.28, .74], named: .74, n: [[.60, .93, 1.05, 1.40], [1.34, 1.70, 1.83, 2.18], [2.12, 2.46, 2.59, 2.94]], run: 3.1 };
const TP = { hinge: [.06, .39], size: [.015, .35], line: [.075, .35], climb: [.31, .46], swing: [9, 10], named: .46, n: [[.38, .66, .78, 1.05], [.97, 1.25, 1.39, 1.66], [1.58, 1.86, 3.1, 3.2]], run: 2, last: 1.93 };

function measure() {
  const W = stage.clientWidth, small = upright.matches; H = stage.clientHeight; T = small ? TP : TL; U = Math.min(W * .01, H * .016); PU = Math.min(W * .01, H * .005, (H - 100) * .0061); root.style.setProperty('--run', T.run);
  const at = e => { let x = 0, y = 0, o = e; while (o && o !== stage) { x += o.offsetLeft; y += o.offsetTop; o = o.offsetParent; } return { x, y, w: e.offsetWidth, h: e.offsetHeight }; };
  /* where the letters of a parked figure or label really stand (y: the middle of its first line), so that nothing jumps when the big one hands over to it */
  const O = stage.getBoundingClientRect(), box = e => { const g = document.createRange(); g.selectNodeContents(e); const r = e.getBoundingClientRect(), l = g.getClientRects()[0]; return { x: r.left - O.left, y: l.top + l.height / 2 - O.top, w: r.width, h: r.height }; }, size = e => { const c = getComputedStyle(e); return [c.width, c.height, c.letterSpacing].map(q => parseFloat(q) || 0); };
  const fs = e => parseFloat(getComputedStyle(e).fontSize), k = small ? fs(brand) / fs(mast) : fs(spine) / fs(mast); let P;
  if (small) hush(() => { const was = bar.className; bar.className = 'bar over hush'; const r = B[0].getBoundingClientRect(); P = { x: r.left, y: r.top + (r.height - fs(brand) * .785) / 2 }; bar.className = was; });
  else { P = { x: 1.9 * U + spine.offsetHeight, y: Math.max(74, (H + 44 - spine.offsetWidth) / 2) }; spine.style.transform = `translate(${P.x}px,${P.y}px) rotate(90deg)`; }
  const L = small ? B : S, m0 = at(M[0]), heads = 52 + 60.5 * PU, foot = small ? H - at($('#sums')).y + (H < 520 ? 2.5 : 7.5) * PU : 0;
  const m = M.map((e, i) => { const a = at(e); return { x: a.x, y: a.y, rx: a.x - m0.x, ry: a.y - m0.y, w: a.w, lx: (L[i].offsetLeft - L[0].offsetLeft) / k }; });
  G = {
    small, W, P, k, m0, m, drift: W < 720 || H < 471 ? 0 : 3.3 * U,
    n: big.map((e, i) => { const [w, h, ls] = size(e), a = $('b', sums[i]), t = box(a), kx = (t.w - size(a)[2]) / (w - ls); return { w, h, cx: small ? W / 2 : W / 2 + 1.4 * U, cy: small ? heads + [8, -6, 10][i] * PU - h / 2 : H - [29.4, 37.4, 28.8][i] * U - h / 2, rise: small ? h + 26 * PU : h + [9, 12, 8.6][i] * U, tx: t.x + w * kx / 2, ty: t.y, kx, ky: fs(a) / fs(e), clear: Math.min(heads + 63.5 * PU, t.y - h * fs(a) / fs(e) / 2 - 2) }; }),
    o: noun.map((e, i) => { const [w, h] = size(e), a = $('span', sums[i]), t = box(a), f = $('i', e), two = f && t.h > 1.6 * fs(a), ky = fs(a) / fs(e); return { w, h, x: (small ? W / 2 : W / 2 + 1.4 * U) - w / 2, cy: small ? H - foot - h / 2 : H - 6.6 * U, tx: t.x, ty: t.y, kx: t.w / (two ? f.offsetWidth : w), ky, f, fx: two ? -f.offsetLeft : 0, fy: two ? (box($('i', a)).y - t.y) / ky : 0 }; })
  };
}
function draw(p) {
  /* "The" is the hinge: the name takes its small size and the other words fall into line behind it, then the line turns like a door and comes to stand at the side (on a phone every word goes straight to the name in the bar) */
  const on = w => soft(seg(p, ...w)), h = on(T.hinge), b = on(T.swing), ux = on(T.line), uy = on(T.climb), k = Math.pow(G.k, on(T.size)), th = b * Math.PI / 2, c = Math.cos(th), s = Math.sin(th), ox = mix(G.m0.x, G.P.x, h), oy = mix(G.m0.y, G.P.y, h), done = p >= T.named;
  M.forEach((e, i) => { const m = G.m[i], x = mix(m.rx, m.lx, ux) * k, y = mix(m.ry, 0, uy) * k; e.style.transform = `matrix(${c * k},${s * k},${-s * k},${c * k},${ox + c * x - s * y - m.x},${oy + s * x + c * y - m.y})`; });
  mast.style.visibility = done ? 'hidden' : ''; spine.style.visibility = done && !G.small ? 'visible' : 'hidden'; bar.classList.toggle('named', done);
  /* the figures come up out of the dark behind the three, stand there, and then go round behind them to their place at the side; the light goes down with the first and comes back after the last */
  let lit = 1; const u = G.small ? PU : U;
  T.n.forEach(([i0, i1, o0, o1], i) => {
    const n = G.n[i], o = G.o[i], tin = seg(p, i0, i1), out = seg(p, o0, o1), e = soft(out), up = land(tin), up2 = land(seg(p, i0 + .08, i1 + .06)), live = tin > 0 && out < 1, off = out > 0, there = seg(out, .98, 1);
    lit *= 1 - soft(seg(p, i ? i0 - .26 : i0, i1 - .04)) * (1 - e); sums[i].classList.toggle('in', out === 1); sums[i].style.setProperty('--o', there);
    big[i].style.visibility = live && (!off || G.small) ? 'visible' : 'hidden'; fore[i].style.visibility = live && off ? 'visible' : 'hidden'; noun[i].style.visibility = live ? 'visible' : 'hidden'; if (!live) return;
    const [ex, ey, es] = G.small ? [lead(e, 1.4), e, lead(e, 1.7)] : i ? [Math.pow(e, 1.15), lead(e, 3), lead(e, 1.7)] : [e, Math.pow(e, 2.2), lead(e, 1.4)], y = n.cy + (1 - up) * n.rise - seg(p, i0, o1) * 1.6 * u;
    big[i].style.transform = fore[i].style.transform = `translate(${mix(n.cx, n.tx, ex) - n.w / 2}px,${mix(y, n.ty, ey) - n.h / 2}px) scale(${Math.pow(n.kx, es)},${Math.pow(n.ky, es)})`;
    if (G.small) { const top = mix(y, n.ty, ey) - n.h * Math.pow(n.ky, es) / 2; fore[i].style.opacity = soft(seg(top, n.clear - 9 * PU, n.clear)); } else fore[i].style.opacity = '';
    const [lx, ly] = G.small ? [lead(e, 1.8), Math.pow(e, 2.6)] : [lead(e, 1.4), Math.pow(e, i ? 1.6 : 2.6)], sx = Math.pow(o.kx, e), sy = Math.pow(o.ky, e);
    noun[i].style.opacity = soft(seg(up2, 0, .5)); noun[i].style.transform = `translate(${mix(o.x, o.tx, lx) + o.w * (sx - 1) / 2}px,${mix(o.cy + (1 - up2) * (G.small ? 3.6 : 8) * u, o.ty, ly) - o.h / 2}px) scale(${sx},${sy})`;
    if (o.f) o.f.style.transform = `translate(${o.fx * soft(seg(e, .3, .9))}px,${o.fy * soft(seg(e, .1, .6))}px)`;
  });
  const rest = G.small ? on([.2, .46]) : on([.56, .86]); dusk.style.opacity = 1 - lit * (1 - rest * (G.small ? 1 : .55)); vig.style.opacity = 1 - lit * (1 - rest * .5);
  /* a slow push in: the wall moves less than the three */
  const z = clamp(p / T.run), zz = z * (2 - z); wall.style.transform = `scale(${1 + .06 * zz})`; cast.style.transform = G.small ? `scale(${1 + .05 * zz})` : `translateX(${G.drift * soft(seg(p, .1, .8))}px) scale(${1 + .055 * zz})`;
  const f = 1 - on([.01, G.small ? .16 : .2]); say.style.opacity = f; say.style.visibility = f ? '' : 'hidden';
}
function tick(t) { const d = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; cur += (tgt - cur) * (snaps() ? 1 : 1 - Math.exp(-d / .13)); if (Math.abs(tgt - cur) < .0005) cur = tgt; draw(cur); if (cur !== tgt) requestAnimationFrame(tick); else busy = false; }

/* ---- the pages laid over one another: who is on top, who can be seen, whose film runs ---- */
const sheets = $$('.sheet').map(e => ({ e, p: $('.p', e), y: 0 }));
/* every page begins and ends on a whole pixel of the screen, also where Windows enlarges it: no line of the neighbouring page is left at an edge */
const whole = v => { const d = apple ? 1 : devicePixelRatio || 1; return Math.ceil(v * d - .06) / d; }, high = e => e.getBoundingClientRect().height;
const lines = $$('.who').map(e => e.firstElementChild);
function lay() {
  lines.forEach(e => { e.style.width = ''; if (upright.matches) return; const t = document.createTreeWalker(e, 4), g = document.createRange(); let x = 0; while (t.nextNode()) { g.selectNodeContents(t.currentNode); for (const r of g.getClientRects()) x = Math.max(x, r.right); } e.style.width = Math.ceil(x - e.getBoundingClientRect().left + .5) + 'px'; });
  const V = high(stage);
  if (!calm) { const P = sheets.map(s => s.e.firstElementChild); P.forEach(p => { p.style.height = ''; }); const R = P.map(high); P.forEach((p, i) => { p.style.height = whole(R[i]) + 'px'; }); stage.parentNode.style.height = whole((T.run + 2) * V) + 'px'; }
  let y = $('#main').getBoundingClientRect().top + scrollY; sheets.forEach(s => { const h = high(s.e); s.y = y; s.h = h; if (!calm) s.e.style.top = Math.min(0, V - h) + 'px'; y += h; });
  if (sweeps) places(V);
}
/* where a sweep ends, however strong it is: at the next picture of the opening, at the head of the next page, and at the foot of one that is taller than the screen, which is read freely in between */
const stopsE = document.createElement('div'); stopsE.id = 'stops'; stopsE.setAttribute('aria-hidden', 'true');
let tight = false;
function places(V) {
  const full = Math.max(V, innerHeight, stopsE.offsetHeight), L = rests().map(r => [whole(r * V), 0]);
  sheets.forEach(s => { const more = s.h - full > 6; L.push([s.y, more ? s.h : 0]); if (more) L.push([s.y + s.h - full, 0]); });
  /* a page only a little taller than the screen (letters the reader has made large, long translated words) would be jumped over by one sweep: then nothing is held, and every page is read like any other */
  tight = sheets.slice(0, -1).some(s => s.h - full > 6 && s.h < 1.5 * full); if (tight) root.classList.remove('sweeps');          // once there is room again, the next touch brings it back
  const t = L.map(([y, h]) => `<i style="top:${y}px;height:${h}px"></i>`).join(''); if (stopsE.was !== t) { stopsE.was = t; stopsE.innerHTML = t; }
}
const natural = e => { const s = sheets.find(s => s.e === e || s.e.contains(e)); return s ? (s.e === e ? s.y : s.y + e.getBoundingClientRect().top - s.e.getBoundingClientRect().top) : e.getBoundingClientRect().top + scrollY; };
let y0 = 0, gone = 0, away = 0; const lowly = matchMedia('(max-height: 470px) and (min-aspect-ratio: 1/1), (max-height: 600px) and (max-width: 600px)');
/* over the cover the bar is a part of it, further down it has a ground of its own; it changes while it is out of sight, or else the name goes first and the links glide to their new places */
function dress(over, unseen) {
  if (unseen) { hush(() => bar.classList.toggle('over', over)); return; }
  const e = [...bar.querySelectorAll('.mark,.menu,nav a')], A = e.map(q => q.getBoundingClientRect()); bar.classList.toggle('over', over);
  if (!calm) e.forEach((q, i) => { const r = q.getBoundingClientRect(), x = A[i].left - r.left, y = A[i].top - r.top; if (r.width && A[i].width && (x || y)) q.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: 700, delay: 130, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'backwards' }); });
}
function roll() {
  const y = scrollY, end = calm ? 8 : T.run * H, over = y < (calm ? end : end + H - 60);
  if (!calm) { tgt = clamp(y / H, 0, T.run + 1); if (!busy && cur !== tgt) { busy = true; last = 0; requestAnimationFrame(tick); } }
  const off = bar.classList.contains('off'), unseen = off && performance.now() > gone || !root.classList.contains('go'), show = y < end || root.classList.contains('menu-open') || y < y0 - 6;
  if (over !== bar.classList.contains('over') && (unseen || show || !off)) dress(over, unseen);
  if (show) bar.classList.remove('off'); else if (y > y0 + 4 && !off) { bar.classList.add('off'); gone = performance.now() + 450; }
  if (Math.abs(y - y0) > 4 || y < end) y0 = y;
  /* on a low screen (a phone held sideways, a very small one) the bar would stay on the first line or on the film of the page that stands there: there it goes again by itself after a moment */
  if (lowly.matches && y >= end && !bar.classList.contains('off')) { clearTimeout(away); away = setTimeout(() => { if (lowly.matches && scrollY >= end && !bar.matches(':hover,:focus-within') && !root.classList.contains('menu-open')) { bar.classList.add('off'); gone = performance.now() + 450; } }, 2200); }
  three.forEach(p => move(p, y < sheets[0].y - 2));
  sheets.forEach((s, i) => { if (!s.p) return; const next = sheets[i + 1]; s.seen = y > s.y - .97 * H && (!next || y < next.y - 2); move(s.p, s.seen); if (!s.seen && s.hear) { s.hear.stop(); s.hear.drop(); } });
  /* whoever is on the page gets the line first; the neighbours and the voice load after, and whoever has gone makes room */
  const all = $$('.p'), free = !all.some(p => p.want && p.v && !p.full) && !$$('#show video').some(v => !v.full);
  if (!free) all.forEach(p => { if (p.v && !p.want && !p.full) drop(p); });
  else sheets.forEach(s => { if (!s.p) return; if (!P.paused && y > s.y - 2.4 * H && y < s.y + 2.4 * H) film(s.p); if (s.seen && !stills && y > s.y - .5 * H) said(s.p); });
}
/* Safari counts the page zoom twice in letters sized by the window: then the page gives the measure itself */
function zoom() { root.style.removeProperty('--vw'); root.style.removeProperty('--vh'); if (!apple) return; const e = document.createElement('i'); e.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:100vw;height:100vh;height:100svh;font-size:10vw'; stage.append(e); const w = e.offsetWidth, h = e.offsetHeight, f = parseFloat(getComputedStyle(e).fontSize); e.remove(); if (Math.abs(f / w * 10 - 1) > .02) { root.style.setProperty('--vw', w / 100 + 'px'); root.style.setProperty('--vh', h / 100 + 'px'); } }
function fit(later) { zoom(); H = stage.clientHeight; if (!calm) measure(); lay(); if (!calm) { tgt = clamp(scrollY / H, 0, T.run + 1); if (!busy) cur = tgt; draw(cur); } if (later !== true) roll(); }
let wide = innerWidth, tall = stage.clientHeight, spot = null, turned = 0;
/* the page somebody is on, how far into it (a), and how far the next one lies over it already (b): kept while the window changes, so that a phone that is turned shows the same page again */
const mark = () => { const y = scrollY, i = sheets.findIndex((s, k) => y >= s.y - 2 && (!sheets[k + 1] || y < sheets[k + 1].y - 2)); if (i < 0) { spot = { r: calm ? -1 : near24(rests(), y) }; return; } const s = sheets[i], w = Math.max(0, s.h - H), d = y - s.y; spot = { i, a: w ? clamp(d / w) : 0, b: Math.max(0, d - w) / H }; };
const refit = () => { if (!spot) mark(); const m = spot, s = sheets[m.i]; clearTimeout(turned); turned = setTimeout(() => { turned = 0; }, 500); fit(true); const to = s ? whole(s.y + m.a * Math.max(0, s.h - H) + m.b * H) : m.r > 0 ? rests()[m.r] * H : -1; if (to >= 0) { scrollTo({ top: to, behavior: 'instant' }); if (!calm) { cur = tgt = clamp(scrollY / H, 0, T.run + 1); draw(cur); } } roll(); };
/* a style sheet that came late sends the same note (AGAIN in scripts/parts.js): the screen has kept its size then, but everything has to be measured again */
addEventListener('resize', e => { if (e.isTrusted && innerWidth === wide && hand.matches && Math.abs(stage.clientHeight - tall) < 2) return; wide = innerWidth; tall = stage.clientHeight; if (own) { cancelAnimationFrame(own); own = 0; } refit(); });
/* Safari tells only a moment later that the phone was turned */
if (upright.addEventListener) upright.addEventListener('change', refit);
/* a page that the browser translates gets longer and shorter words: everything takes its measure anew once they stand there and nobody is scrolling */
{ let t = 0; const later = () => { clearTimeout(t); t = setTimeout(() => { if (own || held || going && !calm) later(); else refit(); }, 400); }; new MutationObserver(l => { if (l.some(m => [...m.addedNodes].some(n => n.nodeName === 'FONT'))) later(); }).observe(document.body, { childList: true, subtree: true }); }
/* whoever stops halfway never sees a half finished picture: the opening goes on by itself to the next place where everything stands (or back to one just passed over); a touch, the wheel or a key takes over at once */
/* Safari may run this file before the style sheets have come: then nothing moves by itself yet, and everything is measured once more as soon as they are there */
const undressed = () => $$('link[rel=stylesheet]').some(l => !l.sheet); $$('link[rel=stylesheet]').filter(l => !l.sheet).forEach(l => ['load', 'error'].forEach(k => l.addEventListener(k, () => fit(), { once: true })));
let own = 0, aim = 0, held = false, idle = 0, going = false, way = 1, ya = scrollY, yb = scrollY; const ends = 'onscrollend' in window;
const rests = () => T.last ? [0, ...T.n.slice(0, 2).map(n => (n[1] + .06 + n[2]) / 2), Math.max(T.n[2][1] + .005, Math.min(T.last, T.run - Math.max(0, stopsE.offsetHeight - H) / H - .008))] : [0, ...T.n.map(n => (n[1] + .06 + n[2]) / 2), T.n[2][3] + .01], near24 = (R, y) => R.findIndex(r => Math.abs(r * H - y) < 24);
const ended = ms => { clearTimeout(idle); idle = setTimeout(settle, ms); };
function settle() {
  if (snaps() && !held) going = false;      /* there the browser itself brings the page to its place */
  if (calm || undressed() || snaps() || own || held || document.hidden || cover.hold || $('dialog[open]') || root.classList.contains('menu-open')) return; const y = scrollY, R = rests(); going = false; if (y >= R[R.length - 1] * H) return;
  let i = near24(R, y); if (i < 0) { const h = R.findIndex(r => r * H > y), l = h - 1, a = y - R[l] * H, b = R[h] * H - y; i = way > 0 ? (ya < R[l] * H - 40 && a < b ? l : h) : (ya > R[h] * H + 40 && b < a ? h : l); }
  const to = whole(R[i] * H); if (Math.abs(to - y) >= 1) travel(to, 460, 1000);
}
function travel(to, least, more) {
  const y = scrollY, D = to - y, t0 = performance.now(), ms = least + more * Math.min(1, Math.abs(D) / H); if (own) cancelAnimationFrame(own); aim = to;
  const f = t => { const q = clamp((t - t0) / ms); own = q < 1 ? requestAnimationFrame(f) : 0; scrollTo({ top: y + D * soft(q), behavior: 'instant' }); }; own = requestAnimationFrame(f);
}
const halt = e => { if (own) { cancelAnimationFrame(own); own = 0; going = false; yb = scrollY; } way = e && (e.deltaY || { ArrowUp: -1, PageUp: -1, Home: -1, ArrowDown: 1, PageDown: 1, End: 1, ' ': e.shiftKey ? -1 : 1 }[e.key]) || way; ended(400); };
addEventListener('scroll', () => { const y = scrollY; if (!own && y !== yb) { if (!going) { going = true; ya = yb; } way = y - yb; } yb = y; if (ends) clearTimeout(idle); else ended(200); if (innerWidth === wide && !turned) mark(); roll(); }, { passive: true });
if (ends) addEventListener('scrollend', () => ended(110)); ['wheel', 'pointerdown'].forEach(k => addEventListener(k, halt, { passive: true }));
/* the page keys and the space bar go from picture to picture, so that nobody who reads by keyboard stands between two pages; what is taller than the window is read to its end first */
const stops = () => rests().map(r => [r * H, r * H]).concat(...sheets.map(s => {
  const y = s.y, e = y + s.h - H, L = []; if (e - y < 8) return [[y, y]];
  if (s.e.id === 'why') { const W = $$('.hung,p,li', s.e).filter(t => t.offsetHeight), top = t => t && t !== s.e ? t.offsetTop + top(t.offsetParent) : 0, a = Math.min(...W.map(top)), z = Math.max(...W.map(t => top(t) + t.offsetHeight)), m = t => clamp(y + (a + z - H - t) / 2, y, e); const b = Math.min(58, high(bar)); if (z - a < H - b - 4) return [[m(b), m(0)]]; }
  else if (e - y < .15 * H) return [[e, e]];
  for (let v = y; v < e - .12 * H; v += .86 * H) L.push([v, v]); return [...L, [e, e]];
}));
addEventListener('keydown', e => {
  const space = e.key === ' ', d = e.key === 'PageDown' || space && !e.shiftKey ? 1 : e.key === 'PageUp' || space ? -1 : 0;
  if (!d || calm || cover.hold || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || $('dialog[open]') || root.classList.contains('menu-open') || e.target.closest('input,textarea,select' + (space ? ',button' : ''))) { halt(e); return; }
  if (own && e.repeat) { e.preventDefault(); return; }
  const from = own ? aim : scrollY, S = stops(), n = d > 0 ? S.find(v => v[0] > from + 24) : S.reverse().find(v => v[1] < from - 24); if (!n) { halt(e); return; }
  e.preventDefault(); clearTimeout(idle); going = false; way = d; travel(whole(n[d > 0 ? 1 : 0]), 420, 620);
});
addEventListener('touchstart', () => { held = true; if (sweeps && !tight) root.classList.add('sweeps'); halt(); }, { passive: true }); if (sweeps) ['keydown', 'wheel'].forEach(k => addEventListener(k, () => root.classList.remove('sweeps'), { capture: true, passive: true }));      /* keys and wheels scroll freely */ ['touchend', 'touchcancel'].forEach(k => addEventListener(k, e => { held = e.touches.length > 0; ended(160); }, { passive: true }));
if (sweeps) document.body.append(stopsE); P.after = roll; fit();
/* lettering and pictures arrive while somebody may already be scrolling: the pages are measured again only once nobody is, or the sweep under the finger would lose its aim */
const busyNow = () => !calm && (held || going), calmly = () => { if (busyNow()) setTimeout(calmly, 200); else fit(); };
if (document.fonts) document.fonts.ready.then(calmly); addEventListener('load', calmly);
/* once the three on the cover are there, or as soon as somebody scrolls on, the pictures of all the guests come in, before anything else: also who scrolls fast finds everybody there; and who is quicker still sees them come up softly */
if (!net.saveData) addEventListener('load', () => { const t = performance.now(), id = setInterval(() => { if (stills || P.paused || scrollY > 8 || performance.now() - t > 25000 || three.every(p => p.full)) { clearInterval(id); rest(); } }, 100); });
function rest() {
  $$('.hung img').forEach(i => { if (i.offsetParent) i.loading = 'eager'; });
  $$('.sheet .p img').forEach(i => { i.fetchPriority = 'high'; i.loading = 'eager'; if (i.complete) return; i.style.opacity = 0; ['load', 'error'].forEach(k => i.addEventListener(k, () => { i.style.opacity = ''; }, { once: true })); });
  $$('.sheet img[loading=lazy]').forEach(i => { i.loading = 'eager'; });
}
/* the cover sets itself once its lettering and the three are there, so that nothing is seen twice; it waits four seconds at the most, and the painting comes when it comes; whoever comes back into the middle finds everything in its place */
const come = i => i.decode().catch(() => {}); /* the script came so late that the style sheet has already put the finished cover there: it stays as it stands */ const stood = () => { const s = getComputedStyle(mast); if (!calm && !root.classList.contains('go') && s.animationName === 'wait' && +s.opacity > .5) root.classList.add('stood'); }; stood(); come(wall).then(() => { stood(); wall.classList.add('in'); });
if (calm) root.classList.add('go'); else Promise.race([Promise.all([document.fonts.load('820 40px "SD Serif"'), ...$$('img', cast).map(come)]).catch(() => {}), new Promise(r => setTimeout(r, 2800))]).then(() => { if (busyNow()) { measure(); draw(cur); calmly(); } else fit(); stood(); root.classList.toggle('mid', cur > .02); root.classList.add('go'); });
window.cover = { at: () => cur, run: () => T && T.run, H: () => H, sheets, whole };

/* a link inside the page goes to where that page lies, also when it is under others; so does the keyboard, and the figures of the cover are reached where they have taken their place */
const stand = y => { scrollTo({ top: y, behavior: 'instant' }); if (calm) return; cur = tgt = clamp(scrollY / H, 0, T.run + 1); hush(() => { draw(cur); bar.classList.add('off'); gone = 0; roll(); }); };
const jump = y => { if (!calm && document.startViewTransition && !document.hidden) { const t = document.startViewTransition(() => stand(y)); [t.ready, t.finished].forEach(q => q.catch(() => {})); } else stand(y); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.hash === '#contact') return; const t = $(a.hash); if (!t) return; e.preventDefault(); shutMenu(); jump(t.id === 'top' ? 0 : whole(natural(t))); if (a.id === 'skip') { t.tabIndex = -1; t.focus({ preventScroll: true }); } });
const clearOf = t => { if (stage.contains(t)) { const under = t.getBoundingClientRect().bottom > sheets[0].e.getBoundingClientRect().top - 4; if (under || t.closest('#sums') && cur < T.run - .02) stand(whole(T.run * H)); return; } const i = sheets.findIndex(s => s.e.contains(t)); if (i < 0) return; const s = sheets[i], y = scrollY, end = s.y + Math.max(0, s.h - H), r = t.getBoundingClientRect(); if (y < s.y - 1 || y > end + 1 || r.top < 60 || r.bottom > H - 4) scrollTo({ top: whole(Math.min(Math.max(s.y, natural(t) - H * .6), end)), behavior: 'instant' }); };
const keyed = e => { try { return e.matches(':focus-visible'); } catch (x) { return true; } };
document.addEventListener('focusin', e => { if (calm || F.quiet || root.classList.contains('by-hand') || !keyed(e.target)) return; clearOf(e.target); requestAnimationFrame(() => { if (document.activeElement === e.target) clearOf(e.target); }); });

/* the brush: each word is struck as soon as it can be read */
const inn = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.closest('li').classList.add('in'); inn.unobserve(e.target); } }), { rootMargin: '0px 0px -5% 0px', threshold: .9 });
$$('#not .x').forEach(e => inn.observe(e));

/* ---- the newest five ---- */
const rows = $('#rows'), show = $('#show');
const pics = $$('img', show); let at = -1, reelV = null, near = false, inView = false, lay5 = null;
/* the new picture, and its film with it, is laid over whatever is there, and what is beneath goes only when it is covered: no dip to the ground between them, however fast the titles change */
function pick(i) {
  if (i === at) return; at = i; $$('a', rows).forEach((a, k) => a.classList.toggle('on', k === i));
  const m = lay5 = document.createElement('div'); m.append(pics[i].cloneNode()); show.append(m); m.offsetWidth; m.classList.add('on'); if (reelV) reelV.pause(); reelV = null; reel();
  setTimeout(() => { for (let q; (q = m.previousElementSibling) && !pics.includes(q);) { const v = $('video', q); if (v) v.pause(); q.remove(); } }, 600);
}
/* here everybody is seen for a moment only: each episode has a quick film of its own, NN-n.mp4, which begins with its still picture (a film sent to a later moment stands still in Safari); where that is missing, its usual film runs */
function reel() {
  if (reelV) { const o = reelV; reelV = null; o.classList.remove('on'); setTimeout(() => { o.pause(); o.remove(); }, 480); }
  if (!near || calm || P.paused || net.saveData) return;
  const v = reelV = document.createElement('video'); v.muted = v.defaultMuted = true; v.playsInline = true; v.loop = true; v.tabIndex = -1; v.style.setProperty('--x', pics[at].style.getPropertyValue('--x')); const still = pics[at].getAttribute('src'), quick = still.replace(/-[bn]\.webp/, '-n.mp4'); v.src = quick; lay5.append(v);
  v.full = P.quick; const go = () => v === reelV && v.play().catch(e => { if (e.name === 'NotAllowedError' && v === reelV) addEventListener('pointerup', go, { once: true, passive: true }); }); go(); v.addEventListener('error', () => { if (v.getAttribute('src') === quick) { v.src = still.replace(/-[bn]\.webp/, '.mp4'); go(); } else v.full = true; }); watch(v, () => shown(v, 2, () => { if (v === reelV) v.classList.add('on'); }), () => { v.full = true; roll(); }); roll();
}
/* the title answers at once, its picture when the mouse has come to rest there: whoever runs down the list sees one change, not five */
let want = 0, wait = 0; const soon = e => { const a = e.target.closest('a'); if (a && +a.dataset.i !== want) { want = +a.dataset.i; clearTimeout(wait); wait = setTimeout(() => pick(want), 120); } };
rows.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') soon(e); }); rows.addEventListener('focusin', soon);
pick(0);
/* the big picture leads where its title leads */
show.addEventListener('click', e => { const a = $$('a', rows)[at]; if (e.metaKey || e.ctrlKey) open(a.href, '_blank', 'noopener'); else a.click(); });
/* it runs while its page can be seen, and rests as soon as another page lies over it */
const after = sheets[sheets.findIndex(s => s.e.contains(show)) + 1], seen5 = () => { const n = inView && (calm || !after || scrollY < after.y - 2); if (n !== near) { near = n; reel(); } };
new IntersectionObserver(l => { inView = l[l.length - 1].isIntersecting; seen5(); }, { threshold: .3 }).observe(show); addEventListener('scroll', seen5, { passive: true });

/* ---- hear the sentence: the person says it, film and voice together, and then goes on in silence ---- */
let talking = null;
$('#menu').addEventListener('click', () => { if (talking) talking.hear.stop(); });
function said(p) {
  if (p.s) return p.s; const v = p.s = document.createElement('video'); v.className = 'said'; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true;
  v.src = `/assets/home/m/${p.dataset.k.replace('G', 'S')}${p.light || hand.matches || P.slow ? '-s' : ''}${kind}`; p.append(v); return v;
}
sheets.forEach(s => {
  const b = $('.hear', s.e); if (!b) return; let tape = null, dog = 0; b.setAttribute('aria-pressed', 'false');
  const stop = now => { if (talking !== s) return; talking = null; clearTimeout(dog); b.classList.remove('on', 'waits'); b.setAttribute('aria-pressed', 'false'); if (tape) tape.pause(); s.p.classList.remove('speaks'); const v = s.p.s; if (v && now === true) v.pause(); if (v) setTimeout(() => { if (talking !== s) { v.pause(); s.p.classList.remove('hears'); } }, 260); if (s.p.v && s.p.want && !P.paused) s.p.v.play().catch(() => {}); };
  /* the voice cannot be fetched: it says so for a moment, in the place of its own words */
  const word = $('span', b), own = word.textContent; let told = 0;
  const fail = () => { if (talking !== s) return; stop(); clearTimeout(told); word.innerHTML = '<small role="status">Not loaded, try again</small>'; told = setTimeout(() => { word.textContent = own; }, 5000); };
  const read = () => { if (!tape || tape.error) tape = new Audio(`/assets/home/m/${s.p.dataset.k}.mp3`); tape.currentTime = 0; tape.onended = stop; tape.onplaying = () => { clearTimeout(dog); b.classList.remove('waits'); }; tape.play().catch(e => { if (e.name !== 'AbortError') fail(); }); };
  /* the spoken film makes room as soon as its page has gone: a phone can only hold so many */
  s.hear = { stop, drop() { const v = s.p.s; if (!v || talking === s) return; s.p.s = null; s.p.classList.remove('speaks', 'hears'); v.removeAttribute('src'); v.load(); v.remove(); } };
  b.addEventListener('click', () => {
    if (talking === s) { stop(); return; } if (talking) talking.hear.stop(true);      /* never two voices at once */
    { /* the face that speaks is on the screen, also when the next page already lies over it (end < 0) */ const r = s.p.getBoundingClientRect(), end = s.y + s.h - innerHeight - scrollY, over = end < 0 && r.bottom - innerHeight - end > 12, low = over ? end : Math.min(r.bottom - innerHeight, end); if (upright.matches && !snaps() && (over || low > 12)) scrollBy({ top: low, behavior: calm ? 'auto' : 'smooth' }); }
    clearTimeout(told); word.textContent = own; talking = s; b.classList.add('on', 'waits'); b.setAttribute('aria-pressed', 'true'); clearTimeout(dog); dog = setTimeout(fail, 20000);      /* nobody waits for ever */
    if (stills) { read(); return; }
    const v = said(s.p); if (v.error) v.load(); if (v.currentTime) v.currentTime = 0; s.p.classList.add('hears'); v.onended = stop; v.onpause = () => { if (talking === s && v.paused && !v.ended && !v.error) stop(); }; v.onerror = () => { if (talking === s) { s.p.classList.remove('speaks'); read(); } };
    const seen = () => { if (talking === s) { clearTimeout(dog); b.classList.remove('waits'); s.p.classList.add('speaks'); setTimeout(() => { if (talking === s && s.p.v) s.p.v.pause(); }, 260); } };
    shown(v, 2, seen); v.play().catch(e => { if (e.name !== 'AbortError' && !v.error) stop(); });
  });
});

/* a page the browser has kept comes back with films that count as running but stand still: they are started anew (the people see to theirs themselves) */
addEventListener('pageshow', e => { if (!e.persisted) return; if (talking) talking.hear.stop(); $$('video').forEach(v => { if (!v.paused && !v.closest('.p')) { v.pause(); v.play().catch(() => {}); } }); });

/* told to stand still, or to move again (the button is in people.js) */
addEventListener('still', () => { reel(); roll(); });

/* ---- the player: a page laid over this one; Close, Escape and Back all lead back. The three rest only while it or the letter hides them ---- */
const reelD = $('#film'); let nap = 0;
const wake = () => { clearTimeout(nap); three.forEach(p => { if (p.want && p.v && !P.paused) p.v.play().catch(() => {}); }); };
const covered = () => { if (talking) talking.hear.stop(); clearTimeout(nap); nap = setTimeout(() => three.forEach(p => { if (p.v) p.v.pause(); }), 700); };
addEventListener('frame:open', covered); addEventListener('frame:close', wake); addEventListener('frame:gone', e => { if (e.detail === reelD) $('#screen').textContent = ''; ended(110); }); addEventListener('popstate', () => ended(400));      /* the opening goes on from where it was left */
 if ($('dialog[open]')) covered();
F.dialog(reelD);

/* the newest episode opens right here where the player may run; everywhere else the link simply goes to its page */
const play = $('#play'), local = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
function player() {
  const up = F.isOpen(reelD); openD(reelD); if (up) return;      /* called back while it was leaving: its film is still there */
  const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${play.dataset.yt}?autoplay=1&rel=0&playsinline=1`; f.title = reelD.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; $('#screen').textContent = ''; $('#screen').append(f);
}
if (local || /(^|\.)thesectordebrief\.com$/.test(location.hostname)) play.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); location.hash = 'film'; });
if (location.hash === '#film') bare(); addEventListener('hashchange', () => { if (location.hash === '#film') { player(); return; } closeD(reelD); const t = sheets.find(s => '#' + s.e.id === location.hash); if (t) jump(whole(t.y)); });
})();
