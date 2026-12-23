// ═══════════════════════════════════════════════════
// THE SECTOR DEBRIEF · Application
// ═══════════════════════════════════════════════════

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
// Safari 13 and earlier return Invalid Date for date-only ISO strings ('YYYY-MM-DD').
// Append a time component so all engines parse as local midnight.
const _parseDate = (d) => {
  if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) return new Date(d + 'T00:00:00');
  return new Date(d);
};
const fmtDate = (d) => _parseDate(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const fmtMonthYear = (d) => _parseDate(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

// Escape user-facing strings before interpolating into HTML attributes (alt, title, etc.)
// Also safe for text-content positions — overcautious but harmless there.
const escAttr = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

// Try to copy text to the system clipboard. Resolves true on success, false otherwise.
// Never throws — clipboard.writeText rejects on non-HTTPS, no focus, permission-denied.
async function safeCopy(text) {
  try {
    if (!navigator.clipboard?.writeText) return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    console.warn('Clipboard copy failed:', e);
    return false;
  }
}

// Only let http(s) / mailto / internal links through. Prevents javascript: in href.
function safeUrl(u) {
  const s = String(u == null ? '' : u).trim();
  if (/^(https?:\/\/|mailto:|\/|#)/i.test(s)) return s;
  return '#';
}

const state = {
  page: 'home',
  search: '',
  theme: null,
  player: { active: false, ep: null },
  lastTrigger: null  // element to restore focus to when a modal closes
};

// ─── ROUTER ───
// Force every reveal-animated element inside a scope to be visible immediately.
// This is critical for SPA hash navigation: when a `.page` is `display:none` and
// then becomes `.active`, IntersectionObserver doesn't reliably fire for already-
// in-viewport elements, leaving content stuck at opacity 0.
function _showRevealsIn(scope) {
  if (!scope) return;
  scope.querySelectorAll('.reveal, .reveal-stagger, .split, .blog-card').forEach(el => {
    el.classList.add('in');
  });
}
// Per-route document.title so each SPA "page" is distinct in browser tabs, bookmarks,
// and screen-reader page-load announcements.
const PAGE_TITLES = {
  home:     'The Sector Debrief · Honest Humanitarian & Development Podcast',
  episodes: 'Episodes · The Sector Debrief',
  audience: 'Audience reach · The Sector Debrief',
  blog:     'Essays · The Sector Debrief',
  about:    'About · The Sector Debrief',
  contact:  'Contact · The Sector Debrief',
};
// Search debounce handle · module-level so _doNavigate can cancel a pending
// renderEpisodes when the user navigates away mid-debounce (otherwise the
// stale timer re-renders the now-hidden grid 120ms after leaving the page).
let searchDebounce = null;
const LAPTOP = () => matchMedia('(min-width: 961px)').matches;
let audienceTarget = null; // a part of the framed dashboard to scroll to once it can tell us where it is
let audienceSettle = 0; // after the first reply the target lives on briefly so a following height report can correct the landing
['wheel', 'touchstart', 'keydown'].forEach(t => addEventListener(t, () => { audienceTarget = null; }, { passive: true }));
function askAudienceFrame() {
  const f = document.getElementById('audience-frame');
  if (!audienceTarget || !f || !f.getAttribute('src') || !f.contentWindow) return;
  try { f.contentWindow.postMessage({ type: 'sd-audience-where', what: audienceTarget }, 'https://alialmokdad.github.io'); } catch (e) {}
}
// ─── EVERY STEP KEEPS ITS PLACE ───
// Back and Forward return to where the visitor was on that page. Browsers try to do this themselves, but here the
// page they left is hidden, so they measure against the wrong one. Each step has a name; its place is kept here.
const PLACES = 'sd-places';
const storedPlaces = () => { try { return JSON.parse(sessionStorage.getItem(PLACES)) || {}; } catch (_) { return {}; } };
let places = storedPlaces(), moved = {};   // moved: what this copy of the page has not written down yet
let stepNow = history.state?.k || 0;
let late = null;                           // a place on the audience page, which grows after it has opened
function step(method, st, url) {
  st.k = (method !== 'pushState' && history.state?.k) || 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  history[method](st, '', url);
  stepNow = st.k;
}
let placeT = 0, placed = false;   // placed: the page stands where it should; before that a scroll is the browser's, not the visitor's
addEventListener('scroll', () => {
  // Safari moves the page before it tells us which step it went to: that movement belongs to neither
  if (!placed || !stepNow || history.state?.k !== stepNow || late?.at === stepNow || document.body.classList.contains('scroll-lock')) return;
  places[stepNow] = moved[stepNow] = Math.round(window.scrollY);
  clearTimeout(placeT);
  placeT = setTimeout(savePlaces, 200);
}, { passive: true });
function savePlaces() {
  const all = { ...storedPlaces(), ...moved }, old = Object.keys(all).slice(0, -80);
  old.forEach(k => delete all[k]);
  moved = {};
  try { sessionStorage.setItem(PLACES, JSON.stringify(all)); } catch (_) {}
}
addEventListener('pagehide', savePlaces);
// the browser kept this copy of the page in memory while the visitor was elsewhere on the site
addEventListener('pageshow', e => { if (e.persisted) { places = { ...places, ...storedPlaces() }; stepNow = history.state?.k || 0; } });
['wheel', 'touchstart', 'keydown'].forEach(t => addEventListener(t, () => { late = null; }, { passive: true }));
const isHostHash = () => HOSTS.some(h => '#' + h.slug === location.hash);
function backToPlace(inside) {   // inside: a step within this page, where the browser's own answer cannot be trusted
  stepNow = history.state?.k || 0;
  if (!stepNow || history.state.win) return;
  const at = stepNow, page = state.page;
  const y = late?.at === at ? late.y : places[at] ?? (inside && !isHostHash() ? 0 : undefined);
  if (y === undefined) return;
  if (page === 'audience' && y && late?.at !== at) late = { at, y };
  const go = () => { if (stepNow === at && state.page === page && !document.body.classList.contains('scroll-lock')) window.scrollTo({ top: y, behavior: 'instant' }); };
  go(); requestAnimationFrame(go); setTimeout(go, 60);
}
const byKeyboard = el => { try { return el.matches(':focus-visible'); } catch (_) { return false; } };

// ─── THE AUDIENCE DASHBOARD'S FRAME ───
// Always a new frame with its address already in place: a frame that is sent somewhere later becomes a step in the
// history, and Safari can then show the dashboard on its own when the visitor goes back.
function openAudienceFrame(f, phone) {
  const c = f.cloneNode(false);
  c.removeAttribute('style');
  c.setAttribute('src', phone ? f.dataset.src.replace('#all', '?standalone=1#all') : f.dataset.src);
  c.addEventListener('load', () => { setTimeout(askAudienceFrame, 120); setTimeout(askAudienceFrame, 900); }, { once: true });
  f.replaceWith(c);
}
function _doNavigate(page, opts) {
  opts = opts || {};
  const PHONE_FRAME = matchMedia('(max-width: 640px)').matches;
  if (page === 'audience') {
    const f = document.getElementById('audience-frame');
    if (f && !f.getAttribute('src')) openAudienceFrame(f, PHONE_FRAME);
    else setTimeout(askAudienceFrame, 80);
  } else {
    audienceTarget = null;
  }
  // Reset the episode search when leaving the Episodes page so the input value
  // and `state.search` don't desync — returning to Episodes would otherwise show
  // a blank input but a filtered grid.
  if (state.page === 'episodes' && page !== 'episodes' && state.search) {
    state.search = '';
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    if (searchDebounce) { clearTimeout(searchDebounce); searchDebounce = null; }
    // the grid has to be rebuilt too, or coming back shows an empty box over a filtered list
    renderEpisodes();
  }
  state.page = page;
  document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
  // Toggle both .active AND aria-hidden so screen readers don't expose the
  // hidden pages' h1s + landmarks. Without aria-hidden on inactive pages,
  // SR users would hear the Home hero h1 announced even when on #episodes.
  $$('.page').forEach(p => {
    const isActive = p.dataset.page === page;
    p.classList.toggle('active', isActive);
    p.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    // inert (modern browsers) takes the entire subtree out of the tab order,
    // focus, and accessibility tree. Defense-in-depth alongside aria-hidden:
    // even if CSS or JS accidentally exposes the inactive page, inert prevents
    // its focusable elements from being reached.
    p.toggleAttribute('inert', !isActive);
    // One main landmark at a time. Home is the <main>; every other page takes the role while it
    // is shown, so screen readers find the content on #episodes, #blog and the rest too.
    if (p.tagName !== 'MAIN') { if (isActive) p.setAttribute('role', 'main'); else p.removeAttribute('role'); }
  });
  $$('.nav-links a').forEach(a => { const on = a.dataset.nav === page; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (!opts.fromHashChange && location.hash !== '#' + page) {
    const method = history.state?.page && !history.state.win ? 'pushState' : 'replaceState';
    const to = new URL(location.href);
    to.searchParams.delete('search');   // the search stays with the list it belongs to, so Back finds it again
    to.hash = page;
    step(method, { page }, to.href);
  }
  if (!opts.preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  // Update skip-link target so "Skip to content" jumps to the active page landmark
  const skipLink = document.getElementById('skip-link');
  if (skipLink) skipLink.setAttribute('href', '#main-' + page);
  // Force-show all reveal content inside the now-active page so SPA navigation
  // doesn't leave content stuck at opacity 0.
  const activePage = document.querySelector(`.page[data-page="${page}"]`);
  _showRevealsIn(activePage);
  // Also keep the footer always visible; it doesn't need an entrance animation.
  document.querySelectorAll('.footer').forEach(f => f.classList.add('in'));
  closeMobileNav();
  setTimeout(() => {
    if (window.refreshReveal) window.refreshReveal();
    if (window.applyTilt) window.applyTilt();
    if (window.applyMagnetic) window.applyMagnetic();
  }, 60);
}
function navigate(page) {
  closeMobileNav();
  // If a modal is closing as part of this navigation, suppress closeModal's
  // focus-restoration: it would otherwise put focus back on the trigger that
  // sits inside the OLD page, which _doNavigate is about to mark
  // aria-hidden="true". Focus on an aria-hidden element is invalid for SR.
  state.lastTrigger = null;
  // Bounded close to prevent any pathological infinite loop
  for (let i = 0; i < 5 && $$('.modal-backdrop.active').length; i++) closeModal(true);
  if (window.navigateWithCurtain && state.page !== page) {
    window.navigateWithCurtain(page, _doNavigate);
  } else {
    _doNavigate(page);
  }
}

// ─── HERO / HOME ───
function renderHome() {
  const latest = $('#home-episodes');
  if (!latest) return;
  const filmCard = (typeof FILM !== 'undefined') ? homeFilmCard(FILM) : '';
  latest.innerHTML = epCard(EPISODES[0]) + filmCard + EPISODES.slice(1, filmCard ? 2 : 3).map(epCard).join('');
  bindEpCards(latest);

  const setStat = (id, val) => { const el = $(id); if (el) el.textContent = val; };
  setStat('#stat-episodes', STATS.episodes);
  setStat('#stat-views',    STATS.views);
  setStat('#stat-countries', STATS.countries);
}

// ─── THE FILM, as a card in the home grid (sits after Episode 10) ───
function homeFilmCard(f) {
  const t = escAttr(f.title);
  return `
    <article class="ep-card film-card">
      <a class="ep-thumb film-card-thumb" href="/100000-viewers-and-listeners/" aria-label="Open the film: ${t}">
        <img src="${escAttr(f.thumb)}" alt="${escAttr(f.name)}: ${t}" loading="lazy" width="1280" height="720"/>
        <div class="ep-thumb-play"></div>
      </a>
      <div class="ep-body">
        <div class="film-card-number" aria-hidden="true">${escAttr(f.milestone)}</div>
        <h3 class="ep-title film-card-title">${t}</h3>
        <div class="ep-actions">
          <a class="ep-link primary" href="/100000-viewers-and-listeners/">▶ Watch the film</a>
          <a class="ep-link" href="https://www.youtube.com/watch?v=${escAttr(f.id)}" target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
    </article>
  `;
}

// ─── EPISODE CARD ───
function epCard(ep) {
  const altTitle = escAttr(ep.title);
  return `
    <article class="ep-card" data-ep="${ep.id}">
      <div class="ep-thumb" data-ep="${ep.id}" role="button" tabindex="0" aria-label="Open episode: ${altTitle}">
        <img src="https://i.ytimg.com/vi/${ep.id}/hqdefault.jpg" alt="The Sector Debrief Episode ${ep.n}: ${altTitle}" loading="lazy"/>
        <div class="ep-thumb-play"></div>
      </div>
      <div class="ep-body">
        <div class="ep-meta">
          <span>${fmtMonthYear(ep.date)}</span>
          ${ep.duration ? `<span>·</span><span>${escAttr(ep.duration)}</span>` : ''}
          ${ep.guest ? `<span class="ep-meta-tag">w/ ${escAttr(ep.guest.split(' ')[0])}</span>` : ''}
        </div>
        <h3 class="ep-title" data-ep="${ep.id}"><a class="plain-link" href="/episodes/${ep.slug}/" tabindex="-1">${escAttr(ep.title)}</a></h3>
        <p class="ep-desc">${escAttr(ep.description)}</p>
        <div class="ep-actions">
          <a class="ep-link primary" href="https://www.youtube.com/watch?v=${ep.id}" target="_blank" rel="noopener noreferrer">▶ YouTube</a>
          <a class="ep-link" href="${episodeOn(ep).spotify}" target="_blank" rel="noopener noreferrer">Spotify</a>
          <a class="ep-link" href="${episodeOn(ep).apple}" target="_blank" rel="noopener noreferrer">Apple</a>
        </div>
      </div>
    </article>
  `;
}
// Event delegation: attach ONCE per scope container, even if children re-render.
// Mouse: click on .ep-thumb/.ep-title (or featured equivalents) opens modal.
// Keyboard: only .ep-thumb / .ep-feat-thumb carry role=button + tabindex (one
// tab stop per card; the h3 titles stay semantic headings). Enter/Space on the
// focused thumb fires the same openEpisode handler.
const wantsOwnTab = e => e.ctrlKey || e.metaKey || e.shiftKey;   // let the browser open the page itself
function bindEpCards(scope) {
  if (!scope || scope.dataset.epDelegated) return;
  scope.dataset.epDelegated = '1';
  scope.addEventListener('click', e => {
    // the whole card opens the episode, not only its picture and title
    const trigger = e.target.closest('.ep-card, .ep-feat-thumb, .ep-feat-body');
    if (!trigger || !scope.contains(trigger)) return;
    // Don't intercept clicks on inner buttons/links inside the action row
    if (e.target.closest('.ep-actions, .ep-link') || wantsOwnTab(e) || !getSelection().isCollapsed) return;
    const ep = EPISODES.find(x => x.id === (trigger.dataset.ep || trigger.querySelector('[data-ep]')?.dataset.ep));
    if (ep) { e.preventDefault(); openEpisode(ep); }
  });
  scope.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('.ep-thumb, .ep-feat-thumb');
    if (!trigger || !scope.contains(trigger)) return;
    if (e.target.closest('.ep-actions, .ep-link')) return;
    const ep = EPISODES.find(x => x.id === trigger.dataset.ep);
    if (!ep) return; // a plain link (the film card): let Enter follow it
    e.preventDefault();
    openEpisode(ep);
  });
}

// ─── EPISODES PAGE ───
// the same words however they are typed: capitals, accents, curly apostrophes, spaces around them
const plainText = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
function renderEpisodes() {
  const featured = $('#ep-featured');
  const grid = $('#episodes-grid');
  if (!grid) return;

  const q = plainText(state.search);
  const filtered = EPISODES.filter(ep => !q || [ep.title, ep.description, ep.guest || '', ...ep.themes].some(t => plainText(t).includes(q)));

  const isFiltering = !!q;
  const filmHit = isFiltering && typeof FILM !== 'undefined' && filmMatches(state.search);
  if (featured) featured.style.display = isFiltering ? 'none' : '';
  const film = $('#film-feature');
  if (film) {
    film.style.display = isFiltering ? 'none' : '';
    if (!isFiltering && !film.dataset.rendered && typeof FILM !== 'undefined') {
      film.innerHTML = renderFilmFeature(FILM);
      film.dataset.rendered = '1';
    }
  }

  if (!filtered.length && !filmHit) {
    const safeQuery = escAttr(state.search);
    grid.innerHTML = `
      <div class="ep-empty" style="grid-column:1/-1;">
        <div class="ep-empty-icon" aria-hidden="true">⌕</div>
        <h3 class="ep-empty-title">No episodes match &ldquo;${safeQuery}&rdquo;</h3>
        <p class="ep-empty-sub">Try a different word, or browse them all.</p>
        <button type="button" class="ep-empty-btn" id="ep-empty-clear">Clear search</button>
      </div>`;
    const clearBtn = document.getElementById('ep-empty-clear');
    clearBtn?.addEventListener('click', () => {
      const input = document.getElementById('search-input');
      if (input) input.value = '';
      state.search = '';
      holdBox(input, renderEpisodes);
      syncSearchAddress();
      input?.focus();
    });
    return;
  }

  if (isFiltering) {
    // the film answers to its own words (film, 100,000, the title) and leads the results when it does
    grid.innerHTML = (filmHit ? homeFilmCard(FILM) : '') + filtered.map(epCard).join('');
  } else {
    if (featured) {
      featured.innerHTML = renderFeaturedEpisode(filtered[0]);
      bindEpCards(featured);
    }
    grid.innerHTML = filtered.slice(1).map(epCard).join('');
  }
  bindEpCards(grid);
  if (window.applyTilt) {
    window.applyTilt(grid);
    if (featured) window.applyTilt(featured);
  }
}

// ─── THE FIRST TEN: the milestone film ───
function filmMatches(q) {
  const s = q.toLowerCase().replace(/[.,\s]/g, '');
  if (!s) return false;
  const hay = [FILM.title, FILM.name, FILM.description, 'film', 'the first ten', '100,000', '100000', '100k',
               'hundred thousand', 'milestone', 'viewers', 'listeners', 'one platform', 'ten episodes']
    .join(' | ').toLowerCase().replace(/[.,\s]/g, '');
  return hay.includes(s);
}

function renderFilmFeature(f) {
  const t = escAttr(f.title);
  return `
    <a class="film-thumb" href="/100000-viewers-and-listeners/" aria-label="Open the film: ${t}">
      <img src="${escAttr(f.thumb)}" alt="${escAttr(f.name)}: ${t}" loading="lazy" width="1280" height="720"/>
      <div class="film-play" aria-hidden="true"></div>
    </a>
    <div class="film-body">
      <div class="film-number" aria-hidden="true">${escAttr(f.milestone)}</div>
      <h3 class="film-title">${t}</h3>
      <div class="ep-actions">
        <a class="ep-link primary" href="/100000-viewers-and-listeners/">▶ Watch the film</a>
        <a class="ep-link film-link-yt" href="https://www.youtube.com/watch?v=${escAttr(f.id)}" target="_blank" rel="noopener noreferrer">Open in YouTube ↗</a>
      </div>
    </div>
  `;
}

function renderFeaturedEpisode(ep) {
  const themeChips = ep.themes.map(t => `<span class="theme-chip">${escAttr(t)}</span>`).join('');
  const altTitle = escAttr(ep.title);
  return `
    <div class="ep-feat-thumb" data-ep="${ep.id}" role="button" tabindex="0" aria-label="Open featured episode: ${altTitle}">
      <img src="https://i.ytimg.com/vi/${ep.id}/maxresdefault.jpg" alt="The Sector Debrief Episode ${ep.n}: ${altTitle}" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${ep.id}/hqdefault.jpg'"/>
      <div class="ep-feat-overlay">
        <div class="ep-feat-play"></div>
      </div>
    </div>
    <div class="ep-feat-body">
      <div class="ep-feat-tag">★ Latest Episode</div>
      <h3 class="ep-feat-title" data-ep="${ep.id}"><a class="plain-link" href="/episodes/${ep.slug}/" tabindex="-1">${escAttr(ep.title)}</a></h3>
      <div class="ep-feat-meta">
        <span>${fmtDate(ep.date)}</span>
        ${ep.duration ? `<span>·</span><span>${escAttr(ep.duration)}</span>` : ''}
        ${ep.guest ? `<span class="ep-feat-sep-guest">·</span><span class="ep-feat-guest">w/ ${escAttr(ep.guest)}</span>` : ''}
      </div>
      <div class="ep-feat-themes">${themeChips}</div>
      <p class="ep-feat-desc">${escAttr(ep.description)}</p>
      <div class="ep-actions">
        <a class="ep-link primary" href="https://www.youtube.com/watch?v=${ep.id}" target="_blank" rel="noopener noreferrer">▶ Watch on YouTube</a>
        <a class="ep-link" href="${episodeOn(ep).spotify}" target="_blank" rel="noopener noreferrer">Spotify</a>
        <a class="ep-link" href="${episodeOn(ep).apple}" target="_blank" rel="noopener noreferrer">Apple</a>
      </div>
    </div>
  `;
}

// ─── BLOG COVER GENERATOR ─────────────────────────────────
const BLOG_COVER_THEMES = {
  0:  { bg: '#FAF6EA', fg: '#1A1614', accent: '#EA4335', word: 'NOTES',     shape: 'editorial' },
  90: { bg: '#FAF6EA', fg: '#1A1614', accent: '#2C5BAA', word: 'PAUSE',     shape: 'editorial' },
  15: { bg: '#5C3468', fg: '#FAF6EA', accent: '#E8B82C', word: 'REFLECT',   shape: 'sun'    },
  14: { bg: '#8E2A2A', fg: '#FAF6EA', accent: '#E8B82C', word: 'MORAL',     shape: 'arc'    },
  13: { bg: '#C9963F', fg: '#1A1614', accent: '#1E3D7A', word: 'FATIGUE',   shape: 'lines'  },
  12: { bg: '#E8B82C', fg: '#1A1614', accent: '#B83A2A', word: 'ACTING',    shape: 'circle' },
  11: { bg: '#B83A2A', fg: '#FAF6EA', accent: '#E8B82C', word: 'FLOURISH',  shape: 'sun'    },
  10: { bg: '#1E3D7A', fg: '#FAF6EA', accent: '#E8B82C', word: 'ALLIANCE',  shape: 'lines'  },
  9:  { bg: '#0D1B2A', fg: '#F5F0E2', accent: '#E8B82C', word: 'PURPOSE',   shape: 'arc'    },
  8:  { bg: '#2A4530', fg: '#F5F0E2', accent: '#B83A2A', word: 'RISK',      shape: 'split'  },
  7:  { bg: '#1A1614', fg: '#FAF6EA', accent: '#E8B82C', word: 'CONTRACT',  shape: 'circle' },
  6: { bg: '#2A4530', fg: '#F5F0E2', accent: '#E8B82C', word: 'CHANGING',  shape: 'arc'    },
  5: { bg: '#0D1B2A', fg: '#E8B82C', accent: '#B83A2A', word: 'IDENTITY',  shape: 'circle' },
  4: { bg: '#FAF6EA', fg: '#1E3D7A', accent: '#C9963F', word: 'PATIENCE',  shape: 'arc'    },
  3: { bg: '#1A1614', fg: '#B83A2A', accent: '#E8B82C', word: 'PRESSURE',  shape: 'lines'  },
  2: { bg: '#E5DCC3', fg: '#2A4530', accent: '#B83A2A', word: 'SECTOR',    shape: 'split'  },
  1: { bg: '#1E3D7A', fg: '#FAF6EA', accent: '#E8B82C', word: 'ORIGINS',   shape: 'sun'    },
};

// Accepts either a post object or a bare epN (backward compatible).
// Any post with epId === null OR pinned === true gets the "EDITORIAL" label
// regardless of its epN, so we can have multiple editorials with distinct cover
// themes (e.g. epN 0 for the original NOTES editorial, epN 90 for the PAUSE one,
// kept out of the 1-9 episode range so real episode covers never collide).
function blogCoverSVG(post) {
  // A post with a real cover image (kind: 'reflection') uses it as the <img> src directly.
  if (post && typeof post === 'object' && post.cover) return escAttr(post.cover);
  const epN = (post && typeof post === 'object') ? post.epN : post;
  const isEditorial = (post && typeof post === 'object')
    && (post.pinned === true || post.epId === null);
  const n = Number.isFinite(Number(epN)) ? Number(epN) : 1;
  const t = BLOG_COVER_THEMES[n] || BLOG_COVER_THEMES[1];
  const W = 800, H = 500;
  const labelText = isEditorial || n === 0
    ? 'EDITORIAL  ·  THE SECTOR DEBRIEF'
    : `EPISODE ${String(n).padStart(2,'0')}  ·  THE SECTOR DEBRIEF`;
  let motif = '';
  if (t.shape === 'circle') {
    motif = `
      <circle cx="640" cy="160" r="120" fill="${t.accent}" opacity="0.85"/>
      <circle cx="540" cy="370" r="70"  fill="${t.fg}" opacity="0.9"/>
      <path d="M60 420 Q200 360 360 420 T700 420" stroke="${t.fg}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.6"/>
    `;
  } else if (t.shape === 'arc') {
    motif = `
      <path d="M40 380 Q200 100 400 250 T780 200" stroke="${t.fg}" stroke-width="22" fill="none" stroke-linecap="round" opacity="0.85"/>
      <path d="M60 180 Q260 120 460 260" stroke="${t.accent}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.7"/>
      <circle cx="700" cy="380" r="40" fill="${t.accent}" opacity="0.9"/>
    `;
  } else if (t.shape === 'lines') {
    motif = `
      <path d="M40 110 L760 110" stroke="${t.fg}" stroke-width="9" stroke-linecap="round" opacity="0.7"/>
      <path d="M40 200 L600 200" stroke="${t.accent}" stroke-width="14" stroke-linecap="round" opacity="0.85"/>
      <path d="M180 290 L760 290" stroke="${t.fg}" stroke-width="11" stroke-linecap="round" opacity="0.6"/>
      <path d="M40 380 L420 380" stroke="${t.accent}" stroke-width="9" stroke-linecap="round" opacity="0.7"/>
    `;
  } else if (t.shape === 'split') {
    motif = `
      <rect x="0" y="0" width="400" height="${H}" fill="${t.fg}" opacity="0.18"/>
      <rect x="500" y="0" width="60" height="${H}" fill="${t.accent}" opacity="0.7"/>
      <circle cx="700" cy="250" r="100" fill="${t.fg}" opacity="0.65"/>
      <path d="M40 440 Q300 380 600 440" stroke="${t.accent}" stroke-width="11" fill="none" stroke-linecap="round"/>
    `;
  } else if (t.shape === 'sun') {
    motif = `
      <circle cx="600" cy="200" r="140" fill="${t.accent}" opacity="0.9"/>
      <path d="M40 380 Q200 260 400 380 T780 360" stroke="${t.fg}" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.55"/>
      <path d="M40 250 Q160 220 280 260" stroke="${t.fg}" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.7"/>
    `;
  } else if (t.shape === 'editorial') {
    motif = `
      <circle cx="160" cy="160" r="14" fill="#4285F4"/>
      <circle cx="200" cy="160" r="14" fill="#EA4335"/>
      <circle cx="240" cy="160" r="14" fill="#FBBC05"/>
      <circle cx="280" cy="160" r="14" fill="#34A853"/>
      <path d="M40 230 L760 230" stroke="${t.fg}" stroke-width="3" stroke-linecap="round" opacity="0.18"/>
      <path d="M40 260 L520 260" stroke="${t.fg}" stroke-width="3" stroke-linecap="round" opacity="0.18"/>
      <path d="M40 290 L640 290" stroke="${t.fg}" stroke-width="3" stroke-linecap="round" opacity="0.18"/>
      <rect x="40" y="115" width="80" height="6" rx="3" fill="${t.accent}"/>
    `;
  }
  const labelColor  = t.fg;
  const wordSize    = Math.max(60, 100 - t.word.length * 4);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='xMidYMid slice'>
    <rect width='${W}' height='${H}' fill='${t.bg}'/>
    ${motif}
    <text x='40' y='${H - 60}' font-family='Fraunces, Playfair Display, serif' font-weight='700' font-size='${wordSize}' fill='${labelColor}' letter-spacing='-2'>${t.word}</text>
    <text x='42' y='${H - 25}' font-family='Inter, sans-serif' font-size='12' font-weight='600' letter-spacing='3' fill='${labelColor}' opacity='0.7'>${labelText}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// ─── PAUSE & REFLECT (Blog page hero) ───
function renderPauseHero() {
  const root = document.getElementById('pause-hero');
  if (!root || root.dataset.pauseBound) return;
  root.dataset.pauseBound = '1';
  const qEl   = document.getElementById('pause-hero-q');
  const srcEl = document.getElementById('pause-hero-source');
  const nextBtn = document.getElementById('pause-hero-next');
  const readBtn = document.getElementById('pause-hero-read');
  const copyBtn = document.getElementById('pause-hero-copy');

  const pool = BLOG_POSTS.flatMap(p =>
    (p.reflections || []).map(q => ({ q, post: p }))
  );
  if (!pool.length) return;

  let idx = Math.floor(Math.random() * pool.length);
  let timer = null;
  let inFlight = false;

  function paint() {
    const item = pool[idx];
    qEl.textContent = item.q;
    // Editorial attribution uses the part of the title BEFORE the colon
    // ("Notes from the Editing Room" / "Notes on the Pause Button") so the
    // source line stays compact. The "→" button still navigates by slug,
    // so the full title surfaces on the essay page.
    const titleShort = (item.post.title || '').split(':')[0].trim();
    const label = item.post.pinned
      ? `From: ${titleShort}`
      : `From: Episode ${item.post.epN} · ${item.post.title}`;
    srcEl.textContent = label;
    root.dataset.activeSlug = item.post.slug;
  }

  function show(nextIdx) {
    if (inFlight) return;
    inFlight = true;
    idx = ((nextIdx % pool.length) + pool.length) % pool.length;
    qEl.classList.add('pause-out');
    srcEl.classList.add('pause-out');
    setTimeout(() => {
      paint();
      qEl.classList.remove('pause-out');
      srcEl.classList.remove('pause-out');
      qEl.classList.add('pause-in');
      srcEl.classList.add('pause-in');
      setTimeout(() => {
        qEl.classList.remove('pause-in');
        srcEl.classList.remove('pause-in');
        inFlight = false;
      }, 480);
    }, 240);
  }

  function startTimer() {
    stopTimer();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.hidden) return;
    timer = setInterval(() => show(idx + 1), 8500);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  document.addEventListener('visibilitychange', () => {
    document.hidden ? stopTimer() : startTimer();
  });

  nextBtn?.addEventListener('click', () => {
    qEl.setAttribute('aria-live', 'polite');
    show(idx + 1);
    setTimeout(() => qEl.setAttribute('aria-live', 'off'), 1200);
    startTimer();
  });
  readBtn?.addEventListener('click', () => {
    const slug = root.dataset.activeSlug;
    if (slug) openBlog(slug);
  });
  copyBtn?.addEventListener('click', async () => {
    const text = pool[idx].q;
    const ok = await safeCopy(`"${text}" · The Sector Debrief`);
    const original = copyBtn.dataset.orig || (copyBtn.dataset.orig = copyBtn.innerHTML);
    if (ok) {
      const r = copyBtn.getBoundingClientRect();
      if (window.sparkBurst) window.sparkBurst(r.left + r.width/2, r.top + r.height/2);
      copyBtn.innerHTML = '<span aria-hidden="true">✓</span>';
    } else {
      copyBtn.innerHTML = '<span aria-hidden="true">!</span>';
      copyBtn.title = 'Copy not available in this browser';
    }
    setTimeout(() => { copyBtn.innerHTML = original; }, 1100);
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? startTimer() : stopTimer());
  }, { threshold: 0.4 });
  obs.observe(root);

  root.addEventListener('mouseenter', stopTimer);
  root.addEventListener('mouseleave', startTimer);

  paint();
}

// ─── BLOG ───
function renderBlog() {
  const grid = $('#blog-grid');
  if (!grid) return;
  grid.innerHTML = BLOG_POSTS.map(post => {
    const cover = blogCoverSVG(post);
    const tag = post.kind === 'reflection'
      ? `<span class="blog-tag blog-tag-pinned">Reflections</span>`
      : post.pinned
      ? `<span class="blog-tag blog-tag-pinned">★ Editorial</span>`
      : `<span>Episode ${post.epN}</span>`;
    return `
      <article class="blog-card${post.pinned ? ' is-pinned' : ''}" data-slug="${escAttr(post.slug)}">
        <div class="blog-card-img" style="background:#000;" role="button" tabindex="0" aria-label="Read the essay: ${escAttr(post.title)}">
          <img src="${cover}" alt="${escAttr(post.title)}"/>
        </div>
        <div class="blog-card-body">
          <div class="blog-card-meta">
            ${tag}
            <span>·</span>
            <span>${escAttr(post.readTime)} read</span>
          </div>
          <h3 class="blog-card-title"><a class="plain-link" href="/blog/${post.slug}/" tabindex="-1">${escAttr(post.title)}</a></h3>
          <p class="blog-card-excerpt">${escAttr(post.excerpt)}</p>
          <div class="blog-card-foot">
            <span class="blog-read">Read essay →</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
  // Bind-once delegation pattern (matches bindEpCards). renderBlog() only runs
  // at init today, but if a future filter / re-render calls it again, we'd
  // otherwise stack click handlers and open the modal twice per click.
  if (!grid.dataset.blogDelegated) {
    grid.dataset.blogDelegated = '1';
    grid.addEventListener('click', e => {
      const card = e.target.closest('.blog-card');
      if (!card || !grid.contains(card) || wantsOwnTab(e) || !getSelection().isCollapsed) return;
      e.preventDefault();
      openBlog(card.dataset.slug);
    });
    // the cover carries role=button and a tab stop, so Enter and Space open the essay as a click does
    grid.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const trigger = e.target.closest('.blog-card-img');
      if (!trigger || !grid.contains(trigger)) return;
      const card = trigger.closest('.blog-card');
      if (!card) return;
      e.preventDefault();
      openBlog(card.dataset.slug);
    });
  }
}

// ─── QUOTES ───
function renderQuotes() {
  const track = $('#quotes-track');
  // after the keyboard has walked through the moving quotes, their heading comes back into view
  track?.parentElement.addEventListener('focusout', e => { if (!track.contains(e.relatedTarget)) track.parentElement.scrollLeft = 0; });
  if (track) {
    const originals = QUOTES.map(q => quoteCard(q, false)).join('');
    const clones    = QUOTES.map(q => quoteCard(q, true)).join('');
    track.innerHTML = originals + clones;
    bindQuoteShare(track);
  }
  const grid = $('#quotes-grid');
  if (grid) {
    grid.innerHTML = QUOTES.map(q => quoteCard(q, false)).join('');
    bindQuoteShare(grid);
  }
}
function quoteCard(q, isClone = false) {
  const hidden = isClone ? ' aria-hidden="true"' : '';
  const tab    = isClone ? ' tabindex="-1"' : '';
  return `
    <div class="quote-card ${q.color}"${hidden}>
      <div class="quote-mark-big">"</div>
      <p class="quote-text">${escAttr(q.text)}</p>
      <div class="quote-source">${escAttr(q.source)}</div>
      <div class="quote-share">
        <button${tab} type="button" data-net="x"    data-text="${encodeURIComponent(q.text)}"           aria-label="Share quote on X"        title="Share on X"><span aria-hidden="true">𝕏</span></button>
        <button${tab} type="button" data-net="li"   data-text="${encodeURIComponent(q.text)}"           aria-label="Share quote on LinkedIn" title="LinkedIn"><span aria-hidden="true">in</span></button>
        <button${tab} type="button" data-net="copy" data-text="${escAttr(q.text)}" aria-label="Copy quote to clipboard"  title="Copy"><span aria-hidden="true">⧉</span></button>
      </div>
    </div>
  `;
}
function bindQuoteShare(scope) {
  $$('.quote-share button', scope).forEach(b => {
    b.addEventListener('click', async e => {
      e.stopPropagation();
      const text = b.dataset.text;
      const url  = encodeURIComponent('https://thesectordebrief.com');
      const n = b.dataset.net;
      const r = b.getBoundingClientRect();
      if (n === 'copy') {
        // dataset.text for copy button is plain text (HTML-entity-decoded by browser).
        const ok = await safeCopy(b.dataset.text);
        if (ok) {
          if (window.sparkBurst) window.sparkBurst(r.left + r.width/2, r.top + r.height/2);
          flash(b, '✓');
        } else {
          flash(b, '!');
          b.title = 'Copy not available';
        }
        return;
      }
      if (window.sparkBurst) window.sparkBurst(r.left + r.width/2, r.top + r.height/2);
      // Build the web-intent URL up front so we can fall back to it from any share failure.
      const decoded = decodeURIComponent(text);
      let target = '';
      if (n === 'x')  target = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
      if (n === 'li') target = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
      // On mobile devices that support the native share sheet, prefer it.
      // Fall through to the web intent if anything other than user-dismiss happens.
      const isCoarse = matchMedia('(hover: none) and (pointer: coarse)').matches;
      if (isCoarse && navigator.share) {
        try {
          await navigator.share({
            title: 'The Sector Debrief',
            text: `"${decoded}" · The Sector Debrief`,
            url: 'https://thesectordebrief.com'
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;  // user dismissed the sheet
          // fall through to web intent
        }
      }
      window.open(target, '_blank', 'noopener,noreferrer,width=600,height=500');
    });
  });
}
function flash(el, text) {
  const original = el.dataset.orig || (el.dataset.orig = el.innerHTML);
  // textContent, not innerHTML: callers only pass glyph literals today, but
  // this keeps the helper safe if any future caller passes dynamic text.
  el.textContent = text;
  setTimeout(() => { el.innerHTML = original; }, 1100);
}

// ─── ABOUT ───
function renderAbout() {
  const grid = $('#hosts-grid');
  if (!grid) return;
  grid.innerHTML = HOSTS.map(h => `
    <article class="host" id="${escAttr(h.slug)}" data-accent="${escAttr(h.accent)}"${h.live ? ` data-live="${escAttr(h.live)}"` : ''}>
      <div class="host-avatar host-avatar-photo">
        <img src="${escAttr(h.live ? `assets/living/people/${h.slug}.jpg?v=1` : h.photo)}" alt="${escAttr(h.name)}" width="${h.live ? 480 : h.photoW || 600}" height="${h.live ? 480 : h.photoH || 600}" decoding="async"/>
      </div>
      <h3 class="host-name">${escAttr(h.name)}</h3>
      <div class="host-role">${escAttr(h.role)}</div>
      <p class="host-bio">${escAttr(h.bio)}</p>
      <a class="host-linkedin" href="${escAttr(safeUrl(h.linkedin))}" target="_blank" rel="noopener noreferrer">
        <span class="li-mark">in</span>
        <span>Connect on LinkedIn</span>
        <span class="li-arrow">→</span>
      </a>
    </article>
  `).join('');

  // Guests reuse the host card markup exactly, so they inherit every host style. They sit in their
  // own grid because .host:nth-child(1..3) drives the accent bar, the avatar colour and a
  // per-photo object-position; running guests on from the hosts in one grid would push them past
  // those rules entirely.
  const gGrid = $('#guests-grid');
  if (gGrid && typeof GUESTS !== 'undefined') {
    gGrid.innerHTML = GUESTS.map(g => `
    <article class="host guest" id="${escAttr(g.slug)}"${g.live ? ` data-live="${escAttr(g.live)}"` : ''}>
      <div class="host-avatar host-avatar-photo">
        <img src="${escAttr(g.live ? `assets/living/people/${g.slug}.jpg?v=1` : g.photo)}" alt="${escAttr(g.name)}" width="${g.live ? 480 : g.photoW || 440}" height="${g.live ? 480 : g.photoH || 440}" decoding="async" loading="lazy"/>
      </div>
      <h3 class="host-name">${escAttr(g.name)}</h3>
      <div class="host-role">${escAttr(g.role)}</div>
      <p class="host-bio">${escAttr(g.bio)}</p>
      <a class="guest-ep" href="/episodes/${escAttr(g.epSlug)}/">Episode ${escAttr(String(g.epN))} &rarr;</a>
      ${g.linkedin ? `<a class="host-linkedin" href="${escAttr(safeUrl(g.linkedin))}" target="_blank" rel="noopener noreferrer">
        <span class="li-mark">in</span>
        <span>Connect on LinkedIn</span>
        <span class="li-arrow">→</span>
      </a>` : ''}
      ${g.website ? `<a class="host-linkedin" href="${escAttr(safeUrl(g.website))}" target="_blank" rel="noopener noreferrer">
        <span>Visit the website</span>
        <span class="li-arrow">→</span>
      </a>` : ''}
    </article>
  `).join('');
  }
}

// Host anchor: when the URL hash matches a host slug (e.g. #ali-al-mokdad),
// switch to the About page and smoothly scroll to that host card. Briefly
// highlight the card so the visitor knows where they landed. Used by the
// hash-route handler and the initial-load logic.
function openHostAnchor(slug, opts) {
  opts = opts || {};
  if (state.page !== 'about') {
    // fromHashChange:true preserves the host slug in the URL (otherwise
    // _doNavigate would rewrite the hash to #about). Also pass through
    // preserveScroll so back/forward (popstate) doesn't jolt the scroll
    // to 0 just before our smooth scrollIntoView fires.
    _doNavigate('about', { fromHashChange: true, preserveScroll: !!opts.preserveScroll });
  }
  setTimeout(() => {
    const el = document.getElementById(slug);
    if (!el) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    el.classList.add('host-anchor-highlight');
    setTimeout(() => el.classList.remove('host-anchor-highlight'), 2400);
  }, opts.coldLoad ? 600 : 120);
}

// ─── AN OPEN WINDOW HAS ITS OWN ADDRESS ───
// #episodes/<slug> or #blog/<slug>. Back closes the window and stays on the page, and a copied or
// refreshed address opens the same episode or essay again.
let leavingWindow = false;   // our own history.back() is on its way
let reopening = false;       // the history step is there already: do not add another
let placeUnder = 0;          // where the page stood when the window over it closed
// Safari answers a step back to #ali-al-mokdad by scrolling to that card: put the page back where it was
function holdPlace() {
  const at = history.state?.k, page = state.page, y = placeUnder;
  const keep = () => { if (history.state?.k === at && state.page === page && !$$('.modal-backdrop.active').length) window.scrollTo({ top: y, behavior: 'instant' }); };
  requestAnimationFrame(keep);
  setTimeout(keep, 50);
}
let nextWindow = null;       // asked for while the last one is still closing
function afterClosing(open) {
  if (!leavingWindow) return false;
  nextWindow = open;
  setTimeout(runNextWindow, 700);   // if the browser never answers
  return true;
}
function runNextWindow() {
  leavingWindow = false;
  const f = nextWindow; nextWindow = null;
  if (f) f();
}
function parseWindow(raw) {
  const m = /^(episodes|blog)\/([a-z0-9-]+)$/.exec(raw || '');
  if (!m) return null;
  const list = m[1] === 'blog' ? BLOG_POSTS : EPISODES;
  return list.some(x => x.slug === m[2]) ? { page: m[1], slug: m[2] } : null;
}
function markWindow(page, slug) {
  if (reopening) return;
  step(history.state?.win ? 'replaceState' : 'pushState', { page: state.page, win: page + '/' + slug }, '#' + page + '/' + slug);
}
// Came straight to the window from a link: it has no step of its own under it. Closing it turns the address into
// the page's, and Back returns to where the visitor came from.
function markDirect(w) {
  if (!history.state?.win) step('replaceState', { page: w.page, win: w.page + '/' + w.slug, direct: true }, '#' + w.page + '/' + w.slug);
}
function openWindow(w) {
  reopening = true;
  try { w.page === 'blog' ? openBlog(w.slug) : openEpisode(EPISODES.find(e => e.slug === w.slug)); }
  finally { reopening = false; }
}

// ─── WHERE THE VISITOR STOPPED WATCHING ───
// The player tells us its time while it runs, so the bar at the bottom can continue from there.
const watched = {};
let playerNow = -1;
addEventListener('message', e => {
  if (e.origin !== 'https://www.youtube.com' || typeof e.data !== 'string') return;
  const f = $('#modal-episode iframe');
  if (!f || e.source !== f.contentWindow) return;
  try {
    const i = JSON.parse(e.data).info;
    if (!i) return;
    if (typeof i.playerState === 'number') playerNow = i.playerState;
    if (playerNow === 0) delete watched[f.dataset.ep];                       // seen to the end
    else if (i.currentTime > 5) watched[f.dataset.ep] = Math.floor(i.currentTime);
    else if (i.currentTime > 0 && (playerNow === 1 || playerNow === 2)) delete watched[f.dataset.ep];   // went back to the start
  } catch (_) {}
});
const askPlayer = (f, msg) => { try { f.contentWindow.postMessage(JSON.stringify(msg), 'https://www.youtube.com'); } catch (_) {} };

// ─── EPISODE MODAL ───
function openEpisode(ep, play) {
  if (afterClosing(() => openEpisode(ep, play))) return;
  markWindow('episodes', ep.slug);
  const m = $('#modal-episode');
  // The modal carries the `hidden` attribute by default for a11y (keeps it
  // out of the SR tree until populated). Remove it now that we're injecting
  // content; without this the .modal-backdrop.active CSS can't override the
  // display:none !important that browsers apply to [hidden].
  m.removeAttribute('hidden');
  m.innerHTML = `
    <button class="modal-close" type="button" aria-label="Close" onclick="closeModal()">×</button>
    <div class="modal-video">
      <iframe data-ep="${ep.id}" src="https://www.youtube.com/embed/${ep.id}?rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${watched[ep.id] ? '&start=' + watched[ep.id] : ''}${play ? '&autoplay=1' : ''}" title="Episode ${ep.n}: ${escAttr(ep.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="modal-body">
      <div class="modal-meta">
        <span>Episode ${ep.n}</span>
        <span>·</span>
        <span>${fmtDate(ep.date)}</span>
        ${ep.duration ? `<span>·</span><span>${escAttr(ep.duration)}</span>` : ''}
        ${ep.guest ? `<span>· w/ ${escAttr(ep.guest)}</span>` : ''}
      </div>
      <h2 class="modal-title" id="modal-episode-title">${escAttr(ep.title)}</h2>
      <div class="modal-actions">
        <a class="ep-link primary" href="/episodes/${escAttr(ep.slug)}/#transcript">Episode Transcript</a>
        <a class="ep-link" href="https://www.youtube.com/watch?v=${ep.id}" target="_blank" rel="noopener noreferrer">▶ Open in YouTube</a>
        <a class="ep-link" href="${episodeOn(ep).spotify}" target="_blank" rel="noopener noreferrer">🎵 Spotify</a>
        <a class="ep-link" href="${episodeOn(ep).apple}" target="_blank" rel="noopener noreferrer">🎧 Apple Podcasts</a>
      </div>
      <p class="modal-desc">${escAttr(ep.description)}</p>
    </div>
  `;
  const player = m.querySelector('iframe');
  playerNow = -1;
  player.addEventListener('load', () => askPlayer(player, { event: 'listening', id: ep.id, channel: 'widget' }));
  // one sound at a time: opening it somewhere else pauses it here
  m.querySelector('.modal-actions').addEventListener('click', e => { if (e.target.closest('a')) askPlayer(player, { event: 'command', func: 'pauseVideo', args: [] }); });
  // De-mark any existing top modal, then mark this one as topmost
  $$('.modal-backdrop.active').forEach(b => b.classList.remove('is-top'));
  const backdrop = $('#modal-backdrop');
  backdrop.classList.add('active', 'is-top');
  lockBodyScroll();
  // Only capture the trigger if no modal is already open — nested modals must NOT
  // overwrite the outer modal's trigger, or focus restoration ends up on a
  // detached node (the inner modal's button) when both close.
  rememberTrigger();
  setTimeout(() => $('#modal-episode .modal-close')?.focus(), 50);
  attachTrap(m);
  showMini(ep);
}

// ─── BLOG MODAL ───
function openBlog(slug) {
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post || afterClosing(() => openBlog(slug))) return;
  markWindow('blog', slug);
  const ep = post.epId ? EPISODES.find(e => e.id === post.epId) : null;
  const m = $('#modal-blog');
  // See openEpisode comment; modal needs `hidden` removed when populating.
  m.removeAttribute('hidden');
  const cover = blogCoverSVG(post);
  const metaTag = post.kind === 'reflection'
    ? `<span style="color:var(--crimson);font-weight:700">REFLECTIONS</span>`
    : post.pinned
    ? `<span style="color:var(--crimson);font-weight:700">★ EDITORIAL</span>`
    : `<span>Episode ${post.epN}</span>`;
  const postDate = ep ? ep.date : post.date;
  const dateLine = postDate ? `<span>·</span><span>${fmtDate(postDate)}</span>` : '';
  const byline = post.kind === 'reflection' && post.author
    ? `<div class="blog-byline">Reflections by <a href="${escAttr(safeUrl(post.authorUrl || '#'))}" target="_blank" rel="noopener noreferrer">${escAttr(post.author)}</a></div>`
    : '';
  const caption = post.coverCaption ? `<p class="blog-cover-caption">${escAttr(post.coverCaption)}</p>` : '';
  const reflections = post.reflections || [];
  const initialIdx = reflections.length ? Math.floor(Math.random() * reflections.length) : 0;
  const pauseSection = reflections.length ? `
    <section class="pause" data-pause-slug="${post.slug}" data-pause-idx="${initialIdx}" aria-labelledby="pause-h-${post.slug}">
      <div class="pause-eyebrow">
        <span class="pause-pulse" aria-hidden="true"></span>
        <h3 id="pause-h-${post.slug}">Pause &amp; reflect</h3>
      </div>
      <div class="pause-card">
        <div class="pause-mark" aria-hidden="true">"</div>
        <p class="pause-question" id="pause-q-${post.slug}" aria-live="polite" aria-atomic="true">${escAttr(reflections[initialIdx])}</p>
        <div class="pause-actions">
          <button class="pause-btn pause-next" type="button" data-action="next" aria-label="Show another question">
            <span class="pause-icon" aria-hidden="true">↻</span>
            <span>Ask me another</span>
          </button>
          <button class="pause-btn pause-share" type="button" data-action="share-x"  aria-label="Share on X / Twitter"><span aria-hidden="true">𝕏</span></button>
          <button class="pause-btn pause-share" type="button" data-action="share-li" aria-label="Share on LinkedIn"><span aria-hidden="true">in</span></button>
          <button class="pause-btn pause-share" type="button" data-action="copy"     aria-label="Copy question"><span aria-hidden="true">⧉</span></button>
        </div>
        <div class="pause-foot">A reflection prompt drawn from this essay. Take it slow.</div>
      </div>
    </section>
  ` : '';
  const footer = ep ? `
      <div style="margin-top: 40px; padding-top: 28px; border-top: 2px solid var(--ink); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
        <div style="font-size: 13px; color: var(--ink-mute); letter-spacing: 0.5px;">Listen to the full episode &rarr;</div>
        <a class="ep-link primary" href="https://www.youtube.com/watch?v=${post.epId}" target="_blank" rel="noopener noreferrer">▶ Watch Episode ${post.epN}</a>
      </div>` : `
      <div style="margin-top: 40px; padding-top: 28px; border-top: 2px solid var(--ink); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
        <div style="font-size: 13px; color: var(--ink-mute); letter-spacing: 0.5px;">Subscribe and join the conversation &rarr;</div>
        <a class="ep-link primary" href="https://www.youtube.com/channel/UCUrZ0l2uqp2zgJ5WrjcRXDg?sub_confirmation=1" target="_blank" rel="noopener noreferrer">▶ Subscribe on YouTube</a>
      </div>`;
  m.innerHTML = `
    <button class="modal-close" type="button" aria-label="Close" onclick="closeModal()">×</button>
    <div class="blog-hero" style="background:#000;">
      <img src="${cover}" alt="${escAttr(post.title)}"/>
    </div>
    ${caption}
    <div class="blog-modal-body">
      <div class="blog-card-meta">
        ${metaTag}
        <span>·</span>
        <span>${escAttr(post.readTime)} read</span>
        ${dateLine}
      </div>
      <h2 id="modal-blog-title" class="blog-modal-h1">${escAttr(post.title)}</h2>
      ${byline}
      ${post.body}
      ${pauseSection}
      ${footer}
    </div>
  `;
  $$('.modal-backdrop.active').forEach(b => b.classList.remove('is-top'));
  const blogBack = $('#modal-blog-backdrop');
  blogBack.classList.add('active', 'is-top');
  lockBodyScroll();
  rememberTrigger();
  setTimeout(() => $('#modal-blog .modal-close')?.focus(), 50);
  attachTrap(m);
  bindPause(m, post);
}

// ─── PAUSE + REFLECT (per-blog) ───
function bindPause(scope, post) {
  const root = scope.querySelector('.pause');
  if (!root) return;
  const qEl = root.querySelector('.pause-question');
  const list = post.reflections;
  let idx = parseInt(root.dataset.pauseIdx, 10) || 0;

  let inFlight = false;
  function show(nextIdx) {
    if (inFlight) return;
    inFlight = true;
    idx = ((nextIdx % list.length) + list.length) % list.length;
    root.dataset.pauseIdx = idx;
    qEl.classList.add('pause-out');
    setTimeout(() => {
      qEl.textContent = list[idx];
      qEl.classList.remove('pause-out');
      qEl.classList.add('pause-in');
      setTimeout(() => {
        qEl.classList.remove('pause-in');
        inFlight = false;
      }, 500);
    }, 220);
  }

  root.querySelectorAll('.pause-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const action = btn.dataset.action;
      if (action === 'next') {
        show(idx + 1);
      } else {
        const text = list[idx];
        const url = encodeURIComponent('https://thesectordebrief.com/blog/' + post.slug + '/');
        const t   = encodeURIComponent(`"${text}"\n\n· The Sector Debrief`);
        const r   = btn.getBoundingClientRect();
        if (window.sparkBurst) window.sparkBurst(r.left + r.width/2, r.top + r.height/2);
        if (action === 'share-x')  window.open(`https://twitter.com/intent/tweet?text=${t}&url=${url}`, '_blank', 'noopener,noreferrer,width=600,height=500');
        if (action === 'share-li') window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer,width=600,height=500');
        if (action === 'copy') {
          const original = btn.dataset.orig || (btn.dataset.orig = btn.innerHTML);
          safeCopy(`"${text}" · The Sector Debrief`).then(ok => {
            btn.innerHTML = ok ? '✓' : '!';
            if (!ok) btn.title = 'Copy not available';
            setTimeout(() => { btn.innerHTML = original; }, 1100);
          });
        }
      }
    });
  });
}

// Close only the topmost open modal; only release scroll-lock when none remain.
// Remove iframes outright (rather than setting src=blank) · Firefox sometimes
// keeps audio playing on src swap. Removal guarantees teardown.
window.closeModal = function(quiet) {   // quiet: the history is already being taken care of
  const open = $$('.modal-backdrop.active');
  if (!open.length) return;
  const top = open[open.length - 1];
  // Tear down the Tab-trap on the inner .modal so we don't leak keydown listeners
  // across repeated open/close cycles.
  top.querySelectorAll('.modal').forEach(m => {
    if (m._trapCleanup) { m._trapCleanup(); m._trapCleanup = null; }
  });
  top.classList.remove('active', 'is-top');
  top.querySelectorAll('iframe').forEach(f => f.remove());
  // Restore `hidden` on the inner modal so it leaves the a11y tree until next open.
  top.querySelectorAll('.modal').forEach(m => m.setAttribute('hidden', ''));
  if (!$$('.modal-backdrop.active').length) {
    document.body.classList.remove('scroll-lock');
    // Release iOS scroll-lock and restore scroll position
    const lockedY = parseInt(document.body.dataset.scrollLockY || '0', 10);
    if (document.body.dataset.scrollLockY) {
      document.body.style.top = '';
      document.body.style.position = '';
      document.body.style.width = '';
      delete document.body.dataset.scrollLockY;
      placeUnder = lockedY;
      window.scrollTo({ top: lockedY, behavior: 'instant' });   // the page glides by default: from the top, down to here, every time
    }
    if (state.lastTrigger && typeof state.lastTrigger.focus === 'function') {
      try { state.lastTrigger.focus({ preventScroll: true }); } catch (_) {}
      state.lastTrigger = null;
    }
    if (quiet !== true && history.state?.win) {
      if (history.state.direct) step('replaceState', { page: state.page }, '#' + state.page);
      else { leavingWindow = true; history.back(); }
    }
  } else {
    // Re-mark the new top modal so it sits above the one below
    const stillOpen = $$('.modal-backdrop.active');
    stillOpen[stillOpen.length - 1].classList.add('is-top');
  }
};

// Lock scroll on iOS (which ignores body { overflow: hidden }) by pinning the body.
let windowSince = 0;         // when the last window opened
function lockBodyScroll() {
  windowSince = performance.now();
  if (document.body.classList.contains('scroll-lock')) return;
  const y = window.scrollY || window.pageYOffset || 0;
  document.body.dataset.scrollLockY = String(y);
  document.body.style.top = `-${y}px`;
  document.body.style.position = 'fixed';
  document.body.style.width = '100%';
  document.body.classList.add('scroll-lock');
}

// Capture the element that opened the modal — but only if we don't already have one
// tracked. Nested modal-opens must NOT clobber the outermost trigger, or restoration
// focuses a now-detached element when both close.
function rememberTrigger() {
  if (state.lastTrigger && document.body.contains(state.lastTrigger)) return;
  const active = document.activeElement;
  if (!active || active === document.body) { state.lastTrigger = null; return; }
  // Skip if the currently-focused element is itself inside an open modal (we want
  // to track the page-level trigger, not an inner modal button).
  if (active.closest && active.closest('.modal-backdrop.active')) return;
  state.lastTrigger = active;
}

// Attach a Tab-trap to the modal. Stores the cleanup on the modal node so closeModal
// can remove the listener and prevent leaks across repeated open/close cycles.
function attachTrap(modal) {
  if (!modal) return;
  // Detach a previous trap on this same modal element if one is still attached.
  if (modal._trapCleanup) { modal._trapCleanup(); modal._trapCleanup = null; }
  const sel = 'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';
  function onKey(e) {
    if (e.key !== 'Tab') return;
    const nodes = [...modal.querySelectorAll(sel)].filter(el => el.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last  = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }
  modal.addEventListener('keydown', onKey);
  modal._trapCleanup = () => modal.removeEventListener('keydown', onKey);
}

// ─── MINI PLAYER ───
function showMini(ep) {
  const mp = $('#mini-player');
  $('#mini-title').textContent = ep.title;
  $('#mini-sub').textContent   = `Episode ${ep.n} · The Sector Debrief`;
  const miniImg = $('#mini-thumb-img');
  miniImg.src = `https://i.ytimg.com/vi/${ep.id}/hqdefault.jpg`;
  miniImg.alt = `Episode ${ep.n} thumbnail: ${ep.title}`;
  miniImg.removeAttribute('aria-hidden');
  mp.classList.add('active');
  mp.removeAttribute('inert');
  state.player = { active: true, ep };
}
function bindMini() {
  const mp = $('#mini-player');
  if (!mp || mp.dataset.bound) return;
  mp.dataset.bound = '1';
  $('#mini-close')?.addEventListener('click', () => {
    mp.classList.remove('active');
    mp.setAttribute('inert', '');
    state.player = { active: false, ep: null };
  });
  $('#mini-toggle')?.addEventListener('click', () => {
    if (state.player.ep) openEpisode(state.player.ep, true);
  });
  // EPISODES is stored newest-first. Older episode = index + 1, newer = index - 1.
  const indexOfCurrent = () => EPISODES.findIndex(e => e.id === state.player.ep?.id);
  $('#mini-prev')?.addEventListener('click', () => {
    const i = indexOfCurrent();
    if (i < 0) return;
    // "Previous episode" should go to the older one (higher index in newest-first array)
    const prev = EPISODES[(i + 1) % EPISODES.length];
    showMini(prev);
  });
  $('#mini-next')?.addEventListener('click', () => {
    const i = indexOfCurrent();
    if (i < 0) return;
    // "Next episode" should go to the newer one (lower index)
    const next = EPISODES[(i - 1 + EPISODES.length) % EPISODES.length];
    showMini(next);
  });
}

// ─── CONTACT FORM ───
function bindContactForm() {
  const form = $('#contact-form');
  if (!form || form.dataset.bound) return;
  form.dataset.bound = '1';

  // Make _next dynamic so staging / preview environments don't bounce users to production.
  const nextInput = form.querySelector('input[name="_next"]');
  if (nextInput) nextInput.value = location.origin + '/?sent=1#contact';

  // Show success banner when returning from a native FormSubmit redirect (?sent=1)
  const params = new URLSearchParams(location.search);
  if (params.get('sent') === '1') {
    const success = $('#form-success');
    if (success) {
      success.style.display = 'block';
      success.classList.remove('is-error');
      success.textContent = '✓ Message sent. We\'ll get back to you within a few days.';
      setTimeout(() => { success.style.display = 'none'; }, 7000);
    }
    // Strip ?sent=1 from URL while keeping #contact route
    history.replaceState(null, '', location.origin + '/#contact');
  }

  let hideMessage = 0, sending = false;
  function say(text, isError, ms) {
    const box = $('#form-success');
    if (!box) return;
    clearTimeout(hideMessage);
    box.style.display = 'block';
    box.classList.toggle('is-error', !!isError);
    box.textContent = text;
    const seen = box.getBoundingClientRect(), low = innerHeight - ($('#mini-player.active')?.offsetHeight || 0);
    if (seen.bottom > low || seen.top < 70) box.scrollIntoView({ block: 'center' });
    hideMessage = setTimeout(() => { box.style.display = 'none'; box.classList.remove('is-error'); }, ms);
  }

  // Robot check interaction
  const robotInput = $('#not-robot');
  const robotBox   = document.querySelector('.robot-check');
  robotInput?.addEventListener('change', () => {
    robotBox?.classList.remove('robot-check-error');
    robotInput.removeAttribute('aria-invalid');
    const box = $('#form-success');
    if (box && box.classList.contains('is-error')) box.style.display = 'none';
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;

    // Honeypot: if a bot filled the hidden _honey field, silently pretend success.
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) {
      form.reset();
      say('✓ Message sent.', false, 7000);
      return;
    }

    // Native field validation. The form carries novalidate (so the no-JS POST
    // path isn't blocked), which also suppresses the browser's auto-check on
    // JS submits — fire it manually so empty required fields get the native
    // per-field bubble instead of a doomed POST and a misleading retry error.
    if (!form.reportValidity()) return;

    // Resolve these up-front so the robot-check error path can announce through
    // the same live region used for AJAX success / error.
    const btn     = form.querySelector('.form-submit');

    // Must tick the robot check first
    if (robotInput && !robotInput.checked) {
      robotBox?.classList.add('robot-check-error');
      robotInput.setAttribute('aria-invalid', 'true');
      say('✗ Please confirm you\'re not a robot before sending.', true, 5000);
      robotInput.focus();
      return;
    }
    // Clear any prior validation state once the user submits with the box ticked.
    robotInput?.removeAttribute('aria-invalid');

    const original = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    sending = true;
    const giveUp = new AbortController(), giveUpT = setTimeout(() => giveUp.abort(), 25000);

    try {
      // Submit to our own PHP receiver on alialmokdadleadership.com (cPanel
      // hosting, same Namecheap mail path as the Fluent Forms on the other
      // sites — proven reliable delivery). FormSubmit's per-origin activation
      // gymnastics were unreliable for our Gmail target; switched off.
      const fd = new FormData(form);
      const payload = {};
      for (const [k, v] of fd.entries()) payload[k] = v;
      const res = await fetch('https://alialmokdadleadership.com/sd-contact-receiver.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: giveUp.signal
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok !== true) {
        console.warn('PHP receiver returned non-success:', { status: res.status, json });
        throw new Error('PHP receiver: ' + (json.error || res.status));
      }

      say('✓ Message sent. We\'ll get back to you within a few days.', false, 7000);
      form.reset();
      if (robotInput) robotInput.checked = false;
    } catch (err) {
      console.warn('Contact form submission failed:', err);
      say('✗ Couldn\'t send the message right now. Please try again in a moment, or leave us a comment on YouTube.', true, 9000);
    } finally {
      clearTimeout(giveUpT);
      sending = false;
      btn.textContent = original;
      btn.disabled = false;
      if (document.activeElement === document.body) btn.focus({ preventScroll: true });
    }
  });
}

// The address follows the search box, so a refresh never brings back a search that was cleared.
function syncSearchAddress() {
  const u = new URL(location.href);
  if (state.search) u.searchParams.set('search', state.search); else u.searchParams.delete('search');
  if (u.href !== location.href) history.replaceState(history.state, '', u.href);
}
// the two large blocks above the box come and go with a search; the box stays where the visitor is typing (Safari does not hold it)
function holdBox(input, change) {
  const at = input ? input.getBoundingClientRect().top : 0;
  change();
  if (input) window.scrollBy({ top: input.getBoundingClientRect().top - at, behavior: 'instant' });
}
function searchFromAddress() {
  const q = new URLSearchParams(location.search).get('search') || '';
  if (state.page !== 'episodes' || q === state.search) return;
  state.search = q;
  const input = $('#search-input');
  if (input) input.value = q;
  renderEpisodes();
}
// ─── SEARCH (120ms debounce so we don't re-render on every keystroke) ───
function bindSearch() {
  const input = $('#search-input');
  if (!input || input.dataset.bound) return;
  input.dataset.bound = '1';
  input.addEventListener('input', () => {
    state.search = input.value;
    if (searchDebounce) clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => { holdBox(input, renderEpisodes); syncSearchAddress(); }, 120);
  });
}

// ─── MOBILE NAV ───
function bindMobileNav() {
  const toggle = $('#nav-toggle');
  const links  = $('.nav-links');
  if (!toggle || !links || toggle.dataset.bound) return;
  toggle.dataset.bound = '1';
  // turned sideways or made wider with the menu open: the menu is gone, so the page must scroll again
  const wide = matchMedia('(min-width: 920px)');
  const onWide = () => { if (wide.matches) closeMobileNav(); };
  wide.addEventListener ? wide.addEventListener('change', onWide) : wide.addListener(onWide);
  toggle.addEventListener('click', e => {
    const open = links.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    // Lock body scroll behind the open drawer (mirror of modal behavior)
    if (open) {
      document.body.classList.add('nav-open');
      if (e.detail === 0) links.querySelector('a')?.focus();   // opened from the keyboard: the links come before the button
    } else {
      document.body.classList.remove('nav-open');
    }
  });
  // Tap anywhere outside the drawer to close it
  document.addEventListener('click', (e) => {
    if (!links.classList.contains('mobile-open')) return;
    if (toggle.contains(e.target) || links.contains(e.target)) return;
    closeMobileNav();
  });
  // Esc closes the drawer too
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('mobile-open')) {
      closeMobileNav();
      toggle.focus();
    }
  });
}
function closeMobileNav() {
  const toggle = $('#nav-toggle');
  const links = $('.nav-links');
  const wasOpen = links?.classList.contains('mobile-open');
  links?.classList.remove('mobile-open');
  document.body.classList.remove('nav-open');
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open menu');
  // If menu was open and focus is somewhere inside it, return focus to the toggle button
  if (wasOpen && links && links.contains(document.activeElement)) {
    toggle?.focus();
  }
}

