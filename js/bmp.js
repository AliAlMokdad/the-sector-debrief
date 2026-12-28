/* The page of the film. One window stays on the screen while the words pass: between two moments its blind comes down, and what lies outside has changed when it goes up again. */
(() => { 'use strict';
const B = window.BM, D = document, H = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)], host = $('.bmp'); if (!B || !host) return;
const { M, G, cinema, el, still, spring, mix, ss, cl, now, A, R, covered, glow } = B, N = M.length;
const big = matchMedia('(min-width:1000px) and (min-height:500px)'), rd = v => Math.round(v * devicePixelRatio) / devicePixelRatio;
const pa = $('.bmp-a', host), pb = $('.bmp-b', host), sky = $('.bmp-sky', host), vi = $('.in', sky), vo = $('.on', sky), ti = $('.bmp-ti', host), tw = $('.bm-watch', host), intro = $('.bmp-in', host), front = $('.bmp-front', host), win = $('.bmp-win', host), wall = $('.bm-wall', host), morn = $('.bmp-morn', host), sun = $('.sun', morn), day = $('.day', morn), tail = $('.bmp-tail', host), art = $$('.bmp-m', host), wins = $('.bmp-wins', host), small = $$('a', wins);
const amb = el('<canvas class="bm-amb" width="24" height="12"></canvas>', wall), ax = amb.getContext('2d'), F = el('<video class="bmp-fly" muted playsinline preload="none" width="2560" height="1440"></video>', host);
F.muted = vi.muted = vo.muted = true;

/* one window for each view: they hang in the same place, and only one of them is there */
const W = M.map((m, i) => { const li = el(`<div class="bm-w"><div class="bm-o"><div class="bm-pane"><div class="bm-view"><img alt=""></div></div><img class="bm-dk" src="${A}dark.webp" alt=""><div class="bm-lit"><img class="st" alt=""><img class="r" alt=""><img class="l" alt=""></div><div class="bm-shd"><img class="s" src="${A}shade.webp" alt=""><img class="k" src="${A}leak.webp" alt=""></div></div><button class="bm-go" type="button" aria-label="Watch: ${m.t}"></button></div>`, win);
  li.style.visibility = 'hidden'; $('.bm-go', li).onclick = () => open(i);
  return { m, i, li, o: $('.bm-o', li), pane: $('.bm-pane', li), view: $('.bm-view', li), im: $('.bm-view img', li), dk: $('.bm-dk', li), lit: $('.bm-lit', li), st: $('.st', li), r: $('.r', li), l: $('.l', li), shd: $('.bm-shd', li), sh: $('.s', li), lk: $('.k', li), v: null, dx: 0, dy: 0, x: 0 }; });
const a = { x: 0, v: 0, to: 0 }, P = { x: 0, v: 0, to: 0 };
let vw = 1, vh = 1, ww = 1, X = 1, x0 = 0, y0 = 0, topB = 0, endB = 0, topA = 0, c = [], tailY = 0, tailH = 1, cur = 0, aim = 0, open1 = 0, pd = 0, moved = 0, lastY = -1, raf = 0, last = 0, seenA = false, seenB = false, said = -1, big1 = false;
const measure = () => { big1 = big.matches; vw = H.clientWidth; vh = innerHeight; const at = e => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.height]; }; topA = at(pa)[0]; const b = at(pb); topB = b[0]; endB = b[0] + b[1]; if (!big1) return; ww = W[0].li.offsetWidth; X = ww * G.wide; const g = parseFloat(getComputedStyle(ti).left); x0 = Math.min(g * .8, vw * .036) - .079 * ww; const hh = ww * G.h, h2 = wins.offsetHeight + 26; y0 = Math.max(18, (vh - hh - h2) / 2 + 6);
  c = art.map(e => { const r = at(e); return r[0] + r[1] / 2; }); [tailY, tailH] = at(tail); wins.style.transform = `translate3d(${rd(x0 + .46 * ww + X / 2 - wins.offsetWidth / 2)}px,${rd(y0 + hh * .985)}px,0)`; };
