/* frame.js: the bar, its menu and the letter window, the same on every page. The main page moves its bar itself (data-own on the bar). */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
root.classList.add('framed');   /* from here on the letter window opens and closes by script */
/* the browser puts a page back where it was. The Episodes page does that by hand, and the phone's menu would hand its setting on to the page that comes next (Safari: Back from an essay then led to the top of the Blog). fresh: the page was opened again by itself because a script had not come (AGAIN in scripts/parts.js), it starts at its top */
if (!window.ownPlace && !window.fresh) try { history.scrollRestoration = 'auto'; } catch (e) {}
const bar = $('#bar'), menu = $('#menu'), nav = $('#nav'), post = $('#contact');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, upright = matchMedia('(max-aspect-ratio: 1/1), (max-width: 760px) and (min-height: 471px), (max-width: 600px)');
const tellAll = (name, detail) => dispatchEvent(new CustomEvent(name, { detail }));
const F = window.frame = { calm, upright, quiet: false };

/* browsers from before 2022 (Firefox before 2023) do not know inert: what lies behind an open window is closed to the keyboard and to screen readers by hand */
if (!('inert' in HTMLElement.prototype)) {
  const was = new WeakMap(); let last = null;
  Object.defineProperty(HTMLElement.prototype, 'inert', { configurable: true, get() { return this.hasAttribute('inert'); }, set(v) {
    if (!!v === this.hasAttribute('inert')) return; this.toggleAttribute('inert', !!v);
    if (v) { was.set(this, this.getAttribute('aria-hidden')); this.setAttribute('aria-hidden', 'true'); } else if (was.get(this) == null) this.removeAttribute('aria-hidden'); else this.setAttribute('aria-hidden', was.get(this));
  } });
  document.addEventListener('focusin', e => { if (!e.target.closest('[inert]')) last = e.target; else if (last && last.isConnected && !last.closest('[inert]')) last.focus({ preventScroll: true }); else e.target.blur(); });
}

/* a change of pages that is broken off (Back pressed twice, a hidden window) is nothing to complain about */
['pageswap', 'pagereveal'].forEach(n => addEventListener(n, e => { const t = e.viewTransition; if (t) [t.ready, t.finished, t.updateCallbackDone].forEach(q => q && q.catch(() => {})); }));

/* a page that comes back from the browser's memory (Back in Safari): its films count as running and yet stand still. Starting them anew only helps once the page has settled */
addEventListener('pageshow', e => {
  if (!e.persisted) return; const films = $$('video').filter(v => !v.paused).map(v => [v, v.currentTime]);
  [350, 1100].forEach(w => setTimeout(() => films.forEach(([v, t]) => { if (v.isConnected && !v.paused && v.currentTime === t) { v.pause(); v.play().catch(() => {}); } }), w));
});