// ─── COUNTER ANIMATION ───
function animateCounters() {
  const els = $$('.stat-num');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const target = e.target;
      if (target.dataset.counted) return;
      target.dataset.counted = '1';
      const final = target.textContent.trim();
      if (reducedMotion) {
        obs.unobserve(target);
        return;
      }
      const cleaned = final.replace(/,/g, '');
      const m = cleaned.match(/(-?\d+(?:\.\d+)?)/);
      if (!m) return;
      const num = parseFloat(m[1]);
      if (isNaN(num)) return;
      const afterIdx = cleaned.indexOf(m[1]) + m[1].length;
      const suffix = cleaned.slice(afterIdx);
      const usedComma = final.includes(',');
      const decimals = (m[1].split('.')[1] || '').length;

      const formatNum = (v) => {
        const out = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString();
        if (!usedComma) return out;
        const [intPart, dec] = out.split('.');
        const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return dec ? `${withCommas}.${dec}` : withCommas;
      };

      // Animate the LAST 15% only · starting at 0 made intermediate values
      // like "8,469" briefly visible for the 76,766 total-views stat, which
      // reads as "wrong number" to a glancing visitor. Start at 85% of the
      // target so the worst-case mid-flight value is still close to truth,
      // and shorten the duration so the wrong-number window is minimised.
      const duration = 900;
      const start = performance.now();
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const v = num * (0.85 + 0.15 * easeOut(t));
        target.textContent = formatNum(v) + suffix;
        if (t < 1) requestAnimationFrame(tick);
        else target.textContent = formatNum(num) + suffix;
      }
      requestAnimationFrame(tick);
      obs.unobserve(target);
    });
  }, { threshold: 0.55 });
  els.forEach(el => obs.observe(el));
}

