/* Words with weather in them, on a laptop. The letters stay the words of the page; what one sees is drawn over them out of the same outlines,
   and whatever moves is seen only inside the letters.
     petals   silver letters, the petals of the cherry tree of the film blow through them from letter to letter
     winter   the title of the year that ends: it snows in the letters, and now and then the gold of New Year runs through them */
window.INK = (() => { 'use strict';
const D = document, H = D.documentElement, A = '/assets/bm/', V = '?v=2', big = matchMedia('(min-width:761px) and (min-height:501px), (min-width:761px) and (pointer:fine)'), calm = matchMedia('(prefers-reduced-motion:reduce)'), list = [];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
let halt = false; try { halt = sessionStorage.getItem('still') === '1'; } catch (e) {} const still = () => halt || calm.matches;
const paper = (w, h) => { const k = D.createElement('canvas'); k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h)); return k; };
let sets = null, pets = null; const load = () => sets || (sets = fetch(`${A}ink.json${V}`).then(r => { if (!r.ok) throw 0; return r.json(); }));
/* the petals: 3 leaves, 40 pictures of one turn, and the shadow each throws */
const PET = { s: 104, n: 40, c: 20 }, petals = () => pets || (pets = (async () => { const im = new Image(); im.src = `${A}petals.webp${V}`; await im.decode(); const sh = paper(im.width, im.height), g = sh.getContext('2d'); g.shadowColor = 'rgb(74,34,66)'; g.shadowBlur = 9; g.shadowOffsetX = 4000; g.drawImage(im, -4000, 0); return { im, sh }; })());

/* a letter at the size the page uses: the outline changes a little with the size, as the typeface does */
const shape = (set, ch, size) => { const a = set.g[ch], o = set.o; if (o.length === 1) return a; let i = 0; while (i < o.length - 2 && size > o[i + 1]) i++; const k = cl((size - o[i]) / (o[i + 1] - o[i])); return [a[0], a[i + 1].map((v, j) => v + (a[i + 2][j] - v) * k)]; };
const trace = (p, [c, n], k, x, y) => { let i = 0; for (const s of c) if (s === 'Z') p.closePath(); else if (s === 'Q') { p.quadraticCurveTo(x + n[i] * k, y - n[i + 1] * k, x + n[i + 2] * k, y - n[i + 3] * k); i += 4; } else { p[s === 'M' ? 'moveTo' : 'lineTo'](x + n[i] * k, y - n[i + 1] * k); i += 2; } };
/* every letter where the page itself has set it */
const layout = (e, set) => {
  const m = D.createElement('i'), r = D.createRange(), out = [], w = D.createTreeWalker(e, NodeFilter.SHOW_TEXT); m.style.cssText = 'display:inline-block;width:0;height:0'; e.insertBefore(m, e.firstChild); const box = e.getBoundingClientRect(), z = e.offsetWidth ? box.width / e.offsetWidth : 1, y0 = m.getBoundingClientRect().bottom; m.remove(); let top = null;
  for (let t; (t = w.nextNode());) for (let i = 0; i < t.data.length; i++) { const ch = t.data[i]; if (/\s/.test(ch)) continue; if (!set.g[ch]) return null; r.setStart(t, i); r.setEnd(t, i + 1); const q = r.getBoundingClientRect(); if (top === null) top = q.top; out.push({ ch, x: (q.left - box.left) / z, y: (y0 + q.top - top - box.top) / z }); }
  return out.length ? out : null;
};

