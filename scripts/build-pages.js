#!/usr/bin/env node
/*  build-pages.js: writes every page of the site that follows js/data.js
 *
 *    /episodes/index.html            all episodes
 *    /episodes/<slug>/index.html     one page for each episode, with its transcript
 *    /blog/index.html                the blog
 *    /blog/<slug>/index.html         one page for each essay
 *    /about/index.html               the hosts, the guests, the show
 *    /audience/index.html            the audience dashboard in its frame
 *    /404.html                       for an address that does not exist
 *    /the-first-ten/, and an essay marked "out": they only lead on to where their subject is now
 *    /sitemap.xml                    every address above, and the pages made by hand
 *
 *  js/data.js is the only source of what they say. The bar, the letter window, the plum head and the foot come
 *  from parts.js, the look from css/pages.css (the Episodes page has its own: css/episodes.css). Style sheets and
 *  scripts get a new number by themselves when they change. At the end the pages made by hand get the same parts.
 *
 *  Run it from the root of the site, after any change to js/data.js, a transcript, a style sheet or a script:
 *    node scripts/build-pages.js
 *  After a change to the look alone, so that the episodes and essays keep their dates:
 *    SAME_TEXT=1 node scripts/build-pages.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const { EPISODES, BLOG_POSTS, HOSTS, GUESTS, STATS, episodeOn } = require(path.join(ROOT, 'js', 'data.js'));
const { curl, file, head, bar, letter, foot, plumhead, stamp, EP_V } = require('./parts.js');

const SITE = 'https://thesectordebrief.com';
const TODAY = '2026-12-31';                   // the day of this build, written by hand so that two builds give the same pages
const WHEN = TODAY + 'T08:30:00+01:00';       // about the hour at which this build goes live, never later than the push (in summer +02:00)
const PAINT_V = '4';                          // the pictures in assets/paint
const LIVE_V = '6';                           // the portraits in assets/living/people
// the pages made by hand: when their words, their hidden data or their links last changed. WHEN for a page that changes with this build
const HAND_BUILT = { '/100000-viewers-and-listeners/': '2026-12-26T09:45:00+01:00', '/practicing-tomorrows-humanity/': '2026-12-26T09:45:00+01:00', '/practicing-tomorrows-humanity/announcement/': '2026-12-26T09:45:00+01:00', '/painting/': '2026-12-25T19:38:00+01:00', '/episodes/leadership-thoughts-2026/': '2026-12-27T14:00:00+01:00' };
// the special edition Leadership Thoughts 2026: a film with its own page and its section on the Episodes page (js/bm.js), not an episode, so without a number. The episodes its moments come from lead to it
const SPECIAL = { slug: 'leadership-thoughts-2026', name: 'Leadership Thoughts 2026', from: [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15] };
const OG_DEFAULT = SITE + '/assets/share.jpg';   // 1200 x 630, the shape in which a shared link is shown
// an essay marked "out" in js/data.js keeps its text there and is left out of the site
const ESSAYS = BLOG_POSTS.filter(p => !p.out);

// ─── helpers ───────────────────────────────────────────────────
const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const stripTags = (html) => String(html || '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rarr;/g, '')
  .replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();

// Google asks for the time zone too: noon in Copenhagen on the day it came out
const atNoon = (d) => `${d}T12:00:00` + new Intl.DateTimeFormat('en', { timeZone: 'Europe/Copenhagen', timeZoneName: 'longOffset' })
  .formatToParts(new Date(d + 'T11:00:00Z')).find(p => p.type === 'timeZoneName').value.slice(3);
// long titles are cut in the results, and Google shows the site's name on its own line: only short ones carry it here
const pageTitle = (t) => { const full = `${t} | The Sector Debrief`; return t.includes('The Sector Debrief') || full.length > 63 ? t : full; };

// the first whole sentences of a text, as many as fit into n characters. A first sentence that is longer ends at a comma;
// where that would say something else, the entry in js/data.js has a line of its own (`short`)
const clip = (s, n = 160) => {
  s = stripTags(s);
  if (s.length <= n) return s;
  const cut = s.slice(0, n + 1); let i = -1;
  for (const m of cut.matchAll(/[.?!][”"’']?(?=\s|$)/g)) if (!/\b(St|Dr|Mr|Ms|vs)\.$/.test(cut.slice(0, m.index + 1))) i = m.index + m[0].length;
  if (i > 45) return s.slice(0, i);
  const c = Math.max(cut.lastIndexOf(','), cut.lastIndexOf(':'), cut.lastIndexOf(';'));
  return (c > 45 ? s.slice(0, c) : cut.slice(0, cut.lastIndexOf(' '))) + '.';
};

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const fmtDate = (iso) => {
  const [y, m, d] = String(iso).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
const isoDuration = (dur) => {
  const n = (String(dur || '').match(/\d+/) || [])[0];
  return n ? `PT${n}M` : undefined;
};
const wordCount = (html) => stripTags(html).split(/\s+/).filter(Boolean).length;

// For anything placed inside <script type="application/ld+json">: JSON.stringify does not touch the sequence
// </script>, and a value that contains it (a transcript may) would close the tag early. The last two patterns
// are written as escapes on purpose: the characters themselves would end the line, and with it the expression.
const ldJson = (o) => JSON.stringify(o)
  .replace(/</g, '\\u003c')
  .replace(/>/g, '\\u003e')
  .replace(/&/g, '\\u0026')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');

// ---- transcripts -------------------------------------------------------------
// Their source is transcripts/<slug>.json, produced from the episode's YouTube caption track. They are kept out
// of js/data.js because they total about 80,000 words.
function loadTranscript(slug) {
  try {
    const p = path.join(ROOT, 'transcripts', slug + '.json');
    if (!fs.existsSync(p)) return null;
    const t = JSON.parse(fs.readFileSync(p, 'utf8'));
    return (t && Array.isArray(t.turns) && t.turns.length) ? t : null;
  } catch (e) { return null; }
}

// The three hosts have profiles on the about page, so their names link there. Guests do not
// have a profile on this site, so a guest's name is plain text rather than a link that would
// go nowhere useful.
const HOST_ANCHOR = {
  'Ali Al Mokdad': 'ali-al-mokdad',
  'Kim Kucinskas': 'kim-kucinskas',
  'Thomas Jepson-Lay': 'thomas-jepson-lay',
};

// One accent per person, reused down the page. This is the reason the transcript is scannable:
// with three voices alternating over fifty minutes, a reader tracking who said what should not
// have to read each name, and a consistent colour lets the eye follow one speaker down the
// page. Only colours that hold their contrast on the paper are used.
const SPEAKER_TINT = {
  'Ali Al Mokdad': 'var(--red)',
  'Kim Kucinskas': 'var(--blue)',
  'Thomas Jepson-Lay': 'var(--green)',
};

// Visible transcript section. Escaped with esc(); deliberately NOT routed through the blog
// body path, which injects raw HTML.
//
// Every name here was read off the episode video, where the platform burns the active
// speaker's name into the frame, so the attribution is a reading of the record rather than an
// inference from the words. Where that reading could not be settled, and it could not on a
// handful of fast three-way exchanges, the turn carries no name at all. Nothing is guessed.
//
// The name is also the layout. It groups each turn, which is what lets the spacing open up:
// air between speakers, less between paragraphs of one speaker, so the shape of the
// conversation is visible before a word is read.
function transcriptHtml(ep, tr) {
  // Four episodes carry no burned-in speaker label, so their transcripts ship with no names at
  // all rather than "Speaker not established" repeated eighty times, which is noise, or a guess,
  // which is worse. The words are the same words; only the attribution is unavailable.
  const named = tr.speakers !== false;
  // A heading is emitted immediately before the turn it points at. It is skipped inside the
  // cold-open montage: that region is fenced under its own explanatory heading, and dropping a
  // topic heading inside it would label a trailer clip as the start of a discussion.
  const cold0 = Number(tr.coldOpen) || 0;
  const secList = (TR_SECTIONS[ep.slug] || []).filter(x => x && x.t && x.label);
  const stampSet = new Set(tr.turns.map(t => t.ts));
  const seenIds = new Set();
  const secByStamp = new Map();
  for (const sec of secList) {
    if (!stampSet.has(sec.t)) { console.warn(`  ${ep.slug}: section "${sec.label}" points at ${sec.t}, which is not a turn`); continue; }
    let id = 's-' + sectionSlug(sec.label);
    while (seenIds.has(id)) id += '-2';
    seenIds.add(id);
    secByStamp.set(sec.t, { id, label: sec.label });
  }
  const emitted = [];
  const turns = tr.turns.map((tn, ti) => {
    const who = tn.speaker || '';
    const anchor = HOST_ANCHOR[who];
    const tint = SPEAKER_TINT[who] || 'var(--plum)';
    const label = who
      ? (anchor
          ? `<a class="tr-name" href="/about/#${anchor}">${esc(who)}</a>`
          : `<span class="tr-name">${esc(who)}</span>`)
      : '';   // no label at all rather than a placeholder
              // A turn whose speaker is not established now shows only its timestamp. That is
              // the honest rendering: it asserts nothing, invents nobody, and does not repeat a
              // phrase that told a reader nothing they could use.
    // The seek offset is coerced to a non-negative integer rather than interpolated as it
    // arrives. It comes from a file this pipeline writes, so it is trusted today, but an
    // unvalidated value reaching an href is the kind of thing that stays wrong once the data
    // source changes hands.
    const at = Math.max(0, Math.floor(Number(tn.t) || 0));
    const stamp = `<a class="tr-ts" href="https://www.youtube.com/watch?v=${ep.id}&amp;t=${at}s"`
      + ` target="_blank" rel="noopener noreferrer"`
      + ` aria-label="Play from ${esc(tn.ts)} on YouTube">${esc(tn.ts)}</a>`;
    const body = (tn.paras && tn.paras.length ? tn.paras : [tn.text])
      .map((p) => `<p>${esc(p)}</p>`).join('\n        ');
    const sec = ti >= cold0 ? secByStamp.get(tn.ts) : null;
    let head = '';
    if (sec) {
      emitted.push(sec);
      head = `<h3 class="tr-sec" id="${sec.id}">${say(sec.label)}</h3>
      `;
    }
    return `${head}<article class="tr-turn" style="--sp:${tint}">
        <header class="tr-who">${named ? label : ''}${stamp}</header>
        ${body}
      </article>`;
  });
  // The episodes open on a trailer of clips lifted from later in the conversation, so those
  // first turns are fragments that each reappear further down the page. They are real speech
  // and stay, but unlabelled they read as a broken transcript, so they are fenced off under a
  // heading that explains them. The count comes from the build step, which detects the montage
  // by that duplication rather than by assuming a fixed length.
  const cold = Number(tr.coldOpen) || 0;
  const body = cold > 0
    ? `<div class="tr-cold">
        <p class="tr-cold-h">Cold open, clips from later in the conversation</p>
        ${turns.slice(0, cold).join('\n        ')}
      </div>
      ${turns.slice(cold).join('\n      ')}`
    : turns.join('\n      ');
  const words = tr.turns.reduce((n, tn) => n
    + (tn.paras && tn.paras.length ? tn.paras.join(' ') : (tn.text || ''))
      .split(/\s+/).filter(Boolean).length, 0);
  return `
  <section class="doc-transcript" id="transcript" aria-labelledby="transcript-h">
    <h2 id="transcript-h">Transcript</h2>
    <p class="tr-note">Every timestamp opens that moment on YouTube.
      Spotted an error? <a href="#contact">Tell&nbsp;us</a> and we will fix it.</p>
    ${emitted.length ? `<nav class="tr-jump" aria-label="Sections of this transcript">
      <p class="tr-jump-h">In this transcript</p>
      <ol>${emitted.map((x) => `<li><a href="#${x.id}">${say(x.label)}</a></li>`).join('')}</ol>
    </nav>` : ''}
    <div class="tr-body">
      ${body}
    </div>
  </section>`;
}


// Topic sections for the transcripts, drafted by reading each episode's arc and anchored to the
// timestamp of a real turn. Every 20,000-word transcript previously sat under one heading, which
// gave the page a single entry point; these give it ten to fourteen. The labels live in their own
// file so they can be corrected without touching the renderer, and the build asserts that each one
// still points at a turn that exists.
const TR_SECTIONS = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'transcript-sections.json'), 'utf8')); }
  catch (e) { console.warn('  transcript sections unavailable: ' + e.message); return {}; }
})();
const sectionSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

const episodeUrl = (ep) => `${SITE}/episodes/${ep.slug}/`;
const blogUrl = (p) => `${SITE}/blog/${p.slug}/`;
// YouTube's large picture has no black bars; it does not exist for episode 1, which has one of our own
const ytThumb = (id) => id === 'FqxeBin5bbQ' ? SITE + '/assets/episodes/01-share.jpg' : `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

// who publishes the site; the full record is in the head of index.html
const ORG = { '@type': 'Organization', '@id': SITE + '/#organization', name: 'The Sector Debrief', url: SITE + '/' };
const ORG_LOGO = { ...ORG, logo: { '@type': 'ImageObject', url: SITE + '/assets/icon-512.png' } };

// the names of the hosts in the data; their full record is on the about page
const HOST_ID = {
  'Ali Al Mokdad': SITE + '/#ali-al-mokdad',
  'Kim Kucinskas': SITE + '/#kim-kucinskas',
  'Thomas Jepson-Lay': SITE + '/#thomas-jepson-lay',
};
const hostRefs = (names) => HOSTS.filter(h => !names || names.includes(h.name))
  .map(h => ({ '@type': 'Person', '@id': HOST_ID[h.name] || undefined, name: h.name, url: `${SITE}/about/#${h.slug}` }));

// who the hosts are, for the data in the pages
const HOST_PROFILES = {
  'Ali Al Mokdad': {
    id: SITE + '/#ali-al-mokdad',
    more: { givenName: 'Ali', familyName: 'Al Mokdad' },
    jobTitle: 'Senior Strategic Leader in Global Impact Operations, Governance Reform, and Humanitarian Diplomacy',
    url: 'https://alialmokdadleadership.com',
    sameAs: [
      // authority files first: these are what a knowledge graph resolves an identity against
      'https://www.wikidata.org/wiki/Q139658827',
      'https://orcid.org/0009-0000-2825-5855',
      'https://www.linkedin.com/in/ali-al-mokdad/',
      'https://alialmokdadleadership.com',
      'https://alialmokdad.com',
      'https://alialmokdadinarabic.com',
    ],
    knowsAbout: [
      'Humanitarian Leadership', 'Humanitarian Diplomacy', 'Executive Leadership',
      'Next-Generation Leadership', 'Leadership Development', 'Governance Reform',
      'Humanitarian Reform', 'United Nations Reform', 'International Development',
      'Localisation of Aid', 'Locally Led Development', 'Crisis Response',
      'NGO Leadership', 'Civil Society', 'Sector Reform',
    ],
  },
  'Kim Kucinskas': {
    id: SITE + '/#kim-kucinskas',
    more: { givenName: 'Kim', familyName: 'Kucinskas', worksFor: { '@type': 'Organization', name: 'Humentum', url: 'https://humentum.org' } },
    jobTitle: 'Operational change and systems practitioner in international development',
    sameAs: ['https://www.linkedin.com/in/kim-kucinskas/'],
    knowsAbout: ['International Development', 'Organisational Change', 'Localisation of Aid', 'Systems Thinking', 'Humanitarian Leadership'],
  },
  'Thomas Jepson-Lay': {
    id: SITE + '/#thomas-jepson-lay',
    more: { givenName: 'Thomas', familyName: 'Jepson-Lay' },
    jobTitle: 'Independent leadership coach for the humanitarian sector',
    sameAs: ['https://www.linkedin.com/in/thomas-jepson-lay/'],
    knowsAbout: ['Humanitarian Leadership', 'Leadership Coaching', 'Leadership Development', 'Crisis Response'],
  },
};

// ─── the painted cover of an essay ─────────────────────────────
const BLOG_COVER_THEMES = {
  0:  { bg: '#FAF6EA', fg: '#1A1614', accent: '#EA4335', word: 'NOTES',    shape: 'editorial' },
  15: { bg: '#5C3468', fg: '#FAF6EA', accent: '#E8B82C', word: 'REFLECT',   shape: 'sun'    },
  14: { bg: '#8E2A2A', fg: '#FAF6EA', accent: '#E8B82C', word: 'MORAL',     shape: 'arc'    },
  13: { bg: '#C9963F', fg: '#1A1614', accent: '#1E3D7A', word: 'FATIGUE',   shape: 'lines'  },
  12: { bg: '#E8B82C', fg: '#1A1614', accent: '#B83A2A', word: 'ACTING',    shape: 'circle' },
  11: { bg: '#B83A2A', fg: '#FAF6EA', accent: '#E8B82C', word: 'FLOURISH',  shape: 'sun'    },
  10: { bg: '#1E3D7A', fg: '#FAF6EA', accent: '#E8B82C', word: 'ALLIANCE', shape: 'lines'  },
  9:  { bg: '#0D1B2A', fg: '#F5F0E2', accent: '#E8B82C', word: 'PURPOSE',  shape: 'arc'    },
  8:  { bg: '#2A4530', fg: '#F5F0E2', accent: '#B83A2A', word: 'RISK',     shape: 'split'  },
  7:  { bg: '#1A1614', fg: '#FAF6EA', accent: '#E8B82C', word: 'CONTRACT', shape: 'circle' },
  6:  { bg: '#2A4530', fg: '#F5F0E2', accent: '#E8B82C', word: 'CHANGING', shape: 'arc'    },
  5:  { bg: '#0D1B2A', fg: '#E8B82C', accent: '#B83A2A', word: 'IDENTITY', shape: 'circle' },
  4:  { bg: '#FAF6EA', fg: '#1E3D7A', accent: '#C9963F', word: 'PATIENCE', shape: 'arc'    },
  3:  { bg: '#1A1614', fg: '#B83A2A', accent: '#E8B82C', word: 'PRESSURE', shape: 'lines'  },
  2:  { bg: '#E5DCC3', fg: '#2A4530', accent: '#B83A2A', word: 'SECTOR',   shape: 'split'  },
  1:  { bg: '#1E3D7A', fg: '#FAF6EA', accent: '#E8B82C', word: 'ORIGINS',  shape: 'sun'    },
};
// own: on the essay's own page, where the cover has a name; next to the title of a card it is decoration
// a title turns after its first phrase ("If Not Us, Then Who?") and never inside the name of the show
const phrased = t => { const at = t.search(/[.:?]\s/), nw = x => say(x).replace(/( of)? (The Sector Debrief)/, (m, of, name) => (of ? '&nbsp;of ' : ' ') + '<span class="nw" translate="no">' + name + '</span>'); return at < 0 ? nw(t) : `<span class="ph">${nw(t.slice(0, at + 1))}</span> ${nw(t.slice(at + 2))}`; };
function blogCoverSVG(post, own) {
  if (post.cover) return `<img src="/${esc(post.cover)}" alt="${own ? esc(post.coverAlt || post.title) : ''}" width="${post.coverW || 1280}" height="${post.coverH || 720}"${own ? '' : ' loading="lazy"'}/>`;
  const n = Number.isFinite(Number(post.epN)) ? Number(post.epN) : 1;
  const t = BLOG_COVER_THEMES[n] || BLOG_COVER_THEMES[1];
  const W = 800, H = 500;
  let motif = '';
  if (t.shape === 'circle') {
    motif = `<circle cx="640" cy="160" r="120" fill="${t.accent}" opacity="0.85"/><circle cx="566" cy="346" r="62" fill="${t.fg}" opacity="0.9"/><path d="M60 322 Q200 262 360 322 T700 322" stroke="${t.fg}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  } else if (t.shape === 'arc') {
    motif = `<path d="M40 350 Q200 70 400 220 T780 170" stroke="${t.fg}" stroke-width="22" fill="none" stroke-linecap="round" opacity="0.85"/><path d="M60 150 Q260 90 460 230" stroke="${t.accent}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.7"/><circle cx="700" cy="380" r="40" fill="${t.accent}" opacity="0.9"/>`;
  } else if (t.shape === 'lines') {
    motif = `<path d="M40 80 L760 80" stroke="${t.fg}" stroke-width="9" stroke-linecap="round" opacity="0.7"/><path d="M40 165 L600 165" stroke="${t.accent}" stroke-width="14" stroke-linecap="round" opacity="0.85"/><path d="M180 250 L760 250" stroke="${t.fg}" stroke-width="11" stroke-linecap="round" opacity="0.6"/><path d="M40 335 L420 335" stroke="${t.accent}" stroke-width="9" stroke-linecap="round" opacity="0.7"/>`;
  } else if (t.shape === 'split') {
    motif = `<rect x="0" y="0" width="400" height="${H}" fill="${t.fg}" opacity="0.18"/><rect x="500" y="0" width="60" height="${H}" fill="${t.accent}" opacity="0.7"/><circle cx="700" cy="250" r="100" fill="${t.fg}" opacity="0.65"/><path d="M40 340 Q300 280 600 362" stroke="${t.accent}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  } else if (t.shape === 'sun') {
    motif = `<circle cx="600" cy="200" r="140" fill="${t.accent}" opacity="0.9"/><path d="M40 334 Q200 214 400 334 T780 314" stroke="${t.fg}" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.55"/><path d="M40 194 Q160 164 280 204" stroke="${t.fg}" stroke-width="9" fill="none" stroke-linecap="round" opacity="0.7"/>`;
  } else if (t.shape === 'editorial') {
    motif = `<circle cx="54" cy="160" r="14" fill="#4285F4"/><circle cx="94" cy="160" r="14" fill="#EA4335"/><circle cx="134" cy="160" r="14" fill="#FBBC05"/><circle cx="174" cy="160" r="14" fill="#34A853"/><path d="M40 230 L760 230" stroke="${t.fg}" stroke-width="3" stroke-linecap="round" opacity="0.18"/><path d="M40 260 L520 260" stroke="${t.fg}" stroke-width="3" stroke-linecap="round" opacity="0.18"/><path d="M40 290 L640 290" stroke="${t.fg}" stroke-width="3" stroke-linecap="round" opacity="0.18"/><rect x="40" y="115" width="80" height="6" rx="3" fill="${t.accent}"/>`;
  }
  const wordSize = Math.max(76, 118 - t.word.length * 4.6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" ${own ? `role="img" aria-label="${esc(post.title)}"` : 'aria-hidden="true"'}><rect width="${W}" height="${H}" fill="${t.bg}"/>${motif}<text x="38" y="${H - 38}" font-size="${wordSize}" fill="${t.fg}">${t.word}</text></svg>`;
}

// ─── a page ────────────────────────────────────────────────────
const seo = ({ title: t, desc: d, canonical, ogType, ogImage, imageAlt, robots, theme, jsonld }) => { const title = curl(t), desc = curl(d), seen = ogImage && ogImage !== OG_DEFAULT ? curl(imageAlt || t) : 'The Sector Debrief, with Thomas Jepson-Lay, Kim Kucinskas and Ali Al Mokdad'; if (!robots && (title.length > 63 || desc.length < 110 || desc.length > 160)) console.warn(`look at ${canonical}: title ${title.length}, description ${desc.length} characters (seoTitle, short, seoDescription in js/data.js)`); return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}"/>
  <meta name="robots" content="${robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}"/>
  <link rel="canonical" href="${canonical}"/>
  <meta name="theme-color" content="${theme || '#5B3A63'}"/>
  <link rel="icon" href="/favicon.ico?v=2" sizes="32x32"/>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2"/>
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"/>
  <link rel="manifest" href="/site.webmanifest"/>
  <link rel="alternate" type="application/rss+xml" title="The Sector Debrief" href="https://anchor.fm/s/10c257648/podcast/rss"/>
  <meta property="og:title" content="${esc(title)}"/>
  <meta property="og:description" content="${esc(desc)}"/>
  <meta property="og:type" content="${ogType || 'website'}"/>
  <meta property="og:url" content="${canonical}"/>
  <meta property="og:site_name" content="The Sector Debrief"/>
  <meta property="og:image" content="${ogImage || OG_DEFAULT}"/>
  <meta property="og:image:width" content="${ogImage && ogImage !== OG_DEFAULT ? 1280 : 1200}"/>
  <meta property="og:image:height" content="${ogImage && ogImage !== OG_DEFAULT ? 720 : 630}"/>
  <meta property="og:image:alt" content="${esc(seen)}"/>
  <meta property="og:locale" content="en_GB"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" content="${esc(title)}"/>
  <meta name="twitter:description" content="${esc(desc)}"/>
  <meta name="twitter:image" content="${ogImage || OG_DEFAULT}"/>
  <meta name="twitter:image:alt" content="${esc(seen)}"/>${(jsonld || []).map(o => `
  <script type="application/ld+json">${ldJson(o)}</script>`).join('')}`; };

// cls: the class of <main>, which gives the page its own measures. active, within: see bar() in parts.js. files: what the page needs besides pages.css.
// chair: the Fourth Chair, the chat about the episodes; it stands on the Blog page only
function shell({ body, cls, active, within, clear = true, files = [], chair, early = '', after = '', ...rest }) {
  const more = [...files, ...(chair ? ['css/fourthchair.css', 'js/fourthchair.js'] : []), 'css/pages.css'];
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  ${seo(rest)}
  ${head(...more)}${early}
</head>
<body>
<a id="skip" href="#doc-main">Skip to content</a>

${bar(active, { over: clear, within })}

<main id="doc-main" class="${cls}" tabindex="-1">
${body}
</main>

${foot()}

${letter()}${after}
</body>
</html>
`;
}

const crumbLD = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name,
    item: it.url ? it.url : undefined,
  })),
});
// facts beside each other; css/pages.css sets a dot between two of them, never at the end of a line
const facts = (list, cls = 'facts') => `<p class="${cls} row">${list.flat().filter(Boolean).map(t => `<span>${t}</span>`).join(' ')}</p>`;
// a word with hyphens (900-Year-Old, Jepson-Lay) is not torn apart at the end of a line
const say = (t) => esc(curl(t)).replace(/(^|\s)(A|An|I) (?=[^\s])/g, '$1$2&nbsp;').replace(/[^\s<>&;-]+(?:-[^\s<>&;-]+)+/g, m => m.length < 16 ? `<span class="nb">${m}</span>` : m);
const prose = (html) => { let last = ' '; return html.split(/(<[^>]+>)/).map(t => { if (t[0] === '<') { if (!/^<\/?(em|strong|a|b|i)\b/.test(t)) last = ' '; return t; } if (!t) return t; const s = curl(last + t).slice(1); last = t.slice(-1); return s.replace(/Jepson-Lay/g, '<span class="nb">Jepson-Lay</span>'); }).join(''); };
// a long title is set smaller
const size = (t) => t.length <= 30 ? 't1' : t.length <= 50 ? 't2' : t.length <= 75 ? 't3' : 't4';
const two = (n) => String(n).padStart(2, '0');
// who is seen in assets/episodes/NN-w.webp, for the words that stand in for the picture. A new episode gets its line here.
const SEEN = { 1: 'Ali Al Mokdad', 2: 'Kim Kucinskas', 3: 'Kim Kucinskas', 4: 'Sofia Sprechmann Sineiro', 5: 'Aisha Tambajang', 6: 'Ali Al Mokdad', 7: 'Kim Kucinskas', 8: 'Sabrina Segal', 9: 'Ali Al Mokdad', 10: 'Vanessa Self', 11: "Susan le Jeune d'Allegeershecque", 12: 'Kim Kucinskas', 13: 'Ahmed Ibrahim', 14: 'Yuriy Boyechko', 15: 'Ali Al Mokdad' };
// what the YouTube cover of an episode shows: its guest and the hosts who were there
const coverAlt = (ep) => { const h = ep.hosts || HOSTS.map(x => x.name); return `Cover of Episode ${ep.n}, ${ep.title}: ${ep.guest ? ep.guest + ' with ' : ''}${h.slice(0, -1).join(', ')} and ${h[h.length - 1]}`; };

// ─── an episode ────────────────────────────────────────────────
// what only search engines read: keywords, the organisations an episode is about, and who the guest is
const FACTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'episode-facts.json'), 'utf8'));
const guestLD = (ep) => { const g = GUESTS.find(x => x.epN === ep.n) || {}, also = [...((FACTS[ep.n] || {}).guestAlso || []), g.linkedin].filter(Boolean);
  return { '@type': 'Person', name: ep.guest, ...(g.slug ? { url: `${SITE}/about/#${g.slug}` } : {}), ...(g.role ? (/^\w+ years/.test(g.role) ? { description: g.role } : { jobTitle: g.role }) : {}), ...(also.length ? { sameAs: also } : {}) }; };
// the exact length and moment of publishing on YouTube stand in episode-facts.json ("seconds", "published"); without them, whole minutes and noon
const film = (ep) => { const { seconds: s, published } = FACTS[ep.n] || {};
  return { s, out: published || atNoon(ep.date), long: s ? `PT${s >= 3600 ? Math.floor(s / 3600) + 'H' : ''}${Math.floor(s % 3600 / 60)}M${s % 60}S` : isoDuration(ep.duration) }; };
// the parts of the conversation, the same as the list "In this transcript": Google can show them as key moments. The page starts the player there (?t=, the small script at the player)
const clipsLD = (ep, tr) => {
  const cold = Number(tr.coldOpen) || 0;
  const at = (TR_SECTIONS[ep.slug] || []).map(s => ({ name: s.label, turn: tr.turns.find((t, i) => i >= cold && t.ts === s.t) })).filter(s => s.turn)
    .map(s => ({ name: curl(s.name), t: Math.max(0, Math.floor(Number(s.turn.t) || 0)) }));
  return at.map((s, i) => ({ '@type': 'Clip', name: s.name, startOffset: s.t, endOffset: at[i + 1] ? at[i + 1].t : film(ep).s, url: `${episodeUrl(ep)}?t=${s.t}` }));
};
function buildEpisodePage(ep) {
  const url = episodeUrl(ep);
  const essay = ESSAYS.find(p => p.epId === ep.id);
  const idx = EPISODES.findIndex(e => e.n === ep.n);
  const newer = EPISODES[idx - 1];      // the newest episode comes first in the list
  const older = EPISODES[idx + 1];
  const title = pageTitle(ep.seoTitle || `Episode ${ep.n}${ep.guest ? ' with ' + curl(ep.guest) : ''}: ${ep.title}`);   // people search for the guests by name
  const desc = ep.short || clip(ep.description);
  const crumbs = [
    { name: 'Home', url: SITE + '/' },
    { name: 'Episodes', url: SITE + '/episodes/' },
    { name: `Episode ${ep.n}`, url },
  ];
  const tr = loadTranscript(ep.slug);

  const podcastLD = {
    '@context': 'https://schema.org', '@type': 'PodcastEpisode',
    url, name: ep.title, episodeNumber: ep.n, datePublished: ep.date,
    inLanguage: 'en-GB',
    // a transcript is a material part of the page, so the page says when it changed
    ...(tr ? { dateModified: lastmod[url] || WHEN } : {}),
    duration: film(ep).long, description: stripTags(ep.description),
    image: ytThumb(ep.id),
    partOfSeries: { '@type': 'PodcastSeries', name: 'The Sector Debrief', '@id': SITE + '/#series' },
    ...(FACTS[ep.n] ? { keywords: FACTS[ep.n].keywords, ...(FACTS[ep.n].about ? { about: FACTS[ep.n].about } : {}) } : {}),
    associatedMedia: { '@type': 'VideoObject', name: ep.title, thumbnailUrl: ytThumb(ep.id),
      uploadDate: film(ep).out, duration: film(ep).long, inLanguage: 'en-GB', creator: ORG,
      embedUrl: `https://www.youtube.com/embed/${ep.id}`, description: stripTags(ep.description),
      ...(tr ? { hasPart: clipsLD(ep, tr) } : {}),
      // schema.org allows a transcript on a media object. Its real home is the section on the page, which this
      // describes; the names are in it too, because they are what makes a quote citable to a person.
      ...(tr ? { transcript: tr.turns.map(t => (t.speaker ? t.speaker + ': ' : '')
        + (t.paras && t.paras.length ? t.paras.join(' ') : (t.text || ''))).join('\n\n') } : {}) },
    actor: [
      ...(ep.guest ? [guestLD(ep)] : []),
      ...hostRefs(ep.hosts),   // the hosts who were in this episode (Ali was away for episode 13)
    ],
  };

  const go = (e, cls, words) => e ? `<a class="${cls}" href="/episodes/${e.slug}/">${words} <b>Ep ${e.n}: ${say(e.title)}</b></a>` : '';
  const body = `${plumhead(`<p class="way"><a href="/episodes/">Episodes</a></p>
  <h1${/The Sector Debrief/.test(ep.title) ? ' class="named"' : ''}>${phrased(ep.title)}</h1>
  ${facts([`Episode ${ep.n}`, ep.guest && `with ${say(ep.guest)}`, fmtDate(ep.date), esc(ep.duration)])}`, `slim for-episode ${size(ep.title)}`)}
<article class="episode">
  <div class="doc-video"><img src="/assets/episodes/${two(ep.n)}-w.webp${EP_V}" alt="${esc(SEEN[ep.n])} in Episode ${ep.n} of The Sector Debrief" width="800" height="450"/><iframe src="https://www.youtube-nocookie.com/embed/${ep.id}?rel=0&amp;enablejsapi=1" loading="lazy" title="Episode ${ep.n}: ${esc(ep.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen onload="this.classList.add('here')"></iframe><script>/* ?t=57 in the address starts the player at that second */(function(){var t=/[?&]t=(\\d+)(?=&|$)/.exec(location.search),f=document.querySelector('.doc-video iframe');if(t&&f)f.src+='&start='+t[1]})()</script></div>
  <div class="tell">
    <div>
      <p class="about">${say(ep.description)}</p>${(ep.themes || []).length ? `
      ${facts(ep.themes.map(say), 'themes')}` : ''}
    </div>
    <ul class="hear">
      <li><a href="https://www.youtube.com/watch?v=${ep.id}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#yt"/></svg><span>Watch on YouTube</span></a></li>
      <li><a href="${episodeOn(ep).spotify}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#sp"/></svg><span>Listen on Spotify</span></a></li>
      <li><a href="${episodeOn(ep).apple}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#ap"/></svg><span>Listen on Apple Podcasts</span></a></li>
    </ul>
  </div>${tr ? transcriptHtml(ep, tr) : ''}${essay ? `
  <a class="next" href="/blog/${essay.slug}/"><span class="cover">${blogCoverSVG(essay)}</span><span class="words">Read the companion essay <b>${phrased(essay.title)}</b></span></a>` : ''}
  <nav class="pager" aria-label="Other episodes">
    ${go(older, 'older', 'Older episode')}
    ${go(newer, 'newer', 'Newer episode')}
  </nav>
  <p class="all">${SPECIAL.from.includes(ep.n) ? `<a href="/episodes/${SPECIAL.slug}/">Special edition: ${SPECIAL.name}</a><br/>` : ''}<a href="/episodes/">All episodes</a></p>