const film = i => { const w = W[i]; if (!w || !free || still() || w.v) return; const v = D.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.disableRemotePlayback = true; v.preload = 'auto'; v.src = `${A}m${w.m.n}.mp4`; w.view.append(v); w.v = v; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); };
const drop = w => { const v = w.v; if (!v) return; w.v = null; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); };
const dress = i => { const w = W[i]; if (!w || w.on) return; w.on = true; const n = w.m.n; w.im.src = `${A}m${n}.webp`; w.st.src = `${A}x${n}.webp`; w.r.src = `${A}w${n}-r.webp`; w.l.src = `${A}w${n}-l.webp`; };
const show = i => { cur = i; W.forEach(w => { const d = Math.abs(w.i - i); w.li.style.visibility = d ? 'hidden' : ''; if (d < 3) dress(w.i); if (d > 2) drop(w); else if (d < 2) film(w.i); if (w.v) d ? w.v.pause() : w.v.play().catch(() => {}); }); };
const kick = () => { if (!raf) { last = now(); raf = requestAnimationFrame(loop); } };

/* ── the film ── */
const C = cinema(host, {
  movers: [wall, win],
  hole: i => { const w = W[i], r = win.r, k = kOf(), kx = X * k; return { ww, x: r.left + w.x + G.px * ww, y: r.top + y0 + G.py * ww, w: G.pw * ww + kx, h: G.ph * ww, p: G.ph * ww * 1.08, cx: mix(w.m.cx, .5, k), dx: w.dx, dy: w.dy }; },
  mirror: i => W[i].v && W[i].v.readyState > 1 ? W[i].v : W[i].im,
  leave: i => { W[i].pane.style.opacity = 0; }, pane: (i, q) => { W[i].pane.style.opacity = q; }, dusk: () => .5,
  exit: (i, how) => !big1 || still() || how === 'word' || i < 0 ? -1 : i,
  back: i => { host.classList.remove('hero'); pb.classList.remove('full'); scrollTo({ top: c[i] - vh / 2, behavior: 'instant' }); W.forEach(w => { w.pane.style.opacity = ''; }); show(i); a.x = a.to = 1; a.v = 0; aim = i; open1 = 1; draw(now()); W[i].pane.style.opacity = 0; },
  seat: i => $$('.bmp-see', host)[i], home: () => { lastY = -1; }, bare: () => { host.classList.remove('hero'); hero(true); }
});
const watch = (t, how) => { C.watch(t, how); kick(); };
const open = i => { if (C.state !== 'off') return; if (!big1 || still()) return watch(M[i].o, 'cut'); if (cur !== i || a.x < .97) { if (aim === i && a.to > .97) { C.prime(M[i].o); return void (pend = i); } return watch(M[i].o, 'cut'); } C.open(i); };
let pend = -1;
/* from the first picture: the page flies out of its window, picture by picture on the clock of the film */
const enter = () => {
  if (C.state !== 'off') return; const r = sky.getBoundingClientRect(); if (!big1 || still() || Math.abs(r.top) > 3 || F.readyState < 4 || !H.classList.contains('bmp-go')) return watch(0, 'cut');
  let go = 0, seen = 0; host.classList.add('hero'); F.style.opacity = 0; F.currentTime = 0; F.playbackRate = 1;
  C.enter(.4, (u, V) => { const f = V.currentTime - .4, s0 = Math.max(innerWidth / 2560, innerHeight / 1440), s1 = Math.min(innerWidth, innerHeight * R) / 2560, s = mix(s0, s1, ss(f, .7, 1.66)); F.style.transform = `translate(${(innerWidth - 2560 * s) / 2}px,${(innerHeight - 1440 * s) / 2}px) scale(${s})`;
    if (!go && V.readyState >= 3 && f > .005 && !V.paused) { go = 1; F.currentTime = Math.min(f, 1.7); F.play().catch(() => {}); }
    if (go) { const e = f - F.currentTime; F.playbackRate = Math.abs(e) > .02 ? cl(1 + e * 3, .6, 1.6) : 1; if (!seen && F.readyState > 1 && !F.seeking && F.currentTime > .02) seen = u; F.style.opacity = seen ? cl((u - seen) / .28) : 0; if (seen && u - seen > .3) sky.classList.add('off'); }
    return f >= 1.735; }, () => { F.pause(); F.currentTime = 0; F.style.opacity = 0; sky.classList.remove('off'); });
};
$('.bm-watch', ti).onclick = enter; $('.tr', sky).onclick = enter;
/* The name: openings in the wall of the cabin. Behind them goes on the morning of the window, in its place and in its light, and the clouds that have left the window pass through the letters.
   Lengths in units of the picture (1920 x 1080), the pieces have 1.5 pixels to one */