/* the second press of a double click belongs to what was pressed first: it never reaches what has come up in its place */
let hit = null;
addEventListener('click', e => {
  if (!e.detail || !e.isTrusted) return; const t = e.target.closest && e.target.closest('label,a,button') || e.target, was = hit; hit = { t, x: e.clientX, y: e.clientY, at: e.timeStamp };
  if (was && was.t !== t && hit.at - was.at < 500 && Math.hypot(hit.x - was.x, hit.y - was.y) < 30) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);
/* nor does it mark a word of the window that has just come, or take the keyboard out of it */
addEventListener('mousedown', e => {
  if (e.detail < 2 || !hit) return; const t = e.target.closest && e.target.closest('label,a,button') || e.target;
  if (hit.t !== t && e.timeStamp - hit.at < 500 && Math.hypot(e.clientX - hit.x, e.clientY - hit.y) < 30) e.preventDefault();
}, true);
/* the ring shows where the keyboard is. Safari also draws it when a script hands the focus on after a click: whoever uses a mouse or a finger sees none */
if (document.activeElement === document.body || !document.activeElement || document.activeElement.closest('[role=dialog]')) root.classList.add('by-hand');      /* nor does somebody who arrives straight in an open window */
addEventListener('pointerdown', () => root.classList.add('by-hand'), true);
addEventListener('keydown', e => { if (!/^(Shift|Control|Alt|Meta)$/.test(e.key)) root.classList.remove('by-hand'); }, true);

/* the bar changes at once, without a movement */
const hush = F.hush = f => { const first = !bar.classList.contains('hush'); bar.classList.add('hush'); f(); if (first) { bar.offsetWidth; bar.classList.remove('hush'); } };

/* ---- the bar leaves when somebody reads on and comes back when they turn round; at the top of a page with a plum head it has no ground of its own ---- */
if (bar && !bar.hasAttribute('data-own')) {
  const clear = bar.classList.contains('over'); let y0 = Math.max(0, scrollY), set = false;
  const roll = () => {
    const y = Math.max(0, scrollY), top = y < 24, off = bar.classList.contains('off');
    const dress = () => { if (clear) bar.classList.toggle('over', top); };
    if (!set) { set = true; hush(() => { dress(); }); y0 = y; return; }
    const show = top || root.classList.contains('menu-open') || y < y0 - 6;
    if (show) { if (off && !top) hush(dress); else dress(); bar.classList.remove('off'); } else if (y > y0 + 4 && y > 60) bar.classList.add('off');
    if (Math.abs(y - y0) > 4 || top) y0 = y;
  };
  addEventListener('scroll', roll, { passive: true }); addEventListener('pageshow', roll); roll();
}

/* ---- the menu ---- */
const others = () => [...document.body.children].filter(e => e !== bar && !/^(SCRIPT|STYLE|DIALOG|LINK|TEMPLATE)$/.test(e.tagName));
const step = () => !!(history.state && history.state.menu), plain = () => { try { history.replaceState({ ...history.state, menu: undefined }, ''); } catch (e) {} };
/* one step back inside this page. The browser would also go back to the place on the page from before, which is another one once the phone was turned */
const stepBack = then => { const y = scrollY; addEventListener('popstate', () => { if (then) setTimeout(then, 80); else requestAnimationFrame(() => scrollTo({ top: y, behavior: 'instant' })); }, { once: true }); history.back(); };
/* a phone turned while the menu or a window lies over the page: browsers keep the reader's place only on a page that can be scrolled just then, so it is kept here (the main page sees to it by itself) */
let spot = null, turn = 0; const LINE = 130, covered = () => root.classList.contains('menu-open') || !!$('dialog[open]');
/* where somebody is: a line or a picture and how far down in it, with everything around it, in case it is gone later (a word that is set anew, a film that makes room). In a part that stays on the screen while one scrolls it says nothing: there it is how far one has come in that part, and the line only counts where the turned page does not hold the part still */
const spotAt = (e, y) => { const b = e.getBoundingClientRect(); return { e, h: b.height, q: (y - b.top) / b.height, y }; }, still = s => s && [s, ...s.up].find(x => x.e.isConnected && x.h && x.e.getBoundingClientRect().height);
const pin = e => { let s = null; for (let p = e; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).position === 'sticky') s = p; return s; }, high = e => e.getBoundingClientRect().height, stick = k => parseFloat(getComputedStyle(k).top) || 0;
const place = s => { const b = s.e.getBoundingClientRect(); if (!s.pin) return scrollY + b.top + s.q * b.height - s.y; const h = high(s.pin), run = b.height - h; if (run > 40 && getComputedStyle(s.pin).position === 'sticky') return scrollY + b.top - stick(s.pin) + Math.min(1, s.p) * run + Math.max(0, s.r) * h; const l = still(s.line); return l ? place(l) : scrollY; };
const mark = () => { spot = null; if (window.cover || scrollY < 40) return; [0, 40, 80, 120, 1, 41, 81, 121].forEach(d => { const y = LINE + d, e = document.elementFromPoint(innerWidth * (d % 2 ? .25 : .5), y); const k = e && pin(e); if (!e || bar && bar.contains(e) || k && high(k) < 120) return; const s = spotAt(e, y); if (s.h && (!spot || s.h < spot.h)) spot = s; }); if (!spot) return; spot.up = []; for (let p = spot.e.parentElement; p && p !== document.body; p = p.parentElement) spot.up.push(spotAt(p, spot.y));
  const k = pin(spot.e), P = k && k.parentElement, run = P ? high(P) - high(k) : 0, t = P ? stick(k) - P.getBoundingClientRect().top : 0; if (run > 40) spot = { e: P, pin: k, h: 1, p: Math.max(0, t / run), r: (t - run) / high(k), up: [], line: spot }; };