</article>`;

  return shell({
    title, desc, canonical: url, ogType: 'video.episode', ogImage: ytThumb(ep.id), imageAlt: coverAlt(ep),
    active: 'episodes', within: true, cls: 'for-episode', jsonld: [podcastLD, crumbLD(crumbs)], body,
    after: `
<script>
/* one sound at a time: opening the episode somewhere else pauses it here */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="youtube.com/watch"],a[href*="open.spotify.com"],a[href*="podcasts.apple.com"]'), f = document.querySelector('.doc-video iframe');
  if (a && f && f.contentWindow) f.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":[]}', 'https://www.youtube-nocookie.com');
});
</script>`,
  });
}

// ─── the blog and its essays ───────────────────────────────────
const postDay = (post) => { const ep = post.epId && EPISODES.find(e => e.id === post.epId); const d = ep ? ep.date : (post.date || post.published); if (!d) throw new Error('Essay without a date: ' + post.slug); return d; };
const authorPage = (post) => HOSTS.some(h => h.name === post.author) ? `${SITE}/about/#${HOSTS.find(h => h.name === post.author).slug}` : post.authorUrl;
const postImage = (post) => post.cover ? `${SITE}/${esc(post.cover)}` : post.epId ? ytThumb(post.epId) : OG_DEFAULT;
const kindOf = (p) => p.kind === 'reflection' ? 'reflection' : (p.pinned || p.epId === null) ? 'editorial' : 'essay';
const KIND = { reflection: () => 'Reflections', editorial: () => 'Editorial', essay: (p) => `Episode ${p.epN}` };
const card = (p, { h = 'h2', cls = '', long = 150 } = {}) => `<a class="card${cls}" href="/blog/${p.slug}/">
    <span class="cover">${blogCoverSVG(p)}</span>
    <div><${h}>${phrased(p.title)}</${h}>
    <p class="say">${say(clip(p.excerpt, long))}</p>
    ${facts([KIND[kindOf(p)](p), `${esc(p.readTime)} read`])}</div>
  </a>`;