const see = {}, NM = [['wisp', 296, 22], ['far', 470, 14], ['near', 474, 30]]; let litAt = -9;
const morning = (g, W, H, t, c) => {
  if (!see.near) return false; const r = c.getBoundingClientRect(), b = sky.getBoundingClientRect(), q = W / r.width; let s = Math.max(b.width / 1920, b.height / 1080), x = b.left + (b.width - 1920 * s) / 2, y = b.top + (b.height - 1080 * s) / 2; if (!big1) { s = r.width / 884; x = r.left - 100 * s; y = r.top - 318 * s; }
  const u = s * q; x = (x - r.left) * q; y = (y - r.top) * q; g.drawImage(see.sky, x + 40 * u, y - 260 * u, 1020 * u, 900 * u);
  for (const [k, top, v] of NM) { const i = see[k], w = i.naturalWidth / 1.5 * u, h = i.naturalHeight / 1.5 * u; let p = (x - t * v * u) % w; if (p > 0) p -= w; for (; p < W; p += w) g.drawImage(i, p, y + top * u, w, h); }
  /* the blind goes up, and the light comes from the window */
  const p = lit || !go ? cl((now() - litAt) / 2.3) : 0; if (p < 1 && !still()) { const f = W * (1.3 - 1.65 * ss(p, 0, 1)), n = g.createLinearGradient(f - .42 * W, 0, f, 0); n.addColorStop(0, 'rgba(142,155,184,1)'); n.addColorStop(1, 'rgba(142,155,184,0)'); g.fillStyle = n; g.fillRect(0, 0, W, H); } return true; };
const tn = $('h1 b', ti), nm = tn && window.INK ? INK(tn, 'name', 'view', { behind: morning, fresh: () => !!see.near }) : null, wide = matchMedia('(min-width:761px)'); let asked = !nm; const dawn = () => { if (asked || !wide.matches) return; asked = true; Promise.all(['sky', 'wisp', 'far', 'near'].map(k => { const i = new Image(); i.src = `${A}name-${k}.webp`; return i.decode().then(() => [k, i]); })).then(l => { l.forEach(([k, i]) => { see[k] = i; }); nm.paint(); nm.kick(); }).catch(() => { asked = false; }); }; wide.addEventListener('change', dawn); addEventListener('online', dawn);
$$('.bmp-see', host).forEach((b, i) => { b.onclick = () => open(i); });
host.addEventListener('click', e => { const s = e.target.closest && e.target.closest('[data-t]'); if (s && !String(getSelection())) watch(Math.max(0, +s.dataset.t - .12), 'word'); });

/* ── the first picture: the blind goes up, and the clouds go on ── */
let lit = false, on2 = false; const go = H.classList.contains('bmp-go');
if (go) { vi.src = A + 'h-in.mp4'; vi.preload = 'auto'; vi.classList.add('now'); } else pa.classList.add('lit');
/* one thing after the other, so that the first picture has the line to itself: the blind, the clouds, the film, the flight, the windows. Whoever reaches the windows gets them at once */
let dull = false, late = 0, free = !go; const release = () => { if (free) return; free = true; if (W[cur].on) show(cur); };
const after = (v, s, f) => { const t0 = now(), i = setInterval(() => { const b = v.buffered, no = dull || still(); if (!no && (C.state !== 'off' || (now() - t0 < s && !(v === C.V ? v.readyState > 3 : b.length && b.end(b.length - 1) > v.duration - .3)))) return; clearInterval(i); no ? release() : f(); }, 200); };
const more = () => after(vi, 5, () => { vo.src = A + 'h-on.mp4'; vo.preload = 'auto'; after(vo, 4, () => { C.load(); after(C.V, 5, () => { F.src = A + 'h-fly.mp4'; F.preload = 'auto'; after(F, 6, release); }); }); });
/* the pictures for the name are small: they come as soon as the blind moves, before the words show */
const first = (t0 = now()) => { go && !dull && !still() && now() - t0 < 4 && !(vi.currentTime > .04) ? setTimeout(first, 50, t0) : dawn(); }; first();
const calmSky = () => { sky.classList.add('calm'); pa.classList.add('lit'); lit = true; setTimeout(release); };
/* the moving picture does not come, or not soon: the standing one is there, and the words with it */
vi.addEventListener('error', () => { if (go && !on2) { dull = true; hero(); } });
const hero = back => { if (!go || still() || dull) { if (go) { calmSky(); vi.pause(); vo.pause(); if (dull) [vi, vo].forEach(v => { if (v.hasAttribute('src')) { v.removeAttribute('src'); v.load(); } }); } return; } sky.classList.remove('calm'); if (!seenA || D.hidden || (C.state !== 'off' && !back)) { vi.pause(); vo.pause(); return; } if (!lit && !late) late = setTimeout(() => { late = 0; if (!lit && !D.hidden && C.state === 'off') { dull = true; hero(); } }, 4500); const p = (on2 ? vo : vi).play(); if (p) p.catch(e => { if (e.name === 'NotAllowedError') calmSky(); }); };
const heroStep = () => { if (!go) return; if (!lit && (vi.currentTime > .62 || on2)) { lit = true; litAt = now(); pa.classList.add('lit'); more(); }
  if (!on2 && vi.duration && vi.currentTime > vi.duration - .05) { on2 = true; if (!vo.hasAttribute('src')) { vo.src = A + 'h-on.mp4'; vo.preload = 'auto'; } vo.classList.add('now'); const p = vo.play(); if (p) p.catch(() => {}); }
  if (on2 && !vi.hidden && vo.currentTime > .03) { vi.hidden = true; vi.classList.remove('now'); } };

