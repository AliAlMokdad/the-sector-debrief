/* Leadership Thoughts 2026: the row on the Episodes page, and the film that opens out of it.
   The film's own page (bmp.js) uses the same player. */
window.BM = (() => { 'use strict';
const D = document, H = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, ss = (t, a, b) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const el = (h, p, b) => { const d = D.createElement('div'); d.innerHTML = h.trim(); const e = d.firstChild; if (p) p.insertBefore(e, b || null); return e; };
const keyed = e => { try { return e.matches(':focus-visible'); } catch (x) { return true; } };      // Safari before 15.4 does not know the word
const now = () => performance.now() / 1000, rd = v => Math.round(v * devicePixelRatio) / devicePixelRatio;
const A = '/assets/bm/', PAGE = '/episodes/leadership-thoughts-2026/', NAME = 'Leadership Thoughts 2026', R = 2560 / 1072;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.2v15.6L20 12z"/></svg>';
const calm = matchMedia('(prefers-reduced-motion:reduce)'); let halt = false; try { halt = sessionStorage.getItem('still') === '1'; } catch (e) {}
const still = () => halt || calm.matches;
const [K, T, L] = ['Kim Kucinskas', 'Thomas Jepson-Lay', 'Ali Al Mokdad'];
/* number, title, where it begins in the film, what the narrow window looks at, its light, the words, who says them */
const M = [
  ['01', 'Walk the talk', 58, .5, '122,130,166', 'Are we performing a part we think we’re supposed to play in an industry, or are we actually walking the talk, living the values, doing the action?', K],
  ['02', 'No risk-free choice', 142, .5, '92,167,176', 'When there is no risk-free choice, how do you act?', K],
  ['03', 'Comfortable with change?', 226, .39, '130,139,112', 'Are you actually comfortable with change, or are you just familiar with running change processes?', T],
  ['04', 'Posters on a wall', 300, .585, '92,128,123', 'The moral and the value side of things are posters on a wall. Whereas now they’re the test.', T],
  ['05', 'The pole goes up', 339, .5, '231,201,154', 'The task is to go down, yet all the noise is saying up.', T],
  ['06', 'The pause', 455, .44, '125,127,138', 'I very much trust people who say, I don’t know, and I have good questions, or I’m willing to sit with this, more than people that say, here’s my six-step plan', K],
  ['07', 'The electric light', 603, .505, '168,150,112', 'That electric light didn’t come from continuous improvement of the candles.', L],
  ['08', 'Unlearn to relearn', 665, .5, '73,107,99', 'They learnt a leadership identity based off an environment that doesn’t exist anymore.', T],
  ['09', 'Everyone has power', 729, .4, '150,210,184', 'Everyone has a role to play, and everyone has power, if we just sit in our own power.', K],
  ['10', 'Am I acting, or am I acting?', 840, .45, '168,155,123', 'The performative pressure that one version can have, versus the tangible progress that can be achieved with the other.', T],
  ['11', 'Better questions', 859, .44, '155,175,199', 'In order to create the future, you have to live in the future long enough before it happens.', L]
].map(a => ({ n: a[0], t: a[1], s: a[2], cx: a[3], c: a[4], q: a[5], by: a[6] }));
const END = 967, OPEN = NAME, IN = [59, 143, 227, 301, 339.4, 456.9, 604.3, 666, 730.4, 840.4, 860.4]; M.forEach((m, i) => { m.o = IN[i]; });
/* the frame of the window in parts of its width: where it is cut, how far it is drawn out, where the pane lies */
const G = { wide: 1.4446043, h: 1.467626, px: .217, py: .196 * 1.467626, pw: .482, ph: .55 * 1.467626, r: [.2314, .2314, .2217, .2217, .2421, .2421, .2179, .2179] };
const spring = (o, w, dt) => { const x = o.x - o.to, a = o.v + w * x, e = Math.exp(-w * dt); o.x = o.to + (x + a * dt) * e; o.v = (o.v - w * a * dt) * e; if (Math.abs(o.x - o.to) < 1e-4 && Math.abs(o.v) < 1e-3) { o.x = o.to; o.v = 0; } };
const covered = () => H.classList.contains('menu-open') || !!$('dialog[open]');

/* the light a picture throws on the wall: its colours, without its shapes */
const tiny = D.createElement('canvas'); tiny.width = 5; tiny.height = 2; const tx = tiny.getContext('2d'), mid = D.createElement('canvas'); mid.width = 40; mid.height = 16; const mx = mid.getContext('2d'); [tx, mx].forEach(c => { c.imageSmoothingQuality = 'high'; });
/* p: which part of the height is the film, where the clip carries more than the film */
const film = (g, s, w, h, p = [0, 1]) => { const W = s.videoWidth || s.naturalWidth, H_ = s.videoHeight || s.naturalHeight; g.drawImage(s, 0, H_ * p[0], W, H_ * p[1], 0, 0, w, h); };
const glow = (s, ax, p) => { try { film(mx, s, 40, 16, p); tx.drawImage(mid, 0, 0, 5, 2); ax.globalAlpha = .4; ax.imageSmoothingQuality = 'high'; ax.drawImage(tiny, 0, 0, 5, 2, -2, -3, 28, 18); } catch (e) {} };

/* ── the film itself. It lies here on the site in pieces of four seconds, and the player fetches the next ones while it plays: a (AV1) for Chrome, Edge and Firefox,
   h (HEVC) for Safari, which reads the list of the pieces by itself on every screen, and for a browser that knows only this one. Other small screens and slow lines get the plain file.
   lost() is called when nothing comes any more, again(t) begins afresh ── */
const FILM = { ways: [[A + 'film/a/', 'video/mp4; codecs="av01.0.12M.10,mp4a.40.2"'], [A + 'film/h/', 'video/mp4; codecs="hvc1.2.4.L120.90,mp4a.40.2"']], list: A + 'film/h/film.m3u8', one: A + 'leadership-thoughts-2026.mp4', n: 242, each: 4, long: 967.08 };
function reel(V, lost) {
  const net = navigator.connection || {}, thin = net.saveData || /2g|3g/.test(net.effectiveType || ''), small = matchMedia('(max-width:760px)').matches; let way = '', me = null;
  const from = (src, to) => { way = to; V.preload = 'auto'; V.src = src; };
  const retire = () => { const m = me; me = null; if (m) { m.over = true; if (m.job) m.job.stop.abort(); m.stir(); } };
  /* the plain file goes on where the pieces stopped */
  const one = () => { if (way === 'one' || way === 'lost') return; const t = V.currentTime, on = !V.paused; retire(); from(FILM.one, 'one'); if (t > .05) V.currentTime = t; if (on) { const p = V.play(); if (p) p.catch(() => {}); } };
  const pieces = ([dir, kind]) => {
    const ms = new MediaSource(), url = URL.createObjectURL(ms), m = me = { over: false, job: null, stir: () => {} }; let sb = null, begun = false, slow = 0, weak = 0, vain = 0, seen = [0, 0, 0];
    const free = () => new Promise(r => { if (!sb.updating) r(); else sb.addEventListener('updateend', r, { once: true }); });
    const has = t => { const b = sb.buffered; for (let j = 0; j < b.length; j++) if (t >= b.start(j) && t < b.end(j)) return b.end(j); return 0; };
    const left = () => has(V.currentTime) - V.currentTime;
    /* is a piece there from its first picture to its last */
    const whole = i => { const a = i * FILM.each, z = Math.min(a + FILM.each, FILM.long), b = sb.buffered; for (let j = 0; j < b.length; j++) if (b.start(j) < a + .2 && b.end(j) > z - .2) return true; return false; };
    /* the next piece that is missing, from where the film stands */
    const want = () => { const t = V.currentTime + .01; for (let i = Math.min(FILM.n - 1, Math.floor(t / FILM.each)); i < FILM.n && i * FILM.each < t + (begun ? 50 : 7.5); i++) if (!whole(i)) return i; return -1; };
    const gone = () => Object.assign(Error('not wanted any more'), { name: 'AbortError' }), rest = (s, sig) => new Promise(r => { const t = setTimeout(r, s * 1000); sig.addEventListener('abort', () => { clearTimeout(t); r(); }, { once: true }); });
    const get = async (name, i) => { const stop = new AbortController(), late = setTimeout(() => { slow++; stop.abort(); }, 15000), poor = setTimeout(() => { if (!m.over && (!sb || left() < 1)) one(); }, begun ? 3500 : 8000); m.job = { i, stop };
      try { for (let k = 0; ; k++) { try { const r = await fetch(dir + name, { signal: stop.signal }); if (!r.ok) throw Error(r.status); return await r.arrayBuffer(); } catch (e) { if (stop.signal.aborted) throw gone(); if (k > (sb && left() > 12 ? 4 : 2)) throw e; await rest(.4 * 2 ** k, stop.signal); if (stop.signal.aborted) throw gone(); } } } finally { clearTimeout(late); clearTimeout(poor); m.job = null; } };
    const clear = async (a, b) => { if (b > a) { sb.remove(a, b); await free(); } };
    /* no room left: what has been seen goes, and what lies behind the new piece, in whole pieces */
    const put = async (d, i) => { await free(); const b = sb.buffered, t = V.currentTime; if (b.length && t - b.start(0) > 90) await clear(0, t - 60); try { sb.appendBuffer(d); } catch (e) { if (e.name !== 'QuotaExceededError') throw e; await clear(0, t - 8); await clear((i + 1) * FILM.each, FILM.long); sb.appendBuffer(d); } await free(); };
    /* asked for, and nothing comes: the smaller picture. A jump gives the line a new chance */
    let first = 0; const arm = () => { clearTimeout(first); first = setTimeout(() => { first = 0; if (!m.over && (!sb || left() < 1)) one(); }, 3500); };
    ['seeking', 'timeupdate', 'play', 'waiting'].forEach(n => V.addEventListener(n, () => { if (m.over) return; if (n === 'play' && !begun) { begun = true; arm(); } else if (first && n === 'seeking') arm(); else if (first && n === 'timeupdate' && sb && left() >= 1) { clearTimeout(first); first = 0; } if (n === 'seeking' && sb && m.job && m.job.i >= 0 && m.job.i !== want()) m.job.stop.abort(); m.stir(); }));
    /* a computer that cannot show it smoothly gets the smaller picture; a line that is too slow for the pieces does as well (poor, slow) */
    V.addEventListener('timeupdate', () => { if (m.over || !V.getVideoPlaybackQuality) return; const q = V.getVideoPlaybackQuality(), t = now(), n = [t, q.droppedVideoFrames, q.totalVideoFrames]; if (D.hidden || V.paused || V.seeking || t - seen[0] > 9) { seen = n; weak = 0; return; } if (t - seen[0] < 4) return; const all = n[2] - seen[2]; weak = all > 50 && (n[1] - seen[1]) / all > .35 ? weak + 1 : 0; seen = n; if (weak > 1) one(); });
    ms.addEventListener('sourceopen', async () => {
      try {
        URL.revokeObjectURL(url); if (m.over) return; sb = ms.addSourceBuffer(kind); ms.duration = FILM.long; const head = await get('i.mp4', -1); if (m.over) return; await put(head, -1);
        while (!m.over) {
          const i = want(); if (i < 0) { if (ms.readyState === 'open' && has(FILM.long - 1)) ms.endOfStream(); await new Promise(r => { m.stir = r; }); continue; }
          const t = now(), short = left() < 14; let d; try { d = await get(`${String(i).padStart(3, '0')}.m4s`, i); } catch (e) { if (m.over) return; if (e.name === 'AbortError' && slow < 3) continue; throw e; }
          slow = begun && short && now() - t > 3.4 ? slow + 1 : 0; if (slow > 2) return one(); if (m.over) return; await put(d, i); if (m.over) return; vain = whole(i) ? 0 : vain + 1; if (vain > 2) return one();
        }
      } catch (e) { if (!m.over) one(); }
    }, { once: true });
    from(url, 'pieces');
  };
  V.addEventListener('error', () => { if (way === 'one') { way = 'lost'; lost(); } else if (way && way !== 'lost') one(); });
  const kind = window.MediaSource && !thin && !small && FILM.ways.find(w => MediaSource.isTypeSupported(w[1]));
  const choose = () => { if (/Apple/.test(navigator.vendor) && V.canPlayType('application/vnd.apple.mpegurl')) from(FILM.list, 'list'); else if (kind) pieces(kind); else from(FILM.one, 'one'); };
  choose(); return { way: () => way, again: t => { retire(); choose(); if (t > .05) V.currentTime = t; } };
}
/* ── the way into the film ── */
function cinema(host, o) {
  const veil = el('<div class="bm-veil"></div>', host), dark = el('<div class="bm-dark"></div>', host), ring = el('<div class="bm-ring"></div>', host), box = el(`<div class="bm-film"><canvas width="${o.cw || 1280}" height="${Math.round((o.cw || 1280) / R)}"></canvas><video playsinline preload="none"></video></div>`, host), cv = $('canvas', box), cx = cv.getContext('2d'), V = $('video', box);
  const ctl = el(`<div class="bm-ctl" role="dialog" aria-modal="true" aria-label="${NAME}" tabindex="-1"><button class="bm-x" type="button" aria-label="Close the film"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button><div class="bm-foot"><p class="bm-now" aria-live="off"></p><div class="bm-btns"><button class="p" type="button"></button><button class="s" type="button"></button><button class="f" type="button" aria-label="Full screen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button></div><div class="bm-line"></div></div></div>`, host), line = $('.bm-line', ctl), nowT = $('.bm-now', ctl), bp = $('.p', ctl), bs = $('.s', ctl), bf = $('button.f', ctl);
  const parts = [{ t: OPEN, s: 0, n: '01' }, ...M].map((m, i, a) => ({ t: m.t, a: m.s, b: i + 1 < a.length ? a[i + 1].s : END, n: m.n }));
  parts.forEach(p => { p.e = el('<i><b></b></i>', line); p.e.style.flex = `${p.b - p.a} 1 0`; }); const tip = el('<div class="bm-tip"><img alt=""><span></span></div>', line);
  let way = null, lost = false, mark = 0, since = 0, tidy = null; const api = { V, state: 'off', load(t = 0) { if (!way) way = reel(V, fail); else if (lost) { lost = false; way.again(t); } }, way: () => way && way.way(), at: () => { const t = V.currentTime; let i = -1; M.forEach((m, j) => { if (t >= m.s - .5) i = j; }); return i; } };
  let t0 = 0, idx = 0, from = null, dur = 1.3, movers = o.movers, done = 0, dim = false, gone = false, start = 0, how = '', run = null, ready = false, vol = 1;
  /* whoever came by keyboard finds the same place again */
  let hand = null; const seatBack = () => { const e = hand && ((idx >= 0 && o.seat && o.seat(idx)) || hand); hand = null; if (e) e.focus({ preventScroll: true }); };
  /* while the film is there, the page behind it is out of reach */
  let quiet = []; const alone = on => { if (!on) { quiet.forEach(e => { e.inert = false; }); quiet = []; return; } for (let e = ctl; e !== D.body; e = e.parentNode) for (const s of e.parentNode.children) if (s !== e && s !== box && !s.inert && !/^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT)$/.test(s.nodeName)) { s.inert = true; quiet.push(s); } };
  const lock = on => { if (on) { const e = D.activeElement; hand = e && e !== D.body && keyed(e) ? e : null; } H.classList.toggle('bm-in', on); const a = H.clientWidth; H.style.scrollbarGutter = on ? 'auto' : ''; H.style.overflow = on ? 'hidden' : ''; const b = on ? H.clientWidth - a : 0; D.body.style.paddingRight = b > 0 ? b + 'px' : ''; };
  const size = () => { const h1 = Math.min(innerHeight, innerWidth / R); [cv, V].forEach(e => { e.style.width = h1 * R + 'px'; e.style.height = h1 + 'px'; }); return h1; };
  const measure = () => { movers.forEach(m => { m.style.transform = ''; }); movers = o.movers.map(e => { e.style.transform = ''; e.r = e.getBoundingClientRect(); return e; }); };
  /* one picture of the flight. u 0 is the window on the wall, u 1 is the film on the whole screen */
  const fly = u => { if (o.fly) { size(); return o.fly(u, box, [cv, V], veil); }
    const h = o.hole(idx), vw = innerWidth, vh = innerHeight, c = ss(u, 0, .72), q = u * u * (.55 + .45 * u), Z = 1 / (1 - .9 * q), hx = h.x + h.w / 2, hy = h.y + h.h / 2, X = mix(hx, vw / 2, c), Y = mix(hy, vh / 2, c);
    movers.forEach(m => { m.style.transformOrigin = `${hx - m.r.left}px ${hy - m.r.top}px`; m.style.transform = `translate3d(${X - hx}px,${Y - hy}px,0) scale(${Z})`; });
    const h1 = size(), p7 = (a, b) => Math.pow(Math.pow(a, -7) + Math.pow(b, -7), -1 / 7), hh = p7(h.p * Z * mix(1, 1.15, ss(u, 0, .5)), h1) * mix(1, h1 / p7(h.p * 11.5, h1), ss(u, .6, 1)), wd = hh * R;
    const tf = `translate3d(${X - wd * mix(h.cx, .5, ss(u, .1, .86)) + h.dx * (1 - c)}px,${Y - hh / 2 + h.dy * (1 - c)}px,0) scale(${hh / h1})`; cv.style.transform = tf; V.style.transform = tf;
    const w = h.w * Z, g = h.h * Z, k = Z * h.ww, r = G.r.map(v => (v * k).toFixed(1) + 'px'); box.style.clipPath = u >= 1 ? 'none' : `inset(${Y - g / 2}px ${vw - X - w / 2}px ${vh - Y - g / 2}px ${X - w / 2}px round ${r.slice(0, 4).join(' ')} / ${r.slice(4).join(' ')})`;
    veil.style.opacity = ss(u, .02, .3);
  };
  const seat = () => { size(); const h1 = Math.min(innerHeight, innerWidth / R), tf = `translate3d(${(innerWidth - h1 * R) / 2}px,${(innerHeight - h1) / 2}px,0)`; V.style.transform = tf; cv.style.transform = tf; box.style.clipPath = 'none'; };
  /* with sound; where a browser does not allow that by itself, without it, and the button for the sound is there at once */
  const roll = () => { const p = V.play(); return p ? p.catch(e => { if (e.name === 'NotAllowedError' && !V.muted && api.state !== 'off') { V.muted = true; return V.play().catch(() => {}); } }) : Promise.resolve(); };
  /* nothing comes any more: the film stands and says so. It begins again when somebody asks for it, or when the line is back */
  const fail = () => { lost = true; if (api.state === 'in' || api.state === 'enter') return arrive(); if (api.state !== 'on') return; dim = false; dark.style.opacity = 0; nowT.setAttribute('aria-live', 'polite'); nowT.textContent = said = 'The film has stopped. Press play to try again.'; icon(); wake(); };
  const renew = () => { nowT.setAttribute('aria-live', 'off'); api.load(mark); roll(); icon(); };
  const begin = at => { api.load(at); V.volume = 0; V.muted = false; V.currentTime = at; mark = at; ready = false; roll(); };
  /* asked for now, wanted in a moment: the browser remembers the touch */
  api.prime = at => { if (api.state !== 'off') return; api.load(at); V.volume = 0; V.muted = false; V.currentTime = at; const p = V.play(); if (p) p.then(() => { if (api.state === 'off') V.pause(); }).catch(() => {}); };
  api.open = (i, at = M[i].o) => { if (api.state !== 'off') return; if (still()) return api.watch(at, 'calm'); idx = i; how = ''; from = o.mirror(i); measure(); host.classList.add('fly', 'air'); lock(true); begin(at); V.style.opacity = 0; cv.style.opacity = 1; dark.style.opacity = 0; dur = 1.3; t0 = now(); api.state = 'in'; o.leave && o.leave(i); };
  api.watch = (at = 0, cut = '') => { if (api.state !== 'off') return; idx = -1; how = cut; start = at; host.classList.add('fly', 'air'); lock(true); api.load(at); V.volume = 1; V.muted = false; mark = at; if (Math.abs(V.currentTime - at) > .04) V.currentTime = at; V.style.opacity = 0; cv.style.opacity = 0; box.style.visibility = 'hidden'; veil.style.opacity = 0; dur = cut ? .5 : o.dusk(); t0 = now(); api.state = 'dusk'; roll().then(() => { if (api.state === 'dusk') { V.pause(); V.currentTime = start; } }); };
  /* a way in that the page draws itself: step() says when the film may take over */
  api.enter = (at, step, end) => { if (api.state !== 'off') return; idx = -1; how = 'enter'; run = step; tidy = end; host.classList.add('fly', 'air'); lock(true); api.load(at); V.volume = 1; V.muted = false; if (Math.abs(V.currentTime - at) > .04) V.currentTime = at; mark = at; seat(); V.style.opacity = 1; cv.style.opacity = 0; veil.style.opacity = 0; dark.style.opacity = 0; t0 = now(); dur = 1; api.state = 'enter'; roll(); };
  api.close = () => { if (api.state !== 'on') return; if (whole()) full(); vol = V.volume; dim = false; dark.style.opacity = 0; const j = how === 'calm' ? -1 : o.exit ? o.exit(api.at(), how) : Math.max(0, api.at()); if (j < 0) { gone = false; dur = .95; t0 = now(); api.state = 'shut'; host.classList.remove('awake'); return; } idx = j; host.classList.remove('on', 'awake'); movers.forEach(m => { m.style.opacity = ''; }); o.back(idx); measure(); V.style.opacity = 1; cv.style.opacity = 0; dur = 1.15; t0 = now(); api.state = 'out'; fly(1); };
  /* away again before the film has begun: the same way back, from where it is */
  api.quit = () => { const s = api.state, t = now(); if (s === 'on') return api.close(); if (!/^(in|dusk|enter)$/.test(s)) return; vol = V.volume; run = null; if (tidy) tidy(); tidy = null;
    if (s === 'in') { const u = cl((t - t0) / dur); V.pause(); dur = 1.15; t0 = t - (1 - u) * dur; api.state = 'out'; return; }
    const d = +dark.style.opacity || 0; let u = 0; while (u < .42 && ss(u, 0, .42) < d) u += .01; V.pause(); gone = false; dur = .95; t0 = t - u * dur; api.state = 'shut'; };
  const arrive = () => { run = null; if (tidy) tidy(); tidy = null; api.state = 'on'; seat(); V.style.opacity = 1; host.classList.add('on'); icon(); alone(true); ctl.focus({ preventScroll: true }); if (lost) fail(); else if (V.paused || V.muted) wake(); };
  api.step = t => {
    const s = api.state; if (s === 'off') return; const u = cl((t - t0) / dur);
    /* the line is slow: a ring, and the way out */
    if (!lost && (s === 'in' ? u >= 1 && !ready : s === 'enter' ? V.readyState < 3 : s === 'on' && !V.paused && (V.readyState < 3 || V.seeking))) { if (!since) since = t; else if (t - since > 1) host.classList.add('slow'); } else if (since) { since = 0; host.classList.remove('slow'); }
    if (s === 'in') {
      if (from && u < .95) { try { film(cx, from, cv.width, cv.height, o.part); } catch (e) {} } V.volume = cl((t - t0) / .4);
      if (!ready && V.readyState >= 3 && !V.seeking) ready = t; fly(u); if (ready) V.style.opacity = ss(t, Math.max(ready, t0 + .3), Math.max(ready, t0 + .3) + .6);
      if (u >= 1 && ready && t > ready + .6) arrive(); }
    if (s === 'dusk') { dark.style.opacity = ss(t - t0, dur - .55, dur); if (t - t0 >= dur + .05) { box.style.visibility = ''; movers.forEach(m => { m.style.opacity = 0; }); if (Math.abs(V.currentTime - start) > .04) V.currentTime = start; roll(); arrive(); if (!lost) { dark.style.opacity = 1; dim = true; done = 0; } } }
    if (s === 'enter' && run && run(t - t0, V)) arrive();
    if (s === 'on' && dim) { if (!done && V.readyState >= 3 && !V.seeking) done = t; dark.style.opacity = done ? 1 - ss(t, done + .05, done + .65) : 1; if (done && t > done + .7) dim = false; }
    if (s === 'shut') { V.volume = vol * (1 - ss(u, 0, .4)); dark.style.opacity = u < .48 ? ss(u, 0, .42) : 1 - ss(u, .54, 1); if (u >= .48 && !gone) { gone = true; V.pause(); host.classList.remove('on', 'air'); box.style.visibility = 'hidden'; movers.forEach(m => { m.style.transform = ''; m.style.opacity = ''; }); o.bare && o.bare(); } if (u >= 1) { api.state = 'off'; box.style.visibility = ''; dark.style.opacity = 0; host.classList.remove('fly'); lock(false); alone(false); seatBack(); } }
    if (s === 'on' && !lost) { bar(); if (V.readyState > 1 && !V.seeking) mark = V.currentTime; }
    if (s === 'out') { V.volume = vol * (1 - ss(u, 0, .8)); fly(1 - u); o.pane(idx, ss(u, .86, 1)); if (u > .6) host.classList.remove('air');
      if (u >= 1) { V.pause(); api.state = 'off'; movers.forEach(m => { m.style.transform = ''; }); host.classList.remove('fly', 'air'); veil.style.opacity = 0; lock(false); alone(false); o.pane(idx, 1); o.home && o.home(idx); seatBack(); } }
  };
  /* what lies over the film while the mouse moves */
  let q = 0, lastX = 0, lastY = 0, said = ''; const inside = () => { const e = D.activeElement; return e && e !== ctl && ctl.contains(e) && keyed(e); };
  const wake = () => { host.classList.add('awake'); clearTimeout(q); q = setTimeout(() => { if (api.state === 'on' && (lost || inside() || (V.paused && !V.played.length))) wake(); else host.classList.remove('awake'); }, 2300); };
  const icon = () => { const off = V.paused || lost; bp.innerHTML = off ? '<svg viewBox="0 0 24 24"><path class="f" d="M7 4.2v15.6L20 12z"/></svg>' : '<svg viewBox="0 0 24 24"><path class="f" d="M6.500 5h3.600v14H6.500zM13.900 5h3.600v14h-3.600z"/></svg>'; bp.setAttribute('aria-label', off ? 'Play' : 'Pause'); bs.innerHTML = `<svg viewBox="0 0 24 24"><path class="f" d="M4 9.500v5h3.300L12 19V5L7.300 9.500z"/>${V.muted ? '<path d="m16 9.500 5 5M21 9.500l-5 5"/>' : '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a7.800 7.800 0 0 1 0 11"/>'}</svg>`; bs.setAttribute('aria-label', V.muted ? 'Sound on' : 'Sound off'); };
  const bar = () => { const t = V.currentTime; let n = ''; parts.forEach(p => { p.e.firstChild.style.transform = `scaleX(${cl((t - p.a) / (p.b - p.a))})`; if (t >= p.a - .5) n = p.t; }); if (n !== said) nowT.textContent = said = n; };
  ['play', 'pause', 'volumechange'].forEach(e => V.addEventListener(e, icon)); icon();
  const toggle = () => { if (lost) renew(); else if (V.paused) roll(); else V.pause(); }, to = t => { if (lost) { mark = t; renew(); } else V.currentTime = t; bar(); };
  const soft = p => { if (p && p.catch) p.catch(() => {}); }, whole = () => D.fullscreenElement || D.webkitFullscreenElement;
  const full = () => { if (whole()) return soft((D.exitFullscreen || D.webkitExitFullscreen).call(D)); const r = H.requestFullscreen || H.webkitRequestFullscreen; if (r) soft(r.call(H)); else if (V.webkitEnterFullscreen) V.webkitEnterFullscreen(); };
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => D.addEventListener(n, () => bf.setAttribute('aria-label', whole() ? 'Leave full screen' : 'Full screen')));
  box.addEventListener('click', () => { if (api.state === 'on') { toggle(); wake(); } }); bp.onclick = toggle; bs.onclick = () => { V.muted = !V.muted; if (!V.muted) V.volume = 1; }; bf.onclick = full; $('.bm-x', ctl).onclick = () => api.quit();
  host.addEventListener('pointermove', e => { if (api.state === 'on' && Math.hypot(e.clientX - lastX, e.clientY - lastY) > 2) { lastX = e.clientX; lastY = e.clientY; wake(); } });
  const where = e => { const r = line.getBoundingClientRect(), x = e.clientX; for (const p of parts) { const b = p.e.getBoundingClientRect(); if (x <= b.right + 2.5 || p === parts[parts.length - 1]) return { p, x: cl(x - r.left, 116, r.width - 116), t: mix(p.a, p.b, cl((x - b.left) / b.width)) }; } };
  let drag = false; const seek = e => { to(Math.min(where(e).t, END - .5)); };
  line.addEventListener('pointermove', e => { const w = where(e); parts.forEach(p => p.e.classList.toggle('at', p === w.p)); tip.style.left = w.x + 'px'; const s = `${A}m${w.p.n}-s.webp`; if (!tip.firstChild.src.endsWith(s)) tip.firstChild.src = s; tip.lastChild.textContent = w.p.t; if (drag) seek(e); });
  line.addEventListener('pointerleave', () => parts.forEach(p => p.e.classList.remove('at'))); line.addEventListener('pointerdown', e => { drag = true; line.setPointerCapture(e.pointerId); seek(e); }); line.addEventListener('pointerup', () => { drag = false; });
  V.addEventListener('ended', () => api.close()); V.addEventListener('seeking', () => { if (!lost && api.state === 'on' && V.currentTime > .05) mark = V.currentTime; });
  addEventListener('keydown', e => { if (api.state === 'off') return; const k = e.key; if (/^F\d/.test(k) || e.metaKey || e.ctrlKey || e.altKey) return; e.stopImmediatePropagation(); if (api.state !== 'on') { e.preventDefault(); if (k === 'Escape') api.quit(); return; }
    if ((k === ' ' || k === 'Enter') && D.activeElement !== ctl && ctl.contains(D.activeElement)) return wake();      // the button itself answers
    if (k === 'Escape') { e.preventDefault(); api.close(); } else if (k === ' ' || k === 'k') { e.preventDefault(); toggle(); wake(); } else if (k === 'ArrowRight' || k === 'ArrowLeft') { e.preventDefault(); to(cl((lost ? mark : V.currentTime) + (k === 'ArrowRight' ? 10 : -10), 0, END - 1)); wake(); } else if (k === 'f') full(); else if (k === 'm') bs.click(); else if (k === 'Tab') wake(); }, true);
  /* on the way out the page may go out of sight: then the way is short, and nothing is heard any more */
  D.addEventListener('visibilitychange', () => { if (D.hidden && (api.state === 'shut' || api.state === 'out')) api.step(now() + 9); });
  addEventListener('online', () => { if (api.state === 'on' && (lost || (since && now() - since > 2))) { lost = true; renew(); } });
  addEventListener('resize', () => { if (api.state === 'on') { if (idx >= 0) { measure(); fly(1); } seat(); } });
  return api;
}