// a link in an essay that names an old address of this site gets the new one
const HERE = [[/https:\/\/thesectordebrief\.com\/#audience/g, '/audience/'], [/https:\/\/thesectordebrief\.com\/(?=#|")/g, '/'], [/\bwrite to us\./g, '<a href="#contact">write to us</a>.'],
  // the hosts' names lead to About, as in every essay, and a link inside the site stays in its window
  [/<a [^>]*href="https:\/\/(?:www|uk)\.linkedin\.com\/in\/[^"]*"[^>]*>(Ali Al Mokdad|Kim Kucinskas|Thomas (?:<span class="nb">)?Jepson-Lay(?:<\/span>)?)<\/a>/g, (m, n) => `<a href="/about/#${HOST_ANCHOR[n.replace(/<[^>]+>/g, '')]}">${n}</a>`],
  [/<a [^>]*href="(\/[^"]*)"[^>]*>/g, '<a href="$1">']];
const bodyOf = (post) => HERE.reduce((t, [a, b]) => t.replace(a, b), prose(post.body)).trim();

function buildBlogPage(post) {
  const url = blogUrl(post);
  const ep = post.epId ? EPISODES.find(e => e.id === post.epId) : null;
  const kind = kindOf(post);
  const postDate = postDay(post);
  const title = pageTitle(post.seoTitle || post.title);
  const desc = clip(post.seoDescription || post.excerpt || post.body);
  const ogImage = postImage(post);
  const crumbs = [
    { name: 'Home', url: SITE + '/' },
    { name: 'Blog', url: SITE + '/blog/' },
    { name: post.title, url },
  ];

  const blogLD = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: post.title, description: post.seoDescription || (post.excerpt ? stripTags(post.excerpt) : desc),
    url, mainEntityOfPage: url, image: ogImage,
    datePublished: postDate,
    dateModified: postDate,
    wordCount: wordCount(post.body),
    author: kind === 'reflection' && post.author
      ? [{ '@type': 'Person', '@id': HOST_ID[post.author] || undefined, name: post.author, url: authorPage(post), ...(post.authorUrl ? { sameAs: [post.authorUrl] } : {}) }]
      : hostRefs(),
    publisher: ORG_LOGO,
    isPartOf: { '@type': 'Blog', '@id': SITE + '/blog/#blog', name: 'The Sector Debrief Blog' },
    // a text first published elsewhere by its author names the original, so that the two are not read as copies
    ...(post.source ? { isBasedOn: post.source } : {}),
    ...(ep ? { about: { '@type': 'PodcastEpisode', name: ep.title, url: episodeUrl(ep), datePublished: ep.date } } : {}),
  };

  // its neighbours in the list: the one after it in time, then the two before it; the ends of the list meet
  const at = ESSAYS.indexOf(post), related = [-1, 1, 2].map(d => ESSAYS[(at + d + ESSAYS.length) % ESSAYS.length]);
  const authorHref = /^https?:\/\//.test(post.authorUrl || '') ? post.authorUrl : '/about/#ali-al-mokdad';
  const by = kind === 'reflection' && post.author
    ? `Reflections by <a href="${esc(authorHref)}"${authorHref.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(post.author)}</a>`
    : `By <a href="/about/#ali-al-mokdad">Ali Al Mokdad</a>, <a href="/about/#kim-kucinskas">Kim Kucinskas</a> and <a href="/about/#thomas-jepson-lay">Thomas Jepson-Lay</a>`;

  const body = `${plumhead(`<p class="way"><a href="/blog/">Blog</a></p>
  <h1>${phrased(post.title)}</h1>
  <p class="facts">${by}</p>
  ${facts([kind === 'essay' ? [ep ? `<a href="/episodes/${ep.slug}/">Episode ${post.epN}</a>` : `Episode ${post.epN}`, 'Essay'] : kind === 'editorial' ? 'Editorial' : '', `${esc(post.readTime)} read`, (ep || post.date) && fmtDate(postDate)])}`, `slim for-essay ${size(post.title)}`)}
<article class="essay">
  <figure class="cover">${blogCoverSVG(post, true)}${post.coverCaption ? `<figcaption>${esc(post.coverCaption)}</figcaption>` : ''}</figure>
  <div class="prose">${bodyOf(post)}</div>
  ${ep ? `<a class="next" href="/episodes/${ep.slug}/"><span class="still"><img src="/assets/episodes/${two(ep.n)}-w.webp${EP_V}" alt="${esc(SEEN[ep.n])}" width="800" height="450" loading="lazy"/></span><span class="words">Listen to the full episode <b>Episode ${ep.n}: ${say(ep.title)}</b></span></a>`
       : `<div class="next plain"><p class="words">Subscribe and join the conversation<b>New essays land with new episodes.</b><a href="https://www.youtube.com/channel/UCUrZ0l2uqp2zgJ5WrjcRXDg?sub_confirmation=1" target="_blank" rel="noopener noreferrer">Subscribe on YouTube</a></p></div>`}
</article>
<section class="more">
  <h2 class="big">More from the blog</h2>
  <div class="cards">
  ${related.map(p => card(p, { h: 'h3', long: 130 })).join('\n  ')}
  </div>
</section>`;

  return shell({
    title, desc, canonical: url, ogType: 'article', ogImage, imageAlt: post.cover ? post.coverAlt : ep && coverAlt(ep),
    active: 'blog', within: true, cls: 'for-essay', jsonld: [blogLD, crumbLD(crumbs)], body,
  });
}

