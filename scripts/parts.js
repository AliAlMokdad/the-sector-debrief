#!/usr/bin/env node
/*  parts.js: what every page shares, written once
 *
 *  The bar with its menu, the letter window, the plum head, the foot, and what of the main page follows js/data.js.
 *  build-pages.js takes them from here for the pages it writes. The pages written by hand carry them between two
 *  comments, <!-- frame:bar --> ... <!-- /frame:bar -->, and are brought up to date at the end of build-pages.js,
 *  or on their own with:   node scripts/parts.js
 *
 *  One address for each subject: if a page moves or gets another name, LINKS is the only place to change it.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..');
const { EPISODES, STATS } = require(path.join(ROOT, 'js', 'data.js'));
// what is read on a page has printed quotation marks; js/data.js keeps the plain ones
const curl = (t) => String(t).replace(/(^|[\s([\u2018])"/g, '$1\u201c').replace(/"/g, '\u201d').replace(/(^|[\s([\u201c])'/g, '$1\u2018').replace(/'/g, '\u2019');

// the address of a style sheet or a script, with a number that changes by itself whenever the file does
const file = (p) => `${p}?v=${crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8)}`;
const css = (p) => `<link rel="stylesheet" href="${file(p)}"/>`;
const js = (p) => `<script src="${file(p)}" defer></script>`;

// the number behind the pictures and films in assets/episodes, written once: V in js/episodes.js
const EP_V = /\bV = '(\?v=\d+)'/.exec(fs.readFileSync(path.join(ROOT, 'js', 'episodes.js'), 'utf8'))[1];

const LINKS = [
  ['episodes', '/episodes/', 'Episodes'],
  ['series', '/practicing-tomorrows-humanity/', 'Spotlight Series'],
  ['audience', '/audience/', 'Audience Reach'],
  ['blog', '/blog/', 'Blog'],
  ['about', '/about/', 'About'],
  ['contact', '#contact', 'Contact'],
];
const MAIL = 'hello@thesectordebrief.com';
const HOSTS_LINE = 'The Sector Debrief, with Kim&nbsp;Kucinskas, Thomas&nbsp;Jepson&#8209;Lay and Ali&nbsp;Al&nbsp;Mokdad.';

// where the show can be heard: the three large ones, then the others
const ON = [
  ['yt', 'YouTube', 'https://www.youtube.com/@TheSectorDebrief'],
  ['sp', 'Spotify', 'https://open.spotify.com/show/1igMsRaLcEY9DN64GBDKbW'],
  ['ap', 'Apple Podcasts', 'https://podcasts.apple.com/podcast/id1861790994'],
];
const ALSO = [
  ['ih', 'iHeart', 'https://iheart.com/podcast/1333-the-sector-debrief-313409566'],
  ['cs', 'Castro', 'https://castro.fm/podcast/65830efc-82f0-4647-beca-60a887e463ca'],
  ['pc', 'Podchaser', 'https://www.podchaser.com/podcasts/the-sector-debrief-6315228'],
  ['ln', 'Listen Notes', 'https://www.listennotes.com/podcasts/the-sector-debrief-the-sector-debrief-7GI4pDPZMkw/'],
  ['zn', 'Zeno.FM', 'https://zeno.fm/podcast/the-sector-debrief/'],
  ['gf', 'grep.fm', 'https://grep.fm/podcasts/the-sector-debrief/'],
  ['pf', 'Podfollow', 'https://podfollow.com/the-sector-debrief/view'],
  ['gk', 'Grokipedia', 'https://grokipedia.com/page/The_Sector_Debrief'],
];
const place = ([id, name, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#${id}"/></svg><span translate="no">${name}</span></a></li>`;
const marks = () => fs.readFileSync(path.join(__dirname, 'marks.svg'), 'utf8').trim().replace('<svg ', '<svg class="sprite" aria-hidden="true" ');
const where = () => `<ul class="where" id="where">
      ${ON.map(place).join('\n      ')}
    </ul>
    <ul class="also">
      ${ALSO.map(place).join('\n      ')}
    </ul>`;

// the soft change from page to page has to be known before the first picture of a page: from the style sheet alone it came too late about once in six
const SOFT = '<style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>';
// where the script of the bar does not arrive, the page stands there as it does without scripts: with its links instead of a menu that does not answer
const LOST = "var l=document.createElement('link');l.rel='stylesheet';l.href='/css/noscript.css';document.head.appendChild(l)";
// what a broken line has kept back is asked for again (a train, a lift): a picture by itself, from the second time on under an address that Safari does not yet know as a failure. A style sheet is fetched until it can be had and takes its place in the open page. For a script the page is opened anew, once, and only if nobody has gone on with it
const AGAIN = `<script>(function(){var W=[1500,3e3,6e3,12e3,24e3,4e4],P=[],Q={},used=0,late=0,K='sd-again:'+location.pathname;try{window.fresh=sessionStorage.getItem(K)}catch(e){}
  function add(u,k){return u+(u.indexOf('?')<0?'?':'&')+'again='+k}
  function put(e,a,k){var s=e.getAttribute(a);if(!s)return;s=s.replace(/[?&]again=\\d+/g,'');e.removeAttribute(a);e.setAttribute(a,k<2?s:s.replace(/[^\\s,]+\\.(webp|jpe?g|png)[^\\s,]*/g,function(u){return add(u,k)}))}
  function pic(t){if(!t.getAttribute('src')||!t.isConnected||!t.complete||t.naturalWidth)return;var p=t.parentNode,k=t.lost;if(p.nodeName=='PICTURE')p.querySelectorAll('source').forEach(function(s){put(s,'srcset',k)});put(t,'srcset',k);put(t,'src',k)}
  function anew(){for(var u in Q)return;try{if(sessionStorage.getItem(K)||document.querySelector('dialog[open]')||used||scrollY>40)return;sessionStorage.setItem(K,1);history.scrollRestoration='manual'}catch(e){return}location.reload()}
  function dress(e,u){var n=e.cloneNode();n.onload=function(){[0,400].forEach(function(t){setTimeout(function(){dispatchEvent(new Event('resize'))},t)})};n.href=u;e.replaceWith(n)}
  function get(u){var q=Q[u],l,a;if(!q||q.on)return;clearTimeout(q.t);q.on=1;q.k++;l=q.e.nodeName=='LINK';a=l?add(u,q.k):u;fetch(a).then(function(r){if(!r.ok)throw 0;delete Q[u];if(l)dress(q.e,a);else late=1;if(late)anew()}).catch(function(){if(Q[u]){q.on=0;q.t=setTimeout(get,W[Math.min(q.k,5)],u)}})}
  function all(){P.splice(0).forEach(pic);for(var u in Q)get(u)}
  addEventListener('error',function(e){var t=e.target,n=t&&t.nodeName,k,u;if(n=='IMG'){k=t.lost=(t.lost||0)+1;P.push(t);if(W[k-1])setTimeout(pic,W[k-1],t)}else if((n=='SCRIPT'&&!t.async||n=='LINK'&&t.rel=='stylesheet')&&(t.src||t.href||'').indexOf(location.origin)==0){u=(t.src||t.href).replace(/[?&]again=\\d+/,'');Q[u]={e:t,k:0,t:setTimeout(get,1500,u)}}},true);
  addEventListener('online',all);document.addEventListener('visibilitychange',function(){if(!document.hidden)all()});
  ['pointerdown','keydown','wheel','touchstart'].forEach(function(n){addEventListener(n,function(){used=1},{passive:true})});
  addEventListener('load',function(){if(window.fresh&&!window.ownPlace)setTimeout(function(){history.scrollRestoration='auto'},300);for(var u in Q)return;try{sessionStorage.removeItem(K)}catch(e){}})})()</script>`;
// what a page needs in its head. more: the page's own style sheets and scripts, which come after the shared ones
const head = (...more) => `<meta name="color-scheme" content="only light"/>
  <link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin/>
  ${SOFT}
  ${AGAIN}
  ${[css('css/frame.css'), ...more.filter((p) => p.endsWith('.css')).map(css), js('js/frame.js').replace('></script>', ` onerror="${LOST}"></script>`), ...more.filter((p) => p.endsWith('.js')).map(js)].join('\n  ').replace(/="(css|js|assets)\//g, '="/$1/')}
  <noscript><link rel="stylesheet" href="/css/noscript.css"/></noscript>`;

// active: the page that is open. over: it has a plum head, so the bar has no ground of its own at the top. find: the button of the Episodes page.
// home: the main page, whose name leads back up to its cover. still: the bar stays where it is; without a plum head it has its own ground there.
// within: the page belongs to the subject, it is not its first page.
function bar(active, { over, find, home, still, within } = {}) {
  const a = ([key, href, label]) => `<a href="${href}"${key === active ? ` aria-current="${within ? 'true' : 'page'}"` : ''}>${label}</a>`;
  return `<header class="bar${over ? ' over' : still ? ' tall' : ''}" id="bar"${home || still ? ' data-own' : ''}>
  <a class="mark" href="${home ? '#top" aria-label="The Sector Debrief, back to the cover' : '/'}"><img src="/assets/episodes/mark.webp" alt="" width="34" height="34"/><span translate="no">The Sector Debrief</span></a>${find ? `
  <button class="find" id="findOpen" type="button" onclick="window.sought=1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg><span>Find</span></button>` : ''}
  <nav id="nav" aria-label="Main">
    ${LINKS.map(a).join('\n    ')}
  </nav>
  <button class="menu" id="menu" type="button" aria-expanded="false" aria-controls="nav" onclick="window.early=1">Menu</button>
</header>`;
}

// the letter window: any link to #contact opens it, on every page
const letter = () => `<dialog id="contact" aria-labelledby="postT">
  <button class="l-shut" type="button" data-shut>Close</button><noscript><a class="l-shut" href="#">Close</a></noscript>
  <div class="l-both">
  <div id="logo"><a class="l-disc" href="/" tabindex="-1" aria-hidden="true"><img src="/assets/cover.jpg" alt="" width="1280" height="1280" loading="lazy"/></a></div>
  <div class="l-letter">
    <h2 id="postT" tabindex="-1" autofocus>Say hello</h2>
    <p class="l-ask">Want to be on the show? Have a story we should tell? Disagree with something we said?</p>
    <p>Messages go straight to the three of us. We read everything. Use the form, or write to us directly at <a href="mailto:${MAIL}">${MAIL}</a>.</p>
    <form id="form" action="https://alialmokdadleadership.com/sd-contact-receiver.php" method="post">
      <input type="hidden" name="_subject" value="New Sector Debrief contact form submission"/>
      <input type="hidden" name="_next" value="https://thesectordebrief.com/?sent=1#contact"/>
      <p class="l-hp" aria-hidden="true"><input name="_honey" type="text" tabindex="-1" autocomplete="off"/></p>
      <p class="l-f"><label for="c1">Your name</label><input id="c1" name="name" type="text" autocomplete="name" autocapitalize="words" spellcheck="false" enterkeyhint="next" required/></p>
      <p class="l-f"><label for="c2">Your email</label><input id="c2" name="email" type="email" autocomplete="email" inputmode="email" pattern="[^@\\s]+@[^@\\s]+\\.[^@\\s]+" title="An address such as name@example.org" autocapitalize="off" spellcheck="false" enterkeyhint="next" required/></p>
      <p class="l-f"><label for="c3">Organisation (optional)</label><input id="c3" name="organization" type="text" autocomplete="organization" autocapitalize="words" spellcheck="false" enterkeyhint="next"/></p>
      <p class="l-f"><label for="c4">What&rsquo;s this about?</label><select id="c4" name="type" required><option value="">Select&hellip;</option>${['Guest application', 'Episode idea', 'Sponsorship', 'Press / media', 'Disagreement (welcome)', 'Other'].map(t => `<option value="${t}">${t}</option>`).join('')}</select></p>
      <p class="l-f l-w"><label for="c5">Message</label><textarea id="c5" name="message" rows="3" placeholder="Tell us what&rsquo;s on your mind&hellip;" required></textarea></p>
      <p class="l-robot"><label><input id="c6" type="checkbox" required/><span>I&rsquo;m not a robot</span></label></p>
      <p class="l-send"><button type="submit">Send message</button></p>
      <p id="note" role="status"></p>
    </form>
  </div>
  </div>
</dialog>`;

const foot = () => `${marks()}
<footer class="fin" id="listen">
  <img class="f-wall" src="/assets/home/m/plum.webp" alt="" width="1920" height="1200" loading="lazy"/>
  <h2>Listen on</h2>
  ${where().replace(/\n {4}/g, '\n  ')}
  <div class="f-foot">
    <p>${HOSTS_LINE}</p>
    <p><a href="mailto:${MAIL}">${MAIL}</a></p>
    <p>&copy;&nbsp;2026 The&nbsp;Sector&nbsp;Debrief<sup>&trade;</sup>. All&nbsp;rights&nbsp;reserved.</p>
  </div>
</footer>`;

// the plum head of a page. inside: its words
const plumhead = (inside, cls = '') => `<header class="plumhead${cls ? ' ' + cls : ''}">
  <img class="f-wall" src="/assets/home/m/plum.webp" alt="" width="1920" height="1200" fetchpriority="high"/>
  ${inside}
</header>`;

// ---- the main page: the figures and the newest five come from js/data.js ----
const NEWEST = JSON.parse(fs.readFileSync(path.join(__dirname, 'newest.json'), 'utf8'));
const esc = (s) => curl(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function home() {
  const five = EPISODES.slice(0, 5).map((e) => ({ ...e, ...(NEWEST[e.n] || {}), title: ((NEWEST[e.n] || {}).title || esc(e.title)).replace(/The(&nbsp;| )Sector(&nbsp;| )Debrief/, '<span class="nw" translate="no">The Sector Debrief</span>'), plain: e.title })), [last] = five;
  const figures = `<b>${STATS.countries}</b><b>${STATS.views}</b><b>${STATS.episodes}</b>`, show = five.map((e, i) => `<img src="/assets/episodes/${e.n}-${e.still || `b.webp${EP_V}`}" alt="" width="1600" height="900" data-n="${e.n}" loading="lazy" style="--x:${e.x || 50}%${e.dim ? `;background-image:url(data:image/webp;base64,${e.dim})` : ''}"/>`);
  return {
    'home:marks': `\n${marks()}\n`,
    'home:big': `<div class="big" id="big" aria-hidden="true">${figures}</div>`,
    'home:fore': `<div class="big fore" id="fore" aria-hidden="true">${figures}</div>`,
    'home:sums': `<ul class="sums" id="sums">
      <li><a href="/audience/"><b>${STATS.countries}</b> <span>countries</span></a></li>
      <li><a href="/audience/"><b>${STATS.views}</b> <span>listeners <i>and viewers</i></span></a></li>
      <li><a href="/episodes/"><b>${STATS.episodes}</b> <span>episodes</span></a></li>
    </ul>`,
    'home:play': `<a class="play" id="play" data-opens href="/episodes/${last.slug}/" data-yt="${last.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13l10-6.5z"/></svg><span><b>${last.play ? last.play.replace(/The&nbsp;Sector.*Debrief/, '<bdi translate="no">$&</bdi>') : last.title}</b> Watch Episode ${last.n}</span></a>`,
    'home:newest': `<div class="show" id="show" aria-hidden="true">${show.join('')}</div>
      <div class="index">
        <h2 id="listT">Newest episodes</h2>
        <ol id="rows">
          ${five.map((e, i) => `<li><a href="/episodes/${e.slug}/" data-i="${i}"><i>${e.n}</i> <span>${e.title} <small>${e.guest ? 'With ' + esc(e.guest) : 'The three hosts'}</small></span></a></li>`).join('\n          ')}
        </ol>
        <a class="all" href="/episodes/">All ${STATS.episodes} episodes</a>
      </div>`,
    'home:where': where(),
    'home:film': `\n<dialog class="film" id="film" aria-label="Episode ${last.n}, ${esc(last.plain)}">
  <button class="shut" type="button" data-shut>Close</button>
  <div class="screen" id="screen"></div>
  <p><a id="filmA" href="/episodes/${last.slug}/">Go to the episode page</a></p>
</dialog>\n`,
  };
}

// ---- the pages written by hand, and which parts each of them carries ----
const line = (html) => `\n${html}\n`;
const series = (here) => ({ 'frame:head': line(head('assets/series/series.css', 'assets/series/series.js').replace(SOFT + '\n  ', '')      // these two pages carry it at their very top
   .replace(/(series\.js\?v=\w+" defer)/, `$1 onerror="document.documentElement.classList.remove('js')"`)), 'frame:bar': line(bar('series', { still: true, within: here === 'true' })), 'frame:letter': line(letter()) });
const HAND = () => ({
  'index.html': { 'frame:head': `\n  ${head('css/home.css', 'js/people.js', 'js/home.js').replace(/(frame\.js\?v=\w+" defer onerror=")/, `$1document.documentElement.classList.remove('run');`).replace(/(\.js\?v=\w+" defer)(?! onerror)/g, `$1 onerror="document.documentElement.classList.remove('run');${LOST}"`)}\n  `,      // a script that does not arrive: the page as it is for whoever wants no movement, complete
    'frame:bar': line(bar('', { over: true, home: true })), 'frame:letter': line(letter()), ...home() },
  // the two Spotlight pages keep their own look: only the header is the site's
  'practicing-tomorrows-humanity/index.html': series('page'),
  'practicing-tomorrows-humanity/announcement/index.html': series('true'),
  'painting/index.html': { 'frame:head': line(head()), 'frame:bar': line(bar('about', { over: true, still: true, within: true })), 'frame:letter': line(letter()) },
  'episodes/leadership-thoughts-2026/index.html': { 'frame:head': line(head('css/pages.css', 'css/bm.css', 'css/bmp.css', 'js/ink.js', 'js/bm.js', 'js/bmp.js')), 'frame:bar': line(bar('episodes', { over: true, within: true })), 'frame:foot': line(foot()), 'frame:letter': line(letter()) },
  '100000-viewers-and-listeners/index.html': { 'frame:head': `\n  ${head()}\n  `, 'frame:bar': line(bar('about', { still: true, within: true })), 'frame:foot': line(foot()), 'frame:letter': line(letter()) },
});
function stamp() {
  for (const [name, parts] of Object.entries(HAND())) {
    const f = path.join(ROOT, name), was = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'); let t = was;
    for (const [part, html] of Object.entries(parts)) {
      const a = `<!-- ${part} -->`, b = `<!-- /${part} -->`, i = t.indexOf(a), j = t.indexOf(b);
      if (i < 0 || j < i) throw new Error(`${name} has no place for ${part}`);
      t = t.slice(0, i + a.length) + html + t.slice(j);
    }
    if (t !== was) { fs.writeFileSync(f, t); console.log('  brought up to date:', name); }
  }
}

module.exports = { curl, LINKS, MAIL, HOSTS_LINE, ON, ALSO, file, css, js, marks, where, head, bar, letter, foot, plumhead, stamp, EP_V };
if (require.main === module) stamp();