addEventListener('resize', () => { if (!spot || !covered() && performance.now() > turn) return; const s = spot, go = () => { const l = spot === s && still(s); if (l) scrollTo({ top: place(l), behavior: 'instant' }); }; go(); requestAnimationFrame(() => requestAnimationFrame(go)); });          /* once more when the page has measured itself anew */
/* turned in the middle of a page with nothing open: browsers mostly keep the place by themselves. Where one loses it, the reader is taken back. The place found before the turn stays the place until somebody scrolls by hand: turned there and back, they stand where they were */
if (matchMedia('(any-pointer: coarse)').matches) {
  let w = innerWidth, t = 0, held = null, hand = true;
  ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(n => addEventListener(n, () => { hand = true; }, { passive: true }));
  addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { if (innerWidth !== w || covered() || root.style.overflow === 'hidden' || !hand && still(held)) return; mark(); held = spot && spot.h < innerHeight * 1.5 ? spot : null; }, 160); }, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth === w) return; w = innerWidth; hand = false; const s = held; clearTimeout(t); if (!s || covered()) return;
    requestAnimationFrame(() => requestAnimationFrame(() => { const l = still(s); if (!l) return; const y = place(l); if (Math.abs(y - scrollY) > 90) scrollTo({ top: y, behavior: 'instant' }); }));
  });
}
/* back: closed by hand, so the step the menu was is taken back as well (turn: the same, once the turned page stands); gone: the page is being left */
const shutMenu = F.shutMenu = (back, then) => { if (!root.classList.contains('menu-open')) return; const home = back !== 'gone' && nav.contains(document.activeElement); if (back !== 'gone' && step()) { if (back === true) stepBack(then); else if (back === 'turn') turn = performance.now() + 400, setTimeout(() => { if (step() && !root.classList.contains('menu-open')) stepBack(); }, 150); else plain(); } root.classList.remove('menu-open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; others().forEach(e => { e.inert = false; }); document.body.style.overflow = ''; if (home && menu.offsetParent && !$('dialog[open]')) menu.focus({ preventScroll: true }); tellAll('frame:menu'); };
if (menu && nav) {
  $$('a', nav).forEach((a, i) => a.style.setProperty('--i', i));
  const openMenu = keys => { mark(); try { history.pushState({ ...history.state, menu: 1 }, ''); } catch (e) {} bar.classList.remove('off'); root.classList.add('had-menu', 'menu-open'); menu.setAttribute('aria-expanded', 'true'); menu.textContent = 'Close'; others().forEach(e => { e.inert = true; }); document.body.style.overflow = 'hidden'; tellAll('frame:menu'); if (keys) setTimeout(() => { if (root.classList.contains('menu-open')) nav.querySelector('a').focus(); }, 90); };
  menu.addEventListener('click', e => { if (root.classList.contains('menu-open')) shutMenu(true); else openMenu(!e.detail); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { shutMenu(true); menu.focus(); } });
  nav.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; const open = step() && !e.defaultPrevented && !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    /* the page that is open already: the menu gives way, and one stands at its top */
    if (a.pathname === location.pathname && a.hash !== '#contact') { if (open) { e.preventDefault(); shutMenu(true, () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })); } else shutMenu(); return; }
    /* another page, or the letter, takes the place of the open menu, so that Back leads straight to where one was */
    if (open) { e.preventDefault(); location.replace(a.href); }
  });
  /* a step that was a menu, and none is open: Forward, or the page was loaded anew */
  const left = () => { if (!step()) shutMenu(); else if (!root.classList.contains('menu-open')) plain(); };
  addEventListener('popstate', left); left();
  if (upright.addEventListener) upright.addEventListener('change', () => shutMenu('turn'));
  addEventListener('pagehide', () => shutMenu('gone')); addEventListener('pageshow', e => { if (e.persisted) shutMenu(); });
  if (window.early && menu.offsetParent) openMenu();      /* pressed before this script was there */
}