// the painted microphone; the three hosts appear in it. js/paint.js plays its film while it is on the screen
const mic = `<div class="mic" role="img" aria-label="A painted microphone. The three hosts appear inside it, one after another."><span class="glass"><img src="/assets/paint/hosts.jpg?v=${PAINT_V}" alt="" width="640" height="768"/><video data-src="/assets/paint/hosts.mp4?v=${PAINT_V}" data-small="/assets/paint/hosts-s.mp4?v=${PAINT_V}" width="640" height="768" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video></span><img class="body" src="/assets/paint/mic.webp?v=${PAINT_V}" srcset="/assets/paint/mic-s.webp?v=${PAINT_V} 570w, /assets/paint/mic.webp?v=${PAINT_V} 1140w" sizes="(max-width: 900px) 31vw, 26vw" alt="" width="1140" height="1680"/></div>`;

function buildBlogHub() {
  const url = SITE + '/blog/';
  const crumbs = [{ name: 'Home', url: SITE + '/' }, { name: 'Blog', url }];
  const blogLD = {
    '@context': 'https://schema.org', '@type': 'Blog', '@id': url + '#blog',
    name: 'The Sector Debrief Blog', url,
    description: 'Long-form essays from each conversation, plus the occasional editorial from the hosts or an AI interpretation of the episode transcript.',
    blogPost: ESSAYS.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: blogUrl(p), datePublished: postDay(p), image: postImage(p),
      author: p.kind === 'reflection' && p.author ? { '@type': 'Person', name: p.author, url: authorPage(p) } : hostRefs() })),
  };
  const body = `${plumhead(`<div class="word"><h1 class="huge">Blog</h1>${mic}</div>
  <p class="in">Every episode becomes an essay. Long-form notes from each conversation, plus the occasional editorial from the hosts or an AI interpretation of the episode transcript.</p>`, 'tall for-blog')}
<div class="cards">
  ${ESSAYS.map((p, i) => card(p, i ? {} : { cls: ' first', long: 260 })).join('\n  ')}
</div>`;
  return shell({
    title: 'Blog: Essays on Humanitarian Leadership | The Sector Debrief',
    desc: 'Long-form essays on humanitarian leadership, reform, localisation, and the future of aid, drawn from every episode of The Sector Debrief.',
    canonical: url, active: 'blog', cls: 'painted-doc for-blog', jsonld: [blogLD, crumbLD(crumbs)], body,
    files: ['css/paint.css', 'js/paint.js'], chair: true,
    // the microphone is drawn when both its pictures are there (js/paint.js); without that script it simply stands there
    early: `
  <script>(function (w, r, s) { try { s = sessionStorage.getItem('still') === '1'; } catch (e) {} if (s || (navigator.connection || {}).saveData || !w.IntersectionObserver || !w.Promise || matchMedia('(prefers-reduced-motion: reduce)').matches) return; r.classList.add('js-paint'); setTimeout(function () { if (!w.painted) r.classList.remove('js-paint'); }, 4000); })(window, document.documentElement);</script>`,
  });
}