// ─── SEO: PodcastEpisode JSON-LD ───
// Deliberately NOT injected at runtime any more. The #ld-episodes block in
// index.html is hand-curated and is the single source of truth: it carries the
// full descriptions, the canonical /episodes/<slug>/ urls, image, duration,
// actor and keywords. An older injectEpisodeSchema() used to overwrite that
// block on every load with a thinner version (280-char descriptions, YouTube
// watch urls instead of the canonical pages, no image/duration/actor/keywords,
// plus a bare associatedMedia MediaObject that had none of the fields Google
// requires). Google can read JSON-LD injected after render, so the degraded
// version was likely what it processed. Do not reintroduce a runtime writer to
// #ld-episodes. Adding an episode therefore means hand-editing that block, which
// is already one of the seven surfaces an episode release touches. If it ever
// needs automating, do it at build time rather than in the page: note that
// scripts/build-pages.js is deliberately additive and does not write index.html
// today, so it would have to be extended for that.

// ─── ESSAY ROTOR (blog header) ───
// "Every episode becomes an essay." The closing phrase cycles through what an
// episode actually turns into here. The <em> is aria-hidden (a visually-hidden
// "an essay" carries the sentence for screen readers), no-JS keeps the static
// word, and reduced-motion users get no rotation at all.
function initEssayRotor() {
  const rotor = $('#essay-rotor');
  if (!rotor || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const word = rotor.querySelector('.rotor-word');
  if (!word) return;
  const WORDS = ['an essay', 'a thought', 'a reflection', 'a roadmap', 'an idea', 'an action'];
  const INKS  = ['var(--mustard)', 'var(--cobalt)', 'var(--crimson)', 'var(--forest)', 'var(--rust)'];
  const measure = document.createElement('span');
  measure.className = 'rotor-measure';
  measure.setAttribute('aria-hidden', 'true');
  rotor.appendChild(measure);
  let i = 0, ink = 0;
  // The width is animated via CSS transition; +1px absorbs the italic overhang
  // of Fraunces so the last glyph never clips against the following period.
  const fit = txt => {
    measure.textContent = txt;
    const w = measure.getBoundingClientRect().width;
    // While the blog page is hidden there is nothing to measure; a 0 here used to pin the rotor
    // at 1px for its first seconds on screen. Fall back to the word's own width instead.
    rotor.style.width = w ? (Math.ceil(w) + 1) + 'px' : '';
  };
  const sizeNow = () => fit(WORDS[i]);
  sizeNow();
  const para = rotor.closest('p');
  let paraW = 0;
  const holdHeight = () => {
    const w = para.clientWidth;
    if (!w) return;
    paraW = w;
    const now = rotor.style.width, tr = rotor.style.transition;
    rotor.style.transition = 'none'; para.style.minHeight = '';
    let most = 0;
    WORDS.forEach(t => { fit(t); most = Math.max(most, para.getBoundingClientRect().height); });
    para.style.minHeight = Math.ceil(most) + 'px';
    rotor.style.width = now; fit(WORDS[i]); void rotor.offsetWidth; rotor.style.transition = tr;
  };
  if (para && window.ResizeObserver) {
    new ResizeObserver(() => { if (para.clientWidth !== paraW) requestAnimationFrame(holdHeight); }).observe(para);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(holdHeight);
  }
  // Re-measure once webfonts land and whenever the fluid font-size changes.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeNow);
  let rotorResizeT;
  window.addEventListener('resize', () => {
    clearTimeout(rotorResizeT);
    rotorResizeT = setTimeout(sizeNow, 150);
  });
  setInterval(() => {
    // No churn while the tab is hidden or the blog page is off-screen.
    const pg = rotor.closest('.page');
    if (document.hidden || (pg && !pg.classList.contains('active'))) return;
    i = (i + 1) % WORDS.length;
    ink = (ink + 1) % INKS.length;
    const out = document.createElement('span');
    out.className = 'rotor-word out';
    out.textContent = word.textContent;
    rotor.appendChild(out);
    setTimeout(() => out.remove(), 450);
    word.textContent = WORDS[i];
    rotor.style.setProperty('--rotor-ink', INKS[ink]);
    word.classList.remove('in');
    rotor.classList.remove('inked');
    void rotor.offsetWidth; // reflow so both keyframes restart cleanly
    word.classList.add('in');
    rotor.classList.add('inked');
    fit(WORDS[i]);
  }, 2800);
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderEpisodes();
  renderBlog();
  renderPauseHero();
  renderQuotes();
  renderAbout();
  initEssayRotor();

  const initial = (location.hash || '#home').slice(1);
  const hostSlugs = HOSTS.map(h => h.slug);
  const how = performance.getEntriesByType('navigation')[0]?.type;
  const returning = (how === 'back_forward' || how === 'reload') && places[history.state?.k] !== undefined;
  if (hostSlugs.includes(initial) && returning) {
    _doNavigate('about', { fromHashChange: true, preserveScroll: true });   // back to where the visitor was, not to the card again
  } else if (hostSlugs.includes(initial)) {
    // Cold-load on a host anchor URL. openHostAnchor handles both the page
    // switch (with fromHashChange:true so the URL stays as #ali-al-mokdad)
    // and the scroll-to + highlight. Do NOT also call navigate('about'),
    // that path doesn't pass fromHashChange and would rewrite the hash.
    openHostAnchor(initial, { coldLoad: true });
  } else {
    const w = parseWindow(initial);
    if (w) { markDirect(w); _doNavigate(history.state.page || w.page, { fromHashChange: true }); openWindow(w); }
    else navigate(['home','episodes','audience','blog','about','contact'].includes(initial.split('/')[0]) ? initial.split('/')[0] : 'home');
  }

  // a cold load leaves history.state empty, so the first click would replace this entry and Back would leave the site
  if (!history.state || !history.state.page) step('replaceState', { page: state.page }, location.href);
  // came back from another page of the site, or refreshed: the place on this one too
  placed = true;
  if (how === 'back_forward' || how === 'reload') { backToPlace(); addEventListener('load', () => backToPlace(), { once: true }); }

  $$('[data-nav]').forEach(el => {
    el.addEventListener('click', e => {
      if (wantsOwnTab(e)) return;
      e.preventDefault();
      const byKeys = byKeyboard(el);
      audienceTarget = el.dataset.audience || null; clearTimeout(audienceSettle); audienceSettle = 0;
      navigate(el.dataset.nav);
      // the keyboard and the screen reader go to the new page too, not only the eye
      if (byKeys) document.getElementById('main-' + state.page)?.focus({ preventScroll: true });
    });
  });

  $$('.modal-backdrop').forEach(b => {
    let pressed = null;
    b.addEventListener('mousedown', e => { pressed = performance.now() - windowSince > 500 ? e.target : null; });
    b.addEventListener('click', e => { if (e.target === b && pressed === b) closeModal(); });
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Browsers fire BOTH popstate + hashchange on hash navigation.
  // We handle popstate (richer event) and skip hashchange when popstate just ran.
  let lastHashHandled = location.hash;
  function handleHashRoute(opts) {
    // Browser back/forward should also close any open modal. Otherwise a
    // visitor who opens an episode modal then hits Back keeps the modal
    // up, only the underlying page changes. Mirrors navigate()'s pattern.
    const valid = ['home','episodes','audience','blog','about','contact'];
    const hostSlugs = HOSTS.map(h => h.slug);
    let raw = (location.hash || '#home').slice(1);
    lastHashHandled = location.hash;
    const w = parseWindow(raw);
    const under = w ? (history.state?.page || w.page) : hostSlugs.includes(raw) ? 'about' : raw;
    const wasOpen = $$('.modal-backdrop.active').length > 0;
    if (leavingWindow) {   // closed with the ×, Esc or beside it: the page is already as it was
      runNextWindow();
      if (!w && under === state.page) { holdPlace(); return; }
    }
    // the window closes and the page under it stays: give the focus back to the card that opened it
    if (under !== state.page) state.lastTrigger = null;
    for (let i = 0; i < 5 && $$('.modal-backdrop.active').length; i++) closeModal(true);
    if (w) {
      const known = !!history.state?.win;
      markDirect(w);
      if (under !== state.page) _doNavigate(under, { preserveScroll: known, fromHashChange: true });
      openWindow(w);
      lastHashHandled = location.hash;
      return;
    }
    if (wasOpen && under === state.page) { holdPlace(); return; }   // Back closed the window: stay where the visitor was
    if (raw.includes('/') && valid.includes(raw.split('/')[0])) { raw = raw.split('/')[0]; step('replaceState', { page: raw }, '#' + raw); }
    if (hostSlugs.includes(raw)) {
      // Pass opts through so popstate-driven host-anchor navigations preserve
      // the browser's restored scroll position (no jolt-to-top before scroll).
      if (places[history.state?.k] !== undefined) { if (state.page !== 'about') _doNavigate('about', { fromHashChange: true, preserveScroll: true }); }
      else openHostAnchor(raw, opts);
      if (!history.state?.page) step('replaceState', { page: 'about' }, location.href);
      lastHashHandled = location.hash;
      return;
    }
    if (raw.startsWith('main-') && valid.includes(raw.slice(5))) {
      // "Skip to content" points at the active page landmark: stay on that page and focus it.
      const pg = raw.slice(5);
      step('replaceState', { page: pg }, '#' + pg);
      if (pg !== state.page) _doNavigate(pg, opts);
      document.getElementById(raw)?.focus();
      lastHashHandled = location.hash;
      return;
    }
    if (valid.includes(raw)) {
      if (raw !== state.page) _doNavigate(raw, opts);
      if (!history.state?.page) step('replaceState', { page: raw }, location.href);
    } else {
      step('replaceState', { page: 'home' }, '#home');
      if (state.page !== 'home') _doNavigate('home', opts);
    }
    lastHashHandled = location.hash;
  }
  // a step we made ourselves keeps its place on the page; a link inside the text (#audience) opens the page at its top
  addEventListener('popstate', () => { handleHashRoute({ preserveScroll: !!history.state, fromHashChange: true }); lastHashHandled = location.hash; searchFromAddress(); backToPlace(true); });

  addEventListener('hashchange', () => {
    if (lastHashHandled === location.hash) return; // already handled by popstate
    handleHashRoute({ fromHashChange: true });
  });

  // The audience dashboard is framed from its own site. It posts its content
  // height (so the frame never scrolls inside the page) and, when a map pin is
  // clicked, the position of the row to bring into view.
  const AUDIENCE_ORIGIN = 'https://alialmokdad.github.io';
  addEventListener('message', e => {
    if (e.origin !== AUDIENCE_ORIGIN || !e.data || typeof e.data !== 'object') return;
    const f = document.getElementById('audience-frame');
    if (!f || e.source !== f.contentWindow) return;
    if (e.data.type === 'sd-audience-height' && Number.isFinite(e.data.height) && e.data.height > 0 && !matchMedia('(max-width: 640px)').matches) {
      f.style.height = Math.ceil(e.data.height) + 'px';
      if (late?.at === stepNow) { scrollTo({ top: late.y, behavior: 'instant' }); setTimeout(() => { late = null; }, 1500); }
      askAudienceFrame();
    } else if (e.data.type === 'sd-audience-pos' && Number.isFinite(e.data.top) && audienceTarget && e.data.what === audienceTarget && state.page === 'audience') {
      const y = f.getBoundingClientRect().top + scrollY + e.data.top - 96;
      scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (!audienceSettle) audienceSettle = setTimeout(() => { audienceTarget = null; audienceSettle = 0; }, 1500);
    } else if (e.data.type === 'sd-audience-scroll' && Number.isFinite(e.data.top) && state.page === 'audience' && !matchMedia('(max-width: 640px)').matches) {
      late = null;   // the visitor chose a country: this is the place now
      const y = f.getBoundingClientRect().top + scrollY + e.data.top - Math.max(0, (innerHeight - (e.data.height || 40)) / 2);
      scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });
  let audienceRt;
  // crossing the phone breakpoint swaps the frame between its standalone and height-synced modes
  let audienceMode = matchMedia('(max-width: 640px)').matches;
  // the phone frame sits under the fixed nav, whose height depends on how the wordmark wraps: measure it, do not assume it
  const navH = () => { const n = document.querySelector('.nav'); if (n && !n.classList.contains('scrolled')) document.documentElement.style.setProperty('--nav-h', Math.round(n.getBoundingClientRect().height) + 'px'); };
  navH(); addEventListener('load', navH); if (document.fonts && document.fonts.ready) document.fonts.ready.then(navH);
  const navEl = document.querySelector('.nav'); if (navEl && window.ResizeObserver) new ResizeObserver(navH).observe(navEl);
  addEventListener('resize', () => { clearTimeout(audienceRt); audienceRt = setTimeout(() => { navH(); const now = matchMedia('(max-width: 640px)').matches; if (now === audienceMode) return; audienceMode = now; const f = document.getElementById('audience-frame'); if (f && f.getAttribute('src')) openAudienceFrame(f, now); }, 150); });

  bindContactForm();
  bindSearch();
  bindMobileNav();
  bindMini();
  animateCounters();

  // Deep-link search: the PodcastSeries SearchAction in the head advertises
  // /?search={term}#episodes — honour it so the markup stays truthful and
  // agents following it land on a working, pre-filtered episode list.
  const deepSearch = new URLSearchParams(location.search).get('search');
  if (deepSearch) {
    state.search = deepSearch;
    const dsInput = $('#search-input');
    if (dsInput) dsInput.value = deepSearch;
    renderEpisodes();
  }

  setTimeout(() => {
    if (window.applyTilt)     window.applyTilt(document);
    if (window.applyMagnetic) window.applyMagnetic();
    if (window.refreshReveal) window.refreshReveal();
  }, 80);
});
