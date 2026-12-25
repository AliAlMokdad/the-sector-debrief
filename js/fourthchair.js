/* fourthchair.js: the Fourth Chair, the companion on the Blog page, on a laptop only.
   It puts itself into the page: a robot in the corner that lives its own day, and the window it talks in. It reflects with the visitor and knows every episode: answers
   about the episodes come back with sources that open YouTube at the moment. The conversation stays in
   this browser; replies are signed by the server so a stored conversation cannot be tampered with.
   No tracking. All text goes into the page with textContent, never as HTML. */
(function () {
  "use strict";

  var WORKER_URL = "https://fourth-chair.ankommer.workers.dev";
  var STORE_KEY = "fourthchair_v2";
  var OLD_KEY = "fourthchair_v1";
  var MAX_TURNS = 20;     // kept on this device
  var SEND_TURNS = 8;     // sent with each message
  var SEND_CAP = 2000;    // input characters
  var MIN_PAUSE = 900;    // the chair never answers instantly
  var TIMEOUT = 30000;

  var OPENERS = [
    "Pull up the fourth chair. Ask me about any episode, or tell me what is on your mind.",
    "I know every conversation on the show, and I am a good listener. What would you like to sit with?",
    "Sit down a second. Is it something from an episode, or something from your own week?"
  ];
  var CHIPS = [
    "Which episode should I start with?",
    "A question from this week",
    "Something I keep avoiding"
  ];
  var QUIET = "Something went quiet for a moment. Take one breath, and try me again when you are ready.";

  var history = [];       // [{role, content, sig?, sources?}]
  var focus = null;       // {slug, label, guest}
  var processing = false;
  var lastFocus = null;
  var gen = 0;            // bumped on forget or a new episode: replies from an older conversation are dropped
  var active = null;      // the AbortController of the reply on its way, if any
  var focusTimer = null;
  var els = {};
  var returned = "";      // a question that lost its answer to a refresh, put back in the box
  var lastRaw = null;     // the conversation as this tab last read or wrote it

  // ---------- storage ----------
  function load() {
    try { localStorage.removeItem(OLD_KEY); } catch (e) {}
    try {
      var raw = localStorage.getItem(STORE_KEY);
      lastRaw = raw;
      if (!raw) return;
      var s = JSON.parse(raw);
      if (s && Array.isArray(s.history)) history = s.history.filter(validTurn).map(cleanTurn).slice(-MAX_TURNS);
      if (s && s.focus && typeof s.focus.slug === "string" && /^[a-z0-9-]{1,80}$/.test(s.focus.slug)) {
        focus = { slug: s.focus.slug, label: String(s.focus.label || "").slice(0, 120), guest: String(s.focus.guest || "").slice(0, 80) };
      }
    } catch (e) { history = []; focus = null; }
  }
  function save() {
    var raw = JSON.stringify({ history: history.slice(-MAX_TURNS), focus: focus });
    try { localStorage.setItem(STORE_KEY, raw); lastRaw = raw; } catch (e) {}
  }
  // While this tab waited for its reply another tab may have moved the conversation on: take that over first, so
  // neither tab wipes out the other. Returns "same", "joined" or "gone" (forgotten, or moved to another episode).
  var place = 0;
  function catchUp(question) {
    var raw;
    try { raw = localStorage.getItem(STORE_KEY); } catch (e) { return "same"; }
    if (raw === lastRaw) return "same";
    var slug = focus ? focus.slug : "";
    history = []; focus = null;
    load();
    if (!history.length || (focus ? focus.slug : "") !== slug) return "gone";
    var at = -1;
    history.forEach(function (m, i) { if (m.role === "user" && m.content === question) at = i; });
    if (at >= 0 && history[at + 1] && history[at + 1].role === "assistant") return "gone";   // answered in the other tab meanwhile
    if (at < 0) at = history.push({ role: "user", content: question }) - 1;
    place = at + 1;   // right behind its own question, also when another one was asked meanwhile
    return "joined";
  }
  function validTurn(m) {
    return m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.length <= 4000;
  }
  // Stored data is untrusted: keep only well-formed fields, as plain strings and numbers.
  function cleanSources(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    list.slice(0, 6).forEach(function (s) {
      if (!s || typeof s !== "object") return;
      var url = typeof s.url === "string" ? s.url.slice(0, 200) : "";
      var ts = typeof s.ts === "string" ? s.ts.slice(0, 10) : "";
      var sp = Array.isArray(s.speakers) ? s.speakers.filter(function (x) { return typeof x === "string"; }).map(function (x) { return x.slice(0, 60); }).slice(0, 3) : [];
      var n = typeof s.n === "number" && isFinite(s.n) ? s.n : 0;
      var ep = typeof s.episode === "number" && isFinite(s.episode) ? s.episode : 0;
      out.push({ n: n, episode: ep, ts: ts, speakers: sp, url: url });
    });
    return out;
  }
  // Episodes a reply names: only a number, a title and a well-formed slug are kept; the link is built here.
  function cleanEpisodes(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    list.slice(0, 4).forEach(function (e) {
      if (!e || typeof e !== "object") return;
      var slug = typeof e.slug === "string" && /^[a-z0-9-]{1,80}$/.test(e.slug) ? e.slug : "";
      var n = typeof e.n === "number" && isFinite(e.n) && e.n > 0 && e.n < 1000 ? Math.floor(e.n) : 0;
      var title = typeof e.title === "string" ? e.title.slice(0, 120) : "";
      if (slug && n) out.push({ n: n, title: title, slug: slug });
    });
    return out;
  }
  function cleanTurn(m) {
    var t = { role: m.role, content: m.content };
    if (m.role === "assistant") {
      t.sig = typeof m.sig === "string" ? m.sig.slice(0, 120) : "";
      t.sources = cleanSources(m.sources);
      t.episodes = cleanEpisodes(m.episodes);
    }
    return t;
  }

  // ---------- helpers ----------
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function scrollLog() { if (els.log) els.log.scrollTop = els.log.scrollHeight; }
  // a long answer opens at its first line, not at its last
  function showFrom(node) {
    if (!els.log || !node) return;
    var top = node.offsetTop - els.log.offsetTop - 14, end = els.log.scrollHeight - els.log.clientHeight;
    els.log.scrollTop = Math.max(0, Math.min(top, end));
  }
  function delay(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function safeYouTube(u) {
    try {
      var x = new URL(u);
      return x.protocol === "https:" && (x.hostname === "www.youtube.com" || x.hostname === "youtube.com") && x.pathname === "/watch" ? x.href : null;
    } catch (e) { return null; }
  }

  // ---------- rendering ----------
  function addMsg(role, text, sources, episodes) {
    var wrap = document.createElement("div");
    wrap.className = "fc-msg " + (role === "user" ? "fc-user" : "fc-bot");
    var b = document.createElement("div");
    b.className = "fc-bubble";
    b.textContent = text;
    wrap.appendChild(b);
    if (role === "assistant" && Array.isArray(sources) && sources.length) wrap.appendChild(renderSources(sources));
    if (role === "assistant") {
      var eps = renderEpisodes(episodes);
      if (eps) wrap.appendChild(eps);
    }
    els.log.appendChild(wrap);
    scrollLog();
    return wrap;
  }
  function renderSources(sources) {
    var box = document.createElement("div");
    box.className = "fc-sources";
    var lbl = document.createElement("span");
    lbl.className = "fc-sources-lbl";
    lbl.textContent = "From the episodes";
    box.appendChild(lbl);
    cleanSources(sources).forEach(function (s) {
      var url = safeYouTube(s.url);
      var who = s.speakers.slice(0, 2).join(", ");
      var parts = ["[" + s.n + "]", "Ep " + (s.episode || ""), s.ts ? s.ts : "episode description"];
      if (who) parts.push(who);
      var label = parts.join(" · ");
      var el;
      if (url) {
        el = document.createElement("a");
        el.href = url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.title = "Open Episode " + (s.episode || "") + (s.ts ? " at " + s.ts : "") + " on YouTube";
      } else {
        el = document.createElement("span");
      }
      el.className = "fc-src";
      el.textContent = label;
      box.appendChild(el);
    });
    return box;
  }
  // The episodes a reply names, as links to their own pages on this site (the one you are on is left out).
  function renderEpisodes(episodes) {
    var here = location.pathname.replace(/\/+$/, "") + "/";
    var list = cleanEpisodes(episodes).filter(function (e) { return "/episodes/" + e.slug + "/" !== here; });
    if (!list.length) return null;
    var box = document.createElement("div");
    box.className = "fc-sources";
    var lbl = document.createElement("span");
    lbl.className = "fc-sources-lbl";
    lbl.textContent = list.length > 1 ? "Open the episodes" : "Open the episode";
    box.appendChild(lbl);
    list.forEach(function (e) {
      var a = document.createElement("a");
      a.href = "/episodes/" + e.slug + "/";
      a.target = "_blank";
      a.rel = "noopener";
      var title = e.title.length > 44 ? e.title.slice(0, 43).replace(/[\s,:;.]+$/, "") + "…" : e.title;
      a.className = "fc-src";
      a.textContent = "Ep " + e.n + (title ? " · " + title : "");
      a.title = "Open Episode " + e.n + (e.title ? ", " + e.title : "");
      box.appendChild(a);
    });
    return box;
  }
  function showSitting() {
    var s = document.createElement("div");
    s.className = "fc-sitting";
    s.setAttribute("role", "status");
    s.innerHTML = 'Sitting with that <span class="fc-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    els.log.appendChild(s);
    scrollLog();
    return s;
  }
  function opener() {
    if (focus) return "We are on " + focus.label + ". Ask me who said what, or tell me what stayed with you.";
    return pick(OPENERS);
  }
  function chipsFor() {
    if (!focus) return CHIPS;
    var who = focus.guest ? focus.guest.split(/\s+/)[0] : "the hosts";
    return ["What was this episode really about?", "What did " + who + " argue?", "What should I sit with from it?"];
  }
  function renderHistory() {
    els.panel.classList.toggle("fc-new", !history.length);
    els.log.innerHTML = "";
    els.log.appendChild(hosts());
    renderFocusBar();
    if (!history.length) {
      addMsg("assistant", opener());
      renderChips();
    } else {
      history.forEach(function (m) { addMsg(m.role, m.content, m.sources, m.episodes); });
    }
  }
  function renderChips() {
    var c = document.createElement("div");
    c.className = "fc-chips";
    chipsFor().forEach(function (t) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "fc-chip";
      chip.textContent = t;
      chip.addEventListener("click", function () { send(t); });
      c.appendChild(chip);
    });
    els.log.appendChild(c);
    scrollLog();
  }
  function clearChips() {
    var c = els.log.querySelector(".fc-chips");
    if (c) c.remove();
  }
  function renderFocusBar() {
    if (!els.focusBar) return;
    if (focus) {
      els.focusText.textContent = "On " + focus.label;
      els.focusBar.hidden = false;
    } else {
      els.focusBar.hidden = true;
    }
  }

  // ---------- send ----------
  async function send(text) {
    text = (text || "").replace(/\s+$/, "").replace(/^\s+/, "");
    if (!text || processing) return;
    if (text.length > SEND_CAP) text = text.slice(0, SEND_CAP);
    processing = true;
    els.send.disabled = true;
    clearChips();

    els.panel.classList.remove("fc-new");
    addMsg("user", text);
    history.push({ role: "user", content: text });
    history = history.slice(-MAX_TURNS);
    save();
    els.input.value = "";
    autoGrow();

    var myGen = gen;
    var sitting = showSitting();
    var ctrl = new AbortController();
    active = ctrl;
    var timer = setTimeout(function () { ctrl.abort(); }, TIMEOUT);
    var data = null;
    try {
      var outgoing = history.slice(-SEND_TURNS).map(function (m) {
        return m.role === "assistant" ? { role: m.role, content: m.content, sig: m.sig || "" } : { role: m.role, content: m.content };
      });
      var body = { messages: outgoing };
      if (focus) body.episode = focus.slug;
      var results = await Promise.all([
        fetch(WORKER_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
          signal: ctrl.signal
        }).then(function (r) { return r.json(); }).catch(function () { return null; }),
        delay(MIN_PAUSE)
      ]);
      data = results[0];
    } catch (e) {
      data = null;
    } finally {
      clearTimeout(timer);
      if (sitting && sitting.remove) sitting.remove();
      // A reset (Forget, Leave, another episode) already released the chair for the new conversation.
      if (myGen === gen) {
        processing = false;
        els.send.disabled = false;
        active = null;
      }
    }

    // The conversation was cleared or moved to another episode while this was in flight.
    if (myGen !== gen) return;

    var reply = data && typeof data.reply === "string" && data.reply.trim() ? data.reply.trim() : QUIET;
    var sources = data ? cleanSources(data.sources) : [];
    var sig = data && typeof data.sig === "string" ? data.sig.slice(0, 120) : "";

    var episodes = data ? cleanEpisodes(data.episodes) : [];

    var others = catchUp(text);
    if (others === "gone") { renderHistory(); return; }
    history.splice(others === "joined" ? place : history.length, 0, { role: "assistant", content: reply, sig: sig, sources: sources, episodes: episodes });
    history = history.slice(-MAX_TURNS);
    save();
    if (others === "joined") { renderHistory(); showFrom(els.log.querySelector(".fc-msg:last-of-type") || els.log.lastElementChild); }
    else showFrom(addMsg("assistant", reply, sources, episodes));

    // whoever has gone on to something else on the page stays there
    var on = document.activeElement;
    if (els.panel.classList.contains("fc-open") && !covered() && (!on || on === document.body || els.panel.contains(on))) els.input.focus();
  }
  // the letter window is open over the page
  function covered() { var d = document.getElementById("contact"); return !!d && !!d.open; }

  // ---------- the robot in the corner ----------
  // It lives in short films on a clear ground. Each one begins and ends in the same pose, so they follow one another without
  // a seam. It stands at the end of the text, stuck to the lower edge of the window, and stops on the edge of the page's foot.
  var DIR = "/assets/fourthchair/", VER = "?v=2", UA = navigator.userAgent;
  var KIND = /iPhone|iPad|iPod/.test(UA) || (/AppleWebKit/.test(UA) && !/Chrom|Android/.test(UA)) ? ".mp4" : ".webm";
  // how far a scene reaches in its picture, from the left and to the right, in shares of the width
  var REACH = {
    idle: [.15, .88], hello: [.14, .94], stand: [.13, .87], read: [.13, .87], blazer: [.11, .91], laptop: [.13, .88], coffee: [.12, .88], yoga: [.12, .88], nap: [.12, .93],
    selfie: [.09, .99], gym: [.03, .97], dance: [0, 1], paint: [0, .86], call: [.03, .97], "visit-kim": [.02, .98], "visit-thomas": [.02, .98], "visit-ali": [.02, .98]
  };
  var DAY = ["read", "visit-kim", "gym", "laptop", "visit-thomas", "blazer", "paint", "call", "selfie", "yoga", "visit-ali", "coffee", "dance", "nap"];
  var bot = null;

  function stillOnly() {
    var net = navigator.connection || {};
    return !!(window.frame && window.frame.calm) || !!net.saveData || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function film(name) { return DIR + name + KIND + VER; }
  function video(loop) {
    var v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = !!loop; v.preload = "auto"; v.tabIndex = -1;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true"); v.disablePictureInPicture = true;
    return v;
  }
  // tells when the first picture of a film is really on the screen
  function shown(v, fn) {
    var done = false, go = function () { if (!done) { done = true; fn(); } };
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(go);
    else v.addEventListener("timeupdate", function f() { if (v.currentTime > 0) { v.removeEventListener("timeupdate", f); go(); } });
  }
  function ready(v, fn) {
    if (v.readyState > 3) { fn(); return; }
    v.addEventListener("canplaythrough", function f() { v.removeEventListener("canplaythrough", f); fn(); });
  }

  function corner(open) {
    var main = document.querySelector("main"), el = document.createElement("div"), quiet = stillOnly();
    el.id = "fc-bot";
    el.innerHTML =
      '<div class="fc-spot"><div class="fc-film"><img class="fc-pose on" src="' + DIR + "rest.webp" + VER + '" alt="" width="540" height="720"><img class="fc-pose" alt="" width="540" height="720"></div>' +
      '<button type="button" class="fc-fab" aria-label="Open The Fourth Chair, a companion that knows every episode"></button></div>' +
      '<div class="fc-says"><img src="' + DIR + "logo.webp" + VER + '" alt="" width="640" height="320"><span>Ask me about any episode.</span><button type="button" class="fc-nap"></button></div>';
    if (main) main.appendChild(el); else { el.className = "fc-loose"; document.body.appendChild(el); }
    var spot = el.querySelector(".fc-spot"), stage = el.querySelector(".fc-film"), poses = stage.querySelectorAll(".fc-pose"), fab = el.querySelector(".fc-fab"), says = el.querySelector(".fc-says"), nap = el.querySelector(".fc-nap");

    // ----- its size: as large as the free margin beside the words allows -----
    var big = 0, small = 0, w = 0, boxes = [], wide = "", tall = 0;
    function edge() { return el.getBoundingClientRect().right; }     // the right edge of the page itself, whatever its scroll bar takes
    function measure() {
      var W = edge(); if (W < 200) return;      // hidden in a narrow window: nothing to measure
      var H = window.innerHeight, y = window.scrollY, gut = Math.min(120, Math.max(20, W * .054)), range = document.createRange();
      big = Math.round(Math.min(W * .17, H * .34, 374)); small = Math.min(big, Math.round((gut + 40) / .893));
      boxes = [];
      if (main) main.querySelectorAll("h1,h2,h3,p,blockquote,li,figcaption,.words,.cover,.still").forEach(function (n) {
        if (el.contains(n)) return;
        var pic = n.matches(".cover,.still"), list = pic ? [n.getBoundingClientRect()] : (range.selectNodeContents(n), range.getClientRects());
        [].forEach.call(list, function (r) { if (r.width > 1 && r.right > W - big - 290) boxes.push([r.top + y, r.bottom + y, W - r.right + (pic ? 56 : 0)]); });
      });
      el.style.setProperty("--big", big + "px");
    }
    function floor() { return Math.min(window.innerHeight, main ? main.getBoundingClientRect().bottom : 1e6); }
    function room(h, from) {      // what is free beside the words, from the edge it stands on up to a height
      var b = floor() + window.scrollY, free = edge();
      boxes.forEach(function (x) { if (x[1] > b - h && x[0] < b - (from || 0)) free = Math.min(free, x[2]); });
      return free;
    }
    function high(n) { return /^(visit|call)/.test(n) ? 2.03 : 1.24; }
    function wants(n) { var r = REACH[n]; return r[1] > .95 || r[0] < .1; }     // it needs the whole picture
    function fits(n, top) {      // it asks for a tenth more room than it takes: a little air between it and the words
      var need = n ? 1 - REACH[n][0] - (REACH[n][1] > .95 ? 0 : .055) : .8, up = n ? high(n) : 1.24, gap = n ? -4 : 9;
      for (var x = top; x > 40 && x >= small * (n ? .85 : .97); x *= .98) if (floor() - up * x > (up > 2 ? 64 : 0) && room(up * x) - gap >= need * x / .9) return Math.round(x);
      return 0;
    }
    function lay() {
      if (!big || edge() < 200) return;
      var x = wide ? tall : fits("", big) || small, off = wide && REACH[wide][1] > .95 ? -2 : .055 * x;
      if (w && !wide && x > w && x < w * 1.18) x = w;      // no restless little steps
      w = x; el.style.setProperty("--w", w + "px");
      spot.style.transform = "translate3d(" + off.toFixed(1) + "px,0,0) scale(" + (w / big).toFixed(4) + ")";
    }

    // ----- its day -----
    var vids = [], on = -1, turn = 0, now = "", then = "", idles = 0, born = Date.now(), busy = Date.now(), held = {}, at = 0, met = false, asleep = false, waiting = false;
    try { at = parseInt(sessionStorage.getItem("fourthchair_day"), 10) || 0; met = sessionStorage.getItem("fourthchair_day") !== null; asleep = localStorage.getItem("fourthchair_rest") === "1"; } catch (e) {}
    function stopped() { return Object.keys(held).some(function (k) { return held[k]; }); }
    function pose(src) {      // a still instead of a film
      turn++;
      if (src) { poses[1].src = DIR + src + VER; } poses[0].classList.toggle("on", !src); poses[1].classList.toggle("on", !!src); el.classList.remove("fc-guest");
      vids.forEach(function (v) { v.classList.remove("on"); v.pause(); });
      on = -1; now = "";
    }
    function following() {
      var long = (Date.now() - born) / 1000;
      if (idles < (long < 70 ? 1 : long < 200 ? 2 : 4)) return "idle";
      for (var i = 0; i < DAY.length; i++) { var n = DAY[(at + i) % DAY.length]; if (!wants(n) || fits(n, w || big)) return n; }
      return "idle";
    }
    function play(n) {
      if (quiet || asleep) return;
      var i = on === 0 ? 1 : 0, v = vids[i], old = vids[on], mine = ++turn;
      waiting = false;
      if (v.getAttribute("data-n") !== n) { v.setAttribute("data-n", n); v.src = film(n); v.load(); }
      ready(v, function () {
        if (mine !== turn) return;
        if (stopped()) { waiting = n; return; }
        var size = wants(n) ? fits(n, w || big) : 0;
        if (wants(n) && !size) { idles = 0; play("idle"); return; }
        if (v.currentTime > .01) v.currentTime = 0;
        shown(v, function () {
          if (mine !== turn) return;
          v.classList.add("on"); poses[0].classList.remove("on"); poses[1].classList.remove("on");
          if (old && old !== v) { old.classList.remove("on"); old.pause(); }
          on = i; now = n; wide = wants(n) ? n : ""; tall = size; lay(); el.classList.toggle("fc-guest", high(n) > 2);
          if (n === "idle") idles++; else if (DAY.indexOf(n) >= 0) { idles = 0; at = (DAY.indexOf(n) + 1) % DAY.length; try { sessionStorage.setItem("fourthchair_day", String(at)); } catch (e) {} }
          // the next film comes in meanwhile
          then = following(); var o = vids[1 - i];
          if (o.getAttribute("data-n") !== then) { o.setAttribute("data-n", then); o.src = film(then); o.load(); }
        });
        var p = v.play(); if (p && p.catch) p.catch(function (e) { if (mine === turn && e && e.name === "NotAllowedError") { pose(""); document.addEventListener("pointerdown", function () { if (!now) play("idle"); }, { once: true }); } });
      });
    }
    function over() {
      if (wide) { wide = ""; lay(); }
      if (Date.now() - busy > 240000) { waiting = "idle"; return; }     // nobody there: it waits
      play(then && (then === "idle" || !wants(then) || fits(then, w)) ? then : following());
    }
    function hold(why, yes, first) {
      var was = stopped(); held[why] = yes;
      if (quiet || asleep) return;
      if (stopped()) {
        if (on >= 0) vids[on].pause();
        if (why === "talk" && yes) { turn++; var o = vids[on === 0 ? 1 : 0]; if (o.getAttribute("data-n") !== "stand") { o.setAttribute("data-n", "stand"); o.src = film("stand"); o.load(); } }     // so it can get up the moment the window closes
        return;
      }
      if (!was) return;
      if (first) play(first); else if (waiting) play(waiting); else if (on >= 0) { var v = vids[on]; if (v.ended) over(); else { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    }
    function alive() { busy = Date.now(); if (waiting && !stopped()) play(waiting); }

    // ----- it speaks: on arrival, under the mouse, under the keyboard -----
    var quietly = 0, mute = false;
    // its balloon: over its head, at the foot of the page beside it; with its name where there is room, else only the words
    function free(side, name, x) { var low = side ? w * .3 : w * 1.2 + 12, high = (name ? x * .55 + 49 : x < 126 ? 86 : 68) + Math.min(28, Math.max(19, w * .1)); return floor() - low - high > 14 && room(low + high, low) - (side ? w + 22 : 18) >= x; }
    function bubble() {
      var first = floor() - w * 1.2 - 140 < 0, k, side, x;      // above its head; where there are words, beside it
      for (k = 0; k < 2; k++) {
        side = k ? !first : first;
        for (x = Math.round(Math.max(152, Math.min(w * .84, 236))); x >= 128; x -= 4) if (free(side, true, x)) return { side: side, name: true, x: x, ok: true };
        for (x = 148; x >= 102; x -= 2) if (free(side, false, x)) return { side: side, name: false, x: x, ok: true };
      }
      return { side: first, name: false, x: first ? 128 : 102 };
    }
    function place() { var b = bubble(); el.classList.toggle("fc-side", b.side); el.classList.toggle("fc-plain", !b.name); el.style.setProperty("--says", b.x + "px"); }      // only where it hangs: the clock that closes it runs on
    function talk(ms) { place(); clearTimeout(quietly); el.classList.add("fc-talk"); if (ms) quietly = setTimeout(hush, ms); }
    var said = false, since = 0, step = 0;
    function greet() { if (!said && !el.classList.contains("fc-near") && !el.classList.contains("fc-away") && bubble().ok) { said = true; since = Date.now(); talk(7000); } }     // it introduces itself once, where nothing has to be covered for it
    function aside() {      // words came under the balloon while the page moved: it goes, and says the rest where there is room
      if (step || !el.classList.contains("fc-talk") || el.classList.contains("fc-near")) return;
      step = requestAnimationFrame(function () {
        step = 0; if (!el.classList.contains("fc-talk") || el.classList.contains("fc-near") || free(el.classList.contains("fc-side"), !el.classList.contains("fc-plain"), parseFloat(el.style.getPropertyValue("--says")) - 4)) return;
        hush(); if (Date.now() - since < 3500) said = false;
      });
    }
    var keyed = false;      // the keyboard opened the balloon: then it stays for as long as the keyboard is in it
    function hush() { clearTimeout(quietly); keyed = false; el.classList.remove("fc-talk", "fc-near"); }
    function near() { el.classList.add("fc-near"); talk(); if (sitter) sitter.load(); }
    function leave() { clearTimeout(quietly); quietly = setTimeout(function () { if (!keyed || !el.contains(document.activeElement)) hush(); }, 420); }
    [fab, says].forEach(function (x) { x.addEventListener("pointerenter", near); x.addEventListener("pointerleave", leave); });
    el.addEventListener("focusin", function (e) { if (!mute && e.target.matches(":focus-visible")) { keyed = true; near(); } }); el.addEventListener("focusout", leave);
    fab.addEventListener("keydown", function (e) { if (e.key === "Tab" && !e.shiftKey) { keyed = true; near(); } });     // the balloon has a button of its own: the keyboard gets there too
    function word() { nap.textContent = asleep ? "Wake me up" : "Let me rest"; }
    nap.hidden = quiet; word();
    nap.addEventListener("click", function () {
      asleep = !asleep; word(); try { if (asleep) localStorage.setItem("fourthchair_rest", "1"); else localStorage.removeItem("fourthchair_rest"); } catch (e) {}
      if (asleep) { wide = ""; lay(); pose("asleep.webp"); } else { pose(""); play("hello"); }
    });
    fab.addEventListener("click", function () { hush(); open(); });

    // ----- it begins -----
    measure(); lay();
    var still = 0, again = 0;
    function seated() { if (wide) tall = fits(wide, big) || small; lay(); var n = el.classList.contains("fc-near"); if (n) place(); return n; }
    function settle() { clearTimeout(still); still = setTimeout(function () { if (!seated()) greet(); }, 200); }     // also in the middle of a visit: it steps back from the words
    function anew() { clearTimeout(again); again = setTimeout(function () { measure(); if (!seated()) aside(); }, 160); }
    window.addEventListener("scroll", function () { alive(); aside(); settle(); }, { passive: true });
    window.addEventListener("resize", anew); window.addEventListener("load", anew);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(anew);
    ["pointermove", "keydown"].forEach(function (n) { document.addEventListener(n, alive, { passive: true }); });
    document.addEventListener("visibilitychange", function () { hold("tab", document.hidden); }); held.tab = document.hidden;
    window.addEventListener("frame:open", function () { hold("letter", true); }); window.addEventListener("frame:close", function () { hold("letter", false); }); held.letter = covered();
    window.addEventListener("pageshow", function (e) { if (e.persisted) { held.tab = document.hidden; if (on >= 0 && !stopped() && !vids[on].ended) { var p = vids[on].play(); if (p && p.catch) p.catch(function () {}); } } });
    if (!quiet) {
      vids = [video(), video()];
      vids.forEach(function (v) { v.addEventListener("ended", function () { if (v === vids[on]) over(); }); stage.appendChild(v); });
      if (asleep) pose("asleep.webp"); else play(met ? "idle" : "hello");
    }
    said = met;
    if (!met) { setTimeout(greet, 900); try { sessionStorage.setItem("fourthchair_day", String(at)); } catch (e) {} }
    return {
      fab: fab, hold: hold,
      focus: function () { mute = true; fab.focus(); mute = false; },
      away: function (yes) { el.classList.toggle("fc-away", yes); if (yes) hush(); }
    };
  }

  // ---------- the robot on its chair in the head of the window: it sits down, then it is all ears ----------
  var sitter = null;
  function seat(box) {
    var pic = box.querySelector("img"), a = null, b = null, turn = 0;
    function make() { if (a || stillOnly()) return; a = video(); b = video(true); a.src = film("sit"); b.src = film("steady"); box.appendChild(a); box.appendChild(b); }
    function look(v) { [pic, a, b].forEach(function (x) { if (x) x.classList.toggle("on", x === v); }); }
    function go(v, then) { var mine = ++turn; v.currentTime = 0; shown(v, function () { if (mine === turn) { look(v); if (then) then(); } }); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    return {
      load: make,
      sit: function () {
        make(); if (!a) { look(pic); return; }
        if (a.readyState > 2) { a.onended = function () { go(b, function () { a.pause(); }); }; look(null); go(a); }
        else { look(pic); var mine = ++turn; ready(b, function () { if (mine === turn) go(b); }); }
      },
      rise: function () { turn++; if (a) { a.pause(); b.pause(); a.onended = null; } }
    };
  }
  // the three hosts, drawn as a comic, at the head of the conversation
  function hosts() {
    var row = document.createElement("div");
    row.className = "fc-hosts"; row.setAttribute("role", "img"); row.setAttribute("aria-label", "Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad, drawn as a comic");
    ["kim", "thomas", "ali"].forEach(function (k) {
      var s = document.createElement("span"), v;
      if (stillOnly()) { v = document.createElement("img"); v.alt = ""; v.src = DIR + "host-" + k + ".webp" + VER; }
      else { v = video(true); v.poster = DIR + "host-" + k + ".webp" + VER; v.src = DIR + "host-" + k + ".mp4" + VER; v.autoplay = true; }
      s.appendChild(v); row.appendChild(s);
    });
    return row;
  }
  function wake(yes) { [].forEach.call(els.log.querySelectorAll(".fc-hosts video"), function (v) { if (yes) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }

  // ---------- panel ----------
  function openPanel() {
    var on = document.activeElement;
    lastFocus = on && !on.contains(els.fab) ? on : els.fab;      // Safari gives a button that was clicked no focus, only what lies around it
    els.panel.classList.add("fc-open");
    bot.hold("talk", true); bot.away(true); sitter.sit();
    els.panel.setAttribute("aria-hidden", "false");
    if (!els.log.childNodes.length) renderHistory(); else wake(true);
    autoGrow();   // the hint in the box needs two lines
    clearTimeout(focusTimer);
    focusTimer = setTimeout(function () {
      if (els.panel.classList.contains("fc-open")) els.input.focus();
    }, 60);
  }
  function closePanel() {
    clearTimeout(focusTimer);
    els.panel.classList.remove("fc-open");
    els.panel.setAttribute("aria-hidden", "true");
    sitter.rise(); wake(false); bot.away(false); bot.hold("talk", false, "stand");
    if (lastFocus && lastFocus.focus && lastFocus !== els.fab && document.contains(lastFocus)) lastFocus.focus(); else bot.focus();
  }
  // Start a new conversation: cancel any reply still on its way and free the input at once.
  function reset() {
    gen++;
    if (active) { try { active.abort(); } catch (e) {} active = null; }
    processing = false;
    if (els.send) els.send.disabled = false;
  }
  function reread() {
    reset();
    if (returned && els.input && els.input.value === returned) els.input.value = "";   // it was answered in the other tab after all
    returned = "";
    history = [];
    focus = null;
    load();
    if (els.log && els.log.childNodes.length) renderHistory();
  }
  function forget() {
    reset();
    if (returned && els.input.value === returned) els.input.value = "";
    returned = "";
    history = [];
    focus = null;
    save();
    renderHistory();
  }
  function autoGrow() {
    els.input.style.height = "auto";
    var edge = els.input.offsetHeight - els.input.clientHeight;   // the border is not part of what scrollHeight counts
    els.input.style.height = Math.min(els.input.scrollHeight + edge, 120) + "px";
  }

  // ---------- build ----------
  function build() {
    var root = document.createElement("div");
    root.id = "fc-root";

    var panel = document.createElement("div");
    panel.className = "fc-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-label", "The Fourth Chair");
    panel.setAttribute("aria-hidden", "true");
    panel.innerHTML =
      '<div class="fc-sitter" aria-hidden="true"><img class="on" src="' + DIR + "seat.webp" + VER + '" alt="" width="540" height="720"></div>' +
      '<div class="fc-box"><div class="fc-head">' +
        '<img class="fc-logo" src="' + DIR + "logo.webp" + VER + '" alt="The Fourth Chair" width="640" height="320">' +
        '<button type="button" class="fc-close" aria-label="Close">&times;</button>' +
      '</div>' +
      '<div class="fc-focus" hidden><span class="fc-focus-text"></span><button type="button" class="fc-focus-x" aria-label="Leave this episode and start over">Leave</button></div>' +
      '<div class="fc-log" role="log" aria-live="polite"></div>' +
      '<div class="fc-input-wrap">' +
        '<div class="fc-input-row">' +
          '<textarea autocomplete="off" class="fc-input" rows="1" maxlength="' + SEND_CAP + '" placeholder="Ask about an episode, or say what is on your mind" aria-label="Your message"></textarea>' +
          '<button type="button" class="fc-send" aria-label="Send" title="Send">&#8593;</button>' +
        '</div>' +
        '<div class="fc-foot"><span>An AI companion, not a person</span><button type="button" class="fc-forget">Forget this conversation</button></div>' +
      '</div></div>';

    root.appendChild(panel);
    document.body.appendChild(root);
    sitter = seat(panel.querySelector(".fc-sitter"));
    bot = corner(openPanel);

    els.root = root; els.fab = bot.fab; els.panel = panel;
    els.log = panel.querySelector(".fc-log");
    els.input = panel.querySelector(".fc-input");
    els.send = panel.querySelector(".fc-send");
    els.focusBar = panel.querySelector(".fc-focus");
    els.focusText = panel.querySelector(".fc-focus-text");

    panel.querySelector(".fc-close").addEventListener("click", closePanel);
    panel.querySelector(".fc-forget").addEventListener("click", forget);
    panel.querySelector(".fc-focus-x").addEventListener("click", forget);
    els.send.addEventListener("click", function () { send(els.input.value); });
    els.input.addEventListener("input", autoGrow);
    els.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(els.input.value); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("fc-open") && !covered()) closePanel();
    }, true);
    // the same conversation in another tab: what is forgotten there is forgotten here too
    window.addEventListener("storage", function (e) { if (e.key !== STORE_KEY && e.key !== null) return; if (processing && /"history":\[\{/.test(e.newValue || "")) return; reread(); });
    window.addEventListener("pageshow", function (e) { if (e.persisted && !processing) reread(); });      // an answer still on its way goes on arriving

    load();
    var last = history[history.length - 1];
    if (last && last.role === "user") { history.pop(); returned = last.content; els.input.value = returned; }
  }

  // Laptop only, by decision. On a phone nothing is built, stored or called (see the note in the
  // stylesheet). The test is width AND pointer, and it is live, so a window resized across the line
  // gains or loses the chair without a reload.
  var LAPTOP = "(min-width: 900px) and (hover: hover) and (pointer: fine)";
  var mq = null;
  try { mq = window.matchMedia(LAPTOP); } catch (e) {}
  function laptop() { return mq ? mq.matches : true; }

  function boot() {
    if (els.root) return;
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", boot, { once: true });
      return;
    }
    if (!laptop()) return;                 // re-checked when the deferred boot actually runs
    build();
  }
  function collapse() {
    if (!els.root) return;
    var hadFocus = els.root.contains(document.activeElement), was = els.panel.classList.contains("fc-open");
    clearTimeout(focusTimer);
    els.panel.classList.remove("fc-open");
    els.panel.setAttribute("aria-hidden", "true");
    if (was) { sitter.rise(); wake(false); bot.away(false); bot.hold("talk", false); }
    bot.hold("narrow", true);
    if (hadFocus && lastFocus && lastFocus.focus &&
        document.contains(lastFocus) && !els.root.contains(lastFocus)) {
      lastFocus.focus();
    }
  }
  function sync() {
    var on = laptop();
    if (on) { boot(); if (bot) bot.hold("narrow", false); } else collapse();
  }

  if (mq) {
    if (mq.addEventListener) mq.addEventListener("change", sync);
    else if (mq.addListener) mq.addListener(sync);   // Safari below 14
  }
  if (document.body) sync();
  else document.addEventListener("DOMContentLoaded", sync, { once: true });
})();