// ─── About ─────────────────────────────────────────────────────
function buildAboutPage() {
  const url = SITE + '/about/';
  const crumbs = [{ name: 'Home', url: SITE + '/' }, { name: 'About', url }];
  const out = (href, words) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${words}</a>`;
  // js/living-portraits.js brings the round portrait to life: the id is the name of its film, data-live the colour of its ring
  const person = (p, h, links) => `<article class="person" id="${esc(p.slug)}" data-live="${esc(p.live)}">
      <div class="host-avatar"><img src="/assets/living/people/${p.slug}.jpg?v=${LIVE_V}" alt="${esc(p.name)}" width="480" height="480"${h === 'h3' ? ' loading="lazy"' : ''}/></div>
      <div>
        <${h}>${say(p.name)}</${h}>
        <p class="role">${say(p.role)}</p>
        <p class="bio">${say(p.bio)}</p>
        <p class="go">${links.filter(Boolean).join('')}</p>
      </div>
    </article>`;
  const hosts = HOSTS.map(p => person(p, 'h2', [out(p.linkedin, `Connect on LinkedIn<span class="sr">, ${esc(p.name)}</span>`)])).join('\n    ');
  // Each guest is linked to the episode they were in, which keeps to the fact. There is deliberately no structured data about
  // them: this page is the home of the people who run the show, and it should not make claims about anybody else.
  const guests = GUESTS.map(g => person(g, 'h3', [`<a href="/episodes/${esc(g.epSlug)}/">Episode ${g.epN}<span class="sr">: ${esc(EPISODES.find(e => e.n === g.epN).title)}, with ${esc(g.name)}</span></a>`, g.linkedin && out(g.linkedin, `Connect on LinkedIn<span class="sr">, ${esc(g.name)}</span>`), g.website && out(g.website, `Visit the website<span class="sr">, ${esc(g.name)}</span>`)])).join('\n    ');

  // the full record of each host, so that this page is the one a search engine understands them from
  const persons = HOSTS.map(h => {
    const p = HOST_PROFILES[h.name] || {};
    return {
      '@context': 'https://schema.org', '@type': 'Person',
      '@id': p.id || HOST_ID[h.name], name: h.name,
      jobTitle: p.jobTitle || h.role, description: h.bio,
      image: `${SITE}/assets/living/people/${h.slug}.jpg?v=${LIVE_V}`, url: p.url || `${SITE}/about/#${h.slug}`,
      sameAs: p.sameAs || [h.linkedin], knowsAbout: p.knowsAbout, ...(p.more || {}),
      mainEntityOfPage: SITE + '/about/',
    };
  });
  const aboutLD = {
    '@context': 'https://schema.org', '@type': 'AboutPage', url,
    name: 'About | The Sector Debrief',
    about: { '@type': 'PodcastSeries', name: 'The Sector Debrief', '@id': SITE + '/#series' },
    mainEntity: persons.map(p => ({ '@type': 'Person', '@id': p['@id'], name: p.name })),
  };
  const body = `${plumhead(`<div class="word"><h1 class="huge">About</h1></div>
  <p class="in">Three people who ran out of patience with the official version. No polished lines. No scripted answers. The conversations that happen when the microphones are off.</p>`, 'tall for-about')}
<section aria-label="The hosts">
  <div class="people" id="hosts-grid">
    ${hosts}
  </div>
</section>

<section class="state">
  <p class="lead">The Sector Debrief was started by three practitioners who spent enough time inside the humanitarian and development world to know that the most useful conversations happen off the record. So we started recording them. The aim is not consensus. It’s clarity. The format is not panel. It’s conversation. The standard is not balance. It’s honesty.</p>
  <p class="lead">Fast growth: more than <a href="/100000-viewers-and-listeners/">100,000 viewers and listeners</a> after only ten episodes.</p>
</section>

<div class="painting-wrap">
<a class="painting-band" href="/painting/">
  <span class="painting-pic"><picture><source media="(max-aspect-ratio: 1/1), (max-width: 760px) and (min-height: 471px), (max-width: 600px)" srcset="/assets/painting-wall-phone.webp" width="1000" height="850"/><img src="/assets/painting-wall.webp" width="1800" height="834" loading="lazy" decoding="async" alt="The painting, thick strokes of red, blue, yellow and brown, in a carved wooden frame on a dark red museum wall"/></picture>
  <span class="painting-shine" aria-hidden="true"></span></span>
  <span class="painting-words"><strong>A painting by Cian Butler</strong><span>The visual identity of The Sector Debrief</span></span>
</a>
</div>

<section class="guests" aria-labelledby="guests-h">
  <div class="top"><h2 class="big" id="guests-h">Guests</h2><p class="lead">Leaders who joined a conversation</p></div>
  <div class="people" id="guests-grid">
    ${guests}
    <div class="invite"><p class="lead">Want to be on the show? Have a story we should tell?</p><p class="go"><a href="#contact">Say hello</a></p></div>
  </div>
</section>

<section class="why" aria-labelledby="why-h">
  <h2 class="big" id="why-h">Why we made this</h2>
  <div>
    <p class="lead">The most useful thinking in our world rarely makes it into the official record. It happens in side conversations, after the panels, between the slides, when nobody is taking notes. We made The Sector Debrief for that conversation.</p>
    <p class="lead last">Three voices. One table. The microphones are on. Let’s talk like the room is empty.</p>
  </div>
</section>

<section class="quiet" aria-label="The name, and your visit">
  <div>
    <h2>The mark</h2>
    <p>The Sector Debrief™ has been in continuous use as the name of this programme since December 2025. The name and the format are asserted as unregistered trade marks. The ™ symbol marks rights held through use.</p>
    <p>Quote us, cite us, share us, with attribution.</p>
  </div>
  <div>
    <h2>Quiet by design</h2>
    <p>We don’t track you here. What you read, click, or reflect on never leaves the page. No analytics in the background. No cookies you didn’t ask for. No profile being built from your visit.</p>
    <p>The Sector Debrief™, the conversations, and the essays on this site ©&nbsp;2026. All rights reserved. Listen, share, and quote with attribution.</p>
  </div>
</section>`;
  return shell({
    title: 'The Hosts: Ali Al Mokdad, Kim Kucinskas, Thomas Jepson-Lay',
    desc: 'Meet the hosts of The Sector Debrief: Ali Al Mokdad, Kim Kucinskas, and Thomas Jepson-Lay. Honest conversations on humanitarian and development leadership.',
    canonical: url, active: 'about', cls: 'for-about', jsonld: [aboutLD, ...persons, crumbLD(crumbs)], body,
    files: ['css/living-portraits.css', 'js/living-portraits.js'],
  });
}