/* ── the row on the Episodes page: the name, as wide as the picture, and under it the opening of the film, playing in short pieces.
   A click, and the picture grows over the whole window and becomes the film ── */
function row(after) {
  const sec = el(`<section class="bm bm-row" id="leadership-thoughts" aria-labelledby="bm-h"><div class="bm-wall"></div><div class="bm-set"><p class="bm-kind">Special edition</p><h2 id="bm-h" class="bm-name">${NAME}</h2><div class="bm-under"><p class="bm-sub">In 2026 the conversations kept coming back to leadership.</p><div class="bm-acts"><button class="bm-watch" type="button">${PLAY}Watch</button><a class="bm-more" href="${PAGE}">About</a></div></div>
    <div class="bm-screen"><canvas class="bm-amb" width="24" height="12"></canvas><div class="bm-frame"><img src="${A}scene.webp" alt="" width="1600" height="900" decoding="async"><video muted loop playsinline preload="none" disableremoteplayback tabindex="-1" aria-hidden="true"></video></div><button class="bm-go" type="button" aria-label="Watch ${NAME}"><i>${PLAY}</i></button></div></div></section>`, after.parentNode, after.nextSibling);
  const scr = $('.bm-screen', sec), box = $('.bm-frame', scr), v = $('video', box), im = $('img', box), amb = $('.bm-amb', scr), ax = amb.getContext('2d'), go = $('.bm-go', scr); v.muted = true; v.defaultMuted = true;
  /* The clip is taller than the film: over the film's upper edge it carries on the same place, and the letters of the name look out on that. So the film goes on in them, picture by picture.
     In rows of 1440: up to 352 what the letters see, from 368 the film. Row 235 lies at the film's edge, a low window begins further down */
  const PART = [368 / 1440, 1072 / 1440], shown = () => !still() && v.readyState > 1 && !v.error && v.classList.contains('on') ? v : im.complete && im.naturalWidth ? im : null;
  let fresh = true, last = null; const each = v.requestVideoFrameCallback ? () => { fresh = true; v.requestVideoFrameCallback(each); } : null; if (each) each();
  const behind = (g, W, H) => { const s = shown(); if (!s || !box.clientWidth) return false; const k = (s.videoWidth || s.naturalWidth) / 2560, h = H * 2560 / W, low = Math.max(0, 536 - 1280 * box.clientHeight / box.clientWidth); g.drawImage(s, 0, Math.max(0, 235 + low - h) * k, 2560 * k, h * k, 0, 0, W, H); fresh = false; last = s; return true; };
  /* something new: another picture of the clip, another source, another size of the window */
  const other = () => { const s = shown(); return !!s && s !== last; }, anew = () => { fresh = true; if (name) name.paint(); };
  const name = window.INK ? INK($('.bm-name', sec), 'name', 'view', { behind, fresh: () => !each || fresh || other() }) : null; im.addEventListener('load', anew); new ResizeObserver(anew).observe(box);
  let seen = false, near = false, raf = 0, ambT = 0;
  const C = cinema(sec, { movers: [], cw: 1920, part: PART, seat: () => go, exit: () => 0, dusk: () => .5, bare: () => play(), back: () => {}, home: () => play(),
    mirror: () => shown() || (v.readyState > 1 && !v.error ? v : im), leave: () => { box.style.opacity = 0; }, pane: (i, a) => { box.style.opacity = a; if (a > 0 && v.paused && !still()) play(true); },
    /* u 0: the picture where it stands on the page, u 1: the film on the whole window */
    fly: (u, film, all, veil) => { const r = scr.getBoundingClientRect(), k = u * u * u * (u * (6 * u - 15) + 10), vw = innerWidth, vh = innerHeight, h1 = Math.min(vh, vw / R), w1 = h1 * R, s0 = Math.max(r.width / w1, r.height / h1), s = mix(s0, 1, k), tf = `translate3d(${mix(r.left + r.width / 2, vw / 2, k) - w1 * s / 2}px,${mix(r.top + r.height / 2, vh / 2, k) - h1 * s / 2}px,0) scale(${s})`, q = parseFloat(getComputedStyle(box).borderTopLeftRadius) || 0;
      all.forEach(e => { e.style.transform = tf; }); film.style.clipPath = u >= 1 ? 'none' : `inset(${mix(r.top, 0, k)}px ${mix(vw - r.right, 0, k)}px ${mix(vh - r.bottom, 0, k)}px ${mix(r.left, 0, k)}px round ${q * (1 - k)}px)`; veil.style.opacity = ss(u, 0, .5); } });
  const play = force => {
    if (still()) { v.pause(); v.classList.remove('on'); if (!im.src.endsWith('scene-still.webp')) im.src = `${A}scene-still.webp`; else anew(); return; } if (!near) return;
    if (!v.src) { const n = navigator.connection, thin = n && (n.saveData || /2g|3g/.test(n.effectiveType || '')); v.src = `${A}scene${!thin && box.clientWidth * Math.min(2, devicePixelRatio || 1) > 1900 ? '-l' : ''}.mp4`; v.preload = 'auto'; }
    if (force === true || (seen && !D.hidden && (C.state === 'off' || C.state === 'out'))) { const p = v.play(); if (p) p.catch(() => {}); } else if (C.state !== 'in') v.pause(); };
  v.addEventListener('playing', () => v.classList.add('on'));
  const step = t => { C.step(t); if (C.state === 'on' && !v.paused) v.pause(); if (C.state !== 'off') return;
    if (t - ambT > .08) { ambT = t; const s = shown(); if (s) glow(s, ax, PART); } };
  const loop = () => { raf = 0; step(now()); if (seen || C.state !== 'off') raf = requestAnimationFrame(loop); }, kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const watch = () => { if (C.state !== 'off') return; C.open(0, 0); kick(); }; go.onclick = watch; $('.bm-watch', sec).onclick = watch;
  new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { near = true; play(); C.load(); } }, { rootMargin: '60% 0px' }).observe(scr);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; play(); if (seen) { sec.classList.add('lit'); kick(); } }, { rootMargin: '0px 0px -16% 0px' }).observe($('.bm-set', sec));
  D.addEventListener('visibilitychange', () => { play(); if (!D.hidden && seen) kick(); });
  const pause = () => { play(); if (seen) kick(); }; addEventListener('still', e => { halt = e.detail === true || (e.detail && e.detail.halted) || false; pause(); }); calm.addEventListener('change', pause); pause();
  return { sec, C, v, scr, box, name, watch, state: () => ({ seen, near, t: v.currentTime, playing: !v.paused, film: C.state, name: name && name.state() }) };
}
const out = { glow, M, G, cinema, row, el, still, spring, mix, ss, cl, now, A, PLAY, R, covered, END, NAME, PAGE };
const rows = $('#rows'); if (rows && matchMedia('(min-width:761px)').matches && !matchMedia('(max-height:500px) and (pointer:coarse)').matches) out.home = row(rows.lastElementChild);
return out;
})();