/* ── the two weathers. Lengths are in sizes of the type: 1 is the height of the line ── */
const KIND = {
  petals(w, o) {
    const P = [], K = w.art, S = PET.s, wd = w.wd, ht = w.ht, L = 3.2;
    const make = (x, y) => { const r = Math.random(), d = r < .34 ? 0 : r < .8 ? 1 : 2; return { x, y, vx: .15, vy: .08, d, z: d === 0 ? rnd(.15, .19) : d === 1 ? rnd(.21, .27) : rnd(.30, .37), v: Math.floor(rnd(0, 3)), f: rnd(0, PET.n), fs: rnd(5, 11) * (Math.random() < .5 ? -1 : 1), r: rnd(0, 6.283), rs: rnd(-.5, .5), ph: rnd(0, 6.283), a: d === 0 ? .72 : 1 }; };
    for (let j = Math.round((wd + L) * (ht + .4) * (o.many || 8.6)); j--;) P.push(make(rnd(-L, wd + .1), rnd(-.2, ht + .2))); P.sort((a, b) => a.d - b.d);
    return { P, lead: 3.4, first: 1.2, speed: 4.9, every: 4.6, rim: ['rgba(38,22,52,.62)', .034, .008, .015],
      fill: (b, y, t, d) => { const v = b.createLinearGradient(0, t, 0, d), at = p => cl((y + p * w.U - t) / (d - t)); [[-1, '#FFFFFF'], [-.42, '#F3F5F8'], [-.12, '#CBD1DC'], [0, '#BFC6D3'], [.04, '#DDE1E9'], [1, '#F1F3F7']].forEach(s => v.addColorStop(at(s[0]), s[1])); return v; },
      step(t, dt, push, hand) { for (const p of P) { const D_ = [.72, 1, 1.28][p.d], s = push(p);
        let tx = (.13 + s * 3.0) * D_, ty = (.075 + Math.sin(t * 1.25 + p.ph) * .055 + s * (Math.cos(p.x * 1.7 + p.ph * .35) * 1.05 - .05)) * D_, k = 1 - Math.exp(-dt * (s > .04 ? 5.2 : 1.35)); const h = hand(p, .16); if (h) { tx += h[0] * .8; ty += h[1] * .8; k = Math.max(k, h[2] * (1 - Math.exp(-dt * 9))); }
        p.vx += (tx - p.vx) * k; p.vy += (ty - p.vy) * k; p.x += p.vx * dt; p.y += p.vy * dt; const m = Math.hypot(p.vx, p.vy); p.f += p.fs * dt * (1 + m * 1.7); p.r += (p.rs + Math.sin(t * .8 + p.ph) * .5) * dt * (1 + m * .8);
        if (p.y > ht + .24) p.y -= ht + .46; else if (p.y < -.24) p.y += ht + .46; if (p.x > wd + .25) { p.x -= wd + .25 + L; p.y = rnd(-.2, ht + .2); } else if (p.x < -L - .3) p.x += wd + L; } },
      draw(g, U, off, light) {
        if (light) { const x = light.x * U + off, l = g.createLinearGradient(x - 1.5 * U, 0, x + .7 * U, .4 * U); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.62, 'rgba(255,255,255,.72)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(x - 2 * U, (light.y - 1) * U + off, 3.2 * U, 1.4 * U); }
        for (const p of P) { const x = p.x * U + off, y = p.y * U + off, z = p.z * U; if (!w.near(x, y, z * .5)) continue; const f = ((Math.floor(p.f) % PET.n) + PET.n) % PET.n, sx = (f % PET.c) * S, sy = (p.v * 2 + (f >= PET.c ? 1 : 0)) * S, co = Math.cos(p.r), si = Math.sin(p.r), h = [.012, .022, .040][p.d] * U; g.globalAlpha = [.30, .38, .34][p.d]; g.setTransform(co, si, -si, co, x + h * .6, y + h); g.drawImage(K.sh, sx, sy, S, S, -z / 2, -z / 2, z, z); g.globalAlpha = p.a; g.setTransform(co, si, -si, co, x, y); g.drawImage(K.im, sx, sy, S, S, -z / 2, -z / 2, z, z); }
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; } };
  },

  winter(w, o) {
    const F = [], G = [], ST = .04, MAX = .13, U0 = w.U;
    const heap = w.lines.map(l => { const a = new Float32Array(Math.ceil((l.x1 - l.x0 + .4) / ST) + 2); for (let i = 0; i < a.length; i++) a[i] = .052 + .020 * Math.sin(i * .37) + .014 * Math.sin(i * .91 + 1); return a; });
    /* small pictures: a flake and its shadow, the sparks, a star, the light of the gold */
    const pic = (s, f) => { const c = paper(s, s), g = c.getContext('2d'); g.translate(s / 2, s / 2); f(g, s / 2); return c; }, ball = (g, r, a) => { const d = g.createRadialGradient(0, 0, 0, 0, 0, r); a.forEach(q => d.addColorStop(q[0], q[1])); g.fillStyle = d; g.fillRect(-r, -r, 2 * r, 2 * r); };
    const dot = pic(32, (g, r) => ball(g, r, [[0, '#FFFFFF'], [.52, '#FFFFFF'], [.80, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']])), dim = pic(32, (g, r) => ball(g, r, [[0, 'rgba(78,112,170,.62)'], [.45, 'rgba(78,112,170,.46)'], [1, 'rgba(78,112,170,0)']]));
    /* gold, and among it a few sparks of holly red and fir green */
    const spark = ['255,240,176|255,190,40|214,122,0', '255,176,150|222,38,52|150,12,30', '168,236,190|22,142,84|6,86,50'].map(s => { const [a, b, c] = s.split('|'); return pic(32, (g, r) => ball(g, r, [[0, `rgb(${a})`], [.30, `rgb(${b})`], [.58, `rgba(${c},.9)`], [.82, `rgba(${c},.25)`], [1, `rgba(${c},0)`]])); });
    const star = pic(64, (g, r) => { ball(g, r, [[0, 'rgba(255,176,20,.75)'], [.45, 'rgba(240,150,10,.25)'], [1, 'rgba(240,150,10,0)']]); const p = (k, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = (i % 2 ? .15 : .98) * r * k; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); }; p(1, '#E08E00'); p(.7, '#FFF3C4'); });
    const RW = 1.35, lamp = (() => { const c = paper(2 * RW * U0, 1.16 * U0), g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, c.height); [[0, '#FFF6D2'], [.30, '#FFDD7C'], [.58, '#FFBF33'], [.84, '#F09A12'], [1, '#E58A08']].forEach(q => v.addColorStop(...q)); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height); const h = g.createLinearGradient(0, 0, c.width, 0); [[0, 'rgba(0,0,0,0)'], [.26, 'rgba(0,0,0,.18)'], [.52, 'rgba(0,0,0,.92)'], [.66, '#000'], [.80, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']].forEach(q => h.addColorStop(...q)); g.globalCompositeOperation = 'destination-in'; g.fillStyle = h; g.fillRect(0, 0, c.width, c.height); return c; })();
    const make = (j, y) => { const l = w.lines[j], r = Math.random(), d = r < .42 ? 0 : r < .82 ? 1 : 2; return { j, x: rnd(l.x0 - .3, l.x1 + .3), y: y === undefined ? rnd(l.y - .95, l.y) : y, vx: 0, vy: .2, d, z: [rnd(.036, .050), rnd(.052, .070), rnd(.074, .098)][d], ph: rnd(0, 6.283) }; };
    w.lines.forEach((l, j) => { for (let i = Math.round((l.x1 - l.x0 + .6) * (o.many || 46)); i--;) F.push(make(j)); }); let owe = 0;
    return { P: F, G, heap, lead: .9, first: .9, speed: 4.1, every: 8.5, rim: null,
      fill: (b, y, t, d) => { const v = b.createLinearGradient(0, t, 0, d), at = p => cl((y + p * w.U - t) / (d - t)); [[-.74, '#FFFFFF'], [-.54, '#F6FAFE'], [-.28, '#D0E0F4'], [-.05, '#A7C3E7'], [.02, '#A7C3E7']].forEach(s => v.addColorStop(at(s[0]), s[1])); return v; },
      step(t, dt, push, hand, light) {
        for (const p of F) { const l = w.lines[p.j], h = heap[p.j], D_ = [.72, 1, 1.3][p.d], s = push(p), i = Math.max(0, Math.min(h.length - 1, Math.round((p.x - l.x0 + .2) / ST)));
          let tx = (.05 + Math.sin(t * .9 + p.ph) * .07 + s * 2.5) * D_, ty = (.17 + Math.sin(t * 1.3 + p.ph) * .03 + s * (Math.cos(p.x * 2.1 + p.ph * .5) * .9 - .45)) * D_, k = 1 - Math.exp(-dt * (s > .04 ? 5.5 : 1.8)); const a = hand(p, .12); if (a) { tx += a[0] * .7; ty += a[1] * .7; k = Math.max(k, a[2] * (1 - Math.exp(-dt * 9))); }
          p.vx += (tx - p.vx) * k; p.vy += (ty - p.vy) * k; p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.y > l.y - h[i] + .01 && p.vy > 0) { if (h[i] < MAX) for (let q = -2; q < 3; q++) if (h[i + q] !== undefined) h[i + q] += p.z * [.020, .05, .066, .05, .020][q + 2] * (1 - h[i + q] / MAX); Object.assign(p, make(p.j, l.y - rnd(.86, 1.05))); }
          if (p.y < l.y - 1.15) p.y = l.y - 1.1; if (p.x > l.x1 + .35) p.x -= l.x1 - l.x0 + .7; else if (p.x < l.x0 - .35) p.x += l.x1 - l.x0 + .7; }
        /* the gust takes the snow that lies in the letters along */
        w.lines.forEach((l, j) => { const h = heap[j]; for (let i = 0; i < h.length; i++) { const s = push({ x: l.x0 - .2 + i * ST, y: l.y - .1, j }); if (s > .05) h[i] = Math.max(.012, h[i] * (1 - s * dt * 5)); } });
        if (light && light.in) { owe += dt * (o.gold || 84); while (owe > 1) { owe--; const r = Math.random(), st = r < .15; G.push({ x: light.x + rnd(-.22, .06), y: light.y - rnd(.02, .78), vx: rnd(.5, 1.9), vy: rnd(-.7, .2), t: 0, l: st ? rnd(.8, 1.7) : rnd(.7, 1.7), z: st ? rnd(.15, .25) : rnd(.050, .088), k: st ? 3 : r < .62 ? 0 : r < .82 ? 1 : 2, ph: rnd(0, 6.283) }); } }
        for (let i = G.length; i--;) { const p = G[i]; p.t += dt; if (p.t > p.l) { G.splice(i, 1); continue; } const f = Math.exp(-dt * 2.3); p.vx *= f; p.vy = p.vy * f + .42 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } },
      draw(g, U, off, light) {
        if (light) { const x = light.x * U + off, y = light.y * U + off, r = 2.1 * U, m = g.createLinearGradient(x - r, 0, x + r, 0); [[0, 0], [.32, .75], [.5, 1], [.72, .8], [1, 0]].forEach(q => m.addColorStop(q[0], `rgba(255,255,255,${q[1] * light.a})`)); g.fillStyle = m; g.fillRect(x - r, y - .95 * U, 2 * r, 1.16 * U); g.globalAlpha = light.a; g.drawImage(lamp, x - RW * U * 1.18, y - .90 * U, 2 * RW * U, 1.16 * U); g.globalAlpha = 1; }
        g.fillStyle = '#FFFFFF'; w.lines.forEach((l, j) => { const h = heap[j], y = l.y * U + off; g.beginPath(); g.moveTo((l.x0 - .2) * U + off, y + .06 * U); for (let i = 0; i < h.length; i++) g.lineTo((l.x0 - .2 + i * ST) * U + off, y - h[i] * U); g.lineTo((l.x0 - .2 + (h.length - 1) * ST) * U + off, y + .06 * U); g.fill(); });
        for (const p of F) { const x = p.x * U + off, y = p.y * U + off, z = p.z * U; if (!w.near(x, y, z * .6)) continue; g.globalAlpha = .55; g.drawImage(dim, x - z * .56, y - z * .42, z * 1.25, z * 1.25); g.globalAlpha = 1; g.drawImage(dot, x - z / 2, y - z / 2, z, z); }
        for (const p of G) { const x = p.x * U + off, y = p.y * U + off, k = p.t / p.l, tw = .5 + .5 * Math.sin(p.t * 11 + p.ph), z = p.z * U * (p.k === 3 ? (.5 + .5 * tw) * (1 - k * k) : 1.55 * (.72 + .28 * tw)); if (z < .5 || !w.near(x, y, z * .5)) continue; g.globalAlpha = 1 - Math.pow(k, 4); g.drawImage(p.k === 3 ? star : spark[p.k], x - z / 2, y - z / 2, z, z); } g.globalAlpha = 1; } };
  }
};

function ink(e, name, kind, o = {}) {
  const c = D.createElement('canvas'), g = c.getContext('2d'), w = { art: null }; c.className = 'ink'; c.setAttribute('aria-hidden', 'true'); e._ink = c; const ac = new AbortController(), on = (t, k, f) => t.addEventListener(k, f, { signal: ac.signal }), eyes = [], eye = o => { eyes.push(o); return o; };
  let set = null, sky = null, base = null, rim = null, q = 1, off = 0, raf = 0, wait = 0, last = 0, seen = false, front = null, next = 0, first = true, sig = '', said = '', px = 0, py = 0, pvx = 0, pvy = 0, pt = 0, W = 0, HT = 0, near = null, nw = 0, clock = 0;
  const bare = () => { e.classList.remove('inked'); c.remove(); sig = ''; sky = null; };
  const layer = () => paper(W, HT);
  /* how wide the words are: another typeface that comes late changes it */
  const wide = () => { const t = D.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = D.createRange(); let a = null, b = null; for (let n; (n = t.nextNode());) { a = a || n; b = n; } if (!a || !e.offsetWidth) return 0; r.setStart(a, 0); r.setEnd(b, b.data.length); return Math.round(r.getBoundingClientRect().width * e.offsetWidth / (e.getBoundingClientRect().width || 1)); };
  const fit = () => {
    if (!set || !big.matches || !e.isConnected) return bare(); const s = getComputedStyle(e), em = parseFloat(s.fontSize), dpr = Math.min(2, devicePixelRatio || 1), k = [em, e.clientWidth, dpr, wide(), e.textContent].join(); if (k === sig) return; c.remove(); const L = layout(e, set); if (!L) return bare(); sig = k; said = e.textContent; q = dpr;
    /* the lines, and how far the letters reach */
    const U = w.U = em * q, lines = []; let ox = 1e9, oy = 1e9, ex = -1e9, ey = -1e9; L.forEach(l => { l.s = shape(set, l.ch, em); let a = 1e9, b = -1e9; for (let i = 0; i < l.s[1].length; i += 2) { a = Math.min(a, l.s[1][i]); b = Math.max(b, l.s[1][i]); } l.a = l.x / em + a / 1000; l.b = l.x / em + b / 1000; let n = lines.find(m => Math.abs(m.y - l.y / em) < .2); if (!n) lines.push(n = { y: l.y / em, x0: 1e9, x1: -1e9, L: [] }); n.L.push(l); n.x0 = Math.min(n.x0, l.a); n.x1 = Math.max(n.x1, l.b); });
    lines.forEach(n => { ox = Math.min(ox, n.x0); ex = Math.max(ex, n.x1); oy = Math.min(oy, n.y - set.up / 1000); ey = Math.max(ey, n.y + set.dn / 1000); }); const pad = 3, X = Math.floor(ox * em) - pad, Y = Math.floor(oy * em) - pad; W = Math.ceil((ex * em - X + pad) * q); HT = Math.ceil((ey * em - Y + pad) * q); ox = X / em; oy = Y / em; off = 0;
    let len = 0; lines.forEach(n => { n.x0 -= ox; n.x1 -= ox; n.y -= oy; n.s = len; len += n.x1 - n.x0 + .9; }); w.lines = lines; w.len = len - .9; w.wd = W / U; w.ht = HT / U;
    c.width = W; c.height = HT; c.style.cssText = `left:${X}px;top:${Y}px;width:${W / q}px;height:${HT / q}px`; sky = KIND[kind](w, o);
    base = layer(); const b = base.getContext('2d'); lines.forEach(n => { const y = n.y * U, t = y - set.up / 1000 * U, d = Math.max(y + 2, y + set.dn / 1000 * U), p = new Path2D(); n.L.forEach(l => trace(p, l.s, U / 1000, (l.x / em - ox) * U, y)); b.fillStyle = sky.fill(b, y, t, d); b.fill(p); });
    /* the edge: the letters are cut out, and the weather is behind them */
    const inv = layer(), i = inv.getContext('2d'); i.fillRect(0, 0, W, HT); i.globalCompositeOperation = 'destination-out'; i.drawImage(base, 0, 0); rim = layer(); const r = rim.getContext('2d'), m = sky.rim; if (m) { r.shadowColor = m[0]; r.shadowBlur = m[1] * U; r.shadowOffsetX = m[2] * U; r.shadowOffsetY = m[3] * U; r.drawImage(inv, 0, 0); r.shadowColor = 'transparent'; r.globalCompositeOperation = 'destination-in'; r.drawImage(base, 0, 0); }
    /* where there are letters at all, so that nothing is drawn for nothing */
    const z = 8 * q; nw = Math.ceil(W / z); const nh = Math.ceil(HT / z), sm = paper(nw, nh), sg = sm.getContext('2d', { willReadFrequently: true }); sg.drawImage(base, 0, 0, W, HT, 0, 0, W / z, HT / z); const px_ = sg.getImageData(0, 0, nw, nh).data; near = new Uint8Array(nw * nh); for (let j = 0; j < near.length; j++) near[j] = px_[j * 4 + 3] > 0;
    w.near = (x, y, r) => { const x0 = Math.max(0, (x - r) / z | 0), x1 = Math.min(nw - 1, (x + r) / z | 0), y0 = Math.max(0, (y - r) / z | 0), y1 = Math.min(nh - 1, (y + r) / z | 0); for (let j = y0; j <= y1; j++) for (let n = x0; n <= x1; n++) if (near[j * nw + n]) return true; return false; };
    e.append(c); e.classList.add('inked'); draw();
  };
  /* where the gust is: it reads the lines one after the other */
  const light = () => { if (front === null) return null; const l = w.lines.find(n => front < n.s + n.x1 - n.x0 + .45) || w.lines[w.lines.length - 1], a = front - l.s, b = l.x1 - l.x0; return { x: l.x0 + a, y: l.y, in: a > 0 && a < b, a: cl(1 + a / .8) * cl(1 - (a - b) / .9) }; };
  const lineOf = p => { if (p.j !== undefined) return w.lines[p.j]; let n = w.lines[0], d = 9; for (const l of w.lines) { const k = Math.abs(p.y - l.y + .3); if (k < d) { d = k; n = l; } } return n; };
  const push = p => { if (front === null) return 0; const l = w.lines.length > 1 || p.j !== undefined ? lineOf(p) : w.lines[0], a = p.x - (l.x0 + front - l.s); return Math.exp(-((a / (a > 0 ? .75 : 1.75)) ** 2)); };
  const hand = (p, r) => { if (!(Math.abs(pvx) + Math.abs(pvy) > .03)) return null; const d = Math.exp(-(((p.x - px) ** 2 + (p.y - py) ** 2) / r)); return d > .03 ? [pvx * d, pvy * d, d] : null; };
  const draw = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'copy'; g.drawImage(base, 0, 0); g.globalCompositeOperation = 'source-atop'; sky.draw(g, w.U, off, light()); g.drawImage(rim, 0, 0); };
  const tick = dt => { clock += dt; if (front === null && clock > next) { front = -(first ? sky.first : sky.lead); first = false; } if (front !== null) { front += sky.speed * dt; if (front > w.len + 3) { front = null; next = clock + (o.every || sky.every); } } sky.step(clock, dt, push, hand, light()); pvx *= Math.exp(-dt * 5); pvy *= Math.exp(-dt * 5); };
  const under = () => !!D.body.style.position || H.classList.contains('bm-in') || H.classList.contains('menu-open') || !!D.querySelector('dialog[open]');
  const go = () => seen && sky && big.matches && !D.hidden && !still() && e.isConnected, loop = ms => { raf = 0; const t = ms / 1000, dt = Math.min(.05, Math.max(.001, t - last)); last = t; if (under()) { clearTimeout(wait); wait = setTimeout(kick, 500); return; } tick(dt); draw(); if (go()) raf = requestAnimationFrame(loop); };
  const kick = () => { if (!raf && go()) { last = performance.now() / 1000; if (first) next = Math.max(next, clock + (o.wait === undefined ? .25 : o.wait)); raf = requestAnimationFrame(loop); } };
  const start = () => Promise.all([load(), kind === 'petals' ? petals() : 0, D.fonts ? D.fonts.load(`${getComputedStyle(e).fontWeight} 40px "SD Serif"`) : 0]).then(([s, a]) => { set = s[name]; w.art = a; fit(); kick(); }).catch(bare);
  eye(new IntersectionObserver(v => { seen = v[v.length - 1].isIntersecting; if (seen) { if (!set) start(); else { fit(); kick(); } } }, { rootMargin: '30% 0px' })).observe(e);
  on(D, 'visibilitychange', kick); on(window, 'still', x => { halt = x.detail === true || !!(x.detail && x.detail.halted); kick(); }); on(calm, 'change', kick);
  let rs = 0; const again = () => { cancelAnimationFrame(rs); rs = requestAnimationFrame(() => { if (set) { fit(); kick(); } }); }; eye(new ResizeObserver(again)).observe(e); on(window, 'resize', again); on(big, 'change', again); if (D.fonts) on(D.fonts, 'loadingdone', again); D.addEventListener('load', x => { if (x.target.nodeName === 'LINK') again(); }, { capture: true, signal: ac.signal }); eye(new MutationObserver(() => { if (e.textContent !== said) again(); })).observe(e, { childList: true, characterData: true, subtree: true });
  e.addEventListener('pointermove', v => { if (v.pointerType === 'touch' || !sky) return; const r = c.getBoundingClientRect(), x = (v.clientX - r.left) / r.width * w.wd, y = (v.clientY - r.top) / r.height * w.ht, t = performance.now() / 1000, d = Math.max(.008, t - pt); if (d < .12) { pvx = mix(pvx, cl((x - px) / d, -9, 9), .35); pvy = mix(pvy, cl((y - py) / d, -9, 9), .35); } px = x; py = y; pt = t; });
  const api = { e, c, fit, kick, tick, draw, w, gust: () => { if (sky && front === null) { front = -sky.lead; first = false; } }, stop: () => { cancelAnimationFrame(raf); raf = 0; seen = false; }, end: () => { api.stop(); cancelAnimationFrame(rs); clearTimeout(wait); ac.abort(); eyes.forEach(o => o.disconnect()); set = null; bare(); base = rim = null; c.width = c.height = 0; list.splice(list.indexOf(api), 1); }, state: () => ({ on: !!sky, n: sky ? sky.P.length : 0, front, seen, run: !!raf, W, HT, lines: w.lines && w.lines.length }) }; list.push(api); return api;
}

/* the head of the Episodes page: it snows in the title of A Year of The Sector Debrief, until 10 January 2027 */
{ const box = D.getElementById('words'); if (box && Date.now() < Date.UTC(2027, 0, 10, 23)) { const look = () => { list.filter(i => !i.e.isConnected).forEach(i => i.end()); const h = box.querySelector('h2'); if (h && !h._ink && h.textContent.replace(/\s+/g, ' ').trim() === 'A Year of The Sector Debrief') ink(h, 'year', 'winter', { wait: 1.1 }); }; new MutationObserver(look).observe(box, { childList: true }); look(); } }
return Object.assign(ink, { list });
})();