// ─── the audience ──────────────────────────────────────────────
function buildAudiencePage() {
  const url = SITE + '/audience/', dash = 'https://alialmokdad.github.io/sector-debrief-audience/#all';
  const title = 'Audience Reach | The Sector Debrief';
  const desc = 'Where The Sector Debrief is watched and listened to: countries, age and gender across YouTube, the podcast feed and Google Search.';
  const crumbs = [{ name: 'Home', url: SITE + '/' }, { name: 'Audience Reach', url }];
  const pageLD = { '@context': 'https://schema.org', '@type': 'WebPage', url, name: title, description: desc, inLanguage: 'en-GB', isPartOf: { '@type': 'WebSite', '@id': SITE + '/#website', name: 'The Sector Debrief', url: SITE + '/' } };
  const frame = (at) => `<iframe id="audience-frame" title="The Sector Debrief audience dashboard" ${at}="${dash}" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  // js/audience.js gives the frame its address and keeps it as high as the dashboard in it
  const body = `<h1 class="sr">Audience reach across YouTube, the podcast feed and Google Search</h1>
<p class="sr">${STATS.views} listeners and viewers in ${STATS.countries} countries, across YouTube, the podcast feed and Google Search.</p>
${frame('data-src')}
<div class="plain"><p class="big">${STATS.views}</p><p class="lead">listeners and viewers in ${STATS.countries} countries, across YouTube, the podcast feed and Google Search.</p></div>
<noscript><style>#audience-frame,.for-audience p.sr{display:none}.for-audience .plain{display:block}</style></noscript>`;
  return shell({ title, desc, canonical: url, active: 'audience', clear: true, cls: 'for-audience', jsonld: [pageLD, crumbLD(crumbs)], body, files: ['js/audience.js'] })
    .replace(/(audience\.js\?v=\w+" defer)/, `$1 onerror="document.documentElement.classList.add('no-board')"`);      // without this file the numbers stand there as words
}

// ─── an address that does not exist, and old addresses ─────────
function buildLost() {
  const body = plumhead(`<h1>This page is not here.</h1>
  <p class="in">The address may be old or mistyped. You can go to <a href="/">the main page</a> or to <a href="/episodes/">all episodes</a>.</p>`, 'lost');
  const page = shell({ title: 'This page is not here | The Sector Debrief', desc: 'The address may be old or mistyped.', canonical: SITE + '/', robots: 'noindex', cls: 'for-lost', body });
  // the old addresses of the main page's views, and an old address below a folder that still exists
  return page.replace('<meta charset="UTF-8"/>', `<meta charset="UTF-8"/>
  <script>
    (function () {
      var way = location.pathname.replace(/^\\/+|\\/+$/g, '').toLowerCase().split('/')[0], to = { home: '/', episodes: '/episodes/', audience: '/audience/', blog: '/blog/', about: '/about/', contact: '/#contact', listen: '/#listen' }, low = location.pathname.toLowerCase().replace(/\\/*$/, '/');
      if (low !== location.pathname && ${JSON.stringify([...Object.keys(HAND_BUILT), '/the-first-ten/', ...EPISODES.map(e => `/episodes/${e.slug}/`), ...ESSAYS.map(p => `/blog/${p.slug}/`)])}.indexOf(low) > -1) { location.replace(low + location.search + location.hash); return; }
      if (to.hasOwnProperty(way)) location.replace(to[way]);
    })();
  </script>`).replace(/\n {2}<link rel="canonical"[^>]*>/, '').replace(/\n {2}<meta property="og:url"[^>]*>/, '');
}
// a page that has moved: it only sends its visitor on
const moved = (to, title) => `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${esc(title)} | The Sector Debrief</title>
  <link rel="canonical" href="${SITE}${to}"/>
  <meta http-equiv="refresh" content="0; url=${to}"/>
  <meta name="theme-color" content="#5B3A63"/>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2"/>
  <script>location.replace('${to}');</script>
  <style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#5B3A63;color:#FBF5E6;font:500 18px/1.5 system-ui,sans-serif}a{color:#FFE512;text-underline-offset:5px}</style>
</head>
<body>
  <p><a href="${to}">${esc(title)}</a></p>
</body>
</html>
`;

// ─── all episodes: a page of its own, built from this list by js/episodes.js ──
function buildEpisodesHub() {
  const url = SITE + '/episodes/';
  const crumbs = [{ name: 'Home', url: SITE + '/' }, { name: 'Episodes', url }];
  const title = 'Humanitarian Podcast Episodes | The Sector Debrief';
  const desc = `All ${EPISODES.length} episodes of The Sector Debrief, the honest humanitarian and development podcast hosted by Ali Al Mokdad, Kim Kucinskas, and Thomas Jepson-Lay.`;
  const itemList = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: title, url,
    mainEntity: { '@type': 'ItemList', itemListElement: EPISODES.map((ep, i) => ({
      '@type': 'ListItem', position: i + 1, url: episodeUrl(ep), name: ep.title })) },
  };
  // what js/episodes.js builds the page from
  const data = EPISODES.map(ep => ({
    n: ep.n, youtube: ep.id, slug: ep.slug, title: curl(ep.title), guest: ep.guest ? curl(ep.guest) : null, hosts: ep.hosts,
    role: ((GUESTS.find(g => g.epN === ep.n) || {}).role) || null,
    date: ep.date, duration: ep.duration, description: curl(ep.description), themes: ep.themes,
    spotify: ep.spotify, apple: ep.apple, transcript: !!ep.transcript }));
  const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.2v15.6L20 12z"/></svg>';
  const list = EPISODES.map(ep => `<li><a href="/episodes/${ep.slug}/">${esc(ep.title)}</a><p>Episode ${ep.n}${ep.guest ? ' with ' + esc(ep.guest) : ''}, ${fmtDate(ep.date)}, ${esc(ep.duration)}</p></li>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
  ${seo({ title, desc, canonical: url, theme: '#160A1C', jsonld: [itemList, crumbLD(crumbs)] })}
  <link rel="preload" as="image" type="image/webp" href="/assets/episodes/${two(EPISODES[0].n)}-b.webp${EP_V}" media="(min-width: 761px) and (min-height: 501px)" fetchpriority="high"/>
  <link rel="preload" as="image" type="image/webp" href="/assets/episodes/${two(EPISODES[0].n)}-top.webp${EP_V}" media="(max-width: 760px) and (max-aspect-ratio: 1/1)" fetchpriority="high"/>
  ${head('css/episodes.css', 'css/bm.css')}
  <script>document.documentElement.className = 'wait'</script>
</head>
<body>
<a id="skip" href="#main">Skip to content</a>
<button id="still" type="button">Pause the moving pictures</button>
<div class="room" id="room" aria-hidden="true"></div>

${bar('episodes', { over: true, find: true, still: true })}

<main id="main">
  <h1 class="sr">Episodes</h1>
  <noscript><style>.stage,.bill,#bar .find,#bar .menu{display:none!important}#bar,#bar.over{position:static;height:auto;flex-wrap:wrap;padding-top:16px}#bar::after{display:none}#bar nav,#bar nav a{position:relative;inset:auto;opacity:1;visibility:visible;transform:none}#bar nav{flex-flow:row wrap;gap:0 22px;padding:0;background:none;font:500 16px/1.55 var(--fs);letter-spacing:0}.plain{padding-top:22px!important}</style><ul class="plain">
<li><a href="/episodes/${SPECIAL.slug}/">${SPECIAL.name}</a><p>Special edition</p></li>
${list}
</ul></noscript>

  <section class="stage" id="stage" aria-label="The newest episode">
    <div class="scenes" id="scenes"></div>
    <div class="say" id="say">
      <div class="words" id="words"></div>
      <div class="acts">
        <button class="watch" id="stWatch" type="button">${play}Watch</button>
        <button class="about" id="stAbout" type="button">More</button>
      </div>
    </div>
  </section>

  <section class="bill" id="bill" aria-label="The latest episode">
    <button class="face" id="billPic" type="button" tabindex="-1" aria-hidden="true"></button>
    <div class="tell"><div id="billWords"></div>
      <div class="acts">
        <button class="watch" id="hdWatch" type="button">${play}Watch</button>
        <button class="about" id="hdAbout" type="button">More</button>
      </div>
    </div>
  </section>

  <div class="rows" id="rows"></div>
</main>

<div class="end">
  <img src="/assets/paint/braid.webp" alt="" loading="lazy" width="1800" height="387"/>
${foot()}
</div>

<div class="veil" id="veil" hidden></div>
<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="shTitle" hidden></div>
<div class="finder" id="finder" role="dialog" aria-modal="true" aria-label="Find an episode" hidden></div>
<div class="cinema" id="cinema" role="dialog" aria-modal="true" aria-label="Watch" hidden></div>

<script>window.EP = ${ldJson(data)};
/* if the page's script never arrives or cannot run, the plain list takes its place */
window.plain = function () { var h = document.documentElement, n = document.querySelector('main noscript'); if (n && h.className.indexOf('wait') > -1) { h.classList.remove('wait'); n.outerHTML = n.textContent; } };
setTimeout(window.plain, 9000);</script>
<script src="/${file('js/episodes.js')}" onerror="plain()"></script>
<script src="/${file('js/ink.js')}"></script>
<script src="/${file('js/bm.js')}"></script>

${letter()}
</body>
</html>
`;
}

// ─── sitemap ───────────────────────────────────────────────────
// A page's date moves when something changes that counts: its words, its hidden data or its links (Google names these
// three), and its title and description. The page is compared with the one on disk before it is written over; otherwise it keeps the date the site
// map already gives it. The day in the hidden data itself is left out of the comparison.
const mainOf = (h) => (/<main[\s\S]*<\/main>/.exec(h) || [''])[0];
const textOf = (h) => stripTags(mainOf(h).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' '));
const weighs = (h) => [textOf(h), (/<title>[^<]*/.exec(h) || [''])[0], (/<meta name="description"[^>]*>/.exec(h) || [''])[0], ...(h.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).map(t => t.replace(/"dateModified":\s*"[^"]*"/g, '')), ...(h.match(/<a\b[^>]*? href="[^"]*"/g) || []).map(t => t.split(' href=')[1])].join('\n');
const known = {};
try { for (const m of fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)/g)) known[m[1]] = m[2]; } catch (e) {}
const lastmod = {};
function noteChange(rel, content) {
  const url = SITE + '/' + rel.replace(/index\.html$/, '');
  let old = ''; try { old = fs.readFileSync(path.join(ROOT, rel), 'utf8'); } catch (e) {}
  // SAME_TEXT: the episodes and the essays keep their dates whatever has changed (for a build that only touches the look)
  const same = process.env.SAME_TEXT && /^(episodes|blog)\/[^/]+\//.test(rel);
  lastmod[url] = known[url] && (same || weighs(old) === weighs(content)) ? known[url] : WHEN;
}
function buildSitemap() {
  const rows = [];
  const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const video = ({ thumb, title, text, id, file, seconds, out }) => `\n    <video:video>\n      <video:thumbnail_loc>${thumb}</video:thumbnail_loc>\n      <video:title>${xml(title)}</video:title>\n      <video:description>${xml(text.slice(0, 2000))}</video:description>\n      ${file ? `<video:content_loc>${file}</video:content_loc>` : `<video:player_loc>https://www.youtube.com/embed/${id}</video:player_loc>`}\n      <video:duration>${seconds}</video:duration>\n      <video:publication_date>${out}</video:publication_date>\n    </video:video>`;
  const episodeFilm = (ep) => video({ thumb: ytThumb(ep.id), title: ep.title, text: stripTags(ep.description), id: ep.id, seconds: film(ep).s || parseInt(ep.duration, 10) * 60, out: film(ep).out });
  // the films on the pages made by hand: what each of them says about itself there. The milestone is on YouTube, the special edition lies on the site
  const filmOf = (page) => { const v = [...fs.readFileSync(path.join(ROOT, page, 'index.html'), 'utf8').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).flatMap(d => d['@graph'] || d).find(d => d['@type'] === 'VideoObject');
    const [, h, m, sec] = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(v.duration);
    return video({ thumb: [].concat(v.thumbnailUrl)[0], title: v.name, text: v.description, ...(v.contentUrl ? { file: v.contentUrl } : { id: v.embedUrl.split('/').pop() }), seconds: (h || 0) * 3600 + (m || 0) * 60 + (sec || 0) * 1, out: v.uploadDate }); };
  const add = (loc, lastmod, priority, changefreq, extra = '') =>
    rows.push(`  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${extra}\n  </url>`);
  const hubs = ['/episodes/', '/blog/', '/about/', '/audience/'].map(p => lastmod[SITE + p]);
  add(SITE + '/', hubs.concat(Object.values(HAND_BUILT)).sort().pop(), '1.0', 'weekly');
  add(SITE + '/episodes/', hubs[0], '0.9', 'weekly');
  add(SITE + '/blog/', hubs[1], '0.9', 'weekly');
  add(SITE + '/about/', hubs[2], '0.6', 'monthly');
  add(SITE + '/audience/', hubs[3], '0.6', 'weekly');
  // the pages made by hand: the film, the Spotlight Series with its announcement, the painting by Cian Butler
  add(SITE + '/100000-viewers-and-listeners/', HAND_BUILT['/100000-viewers-and-listeners/'], '0.7', 'monthly', filmOf('100000-viewers-and-listeners'));
  add(SITE + '/practicing-tomorrows-humanity/', HAND_BUILT['/practicing-tomorrows-humanity/'], '0.9', 'weekly');
  add(SITE + '/practicing-tomorrows-humanity/announcement/', HAND_BUILT['/practicing-tomorrows-humanity/announcement/'], '0.8', 'monthly');
  add(SITE + '/painting/', HAND_BUILT['/painting/'], '0.7', 'monthly');
  add(`${SITE}/episodes/${SPECIAL.slug}/`, HAND_BUILT[`/episodes/${SPECIAL.slug}/`], '0.9', 'monthly', filmOf('episodes/' + SPECIAL.slug));
  EPISODES.forEach(ep => add(episodeUrl(ep), lastmod[episodeUrl(ep)], '0.8', 'monthly', episodeFilm(ep)));
  ESSAYS.forEach(p => add(blogUrl(p), lastmod[blogUrl(p)], '0.7', 'monthly'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${rows.join('\n')}\n</urlset>\n`;
}

// The Episodes page offers a transcript only where the entry in js/data.js carries `transcript: true`. That flag is
// kept by hand while the transcripts are files, so the build stops when the two disagree: a flag without a transcript
// would lead to nothing, and a missing flag would hide one that is there.
(function validateTranscriptFlags() {
  const wrong = [];
  EPISODES.forEach((ep) => {
    const onDisk = !!loadTranscript(ep.slug);
    const claimed = !!ep.transcript;
    if (onDisk !== claimed) {
      wrong.push(`${ep.slug}: data.js says ${claimed}, on disk ${onDisk}`);
    }
  });
  if (wrong.length) {
    throw new Error('transcript flags out of sync with transcripts/: ' + wrong.join(' | '));
  }
  console.log(`transcript flags agree with disk for all ${EPISODES.length} episodes`);
})();

// ─── write everything ──────────────────────────────────────────
// the visible words of an episode's page get real apostrophes and quotation marks. Transcripts and descriptions are
// typed with straight ones; their words are not touched, nor anything inside a tag, a script or the head of the page
const curly = (html) => {
  const i = html.indexOf('<main'), j = html.lastIndexOf('</main>'); if (i < 0 || j < 0) return html;
  let skip = false, before = '';
  return html.slice(0, i) + html.slice(i, j).split(/(<[^>]*>)/).map((p) => {
    if (p[0] === '<') { if (/^<(script|style)/i.test(p)) skip = true; else if (/^<\/(script|style)/i.test(p)) skip = false; if (/^<\/?(p|li|h\d|div|dd|dt|blockquote|br)/i.test(p)) before = ''; return p; }
    if (skip || !p) return p;
    const w = p.replace(/&#39;|'/g, '\u2019'), t = w.replace(/&quot;|"/g, (q, at) => { const c = at ? w[at - 1] : before; return !c || /[\s(\[\u2014]/.test(c) ? '\u201C' : '\u201D'; });
    before = p.slice(-1); return t;
  }).join('') + html.slice(j);
};

function writeFile(rel, content) {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  // the spaces that nested templates leave at the end of a line go here, at the one place everything passes
  const clean = content.replace(/[ \t]+$/gm, '');
  if (rel.endsWith('.html')) noteChange(rel, clean);
  fs.writeFileSync(full, clean, 'utf8');
  return rel;
}

// ─── validate before writing (fail fast on bad or unsafe data) ──
(function validate() {
  const seen = new Set();
  const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const check = (kind, slug, dir) => {
    if (!slug || !slugRe.test(slug)) throw new Error(`Invalid ${kind} slug: ${JSON.stringify(slug)}`);
    const key = `${dir}/${slug}`;
    if (seen.has(key)) throw new Error(`Duplicate output path: ${key}`);
    seen.add(key);
  };
  EPISODES.forEach(ep => {
    check('episode', ep.slug, 'episodes');
    // The id is written into links and player addresses as it is, so it must be a YouTube id and nothing else.
    if (!/^[\w-]{11}$/.test(ep.id || '')) throw new Error(`Invalid YouTube id on episode ${ep.slug}: ${JSON.stringify(ep.id)}`);
  });
  [...HOSTS, ...GUESTS].forEach(p => ['linkedin', 'website'].forEach(k => {
    if (p[k] && !/^https:\/\//.test(p[k])) throw new Error(`Link must start with https:// (${k} of ${p.name}): ${JSON.stringify(p[k])}`);
  }));
  BLOG_POSTS.forEach(p => {
    check('blog', p.slug, 'blog');
    if (/<script/i.test(p.body || '')) throw new Error(`Unsafe <script> in blog body: ${p.slug}`);
    if (p.epId && !EPISODES.find(e => e.id === p.epId))
      throw new Error(`Blog ${p.slug} references missing epId ${p.epId}`);
  });
  console.log('validation passed: ' + seen.size + ' unique page paths');
})();