/* ---- a page laid over this one: Close, Escape and Back all lead back ---- */
let from = null, by = null;
/* what was pressed gets the focus back; the address change in between would lose it */
addEventListener('click', e => { by = e.target.closest('a[href="#contact"],[data-opens]'); if (by && nav && nav.contains(by) && menu.offsetParent) by = menu; }, true);
const isOpen = F.isOpen = d => d.hasAttribute('open'), old = !window.HTMLDialogElement;      /* a browser that does not know such windows (Safari before 15.4) gets them as plain boxes */
const openD = F.openD = d => {
  if (isOpen(d)) {
    if (!d.classList.contains('out')) return; clearTimeout(d.going); const at = getComputedStyle(d).transform; d.classList.remove('out');      /* called back while it was leaving: it comes up again from where it is */
    if (!calm && d.animate) d.animate([{ transform: at }, { transform: 'none' }], { duration: 660, easing: 'cubic-bezier(.32,.72,0,1)' }); tellAll('frame:open', d); return;
  }
  if (!root.classList.contains('menu-open')) mark(); shutMenu(); from = by || document.activeElement; by = null; d.live = true;
  $$('video,audio').forEach(m => { if (!m.paused && !m.muted) m.pause(); });      /* nobody talks on behind the window */
  $$('iframe[src*="enablejsapi=1"]').forEach(f => { try { f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*'); } catch (e) {} });
  if (innerWidth > root.clientWidth) { root.style.scrollbarGutter = 'stable'; root.style.backgroundColor = '#1B0C24'; } root.style.overflow = 'hidden'; d.classList.remove('out'); if (old) d.setAttribute('open', ''); else d.showModal(); d.scrollTop = 0; tellAll('frame:open', d);
};
const end = d => {
  if (!d.live) return; d.live = false; clearTimeout(d.going); F.quiet = true; d.classList.remove('out'); if (old) d.removeAttribute('open'); else if (isOpen(d)) d.close();
  root.style.overflow = root.style.scrollbarGutter = root.style.backgroundColor = ''; tellAll('frame:gone', d); if (from && from.isConnected) from.focus({ preventScroll: true }); F.quiet = false;
};
const closeD = F.closeD = d => {
  if (!isOpen(d) || d.classList.contains('out')) return;
  tellAll('frame:close', d); if (calm) { end(d); return; } d.classList.add('out'); d.going = setTimeout(() => end(d), 480);
};
const bare = F.bare = () => { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { location.hash = ''; } };
/* a window that was opened from here is a step in the history, and closing it takes the step back: the next Back leads to where one was before. Opened straight from its address, it only leaves the address */
const back = d => { if (location.hash !== '#' + d.id) return; if (history.state && history.state.own) stepBack(); else bare(); };
const leave = F.leave = d => { back(d); closeD(d); };
F.dialog = d => {
  addEventListener('hashchange', () => { if (location.hash === '#' + d.id) try { history.replaceState({ ...history.state, own: 1 }, ''); } catch (e) {} });
  d.addEventListener('cancel', e => { e.preventDefault(); leave(d); }); d.addEventListener('click', e => { if (e.target.closest('[data-shut]')) leave(d); });
  d.addEventListener('close', () => { if (d.live && !isOpen(d)) { back(d); tellAll('frame:close', d); end(d); } });      /* the browser closed it by itself */
  if (old) addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen(d)) leave(d); });
};