/* ── the window ── */
const kOf = () => ss(a.x, .4, 1);
const draw = t => {
  const w = W[cur], k = kOf(), o = ss(a.x, 0, .57), ph = G.ph * ww, u = ph / 359, sway = still() ? 0 : 1, sy = sway * (Math.sin(t * .61) * 2.1 + Math.sin(t * .23 + 1) * 1.6) * u, rot = sway * Math.sin(t * .37) * .16, kx = rd(X * k), pw = G.pw * ww + kx;
  w.x = rd(x0 + (X - kx) / 2); w.li.style.transform = `translate3d(${w.x}px,${rd(y0)}px,0)`;
  w.r.style.transform = kx ? `translate3d(${kx - Math.min(1, kx)}px,0,0)` : ''; w.st.style.visibility = kx ? '' : 'hidden'; if (kx) w.st.style.clipPath = `inset(0 ${Math.max(0, X - kx - 1.5)}px 0 0)`; w.pane.style.width = pw + 'px'; w.go = w.go || $('.bm-go', w.li); w.go.style.width = .86 * ww + kx + 'px';
  const wp = ph * 1.08 * R; w.dx = sway * -P.x * 12 * u; w.dy = sy; w.view.style.transform = `translate3d(${pw / 2 - wp * mix(w.m.cx, .5, k) + w.dx}px,${sy}px,0) rotate(${rot}deg)`;
  const up = o >= 1; w.shd.style.display = up ? 'none' : ''; w.dk.style.display = up ? 'none' : ''; if (!up) { w.sh.style.transform = `translateY(${-86.334 * o}%)`; w.lk.style.opacity = 1 - ss(o, 0, .55); } w.lit.style.opacity = up ? 1 : ss(o, .04, .95);
  w.o.style.filter = pd > 0 && pd < 1 ? `brightness(${(1 + .55 * ss(pd, 0, .3)).toFixed(3)})` : '';
  /* its light on the wall */
  const s = w.v && w.v.classList.contains('on') ? w.v : w.im; if (t - ambT > .08 && s) { ambT = t; glow(s, ax); } amb.style.opacity = (.5 * ss(a.x, .06, .9)).toFixed(3); amb.style.transform = `translate3d(${x0 + .46 * ww + X / 2 - ww * 2.15}px,${y0 + ww * G.h * .47 - ww * 1.375}px,0) scale(${mix(.62, 1, k)},1)`;
};
let ambT = 0;
/* where the reader is */
const read = t => {
  const y = scrollY; if (y !== lastY) { moved = t; lastY = y; const m = y + vh / 2;
    let i = 0, f = 0; while (i < N - 1 && m > c[i + 1]) i++; if (m > c[0] && i < N - 1) f = (m - c[i]) / (c[i + 1] - c[i]); aim = f < .5 ? i : i + 1; open1 = 1 - ss(Math.min(f, 1 - f), .27, .47); if (topB - y > vh * .4) { open1 = 0; aim = 0; }
    art.forEach((e, j) => { const d = Math.abs(m - c[j]) / vh; if (d < 1.4) e.style.opacity = (1 - .94 * ss(d, .33, .74)).toFixed(3); });
    const q = (y - topA) / vh; ti.style.opacity = (1 - ss(q, .1, .5)).toFixed(3); tw.style.visibility = q > .52 ? 'hidden' : ''; ti.style.pointerEvents = q > .52 ? 'none' : ''; intro.style.opacity = ss(q, .5, .86).toFixed(3);
    pd = cl((y + vh - tailY) / (tailH - vh * .06)); morn.style.visibility = pd > 0 ? 'visible' : '';
    pb.classList.toggle('full', pd >= .995); if (pd > 0) { sun.style.opacity = ss(pd, .02, .3).toFixed(3); sun.style.transform = `translate3d(${x0 + .46 * ww + X / 2}px,${y0 + ww * G.h * .46}px,0) scale(${mix(.13, 1.25, Math.pow(ss(pd, 0, .86), 1.7)).toFixed(4)})`; day.style.opacity = ss(pd, .5, .94).toFixed(3); }
    if (aim !== said) { said = aim; small.forEach((e, j) => { if (j === aim) e.setAttribute('aria-current', 'true'); else e.removeAttribute('aria-current'); }); } }
  const rest = t - moved > .3 && topB - y < vh * .4; a.to = aim !== cur ? 0 : rest ? 1 : open1;
};
const step = (t, dt) => {
  heroStep(); if (!big1) { C.step(t); return; }
  if (C.state === 'off' && !covered()) { read(t); if (seenB) { if (still()) { if (aim !== cur) show(aim); a.x = topB - scrollY < vh * .4 ? 1 : 0; a.v = 0; } else spring(a, a.to < a.x ? 9.5 : 5.3, dt); if (aim !== cur && a.x < .012) { show(aim); a.v = 0; } } if (pend >= 0) { if (pend === cur && a.x > .985) { const i = pend; pend = -1; C.open(i); } else if (pend !== aim) pend = -1; } }
  spring(P, 3.4, dt); if (seenB || C.state !== 'off') draw(t); C.step(t);
};
function loop() { raf = 0; const t = now(), dt = Math.min(.05, Math.max(.001, t - last)); last = t; step(t, dt); if (seenA || seenB || C.state !== 'off') raf = requestAnimationFrame(loop); }
const begin = () => { measure(); lastY = -1; if (big1 && !W[cur].on) show(cur); if (big1) { read(now()); draw(now()); } kick(); };
begin(); addEventListener('load', begin); D.fonts && D.fonts.ready.then(begin); addEventListener('resize', begin); big.addEventListener('change', begin);
new IntersectionObserver(e => { seenA = e[e.length - 1].isIntersecting; hero(); if (seenA) kick(); }).observe(pa);
new IntersectionObserver(e => { seenB = e[e.length - 1].isIntersecting; if (seenB) { release(); kick(); } const v = W[cur].v; if (v) seenB ? v.play().catch(() => {}) : v.pause(); }).observe(pb);
D.addEventListener('visibilitychange', () => { hero(); if (!D.hidden) kick(); });
front.addEventListener('pointermove', e => { P.to = (e.clientX / vw - .5) * 2; }); front.addEventListener('pointerleave', () => { P.to = 0; });
small.forEach((e, i) => { e.style.setProperty('--c', M[i].c); $('img', e).style.objectPosition = '50% 50%'; e.addEventListener('click', q => { if (!big1) return; q.preventDefault(); scrollTo({ top: c[i] - vh / 2, behavior: still() ? 'instant' : 'smooth' }); }); });
const pause = () => { if (still()) W.forEach(drop); else if (W[cur].on) show(cur); hero(); kick(); }; addEventListener('still', () => setTimeout(pause)); matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', pause);
/* the words: where one is in them */
const toc = $$('.bmp-toc a', host), sec = $$('.bmp-s', host), where = () => { let i = 0; sec.forEach((q, j) => { if (q.getBoundingClientRect().top < innerHeight * .42) i = j; }); toc.forEach((e, j) => { if (j === i) e.setAttribute('aria-current', 'true'); else e.removeAttribute('aria-current'); }); };
/* whoever reads with the keys begins the film at a part: the button is there when it is reached */
sec.forEach(q => { const s = $('[data-t]', q), h = $('h3', q); if (!s || !h) return; const b = el('<button class="bmp-play" type="button">Watch from here</button>', q, h.nextSibling); b.setAttribute('aria-label', 'Watch from here: ' + h.textContent.trim()); b.onclick = e => { e.stopPropagation(); watch(Math.max(0, +s.dataset.t - .12), 'word'); }; });
if (toc.length) { const o = new IntersectionObserver(where, { rootMargin: '-41% 0px -58% 0px' }); sec.forEach(q => o.observe(q)); }
B.page = { C, W, a, state: () => ({ cur, aim, a: +a.x.toFixed(3), to: a.to, pd, lit, on2, film: C.state, ww, x0, y0, c, topB, tailY }), open, enter };
})();