// the build says what a new episode or essay still lacks, and stops where a page would break without it
(function complete() {
  const stop = [], say = [], there = (f) => fs.existsSync(path.join(ROOT, f)), js = fs.readFileSync(path.join(ROOT, 'js/episodes.js'), 'utf8');
  EPISODES.forEach((e, i) => {
    ['title', 'date', 'duration', 'description'].forEach(k => { if (!e[k]) stop.push(`Episode ${e.n}: no ${k}`); });
    if (!(e.themes || []).length) stop.push(`Episode ${e.n}: no themes`);
    if (e.n !== EPISODES.length - i) stop.push(`Episode ${e.n} stands at place ${i + 1}: a number twice, left out, or not the newest first`);
    if (EPISODES.some((o, j) => j < i && o.id === e.id)) stop.push(`Episode ${e.n}: the YouTube id of another episode`);
    /* an episode can be published before its picture card is made: until then it stands with its still (js/episodes.js) */
    const tone = new RegExp(`const TONE = \\{[^}]*\\b${e.n}:`).test(js), nn = String(e.n).padStart(2, '0');
    ['b', 'w', ...(tone ? ['g', 't'] : []), ...(i ? [] : ['top'])].map(k => `assets/episodes/${nn}-${k}.webp`).filter(f => !there(f)).forEach(f => stop.push(`Episode ${e.n}: ${f} is not there`));
    if (!tone) say.push(`Episode ${e.n}: no painted card yet (TONE in js/episodes.js and the pictures ${nn}-g.webp and ${nn}-t.webp)`);
    if (!there(`assets/episodes/${nn}.mp4`)) say.push(`Episode ${e.n}: assets/episodes/${nn}.mp4 is not there, so its picture does not move`);
    else if (i < 5 && !there(`assets/episodes/${nn}-n.mp4`)) say.push(`Episode ${e.n}: assets/episodes/${nn}-n.mp4 is not there, so under Newest episodes the people change more slowly than in the others`);
    if (!e.spotify || !e.apple) say.push(`Episode ${e.n}: no address on ${[!e.spotify && 'Spotify', !e.apple && 'Apple Podcasts'].filter(Boolean).join(' and ')}`);
    const f = FACTS[e.n] || {}, tr = loadTranscript(e.slug);
    if (!f.seconds || !f.published) say.push(`Episode ${e.n}: scripts/episode-facts.json has no exact length ("seconds") or moment of publishing ("published"), so the hidden data says whole minutes and noon`);
    if (!SEEN[e.n]) say.push(`Episode ${e.n}: SEEN in scripts/build-pages.js does not say who is on its still`);
    if (tr) { const c = clipsLD(e, tr);
      (TR_SECTIONS[e.slug] || []).filter(x => !tr.turns.some(t => t.ts === x.t)).forEach(x => stop.push(`Episode ${e.n}: the part "${x.label}" (${x.t}) begins at no turn of its transcript`));
      c.forEach((x, k) => { if (k && x.startOffset <= c[k - 1].startOffset || x.endOffset !== undefined && x.endOffset <= x.startOffset) stop.push(`Episode ${e.n}: the part "${x.name}" begins at ${x.startOffset} s and ends at ${x.endOffset} s`); }); }
    if (e.guest && !GUESTS.some(g => g.epN === e.n)) say.push(`Episode ${e.n}: ${e.guest} is not in GUESTS, so not on About`);
  });
  GUESTS.forEach(g => { if (!there(`assets/living/people/${g.slug}.jpg`)) stop.push(`${g.name}: assets/living/people/${g.slug}.jpg is not there`); if (!EPISODES.some(e => e.n === g.epN && e.slug === g.epSlug)) stop.push(`${g.name}: no episode ${g.epN} at ${g.epSlug}`); });
  ESSAYS.forEach(p => { if (p.epId === undefined) stop.push(`Essay ${p.slug}: no epId (null for a piece without an episode)`); if (!p.cover && !BLOG_COVER_THEMES[p.epN]) stop.push(`Essay ${p.slug}: no cover word, add ${p.epN} to BLOG_COVER_THEMES`); });
  if (EPISODES.some(e => e.date > TODAY) || ESSAYS.some(p => p.date > TODAY)) stop.push(`TODAY is ${TODAY}, before the newest episode or essay`);
  ['llms.txt', 'llms-full.txt'].forEach(f => { const t = fs.readFileSync(path.join(ROOT, f), 'utf8'); [`Episode ${EPISODES[0].n}:`, STATS.views, `${SITE}/episodes/${SPECIAL.slug}/`, ...EPISODES.map(episodeUrl), ...ESSAYS.map(blogUrl)].filter(x => !t.includes(x)).forEach(x => say.push(`${f}: ${x} is not in it`)); });
  say.forEach(x => console.log('  still by hand: ' + x)); if (stop.length) throw new Error('not complete:\n  ' + stop.join('\n  '));
})();

const written = [];
EPISODES.forEach(ep => {
  const rel = `episodes/${ep.slug}/index.html`;
  noteChange(rel, curly(buildEpisodePage(ep)));   // first the date, then the page that carries it
  written.push(writeFile(rel, curly(buildEpisodePage(ep))));
});
BLOG_POSTS.forEach(p => written.push(writeFile(`blog/${p.slug}/index.html`, p.out ? moved('/blog/', 'Blog') : buildBlogPage(p))));
written.push(writeFile('episodes/index.html', curly(buildEpisodesHub())));
written.push(writeFile('blog/index.html', buildBlogHub()));
written.push(writeFile('about/index.html', buildAboutPage()));
written.push(writeFile('audience/index.html', buildAudiencePage()));
written.push(writeFile('404.html', buildLost()));
written.push(writeFile('the-first-ten/index.html', moved('/100000-viewers-and-listeners/', 'Ten Episodes. 100,000 Viewers and Listeners. One Platform.')));
const map = buildSitemap();
written.push(writeFile('sitemap.xml', map));
stamp();

console.log(`${written.length} files written: ${EPISODES.length} episodes, ${ESSAYS.length} essays, ${(map.match(/<loc>/g) || []).length} addresses in the site map`);