/* ---- letters ---- */
if (post) {
  F.dialog(post);
  $('.l-disc', post).addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); });
  let alive = false, waiting = null, born = false;
  const letters = () => {
    if (location.hash !== '#contact') { closeD(post); return; } openD(post); if (waiting) { waiting(); waiting = null; } if (alive) return; alive = true;
    window.LL_V = window.LL_V || '7'; window.LL = { box: '#logo', disc: '.l-disc', film: 'film', idle: ['together'], wait: 3200, cuts: [[.28, 'yellow', 0], [1.4, 'red', 0], [2.6, 'blue', 0], [3.72, 'orange', 0], [4.8, 'plum', 0], [5.88, 'red', 0], [7, 'plum', 0], [9.08, 'yellow', 1]] };
    const s = document.createElement('script'); s.src = '/js/living-logo.js?v=' + window.LL_V + '&w=letters'; setTimeout(() => document.body.append(s), born ? 0 : 900);   /* open from the first moment: Safari draws a film that begins while two pages melt into each other half a circle too far to the right */
  };
  addEventListener('hashchange', letters); letters(); born = true;
  /* opened straight from its address: Safari goes on looking for the place named in the address while the page loads and may leave the letter half way down. Until the visitor does something, it stays at its top */
  if (isOpen(post)) {
    const on = ['pointerdown', 'touchstart', 'wheel', 'keydown'], top = () => { if (post.scrollTop) post.scrollTop = 0; }, free = () => { post.removeEventListener('scroll', top); on.forEach(n => removeEventListener(n, free, true)); };
    post.addEventListener('scroll', top); on.forEach(n => addEventListener(n, free, { capture: true, passive: true })); setTimeout(free, 5000);
    const loaded = () => setTimeout(free, 700); if (document.readyState === 'complete') loaded(); else addEventListener('load', loaded, { once: true });
  }

  const form = $('#form'); form.noValidate = true;   /* the fields are looked at here, before anything is sent */
  const note = $('#note'), send = $('.l-send button', form), live = /(^|\.)thesectordebrief\.com$/.test(location.hostname); let clear = 0, busy = false;
  /* the message grows with its words, also where the style sheet cannot do it */
  { const t = form.elements.message, fit = () => { t.style.height = ''; if (t.value) t.style.height = t.scrollHeight + 1 + 'px'; }; if (!CSS.supports('field-sizing', 'content')) { t.addEventListener('input', fit); form.addEventListener('reset', () => setTimeout(fit)); } }
  const away = () => !isOpen(post) || post.classList.contains('out');
  /* an answer that comes when the letter is closed already waits there until it is opened again */
  const tell = (t, ms) => { clearTimeout(clear); note.textContent = t; const go = () => { note.scrollIntoView({ block: 'nearest' }); clear = setTimeout(() => { note.textContent = ''; }, ms); }; if (away()) waiting = go; else go(); };
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (busy) return; $$('input[type=text],input[type=email],textarea', form).forEach(i => { i.value = i.value.trim(); }); if (!form.reportValidity()) return;
    if (form.elements._honey.value) { form.reset(); tell('✓ Message sent.', 7000); return; }
    if (!live) { tell('This is a preview of the page, so nothing was sent.', 9000); return; }
    const words = send.textContent, off = new AbortController(), t = setTimeout(() => off.abort(), 25000); busy = true; send.disabled = true; send.textContent = 'Sending…';
    try {
      const body = JSON.stringify(Object.fromEntries(new FormData(form))), r = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: off.signal, keepalive: body.length < 2e4 }), j = await r.json().catch(() => ({}));
      if (!r.ok || j.ok !== true) throw new Error(j.error || r.status);
      tell('✓ Message sent. We’ll get back to you within a few days.', 9000); form.reset();
    } catch (err) { tell('✗ Couldn’t send the message right now. Please try again in a moment, or write to hello@thesectordebrief.com.', 14000); if (away()) location.hash = '#contact'; }
    clearTimeout(t); busy = false; send.disabled = false; send.textContent = words; if (document.activeElement === document.body) send.focus({ preventScroll: true });
  });
  /* back from the receiver, where the form had to be sent without this script */
  if (/[?&]sent=1/.test(location.search)) { history.replaceState(null, '', location.pathname + '#contact'); tell('✓ Message sent. We’ll get back to you within a few days.', 9000); letters(); }
}
})();
