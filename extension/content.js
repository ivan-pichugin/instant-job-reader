/* Instant Job Reader — reads LinkedIn job posts instantly. Not affiliated with LinkedIn. MIT licence. */
(() => {
'use strict';
if (window.__ijrLoaded) return;
window.__ijrLoaded = true;

const PANEL_CSS = `
:host{all:initial}
*{box-sizing:border-box}
.ijr-root{
  --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --serif:Charter,"Iowan Old Style","Georgia",Cambria,"Times New Roman",serif;
  --bg:#fff;--soft:#f3f4f6;--ink:#17191d;--ink-2:#474c55;--muted:#6b7079;--line:#e3e5e9;--line-2:#cdd1d7;
  --accent:#0a66c2;--accent-tint:#e8f0fb;--good:#1c7f49;--good-tint:#e0f2e7;--bad:#c2352b;--bad-tint:#fbe4e1;
  --mark:#fff0a8;--exp-bg:#f0ebfa;--exp-ink:#5a2fa0;--pay-bg:#e5f4eb;--pay-ink:#12703b;
  --desc-size:15px;--ui-size:14px;
  font:var(--ui-size)/1.45 var(--sans);color:var(--ink);color-scheme:light}
.ijr-root[data-theme="dark"]{
  --bg:#1b1d21;--soft:#25282d;--ink:#e9eaec;--ink-2:#b9bdc5;--muted:#8d929b;--line:#2e3136;--line-2:#3d4047;
  --accent:#78b4f5;--accent-tint:#1d2a3c;--good:#63d293;--good-tint:#163023;--bad:#ff8b80;--bad-tint:#3b1b18;
  --mark:rgba(255,208,40,.3);--exp-bg:#2a2340;--exp-ink:#cdb8ff;--pay-bg:#173024;--pay-ink:#8fe0b0;color-scheme:dark}
button,textarea{font:inherit;color:inherit}
[hidden]{display:none!important}

.panel{position:fixed;z-index:1;display:flex;flex-direction:column;min-width:360px;min-height:260px;
  background:var(--bg);border:1px solid var(--line-2);border-radius:8px;contain:layout paint}
.panel.dragging{user-select:none}
.panel.dragging .detail{pointer-events:none}
.h{position:absolute;z-index:20}
.h-n,.h-s{left:12px;right:12px;height:8px;cursor:ns-resize}.h-n{top:-4px}.h-s{bottom:-4px}
.h-e,.h-w{top:12px;bottom:12px;width:8px;cursor:ew-resize}.h-e{right:-4px}.h-w{left:-4px}
.h-ne,.h-nw,.h-se,.h-sw{width:16px;height:16px}
.h-ne{top:-5px;right:-5px;cursor:nesw-resize}.h-sw{bottom:-5px;left:-5px;cursor:nesw-resize}
.h-nw{top:-5px;left:-5px;cursor:nwse-resize}.h-se{bottom:-5px;right:-5px;cursor:nwse-resize}

.bar{position:relative;display:flex;align-items:center;gap:4px;padding:6px 8px 6px 14px;border-bottom:1px solid var(--line);cursor:grab;flex:none}
.bar:active{cursor:grabbing}
.wordmark{font-weight:650;font-size:13.5px}
.stats{color:var(--muted);font-size:12px;margin-left:8px}
.stats.warn{color:var(--bad)}
.spacer{flex:1}
.icon-btn{all:unset;cursor:pointer;width:28px;height:28px;display:grid;place-items:center;border-radius:5px;color:var(--ink-2)}
.icon-btn:hover{background:var(--soft);color:var(--ink)}
.icon-btn.aa{font:600 13px var(--sans);width:32px}
.icon-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}

.menu{position:absolute;right:8px;top:calc(100% + 4px);z-index:5;width:290px;padding:8px;font-size:13px;cursor:default;
  background:var(--bg);border:1px solid var(--line-2);border-radius:8px}
.menu .row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px}
.menu .row>span:first-child{color:var(--ink-2)}
.seg{display:inline-flex;border:1px solid var(--line-2);border-radius:5px;overflow:hidden}
.seg button{all:unset;cursor:pointer;padding:3px 9px;font:500 12.5px var(--sans);color:var(--ink-2)}
.seg button+button{border-left:1px solid var(--line-2)}
.seg button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
.seg .serif{font-family:var(--serif)}
.menu hr{border:0;border-top:1px solid var(--line);margin:6px 0}
.menu .item{all:unset;display:block;width:100%;box-sizing:border-box;cursor:pointer;padding:6px;border-radius:5px;font:13px var(--sans)}
.menu .item:hover{background:var(--soft)}

.detail{flex:1;overflow-y:auto;border-radius:0 0 8px 8px}
.page{padding:12px 18px 28px}
.ijr-root[data-density="comfortable"] .page{padding:18px 26px 40px}

.jhead2{display:grid;grid-template-columns:32px minmax(0,1fr);gap:0 10px;padding-bottom:10px;border-bottom:1px solid var(--line)}
.logo{width:32px;height:32px;border-radius:6px;background:var(--soft);color:var(--ink-2);display:grid;place-items:center;font-weight:600;font-size:12px;overflow:hidden;margin-top:1px}
.logo img{width:100%;height:100%;object-fit:cover;background:#fff}
.row1{display:flex;align-items:flex-start;gap:12px}
.panel.narrow .row1{flex-direction:column;gap:6px}
.jhead2 h1{flex:1;min-width:0;margin:0;font-size:16.5px;line-height:1.3;font-weight:650}
.ijr-root[data-density="comfortable"] .jhead2 h1{font-size:19px}
.acts{display:flex;gap:6px;flex:none}
.meta{display:flex;flex-wrap:wrap;margin-top:2px;font-size:12.5px;color:var(--muted)}
.meta>*+*::before{content:"·";margin:0 6px;color:var(--line-2)}
.meta .co{color:var(--ink);font-weight:600;text-decoration:none}
.meta a.co:hover{text-decoration:underline}
.pills{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
.pill{font:600 11.5px/1 var(--sans);padding:4px 7px;border-radius:4px;background:var(--soft);color:var(--ink-2);white-space:nowrap}
.pill.exp{background:var(--exp-bg);color:var(--exp-ink)}
.pill.pay,.pill.applied{background:var(--pay-bg);color:var(--pay-ink)}
.pill.easy{background:var(--accent-tint);color:var(--accent)}
.pill.quiet{background:none;color:var(--muted);box-shadow:inset 0 0 0 1px var(--line);font-weight:500}
.pill.bad{background:var(--bad-tint);color:var(--bad)}
.pill.good{background:var(--good-tint);color:var(--good)}
b.good{font-weight:650;color:var(--good)}
b.bad{font-weight:650;color:var(--bad)}

.btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:5px;font:600 12.5px var(--sans);white-space:nowrap;text-decoration:none}
.btn.soft{background:var(--accent);color:#fff}
.ijr-root[data-theme="dark"] .btn.soft{color:#0f1722}
.btn.quiet,.btn.ghost{border:1px solid var(--line-2);color:var(--ink-2)}
.btn.quiet:hover,.btn.ghost:hover{background:var(--soft);color:var(--ink)}
.btn.primary{background:var(--ink);color:var(--bg)}
.btn.small{height:28px}
.icon-quiet{width:28px;height:28px;border-radius:5px;display:grid;place-items:center;color:var(--ink-2);border:1px solid var(--line-2)}
.icon-quiet:hover{background:var(--soft);color:var(--ink)}
.icon-quiet svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}

.desc{margin-top:12px;font-family:var(--sans);font-size:var(--desc-size);line-height:1.5;overflow-wrap:anywhere}
.ijr-root[data-font="serif"] .desc{font-family:var(--serif);line-height:1.55}
.desc p{margin:0 0 .6em}
.desc ul,.desc ol{margin:.15em 0 .7em;padding-left:1.2em}
.desc li{margin:.12em 0}
.desc li::marker{color:var(--muted)}
.desc strong{font-weight:650}
.desc h4,.desc .sec{display:block;margin:1em 0 .3em;font-family:var(--sans);font-size:.9em;font-weight:700;color:var(--ink)}
.desc>h4:first-child,.desc>.sec:first-child{margin-top:0}
.desc.cols{column-width:340px;column-gap:32px;column-rule:1px solid var(--line)}
.desc.cols li,.desc.cols p{break-inside:avoid}
.desc.cols h4,.desc.cols .sec{break-after:avoid}
.desc mark{color:inherit;background:none}
.desc mark.exp,.desc mark.money{background:var(--mark);font-weight:650}
.desc mark.good{box-shadow:inset 0 -2px var(--good)}
.desc mark.bad{background:var(--bad-tint);color:var(--bad)}
.page>.criteria{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:12px;padding-top:8px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)}
.criteria b{color:var(--ink-2);font-weight:550}

.skel{background:var(--soft);border-radius:4px;height:13px;margin:10px 0}
.full{padding:14px 0}
.none{color:var(--muted);margin:0}
.state{max-width:460px;padding:60px 32px}
.state h2{margin:0 0 8px;font-size:18px;font-weight:650}
.state p{margin:0 0 14px;color:var(--ink-2)}
.keys{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;color:var(--ink-2);font-size:13px;margin-top:22px}
kbd{font:12px var(--sans);padding:0 5px;border:1px solid var(--line-2);border-bottom-width:2px;border-radius:4px;color:var(--ink-2)}

.fab{all:unset;position:fixed;right:18px;bottom:18px;cursor:pointer;display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:6px;background:#17191d;color:#fff;font:600 13px var(--sans)}
.fab kbd{color:#fff;border-color:rgba(255,255,255,.35)}

dialog{border:1px solid var(--line-2);border-radius:10px;padding:0;width:min(460px,92vw);background:var(--bg);color:var(--ink)}
dialog::backdrop{background:rgba(10,12,16,.4)}
.words-form{padding:20px 22px;display:grid;gap:8px}
.words-form h2{margin:0;font-size:17px;font-weight:650}
.words-form .hint{margin:0 0 6px;color:var(--ink-2)}
.words-form label{font-weight:600;margin-top:4px;display:flex;align-items:center;gap:8px}
.swatch{width:18px;height:4px;border-radius:2px;display:inline-block}
.swatch.good{background:var(--good)}.swatch.bad{background:var(--bad)}
.words-form textarea{width:100%;resize:vertical;padding:7px 9px;border:1px solid var(--line-2);border-radius:6px;background:var(--bg)}
.dialog-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}
:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
`;

/* ============================================================ utilities */
const $ = (s, r = document) => r.querySelector(s);
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function httpError(status) {
  const e = new Error(status === 429 ? 'LinkedIn is limiting requests' : `LinkedIn answered with ${status}`);
  e.status = status;
  return e;
}

function initials(name) {
  return clean(name).split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
}

function logoHtml(job) {
  const ok = job.logo && /^https:\/\/media\.licdn\.com\//.test(job.logo);
  const ini = esc(initials(job.company));
  return `<div class="logo" aria-hidden="true" data-initials="${ini}">${ok ? `<img src="${esc(job.logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ini}</div>`;
}

/* ============================================================ parsing */
const BLOCK = /^(P|DIV|UL|OL|LI|H\d|BR|SECTION|ARTICLE|TABLE|TR)$/;

function significant(n, dir) {
  let s = n[dir];
  while (s && s.nodeType === 3 && !s.nodeValue.trim()) s = s[dir];
  return s;
}
// LinkedIn markup often has <br><br> next to lists and paragraphs; that only adds empty lines.
// Text with line breaks at block boundaries (textContent would glue "B2" and "Remote" together).
function parseJob(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const q = (s) => clean(doc.querySelector(s)?.textContent);
  const descEl = doc.querySelector('.show-more-less-html__markup') || doc.querySelector('.description__text');
  if (!descEl) throw new Error('The posting has no description');
  const criteria = [...doc.querySelectorAll('.description__job-criteria-item')]
    .map((li) => ({
      k: clean(li.querySelector('.description__job-criteria-subheader')?.textContent),
      v: clean(li.querySelector('.description__job-criteria-text')?.textContent),
    }))
    .filter((c) => c.k && c.v);

  let applyUrl = '';
  const applyCode = doc.querySelector('#applyUrl');
  if (applyCode) {
    const m = applyCode.innerHTML.match(/"(https?:[^"]+)"/);
    if (m) {
      const raw = m[1].replace(/&amp;/g, '&');
      try {
        const u = new URL(raw);
        applyUrl = u.searchParams.get('url') || raw;
      } catch { applyUrl = ''; }
      if (!/^https?:\/\//.test(applyUrl)) applyUrl = '';
    }
  }
  const companyHref = doc.querySelector('.topcard__org-name-link')?.getAttribute('href') || '';
  const lines = domToLines(descEl);

  return {
    title: q('.top-card-layout__title') || q('.topcard__title'),
    company: q('.topcard__org-name-link') || q('.topcard__flavor'),
    companyUrl: /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(companyHref) ? companyHref.split('?')[0] : '',
    location: q('.topcard__flavor--bullet'),
    posted: q('.posted-time-ago__text'),
    applicants: q('.num-applicants__caption') || q('.num-applicants__figure'),
    salary: q('.compensation__salary') || q('.salary'),
    criteria,
    applyUrl,
    descHtml: formatText(lines),
    descText: linesToText(lines),
  };
}

/* ============================================================ text formatting (one path for every source) */
const B0 = '\uE000';
const B1 = '\uE001'; // invisible bold markers inside a line
const FMT_DROP = new Set(['SCRIPT', 'STYLE', 'BUTTON', 'SVG', 'IMG', 'IFRAME', 'NOSCRIPT', 'TEMPLATE', 'FORM', 'INPUT', 'svg']);
const PARA = /^(P|DIV|SECTION|ARTICLE|BLOCKQUOTE|TABLE|TR|HEADER|FOOTER)$/;

function domToLines(root) {
  let out = '';
  (function walk(node, olIndex) {
    for (const n of node.childNodes) {
      if (n.nodeType === 3) { out += n.nodeValue.replace(/\s+/g, ' '); continue; }
      if (n.nodeType !== 1 || FMT_DROP.has(n.tagName)) continue;
      const tag = n.tagName;
      if (tag === 'BR') { out += '\n'; continue; }
      if (tag === 'LI') {
        const num = olIndex ? `${olIndex.n++}. ` : '• ';
        out += `\n${num}`;
        walk(n, null);
        out += '\n';
        continue;
      }
      if (tag === 'UL' || tag === 'OL') { out += '\n'; walk(n, tag === 'OL' ? { n: 1 } : null); out += '\n'; continue; }
      if (/^H\d$/.test(tag)) { out += `\n\n${B0}`; walk(n, null); out += `${B1}\n`; continue; }
      if (tag === 'STRONG' || tag === 'B') { out += B0; walk(n, null); out += B1; continue; }
      if (PARA.test(tag)) { out += '\n\n'; walk(n, null); out += '\n\n'; continue; }
      walk(n, olIndex);
    }
  })(root, null);
  return out;
}

// Formatting from LinkedIn's signed-in API: bold, list items and line breaks, given as offsets into the text.
function attrName(a) {
  const t = a?.type;
  if (typeof t === 'string') return t;
  if (t && typeof t === 'object') return t.$type || Object.keys(t)[0] || '';
  const dd = a?.detailData;
  if (dd && typeof dd === 'object') return Object.keys(dd).find((k) => dd[k] != null) || '';
  return '';
}
function voyagerToLines(desc) {
  const text = desc?.text || '';
  const attrs = Array.isArray(desc?.attributes) ? desc.attributes : Array.isArray(desc?.attributesV2) ? desc.attributesV2 : [];
  if (!attrs.length) return text;
  const ins = [];
  for (const a of attrs) {
    const s = Number(a.start);
    const e = s + Number(a.length || 0);
    if (!Number.isFinite(s)) continue;
    const name = attrName(a).toLowerCase();
    if (name.includes('bold')) { ins.push([s, 1, B0], [e, 0, B1]); }
    else if (name.includes('listitem')) { ins.push([s, 1, '\n• '], [e, 0, '\n']); }
    else if (name.includes('linebreak')) { ins.push([s, 1, '\n']); }
    else if (name.includes('paragraph')) { ins.push([s, 1, '\n\n'], [e, 0, '\n\n']); }
    else if (name.includes('list')) { ins.push([s, 1, '\n'], [e, 0, '\n']); }
  }
  if (!ins.length) return text;
  // LinkedIn counts offsets in characters (an emoji is one), JavaScript strings in UTF-16 units (an emoji is two).
  // Without this mapping every emoji shifted the line breaks one letter left and could cut an emoji in half.
  if (/[\uD800-\uDBFF]/.test(text)) {
    const at = [0];
    for (const ch of text) at.push(at[at.length - 1] + ch.length);
    for (const x of ins) x[0] = at[Math.min(x[0], at.length - 1)];
  }
  ins.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let out = '';
  let last = 0;
  for (const [pos, , str] of ins) {
    const p = Math.max(last, Math.min(pos, text.length));
    out += text.slice(last, p) + str;
    last = p;
  }
  return out + text.slice(last);
}

const HEADINGS = [
  'about (?:the |this )?(?:role|job|position|team|company|us|you)', 'about', 'the role', 'your role', 'role overview', 'overview', 'summary', 'job description', 'description',
  '(?:key |main |your )?responsibilities', 'duties', 'what you(?:\'| wi)ll do', 'what you will be doing', 'what you(?:\'| a)re going to do', 'day to day', 'your (?:tasks|mission|impact)', 'tasks',
  '(?:minimum |basic |preferred |required |key )?(?:qualifications|requirements|skills)', 'what we(?:\'| a)re looking for', 'who you are', 'what you bring', 'what you(?:\'| wi)ll need', 'you have', 'you are', 'must[- ]haves?', 'required', 'experience',
  'nice[- ]to[- ]haves?', 'desirable', 'other requirements', 'interview process', 'equal opportunity statement', 'bonus(?: points)?', 'preferred', 'pluses', 'it(?:\'s| is| would be) a plus',
  'what we offer', 'we offer', 'benefits', 'perks(?: (?:and|&) benefits)?', 'why join us', 'why (?:us|work with us)', 'compensation', 'salary', 'what(?:\'s| is) in it for you',
  'tech(?:nology)? stack', 'our stack', 'stack', 'tools', 'how to apply', 'hiring process', 'interview process', 'location', 'equal opportunity.*',
  'требования', 'обязанности', 'задачи', 'условия', 'мы предлагаем', 'что мы предлагаем', 'будет плюсом', 'будет преимуществом', 'о компании', 'о проекте', 'о нас', 'чем предстоит заниматься', 'что нужно делать', 'ожидаем', 'наш стек', 'стек',
];
const HEAD_LINE = new RegExp(`^(?:${HEADINGS.join('|')})\\s*[:：]?$`, 'iu');
const HEAD_INLINE = new RegExp(`(^|[.!?;)»"]\\s+|\\s{2,})((?:${HEADINGS.slice(0, -1).join('|')})\\s*[:：])\\s*`, 'giu');
const HEAD_START = new RegExp(`^(?:${HEADINGS.slice(0, -1).join('|')})\\s*[:：]?`, 'iu');
function unglueHeading(line) {
  // "Requirements5 years…", "What you'll doBuild…" → the heading on its own line
  if (!/^\p{Lu}/u.test(line)) return line;
  const m = line.match(HEAD_START);
  if (!m) return line;
  // "Compensation Range: …" is a sentence, not a heading glued to text: a space with no colon means not glued
  if (/\s$/.test(m[0]) && !/[:：]/.test(m[0])) return line;
  const next = line.charAt(m[0].length);
  return next && /[\p{Lu}\d]/u.test(next) ? `${m[0]}\n${line.slice(m[0].length)}` : line;
}
const BULLET = /^\s*(?:[•·▪●◦‣∙○■□➢►▶→✓✔☑*]|[-–—](?=\s))\s*/u;
const NUMBERED = /^\s*(\d{1,2})[.)]\s+/;

function splitBlob(t) {
  // A wall of text: put the line breaks back where they clearly were.
  const bullets = (t.match(/[•▪●◦‣➢►✓✔]/gu) || []).length;
  if (bullets >= 2) t = t.replace(/\s*([•▪●◦‣➢►✓✔])\s*/gu, '\n• ');
  const dashes = (t.match(/[.!?;:]\s+[-–—]\s+\S/g) || []).length;
  if (dashes >= 2) t = t.replace(/([.!?;:])\s+[-–—]\s+/g, '$1\n• ');
  t = t.replace(HEAD_INLINE, (m, pre, head) => `${pre.trim() ? pre.trimEnd() : pre}\n\n${head.trim()}\n`);
  // Postings often mark sections with an emoji: "…production. 💡 What you will do • Design…"
  t = t.replace(/(\S)[ \t]+((?:\p{Extended_Pictographic}\uFE0F?)+[ \t]*(?=\p{Lu}))/gu, '$1\n$2');
  return t;
}

function lineHtml(line) {
  // Escape, then turn the B0/B1 markers into <strong>, keeping them paired.
  let html = '';
  let open = false;
  for (const part of line.split(/([\uE000\uE001])/)) {
    if (part === B0) { if (!open) { html += '<strong>'; open = true; } }
    else if (part === B1) { if (open) { html += '</strong>'; open = false; } }
    else html += esc(part);
  }
  return open ? `${html}</strong>` : html;
}
const plain = (s) => s.replace(/[\uE000\uE001]/g, '');

const LEAD_EMOJI = /^(?:\p{Extended_Pictographic}\uFE0F?[ \t]*)+/u;
function isHeading(line) {
  const p0 = plain(line).trim();
  const emoji = LEAD_EMOJI.test(p0);
  const p = p0.replace(LEAD_EMOJI, '');
  if (!p || p.length > 80 || /[.,;!?]$/.test(p) && !/[:：]$/.test(p)) return false;
  const words = p.split(/\s+/).length;
  if (words > 9) return false;
  if (HEAD_LINE.test(p)) return true;
  if (emoji && words <= 8 && /\p{L}{2}/u.test(p)) return true;
  const t = line.trim();
  if (t.startsWith(B0) && t.endsWith(B1) && !t.slice(1, -1).includes(B0)) return true; // the whole line is bold
  if (/[:：]$/.test(p) && words <= 7) return true;
  if (words >= 2 && words <= 6 && /\p{L}{2}/u.test(p) && p === p.toUpperCase() && p !== p.toLowerCase()) return true; // ALL CAPS
  return false;
}

function formatText(raw) {
  let t = (raw || '').replace(/\r\n?|\u2028|\u2029/g, '\n').replace(/[\u00a0\u202f\t]/g, ' ');
  // "experience.Requirements" → a line break: punctuation glued to the next sentence
  t = t.replace(/([\p{Ll}\d)][.!?:])(?=\p{Lu}\p{Ll})/gu, '$1\n');
  // Long lines (a whole posting on one line, or a huge paragraph): break before bullets and headings.
  t = t.split('\n').map((l) => (l.length > 250 ? splitBlob(l) : l)).join('\n');
  // A heading glued to the text after it
  t = t.split('\n').map(unglueHeading).join('\n');

  const rows = t.split('\n').map((l) => l.replace(/ {2,}/g, ' ').trim());
  const blocks = []; // {k: 'h'|'p'|'li'|'oli'|'gap', s}
  for (const r of rows) {
    const p = plain(r).trim();
    if (!p) { blocks.push({ k: 'gap' }); continue; }
    if (BULLET.test(p)) { blocks.push({ k: 'li', s: r.replace(BULLET, '') }); continue; }
    if (NUMBERED.test(p) && p.length < 300) { blocks.push({ k: 'oli', s: r.replace(NUMBERED, '') }); continue; }
    if (isHeading(r)) { blocks.push({ k: 'h', s: r, emoji: LEAD_EMOJI.test(p) }); continue; }
    blocks.push({ k: 'p', s: r });
  }

  // "🎁 Perks / ✅ Free coffee / ✅ 4-day week": the lines that share one emoji are a list, "🎁 Perks" stays a heading
  const lead = (b) => (plain(b.s).trim().match(LEAD_EMOJI) || [''])[0].trim();
  for (let i = 0; i < blocks.length; i++) {
    if (!(blocks[i].k === 'h' && blocks[i].emoji)) continue;
    let j = i;
    while (blocks[j] && blocks[j].k === 'h' && blocks[j].emoji) j++;
    if (j - i >= 2) {
      const count = {};
      for (let k = i; k < j; k++) count[lead(blocks[k])] = (count[lead(blocks[k])] || 0) + 1;
      for (let k = i; k < j; k++) if (count[lead(blocks[k])] >= 2) blocks[k].k = 'li';
    }
    i = j - 1;
  }

  // Several short lines in a row without bullets (a common way to write requirements) are a list too.
  // A long sentence ending in a full stop is a paragraph, not a list item.
  const listy = (b) => b && b.k === 'p' && plain(b.s).length <= 160 && !(plain(b.s).length > 100 && /[.!?]$/.test(plain(b.s)));
  for (let i = 0; i < blocks.length; i++) {
    if (!listy(blocks[i])) continue;
    let j = i;
    while (listy(blocks[j])) j++;
    let prev = i - 1;
    while (prev >= 0 && blocks[prev].k === 'gap') prev--;
    const afterHeading = prev >= 0 && blocks[prev].k === 'h';
    if (j - i >= 3 || (afterHeading && j - i >= 2)) for (let k = i; k < j; k++) blocks[k].k = 'li';
    i = j - 1;
  }

  let html = '';
  let list = '';
  const closeList = () => { if (list) { html += `</${list}>`; list = ''; } };
  for (const b of blocks) {
    if (b.k === 'gap') continue; // a blank line between items does not split the list
    if (b.k === 'li' || b.k === 'oli') {
      const want = b.k === 'oli' ? 'ol' : 'ul';
      if (list !== want) { closeList(); html += `<${want}>`; list = want; }
      const s = b.s.trim();
      if (plain(s)) html += `<li>${lineHtml(s)}</li>`;
      continue;
    }
    closeList();
    if (b.k === 'h') html += `<h4>${esc(plain(b.s).trim().replace(/\s*[:：]$/, ''))}</h4>`;
    else html += `<p>${lineHtml(b.s)}</p>`;
  }
  closeList();
  return html;
}

function linesToText(lines) {
  return plain(lines).replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
}


/* ============================================================ analysis */
const NUM = '\\d{1,3}(?:[ ,.\\u00a0]\\d{3})*(?:[.,]\\d+)?(?:\\s?[kK])?';
// Currency codes written before the number too: "Kč 966,000 - Kč 1,727,000", "GBP1,200", "CZK 950,000 – 1,700,000"
const CUR_CODE = '(?:USD|EUR|GBP|PLN|CHF|CAD|AUD|SEK|NOK|DKK|CZK|HUF|zł|Kč|Ft)';
const NOT_MILLIONS = '(?![\\d.,]*\\s?(?:m|mn|bn|million|billion)\\b)'; // "£60m" returned to customers is not a salary
const MONEY_SRC = `(?:[$€£]\\s?${NUM}${NOT_MILLIONS}(?:\\s?(?:-|–|to)\\s?[$€£]?\\s?${NUM})?(?:\\s?(?:/|per)\\s?(?:yr|year|hr|hour|month|mo))?)|(?:(?<![\\p{L}])${CUR_CODE}\\s?${NUM}${NOT_MILLIONS}(?:\\s?(?:-|–|to)\\s?(?:${CUR_CODE}\\s?)?${NUM})?)|(?:(?<![\\d.,])${NUM}(?:\\s?(?:-|–)\\s?${NUM})?\\s?${CUR_CODE}(?![\\p{L}]))`;
// The salary in a posting is usually a range near words like "salary" or "pay range"; amounts followed by
// "m"/"million" (funding, money returned to customers) are not salaries.
const PAY_WORDS = /salary|compensation|pay range|base pay|per (?:year|annum|month|hour)|\/(?:yr|year|hr|hour)|gross|ote|зарплат|оклад/i;
function bestMoney(desc) {
  let best = null;
  let bestScore = -Infinity;
  for (const mk of desc.querySelectorAll('mark[data-key="money"]')) {
    const after = (mk.nextSibling?.textContent || '').slice(0, 12);
    if (/^\s?(?:m|mn|bn|b|million|billion|млн|млрд)\b/i.test(after)) continue;
    const ctx = (mk.parentElement?.textContent || '').slice(0, 400);
    const score = (/[-–]|\bto\b/.test(mk.textContent) ? 2 : 0) + (PAY_WORDS.test(ctx) ? 3 : 0) + (/\d{2,}/.test(mk.textContent) ? 1 : 0);
    if (score > bestScore) { best = mk; bestScore = score; }
  }
  return best;
}
const EXP_SRC = '(?<![\\d.])\\d{1,2}\\s*\\+?\\s*(?:(?:-|–|to)\\s*\\d{1,2}\\s*\\+?\\s*)?(?:years?|yrs?)(?![\\p{L}])';
const FLAG_RULES = [
  { key: 'visa-no', cls: 'bad', label: 'No visa sponsorship', src: "(?:no|not|unable to|cannot|can't|won't|will not|do not|does not|don't|without)\\s+(?:\\w+\\s+){0,5}?sponsor(?:ship)?" },
  { key: 'visa-yes', cls: 'good', label: 'Visa sponsorship', src: 'visa sponsorship|sponsorship (?:is )?available|we (?:can |will )?sponsor' },
  { key: 'reloc-no', cls: 'bad', label: 'No relocation', src: "(?:no|not|don't|do not) (?:offer |provide )?relocation" },
  { key: 'reloc', cls: 'good', label: 'Relocation support', src: 'relocation (?:package|support|assistance|bonus)|help (?:you )?relocate' },
  { key: 'clearance', cls: 'bad', label: 'Security clearance', src: '(?:security|active|secret|TS/SCI) clearance' },
  { key: 'citizen', cls: 'bad', label: 'Citizenship required', src: "(?:requires?|must (?:have|hold))\\s+(?:\\w+\\s+){0,2}?citizenship|(?:U\\.?S\\.? )?citizenship (?:is )?(?:required|mandatory)|must be an? (?:[\\w.]+\\s+){0,2}?citizen\\b|citizens only" },
];
const WORKPLACE = [
  ['Remote', /\bremote\b/i],
  ['Hybrid', /\bhybrid\b/i],
  ['On-site', /\bon-?site\b|\bin[- ]office\b/i],
];
const REQ_HEAD = /requirement|qualification|what you(?:'ll| will)? (?:need|bring)|must[- ]have|about you|you (?:have|bring)|who you are|we(?:'re| are) looking for|skills|your profile|what we expect|experience/i;
const NOT_REQ_HEAD = /offer|benefit|perk|why join|what you(?:'ll| will) (?:get|do)|responsibilit|about (?:us|the company|the role)/i;

const kwSrc = (k) => `(?<![\\p{L}\\p{N}])${escRe(k)}(?![\\p{L}\\p{N}])`;

function markRules() {
  const rules = [];
  state.words.bad.forEach((k) => rules.push({ key: `w:${k.toLowerCase()}`, cls: 'bad', src: kwSrc(k) }));
  FLAG_RULES.forEach((r) => rules.push(r));
  state.words.good.forEach((k) => rules.push({ key: `w:${k.toLowerCase()}`, cls: 'good', src: kwSrc(k) }));
  rules.push({ key: 'money', cls: 'money', src: MONEY_SRC });
  rules.push({ key: 'exp', cls: 'exp', src: EXP_SRC });
  return rules;
}

// Regexes built from your keywords are compiled once per keyword set (state.words is replaced on every change).
const EXP_RE = new RegExp(EXP_SRC, 'iu');
const FLAG_BAD_RES = FLAG_RULES.filter((r) => r.cls === 'bad').map((r) => [r.label, new RegExp(r.src, 'iu')]);
let rx = null;
function compiled() {
  if (rx && rx.words === state.words) return rx;
  const rules = markRules();
  const kw = (list) => list.map((k) => [k, new RegExp(kwSrc(k), 'iu')]);
  rx = {
    words: state.words,
    rules,
    mark: new RegExp(rules.map((r) => `(${r.src})`).join('|'), 'giu'),
    good: kw(state.words.good),
    bad: kw(state.words.bad),
  };
  return rx;
}

function markText(root) {
  const { rules, mark: re } = compiled();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue;
    re.lastIndex = 0;
    let m;
    let last = 0;
    let frag = null;
    while ((m = re.exec(text))) {
      if (!m[0]) { re.lastIndex++; continue; }
      frag ||= document.createDocumentFragment();
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      let gi = 0;
      for (let i = 1; i < m.length; i++) if (m[i] !== undefined) { gi = i - 1; break; }
      const mark = document.createElement('mark');
      mark.className = rules[gi].cls;
      mark.dataset.key = rules[gi].key;
      mark.textContent = m[0];
      frag.appendChild(mark);
      last = m.index + m[0].length;
    }
    if (frag) {
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.replaceWith(frag);
    }
  }
}

function wordHits(text) {
  const c = compiled();
  const hit = (list) => list.filter(([, re]) => re.test(text)).map(([k]) => k);
  const bad = hit(c.bad).concat(hit(FLAG_BAD_RES));
  return { good: hit(c.good), bad };
}

function normalizeYears(s) {
  const m = s.match(/(\d{1,2})\s*(\+)?\s*(?:(?:-|–|to)\s*(\d{1,2}))?/);
  if (!m) return clean(s);
  if (m[3]) return `${m[1]}–${m[3]} years`;
  if (m[2]) return `${m[1]}+ years`;
  return `${m[1]} ${m[1] === '1' ? 'year' : 'years'}`;
}

function sibIsBoundary(n, dir) {
  let s = n[dir];
  while (s && s.nodeType === 3 && !s.nodeValue.trim()) s = s[dir];
  return !s || (s.nodeType === 1 && BLOCK.test(s.tagName));
}

// Find short standalone lines that act as section headings ("Requirements:", <strong>About you</strong>).
function findHeadings(desc) {
  const heads = [];
  desc.querySelectorAll('h4,strong,p').forEach((el) => {
    const t = clean(el.textContent);
    if (!t || t.length > 70) return;
    let isHead = false;
    if (el.tagName === 'H4') isHead = true;
    else if (el.tagName === 'STRONG') {
      const p = el.parentElement;
      isHead = (p && p !== desc && p.tagName !== 'LI' && clean(p.textContent) === t) ||
        (p?.tagName !== 'LI' && sibIsBoundary(el, 'previousSibling') && sibIsBoundary(el, 'nextSibling'));
    } else if (el.tagName === 'P') isHead = /:$/.test(t) && !el.querySelector('strong') && t.split(' ').length <= 8;
    if (!isHead || heads.some((h) => h.contains(el) || el.contains(h))) return;
    heads.push(el);
  });
  heads.forEach((h) => {
    h.classList.add('sec');
    let n = significant(h, 'nextSibling');
    while (n && n.nodeType === 1 && n.tagName === 'BR') { const nx = significant(n, 'nextSibling'); n.remove(); n = nx; }
  });
  return heads;
}

const follows = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

function requirementItems(desc, heads) {
  const lis = [...desc.querySelectorAll('li')];
  const reqHeads = heads.filter((h) => REQ_HEAD.test(h.textContent) && !NOT_REQ_HEAD.test(h.textContent));
  for (const head of reqHeads) {
    const next = heads.find((h) => follows(head, h));
    const inside = lis.filter((li) => follows(head, li) && (!next || follows(li, next)));
    if (inside.length) return inside;
  }
  const score = (li) => {
    const t = li.textContent;
    let s = 0;
    if (EXP_RE.test(t)) s += 2;
    if (/experience|proficien|knowledge|familiar|degree|strong|solid|expert|fluent|understanding/i.test(t)) s += 1;
    if (/we offer|benefit|insurance|vacation|holiday|bonus|equity|salary|pension|gym/i.test(t)) s -= 3;
    return s;
  };
  return lis.filter((li) => score(li) > 0);
}

// What the card header shows: experience, level, work mode, salary and flags.
function summarize(desc, job, d) {
  // Headings get their .sec style here, so this runs for every posting.
  const heads = findHeadings(desc);
  const s = {};

  // Experience
  const expMarks = [...desc.querySelectorAll('mark[data-key="exp"]')];
  if (expMarks.length) {
    const reqSet = new Set(requirementItems(desc, heads));
    const inReq = expMarks.find((m) => reqSet.has(m.closest('li')));
    const withWord = expMarks.find((m) => /experience/i.test((m.closest('li,p,div') || m).textContent));
    const primary = inReq || withWord || expMarks[0];
    const value = normalizeYears(primary.textContent);
    const others = [...new Set(expMarks.map((m) => normalizeYears(m.textContent)))].filter((v) => v !== value);
    s.experience = { value, others };
  }

  const crit = Object.fromEntries(d.criteria.map((c) => [c.k.toLowerCase(), c.v]));
  s.level = crit['seniority level'] && crit['seniority level'] !== 'Not Applicable' ? crit['seniority level'] : '';
  s.type = crit['employment type'] || '';

  const strong = [job.title, job.location, d.location, d.title].join(' ');
  s.mode = WORKPLACE.filter(([, re]) => re.test(strong)).map(([n]) => n).join(', ');

  // Salary
  const moneyMark = bestMoney(desc);
  if (d.salary || job.salary) s.salary = { value: d.salary || job.salary };
  else if (moneyMark) s.salary = { value: clean(moneyMark.textContent) };

  // Flags
  s.flags = [];
  const seen = new Set();
  for (const mk of desc.querySelectorAll('mark[data-key]')) {
    const key = mk.dataset.key;
    if (seen.has(key) || key === 'exp' || key === 'money') continue;
    seen.add(key);
    const rule = FLAG_RULES.find((r) => r.key === key);
    if (rule) s.flags.push({ text: rule.label, cls: rule.cls });
    else if (key.startsWith('w:')) s.flags.push({ text: clean(mk.textContent), cls: mk.className });
  }
  if (s.flags.some((f) => f.text === 'No visa sponsorship')) s.flags = s.flags.filter((f) => f.text !== 'Visa sponsorship');
  if (s.flags.some((f) => f.text === 'No relocation')) s.flags = s.flags.filter((f) => f.text !== 'Relocation support');
  s.flags.sort((a, b) => (a.cls === 'bad' ? -1 : 0) - (b.cls === 'bad' ? -1 : 0));
  return s;
}


/* ============================================================ state */
// No default words: the built-in flags already catch clearance and citizenship *requirements*,
// while the bare word "citizenship" also matched every equal-opportunity statement.
const DEFAULT_WORDS = { good: [], bad: [] };
const OLD_DEFAULT_BAD = ['security clearance', 'citizenship'];
const TTL = 24 * 3600 * 1000;
const INDEX_KEY = 'ijr_index_v1'; // job id -> time it was saved
const jobKey = (id) => `ijr_job_v1:${id}`;
const PREFS_KEY = 'ijr_prefs_v1';
const MAX_STORED = 300;
const MAX_IN_MEMORY = 400;
const CONCURRENCY = 3;

const state = {
  words: { ...DEFAULT_WORDS },
  theme: null, // null = follow LinkedIn / system
  rect: null, // {left, top, width, height} when you moved or resized the card; null = next to the list
  size: 'M', // text size: S M
  font: 'sans', // text font: sans | serif
  density: 'compact', // compact | comfortable
  width: 0,
  visible: true,
  currentId: null,
  cards: new Map(), // job id -> LinkedIn card element
  order: [],
  items: [],
  learned: new WeakMap(), // list card -> job id, learned from the URL after a click
  lastItem: null,
  active: false,
};
const elToId = new WeakMap();
const cache = new Map();
const failed = new Set();
let ui = null;

/* ============================================================ storage */
const hasChrome = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
const storage = {
  get(keys) {
    return new Promise((res) => {
      if (!hasChrome) return res({});
      try { chrome.storage.local.get(keys, (v) => res(v || {})); } catch { res({}); }
    });
  },
  set(obj) {
    if (!hasChrome) return;
    try { chrome.storage.local.set(obj); } catch { /* extension reloaded */ }
  },
  remove(keys) {
    if (!hasChrome) return;
    try { chrome.storage.local.remove(keys); } catch { /* extension reloaded */ }
  },
};
function savePrefs() {
  storage.set({ [PREFS_KEY]: { words: state.words, theme: state.theme, width: state.width, visible: state.visible, rect: state.rect, size: state.size, font: state.font, density: state.density } });
}
const cached = (id) => { const e = cache.get(id); return e && Date.now() - e.t < TTL ? e.d : null; };

// Descriptions are stored one key per job, with a small index of what is stored. A page reads only the
// jobs in its list, and saving writes only the new ones (no more rewriting every stored description).
let index = {};
const hydrating = new Map(); // job id -> promise of the storage read
let pendingWrites = {};
let persistTimer = null;

function remember(id, d) {
  const e = { t: Date.now(), d };
  cache.set(id, e);
  index[id] = e.t;
  pendingWrites[jobKey(id)] = e;
  clearTimeout(persistTimer);
  persistTimer = setTimeout(flushStore, 1500);
  if (cache.size > MAX_IN_MEMORY) {
    const old = [...cache.entries()].filter(([k]) => !state.cards.has(k)).sort((a, b) => a[1].t - b[1].t);
    for (const [k] of old.slice(0, cache.size - MAX_IN_MEMORY + 50)) cache.delete(k);
  }
}

async function flushStore() {
  const writes = pendingWrites;
  pendingWrites = {};
  // Another LinkedIn tab may have saved jobs too: keep its entries in the index.
  const stored = (await storage.get(INDEX_KEY))[INDEX_KEY] || {};
  index = { ...stored, ...index };
  const now = Date.now();
  const ids = Object.keys(index).sort((a, b) => index[b] - index[a]);
  const drop = ids.filter((id, i) => i >= MAX_STORED || now - index[id] >= TTL);
  for (const id of drop) { delete index[id]; delete writes[jobKey(id)]; }
  storage.set({ ...writes, [INDEX_KEY]: index });
  if (drop.length) storage.remove(drop.map(jobKey));
}

// Read saved descriptions for these jobs into memory (one storage read for the whole list).
function hydrate(ids) {
  const now = Date.now();
  const want = ids.filter((id) => !cached(id) && !hydrating.has(id) && index[id] && now - index[id] < TTL);
  if (!want.length) return;
  const p = storage.get(want.map(jobKey)).then((got) => {
    for (const id of want) {
      const e = got[jobKey(id)];
      if (e && e.d && Date.now() - e.t < TTL) cache.set(id, e);
      else delete index[id];
      hydrating.delete(id);
    }
    for (const id of want) {
      applyMarker(id);
      if (!cached(id) && state.cards.has(id) && !waiters.has(id) && !failed.has(id)) loadJob(id).catch(() => {});
    }
    updateStats();
  });
  for (const id of want) hydrating.set(id, p);
}

// Saved jobs nobody indexes any more (a tab closed between its two writes): remove them now and then.
async function sweepStore() {
  if (!hasChrome || typeof chrome.storage.local.getKeys !== 'function') return;
  try {
    const [keys, got] = await Promise.all([chrome.storage.local.getKeys(), storage.get(INDEX_KEY)]);
    const known = got[INDEX_KEY] || {};
    const prefix = jobKey('');
    const orphans = keys.filter((k) => k.startsWith(prefix) && !known[k.slice(prefix.length)] && !index[k.slice(prefix.length)]);
    if (orphans.length) storage.remove(orphans);
  } catch { /* not supported */ }
}

/* ============================================================ fetching (same origin, your LinkedIn session) */
async function fetchGuest(id) {
  const res = await fetch(`/jobs-guest/jobs/api/jobPosting/${id}`, { credentials: 'omit' });
  if (!res.ok) throw httpError(res.status);
  return parseJob(await res.text());
}

function findName(obj, depth = 0) {
  if (!obj || typeof obj !== 'object' || depth > 5) return '';
  if (typeof obj.name === 'string') return obj.name;
  if (typeof obj.companyName === 'string') return obj.companyName;
  for (const v of Object.values(obj)) {
    const r = findName(v, depth + 1);
    if (r) return r;
  }
  return '';
}

async function fetchVoyager(id) {
  const m = document.cookie.match(/JSESSIONID="?([^";]+)"?/);
  if (!m) throw new Error('You are not signed in to LinkedIn');
  const res = await fetch(`/voyager/api/jobs/jobPostings/${id}`, {
    credentials: 'include',
    headers: {
      'csrf-token': m[1],
      'x-restli-protocol-version': '2.0.0',
      accept: 'application/vnd.linkedin.normalized+json+2.1',
    },
  });
  if (!res.ok) throw httpError(res.status);
  const j = await res.json();
  const d = j.data || j;
  if (!d.description?.text) throw new Error('The posting has no description');
  const lines = voyagerToLines(d.description);
  const included = Array.isArray(j.included) ? j.included : [];
  const companyObj = included.find((x) => x && typeof x.name === 'string' && /Company/i.test(x.$type || ''));
  const criteria = [];
  if (d.formattedExperienceLevel) criteria.push({ k: 'Seniority level', v: d.formattedExperienceLevel });
  if (d.formattedEmploymentStatus) criteria.push({ k: 'Employment type', v: d.formattedEmploymentStatus });
  if (Array.isArray(d.formattedJobFunctions) && d.formattedJobFunctions.length) criteria.push({ k: 'Job function', v: d.formattedJobFunctions.join(', ') });
  if (Array.isArray(d.formattedIndustries) && d.formattedIndustries.length) criteria.push({ k: 'Industries', v: d.formattedIndustries.join(', ') });
  return {
    title: d.title || '',
    company: companyObj?.name || findName(d.companyDetails),
    companyUrl: '',
    location: [d.formattedLocation, d.workRemoteAllowed ? '(Remote)' : ''].filter(Boolean).join(' '),
    posted: d.listedAt ? ageText(d.listedAt) : '',
    applicants: d.applies > 0 ? `${d.applies} applicants` : '',
    salary: '',
    criteria,
    applyUrl: '',
    descHtml: formatText(lines),
    descText: linesToText(lines),
  };
}

function ageText(ts) {
  const m = Math.max(1, Math.round((Date.now() - ts) / 60000));
  if (m < 60) return `${m} minutes ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d} day${d === 1 ? '' : 's'} ago`;
  const mo = Math.round(d / 30);
  return `${mo} month${mo === 1 ? '' : 's'} ago`;
}

// The public page gives the best formatting, but LinkedIn limits it per IP. Once it says "too many requests",
// every job used to cost two round trips (public, then signed-in). Now the public page is skipped for a while.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const GUEST_PAUSE = 10 * 60 * 1000;
let guestOffUntil = 0;
const guestOn = () => Date.now() >= guestOffUntil;
async function tryGuest(id) {
  try { return await fetchGuest(id); } catch (e) {
    if (e.status === 429 || e.status === 999 || e.status === 403) guestOffUntil = Date.now() + GUEST_PAUSE;
    throw e;
  }
}

function bothFailed(first, e) {
  if (!first) return e;
  if (!e) return first;
  if (first.status === 429 || e.status === 429) return httpError(429);
  const err = new Error(`public page: ${first.status ? `HTTP ${first.status}` : first.message}; signed-in page: ${e.status ? `HTTP ${e.status}` : e.message}`);
  err.status = first.status || e.status;
  return err;
}

// Background loading: one source after the other, gentle on LinkedIn.
async function fetchJob(id) {
  let first = null;
  if (guestOn()) { try { return await tryGuest(id); } catch (e) { first = e; } }
  try { return await fetchVoyager(id); } catch (e) { throw bothFailed(first, e); }
}

// The job you opened: if the public page has not answered in 700 ms, ask the signed-in API too; first answer wins.
async function fetchFast(id) {
  if (!guestOn()) return fetchJob(id);
  const guest = tryGuest(id);
  const SLOW = {};
  try {
    return await Promise.race([guest, sleep(700).then(() => { throw SLOW; })]);
  } catch (e) {
    const voyager = fetchVoyager(id);
    if (e !== SLOW) return voyager.catch((e2) => { throw bothFailed(e, e2); });
    try { return await Promise.any([guest, voyager]); } catch (agg) { throw bothFailed(agg.errors?.[0], agg.errors?.[1]); }
  }
}

/* ============================================================ loading queue */
const queue = [];
const waiters = new Map();
let activeReq = 0;
let backoffUntil = 0;
let pumpTimer = null;

// priority: true = the job you opened (starts at once, past the queue, the request limit and any pause);
//           'soon' = the job under the mouse (next in the queue).
function loadJob(id, priority = false) {
  const c = cached(id);
  if (c) return Promise.resolve(c);
  const h = hydrating.get(id);
  if (h) return h.then(() => loadJob(id, priority));
  if (priority === true) failed.delete(id);
  else if (failed.has(id)) return Promise.reject(new Error('Failed earlier'));
  let w = waiters.get(id);
  if (!w) {
    w = { attempts: 0, inflight: false };
    w.promise = new Promise((res, rej) => { w.resolve = res; w.reject = rej; });
    waiters.set(id, w);
    queue.push(id);
    applyMarker(id);
  }
  if (priority && !w.inflight) {
    const i = queue.indexOf(id);
    if (i >= 0) queue.splice(i, 1);
    if (priority === true) run(id, w, true);
    else queue.unshift(id);
  }
  pump();
  return w.promise;
}

function run(id, w, urgent) {
  w.inflight = true;
  w.attempts++;
  activeReq++;
  (urgent ? fetchFast(id) : fetchJob(id))
    .then((d) => {
      remember(id, d);
      waiters.delete(id);
      applyMarker(id);
      w.resolve(d);
    }, (err) => {
      w.inflight = false;
      if ((err.status === 429 || err.status >= 500 || !err.status) && w.attempts < 4) {
        backoffUntil = Math.max(backoffUntil, Date.now() + 2500 * 2 ** (w.attempts - 1));
        if (!queue.includes(id)) queue.unshift(id);
        return;
      }
      waiters.delete(id);
      failed.add(id);
      applyMarker(id);
      w.reject(err);
    })
    .finally(() => {
      activeReq--;
      updateStats();
      setTimeout(pump, 60);
    });
}

function pump() {
  if (pumpTimer) return;
  const wait = backoffUntil - Date.now();
  if (wait > 0) { pumpTimer = setTimeout(() => { pumpTimer = null; pump(); }, wait); return; }
  while (activeReq < CONCURRENCY && queue.length) {
    const id = queue.shift();
    const w = waiters.get(id);
    if (!w || w.inflight) continue;
    run(id, w, false);
  }
}

/* ============================================================ reading the LinkedIn page */
const DETAIL_PANE = '.jobs-search__job-details, .jobs-search__job-details--wrapper, .jobs-details, .job-view-layout, .jobs-search__right-rail, .scaffold-layout__detail';
const ID_FROM_HREF = /(?:\/jobs\/view\/(?:[^/?#]*-)?|[?&]currentJobId=)(\d{6,})/;
const CANDIDATES = '[data-occludable-job-id],[data-job-id],[data-entity-urn*="jobPosting"],a[href*="/jobs/view/"],a[href*="currentJobId="]';

function idOf(n) {
  const a = n.getAttribute('data-occludable-job-id') || n.getAttribute('data-job-id');
  if (a && /^\d{6,}$/.test(a)) return a;
  const urn = n.getAttribute('data-entity-urn');
  if (urn) { const m = urn.match(/jobPosting:(\d{6,})/); if (m) return m[1]; }
  if (n.tagName === 'A') { const m = (n.getAttribute('href') || '').match(ID_FROM_HREF); if (m) return m[1]; }
  return null;
}

function onlyJob(el, id) {
  for (const x of el.querySelectorAll(CANDIDATES)) {
    const other = idOf(x);
    if (other && other !== id) return false;
  }
  return true;
}

// Measured once per card: measuring on every scan made the browser recalculate LinkedIn's whole layout.
const sideOf = new WeakMap();
function onRight(card) {
  let v = sideOf.get(card);
  if (v === undefined) {
    const r = card.getBoundingClientRect();
    if (!r.width) return false; // not laid out yet: decide next time
    v = r.left > window.innerWidth * 0.45;
    sideOf.set(card, v);
  }
  return v;
}

// The card is the largest box around the job that holds no other job.
const cardOf = new WeakMap();
function cardFor(n, id) {
  const known = cardOf.get(n);
  if (known && known.isConnected && known.contains(n)) return known;
  const li = n.closest('li');
  let best = null;
  if (li && onlyJob(li, id)) best = li;
  else {
    let el = n;
    best = n.tagName === 'A' ? null : n;
    for (let i = 0; i < 8 && el.parentElement && el.parentElement !== document.body; i++) {
      el = el.parentElement;
      if (el.getBoundingClientRect().height > 420 || !onlyJob(el, id)) break;
      best = el;
    }
    best = best || n;
  }
  cardOf.set(n, best);
  return best;
}

// Job id hidden anywhere in a block's markup (links, data attributes, component keys).
const ID_IN_HTML = /(?:jobPosting(?:Card)?(?::|%3A|\(|%28)+|currentJobId(?:=|%3D)|\/jobs\/view\/(?:[^"'/?<>\s]*-)?|job[-_]?id["']?\s*[=:]\s*["']?)(\d{8,12})/i;
function idInHtml(el) {
  const m = el.outerHTML.slice(0, 30000).match(ID_IN_HTML);
  return m ? m[1] : null;
}

function sig(el) { return `${el.tagName}.${el.classList[0] || ''}`; }

// Fallback when job ids are not on the cards: LinkedIn's list is the left-column element
// with the most look-alike children (each one a job card).
let listCache = null;
let listCacheAt = 0;
function findRepeatedList() {
  if (Date.now() - listCacheAt < 2500 && (!listCache || listCache.isConnected)) return listCache;
  const vw = window.innerWidth;
  let best = null;
  let bestN = 2;
  const pool = document.querySelectorAll('ul, ol, div, section');
  for (const el of pool) {
    if (el.childElementCount < 3 || el.id === "ijr-host") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 220 || r.left > vw * 0.45 || r.right > vw * 0.8) continue;
    const counts = new Map();
    for (const c of el.children) {
      const h = c.getBoundingClientRect().height;
      if (h < 50 || h > 420) continue;
      if (!c.querySelector('img, a, [role="button"]')) continue;
      counts.set(sig(c), (counts.get(sig(c)) || 0) + 1);
    }
    const n = Math.max(0, ...counts.values());
    if (n > bestN) { best = el; bestN = n; }
  }
  listCache = best;
  listCacheAt = Date.now();
  return best;
}

function scanCards() {
  const found = [];
  const seen = new Set();
  for (const n of document.querySelectorAll(CANDIDATES)) {
    const id = idOf(n);
    if (!id || seen.has(id)) continue;
    if (n.closest(DETAIL_PANE) || n.closest('#global-nav, .global-nav')) continue;
    const card = cardFor(n, id);
    if (!card) continue;
    // The list is the left column: skip job links shown on the right (similar jobs, the open job's title…).
    if (onRight(card)) continue;
    seen.add(id);
    found.push([id, card]);
  }
  // Cards of one list share a parent; job links elsewhere end up in small groups of their own.
  const groups = new Map();
  for (const [id, card] of found) {
    const g = card.parentElement || card;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push({ id, el: card });
  }
  let items = [...groups.values()].sort((x, y) => y.length - x.length)[0] || [];
  let listEl = items.length ? items[0].el.parentElement : null;

  // Too few cards with ids: read the list by its structure instead.
  if (items.length < 3) {
    const list = findRepeatedList();
    if (list) {
      const counts = new Map();
      for (const c of list.children) counts.set(sig(c), (counts.get(sig(c)) || 0) + 1);
      const main = [...counts.entries()].sort((x, y) => y[1] - x[1])[0][0];
      items = [...list.children].filter((c) => sig(c) === main).map((el) => ({ id: idInHtml(el) || state.learned.get(el) || null, el }));
      listEl = list;
    }
  }

  const cards = new Map();
  const order = [];
  for (const it of items) {
    if (!it.id || cards.has(it.id)) continue;
    cards.set(it.id, it.el);
    order.push(it.id);
    elToId.set(it.el, it.id);
  }
  state.items = items;
  state.itemSet = new Set(items.map((it) => it.el));
  state.listEl = listEl;
  state.cards = cards;
  state.order = order;
  if (items.length) state.seenList = true;
  dropStale(order);
  hydrate(order);
  for (const id of order) {
    applyMarker(id);
    if (!cached(id) && !hydrating.has(id) && !waiters.has(id) && !failed.has(id)) loadJob(id).catch(() => {});
  }
  updateStats();
  layout();
  // The job was shown before its LinkedIn card appeared: redraw with the card's account details.
  if (ui && state.currentId && cards.has(state.currentId) && ui.detail.dataset.card === '0' && cached(state.currentId)) render();
}

// Jobs still waiting in the queue from a previous page of results are not fetched any more.
function dropStale(order) {
  if (order.length < 3 || !queue.length) return;
  const keep = new Set(order);
  for (let i = queue.length - 1; i >= 0; i--) {
    const id = queue[i];
    if (keep.has(id) || id === state.currentId) continue;
    queue.splice(i, 1);
    const w = waiters.get(id);
    waiters.delete(id);
    if (w) w.reject(new Error('No longer in the list'));
  }
}

// What your LinkedIn account shows on the card: Easy Apply, Applied, Viewed, Saved…
const STATUS_RULES = [
  { re: /^(easy apply|простая подача заявки|быстрая подача|einfach bewerben|candidature simplifiée)$/i, label: 'Easy Apply', cls: 'easy' },
  // "Applied", "Applied 3 days ago", "Applied on 12 May" — but not a job title such as "Applied AI Engineer"
  { re: /^(applied|отклик отправлен|подана заявка|вы откликнулись|beworben|candidature envoyée)(?:$|\s*[·•(]|\s+(?:\d|on\b|vor\b|il y a\b))/i, label: null, cls: 'applied' },
  { re: /^(viewed|просмотрено|angesehen|vue)$/i, label: 'Viewed', cls: '' },
  { re: /^(saved|сохранено|gespeichert|enregistrée)$/i, label: 'Saved', cls: '' },
  { re: /^(promoted|продвигается|реклама|gesponsert|promue)/i, label: 'Promoted', cls: '' },
  { re: /actively (reviewing|recruiting)|активно рассматрива|aktiv geprüft/i, label: 'Actively reviewing applicants', cls: '' },
  { re: /early applicant|одним из первых|frühe/i, label: 'Early applicant', cls: '' },
  { re: /connections? work|school alum|alumni work|контакт|выпускник/i, label: null, cls: '' },
  { re: /(skills|profile) match|matches your|top applicant|навык.*совпад|подходит вашему/i, label: null, cls: '' },
];
const SALARY_LINE = /([$€£₽]\s?\d|\d\s?[kK]\/(yr|hr|mo)|\/yr\b|\/hr\b|per (year|hour))/;

function cardInfo(id) {
  const el = state.cards.get(id);
  if (!el) return null;
  const text = el.innerText || el.textContent || '';
  const lines = [...new Set(text.split('\n').map(clean).filter(Boolean))];
  const statuses = [];
  for (const line of lines) {
    if (line.length > 70) continue;
    const rule = STATUS_RULES.find((r) => r.re.test(line));
    if (rule && !statuses.some((s) => s.text === (rule.label || line))) statuses.push({ text: rule.label || line, cls: rule.cls });
  }
  const link = el.querySelector('a[href*="/jobs/view/"]');
  const img = [...el.querySelectorAll('img')].find((i) => /^https:\/\/media\.licdn\.com\//.test(i.currentSrc || i.src));
  return {
    text,
    title: clean(link?.querySelector('strong')?.textContent || link?.getAttribute('aria-label') || lines[0] || ''),
    salary: lines.find((l) => SALARY_LINE.test(l) && l.length < 60) || '',
    statuses,
    logo: img ? (img.currentSrc || img.src) : '',
  };
}

// Remembered per job until the keywords change: the list is re-marked on every LinkedIn update.
const verdicts = new WeakMap(); // job data -> { words, v }
function verdict(id) {
  const d = cached(id);
  if (!d) return failed.has(id) ? 'err' : 'loading';
  const known = verdicts.get(d);
  if (known && known.words === state.words) return known.v;
  const hits = wordHits([d.title, d.location, d.descText].join('\n'));
  const v = hits.bad.length ? 'bad' : hits.good.length ? 'good' : 'ok';
  verdicts.set(d, { words: state.words, v });
  return v;
}

function applyMarker(id) {
  const el = state.cards.get(id);
  if (!el) return;
  const v = verdict(id);
  if (el.getAttribute('data-ijr') !== v) el.setAttribute('data-ijr', v);
}


let scanTimer = null;
function scheduleScan() {
  if (!state.active || scanTimer) return;
  scanTimer = setTimeout(() => { scanTimer = null; scanCards(); }, 250);
}

// LinkedIn changes text all the time (timestamps, counters). Only added or removed elements can change the list.
const observer = new MutationObserver((records) => {
  if (!state.active || scanTimer) return;
  for (const r of records) {
    if (r.target === document.head) continue;
    for (const n of r.addedNodes) if (n.nodeType === 1 && n !== ui?.host) { scheduleScan(); return; }
    for (const n of r.removedNodes) if (n.nodeType === 1) { scheduleScan(); return; }
  }
});

/* ============================================================ panel */
const GLOBAL_CSS = `
  [data-ijr]{position:relative}
  [data-ijr="good"]::before,[data-ijr="bad"]::before,[data-ijr="err"]::before{content:'';position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:0 2px 2px 0;z-index:5;pointer-events:none}
  [data-ijr="good"]::before{background:#1c7f49}
  [data-ijr="bad"]::before{background:#c2352b}
  [data-ijr="err"]::before{background:repeating-linear-gradient(#c2352b 0 3px,transparent 3px 6px)}

`;

const ICON = {
  close: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>',
};

const PANEL_HTML = `
  <div class="ijr-root">
    <section class="panel" aria-label="Job Reader">
      <div class="h h-n" data-h="n"></div><div class="h h-s" data-h="s"></div><div class="h h-e" data-h="e"></div><div class="h h-w" data-h="w"></div>
      <div class="h h-ne" data-h="ne"></div><div class="h h-nw" data-h="nw"></div><div class="h h-se" data-h="se"></div><div class="h h-sw" data-h="sw"></div>
      <header class="bar">
        <span class="wordmark">Job Reader</span><span class="stats"></span>
        <span class="spacer"></span>
        <button class="icon-btn aa" data-act="menu" title="Text, layout and keywords" aria-label="Display settings" aria-haspopup="true">Aa</button>
        <button class="icon-btn" data-act="hide" title="Hide Job Reader (F)" aria-label="Hide Job Reader">${ICON.close}</button>
        <div class="menu" hidden role="menu">
          <div class="row"><span>Text size</span><span class="seg">
            <button data-set="size:S">S</button><button data-set="size:M">M</button></span></div>
          <div class="row"><span>Font</span><span class="seg">
            <button data-set="font:serif" class="serif">Serif</button><button data-set="font:sans">Sans</button></span></div>
          <div class="row"><span>Layout</span><span class="seg">
            <button data-set="density:compact">Compact</button><button data-set="density:comfortable">Roomy</button></span></div>
          <div class="row"><span>Theme</span><span class="seg">
            <button data-set="theme:auto">Auto</button><button data-set="theme:light">Light</button><button data-set="theme:dark">Dark</button></span></div>
          <hr>
          <button class="item" data-act="dock">Put the card back next to the list</button>
          <button class="item" data-act="words">Keywords…</button>
          <button class="item" data-act="copy-diag">Copy page details for a bug report</button>
        </div>
      </header>
      <div class="detail"></div>
    </section>
    <button class="fab" data-act="show" hidden>Job Reader <kbd>F</kbd></button>
    <dialog class="words">
      <form method="dialog" class="words-form">
        <h2>Keywords</h2>
        <p class="hint">Jobs that mention these words get a mark in the LinkedIn list, and the words are highlighted in the text. Separate words with commas.</p>
        <label for="ijr-good">Highlight <span class="swatch good"></span></label>
        <textarea id="ijr-good" rows="3" placeholder="react, typescript, relocation"></textarea>
        <label for="ijr-bad">Flag <span class="swatch bad"></span></label>
        <textarea id="ijr-bad" rows="3" placeholder="on-site only, 10+ years, unpaid"></textarea>
        <div class="dialog-actions">
          <button class="btn ghost" value="cancel" formnovalidate>Cancel</button>
          <button class="btn primary" value="save">Save keywords</button>
        </div>
      </form>
    </dialog>
  </div>`;

function injectDocumentStyles() {
  const st = document.createElement('style');
  st.id = 'ijr-global';
  st.textContent = GLOBAL_CSS; // system fonts only: nothing to download
  (document.head || document.documentElement).appendChild(st);
}

function buildPanel() {
  const host = document.createElement('div');
  host.id = 'ijr-host';
  host.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;z-index:999;';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${PANEL_CSS}</style>${PANEL_HTML}`;
  document.documentElement.appendChild(host);
  return {
    host,
    root,
    base: $('.ijr-root', root),
    panel: $('.panel', root),
    detail: $('.detail', root),
    stats: $('.stats', root),
    fab: $('.fab', root),
    dialog: $('dialog', root),
    menu: $('.menu', root),
    bar: $('.bar', root),
  };
}

function currentTheme() {
  if (state.theme) return state.theme;
  const c = document.documentElement.classList;
  if (c.contains('theme--dark')) return 'dark';
  if (c.contains('theme--light')) return 'light';
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Where LinkedIn's list column and detail pane are, so the card covers exactly the detail pane.
function listBox() {
  const el = state.listEl && state.listEl.isConnected ? state.listEl : null;
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.left < window.innerWidth * 0.5 && r.right < window.innerWidth - 300 ? r : null;
}

function detailBox(minLeft) {
  let best = null;
  for (const el of document.querySelectorAll(DETAIL_PANE)) {
    const r = el.getBoundingClientRect();
    if (r.width < 320 || r.height < 200 || r.left < minLeft - 40) continue;
    if (!best || r.width * r.height > best.width * best.height) best = r;
  }
  return best;
}

const MIN_W = 360;
const MIN_H = 260;
function clampRect(r) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.max(MIN_W, Math.min(r.width, vw - 8));
  const height = Math.max(MIN_H, Math.min(r.height, vh - 8));
  return {
    width, height,
    left: Math.max(4 - width + 120, Math.min(r.left, vw - 120)),
    top: Math.max(0, Math.min(r.top, vh - 48)),
  };
}

let lastBox = '';
function layout() {
  if (!ui || !state.active) return;
  const nav = document.querySelector('#global-nav, .global-nav, header[role="banner"]');
  const navBottom = nav ? Math.max(0, Math.round(nav.getBoundingClientRect().bottom)) : 52;
  const list = listBox();
  const detail = list ? detailBox(list.right) : null;
  let left; let right; let top;
  if (list) {
    left = Math.round(detail ? Math.max(list.right, detail.left) : list.right) + 1;
    // No known detail pane: LinkedIn centres its layout, so mirror the list's left margin.
    right = window.innerWidth;
    top = Math.max(navBottom, Math.round(Math.min(list.top, detail ? detail.top : list.top)));
  } else {
    right = window.innerWidth;
    left = right - Math.round(window.innerWidth * 0.55);
    top = navBottom;
  }
  left = Math.max(240, Math.min(left, right - 380));
  const gap = 8; // the card floats a little inside LinkedIn's detail area
  let box = { left: left + gap, top: top + gap, width: right - left - gap * 2, height: window.innerHeight - top - gap * 2 };
  if (state.rect) box = clampRect(state.rect);
  // Runs after every LinkedIn update: touch the card's styles only when something actually moved.
  const key = `${box.left},${box.top},${box.width},${box.height},${!!state.rect}`;
  if (key !== lastBox) {
    lastBox = key;
    Object.assign(ui.panel.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`, right: 'auto', bottom: 'auto' });
    ui.panel.classList.toggle('narrow', box.width < 720);
    ui.panel.classList.toggle('free', !!state.rect);
  }
  // "Auto" theme follows LinkedIn's own theme switch.
  const theme = currentTheme();
  if (ui.base.dataset.theme !== theme) ui.base.dataset.theme = theme;
  fitColumns(false);
}

let layoutQueued = false;
function queueLayout() {
  if (layoutQueued) return;
  layoutQueued = true;
  requestAnimationFrame(() => { layoutQueued = false; layout(); });
}

const SIZES = { S: [13.5, 13], M: [15, 14.5] };
function applyDisplay() {
  if (!ui) return;
  ui.base.dataset.theme = currentTheme();
  ui.base.dataset.density = state.density;
  ui.base.dataset.font = state.font;
  const [desc, uiSize] = SIZES[state.size] || SIZES.M;
  ui.base.style.setProperty('--desc-size', `${desc}px`);
  ui.base.style.setProperty('--ui-size', `${uiSize}px`);
  for (const b of ui.root.querySelectorAll('.menu [data-set]')) {
    const [k, v] = b.dataset.set.split(':');
    const on = k === 'theme' ? (v === 'auto' ? !state.theme : state.theme === v) : state[k] === v;
    b.setAttribute('aria-pressed', String(on));
  }
}

function applyVisibility() {
  if (!ui) return;
  const shown = state.visible && !state.peek;
  ui.host.style.display = state.active ? '' : 'none';
  ui.panel.hidden = !shown;
  ui.fab.hidden = shown;
}

function setVisible(v) {
  state.visible = v;
  state.peek = false;
  savePrefs();
  applyVisibility();
  if (v) render();
}

function setPeek(v) {
  state.peek = v;
  applyVisibility();
  if (!v) render();
}

function updateStats() {
  if (!ui) return;
  const total = (state.items || []).length;
  const done = state.order.filter((id) => cached(id)).length;
  ui.stats.textContent = total ? `${total} jobs, ${done} ready` : 'List not found';
  ui.stats.classList.toggle('warn', !total);
}

/* ============================================================ rendering */
function render() {
  if (!ui || !state.visible || !state.active) return;
  const id = state.currentId;
  if (!id && !state.seenList && Date.now() - state.startedAt > 8000 && /^\/jobs\/(search|collections|search-results)/.test(location.pathname)) {
    ui.detail.innerHTML = `
      <div class="state">
        <h2>Job Reader can't find the job list on this page</h2>
        <p>LinkedIn may have changed how the list is built. Copy the page details below and open an issue on the project's GitHub page with them, so the list can be recognised again.</p>
        <button class="btn primary small" type="button" data-act="copy-diag">Copy page details</button>
      </div>`;
    return;
  }
  if (!id) {
    ui.detail.innerHTML = `
      <div class="state">
        <h2>Pick a job on the left</h2>
        <p>Job Reader loads every job in your LinkedIn list in the background, so each one opens instantly here, with a short summary on top.</p>
        <div class="keys">
          <kbd>J</kbd><span>Next job</span>
          <kbd>K</kbd><span>Previous job</span>
          <kbd>O</kbd><span>Open the job in a new tab</span>
          <kbd>T</kbd><span>Switch theme</span>
          <kbd>F</kbd><span>Hide or show Job Reader</span>
        </div>
      </div>`;
    return;
  }
  const d = cached(id);
  if (d) { renderJob(id, d); return; }
  // Saved earlier: a storage read takes a few milliseconds, so skip the loading skeleton.
  hydrate([id]);
  const saved = hydrating.get(id);
  if (saved) { saved.then(() => { if (state.currentId === id) render(); }); return; }
  // LinkedIn's own text is already on screen for this job: keep it while the full version loads.
  if (paneShown === id && paneData) { renderJob(id, paneData); return; }
  renderLoading(id);
  watchPane(id);
  loadJob(id, true).then(
    (dd) => {
      if (state.currentId !== id) return;
      // Already showing LinkedIn's own text and you started reading: keep your place, the full version is saved.
      if (paneShown === id && ui.detail.scrollTop > 40) return;
      renderJob(id, dd);
    },
    (err) => { if (state.currentId === id && paneShown !== id) renderError(id, err); },
  );
}

// Race LinkedIn: while our request is on its way, LinkedIn loads the same job into its own pane under the card.
// Whichever comes first is shown, so Job Reader is never slower than LinkedIn itself.
const PANE_DESC = '#job-details, .jobs-description__content, .jobs-description-content__text, .jobs-box__html-content, [class*="jobs-description-content__text"], [class*="jobs-description__content"]';
const PANE_TITLE = '.job-details-jobs-unified-top-card__job-title, .jobs-unified-top-card__job-title, .t-24.t-bold, h1';
const PANE_COMPANY = '.job-details-jobs-unified-top-card__company-name, .jobs-unified-top-card__company-name';
let paneWatch = null;
let paneShown = null;
let paneData = null;

function paneDesc() {
  for (const pane of document.querySelectorAll(DETAIL_PANE)) {
    const desc = pane.querySelector(PANE_DESC);
    if (desc) return { pane, desc };
  }
  return null;
}

function readPane(id, before) {
  const found = paneDesc();
  if (!found) return null;
  const { pane, desc } = found;
  const text = clean(desc.textContent);
  if (text.length < 150) return null;
  // Same job? Its own link in the pane is proof; otherwise the URL says this job and the text has changed.
  const linked = pane.querySelector(`a[href*="/jobs/view/${id}"], [data-job-id="${id}"]`);
  const urlId = new URL(location.href).searchParams.get('currentJobId') || (location.pathname.match(/\/jobs\/view\/(?:[^/]*-)?(\d{5,})/) || [])[1];
  if (!linked && !(urlId === id && text !== before)) return null;
  const body = desc.querySelector('.mt4, .jobs-box__html-content, [class*="description__text"]') || desc;
  const paneLines = domToLines(body);
  return {
    title: clean(pane.querySelector(PANE_TITLE)?.textContent),
    company: clean(pane.querySelector(PANE_COMPANY)?.textContent),
    companyUrl: '',
    location: '',
    posted: '',
    applicants: '',
    salary: '',
    criteria: [],
    applyUrl: '',
    descHtml: formatText(paneLines),
    descText: linesToText(paneLines),
  };
}

function watchPane(id) {
  clearInterval(paneWatch);
  paneShown = null;
  paneData = null;
  const before = clean(paneDesc()?.desc.textContent);
  const started = Date.now();
  const tick = () => {
    if (state.currentId !== id || cached(id) || Date.now() - started > 15000) { clearInterval(paneWatch); return; }
    let d = null;
    try { d = readPane(id, before); } catch { d = null; }
    if (!d || !d.descText) return;
    clearInterval(paneWatch);
    paneShown = id;
    paneData = d;
    renderJob(id, d);
  };
  paneWatch = setInterval(tick, 100);
}

const ICON_OPEN = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11 4h5v5M16 4l-7 7M14 12v3.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5H8"/></svg>';

function shortAgo(t) {
  return (t || '').replace(/^Posted\s*/i, '').replace(/\bminutes?\b/, 'min').replace(/\bhours?\b/, (m) => (m === 'hour' ? 'hour' : 'hours'));
}

function compactMoney(t) {
  return (t || '').replace(/\.00\b/g, '').replace(/\s*-\s*/g, ' – ');
}

function headHtml(id, d, info, s = null) {
  const job = { company: d?.company || '', logo: info?.logo || '' };
  const company = d?.companyUrl
    ? `<a class="co" href="${esc(d.companyUrl)}" target="_blank" rel="noopener">${esc(d.company)}</a>`
    : `<span class="co">${esc(d?.company || '')}</span>`;
  const meta = d?.company ? [company] : [];
  if (d?.location) meta.push(`<span>${esc(d.location)}</span>`);
  if (d?.posted) meta.push(`<span>${esc(shortAgo(d.posted))}</span>`);
  if (d?.applicants) meta.push(`<span>${esc(d.applicants)}</span>`);
  const pills = [];
  const pill = (cls, text, title) => pills.push(`<span class="pill ${cls}"${title ? ` title="${esc(title)}"` : ''}>${esc(text)}</span>`);
  if (s) {
    if (s.experience) pill('exp', `${s.experience.value.replace(/years?/, 'yrs')} experience`, s.experience.others?.length ? `Also mentioned: ${s.experience.others.join(', ')}` : '');
    if (s.salary) pill('pay', compactMoney(s.salary.value));
    if (s.level) pill('', s.level);
    const work = [s.mode, s.type].filter(Boolean).join(', ');
    if (work) pill('', work);
  }
  for (const x of info?.statuses || []) pill(x.cls === 'easy' ? 'easy' : x.cls === 'applied' ? 'applied' : 'quiet', x.text, 'From your LinkedIn account');
  for (const f of s?.flags || []) pill(f.cls === 'bad' ? 'bad' : 'good', f.text);
  return `
    <header class="jhead2">
      ${logoHtml(job)}
      <div class="jt">
        <div class="row1">
          <h1>${esc(d?.title || info?.title || 'Loading…')}</h1>
          <div class="acts">
            <button class="btn soft" type="button" data-act="apply" title="Steps aside so you can use LinkedIn's Apply and Save buttons">Apply on LinkedIn</button>
            ${d?.applyUrl ? `<a class="btn quiet" href="${esc(d.applyUrl)}" target="_blank" rel="noopener" title="Apply on the company's own site">Company site</a>` : ''}
            <a class="icon-quiet" href="/jobs/view/${encodeURIComponent(id)}/" target="_blank" rel="noopener" title="Open in a new tab (O)" aria-label="Open in a new tab">${ICON_OPEN}</a>
          </div>
        </div>
        <div class="meta">${meta.join('')}</div>
        ${pills.length ? `<div class="pills">${pills.join('')}</div>` : ''}
      </div>
    </header>`;
}

function renderLoading(id) {
  const info = cardInfo(id);
  ui.detail.innerHTML = `<div class="page">${headHtml(id, null, info)}
    <div class="desc">${['92%', '86%', '95%', '60%', '', '40%', '88%', '91%', '75%'].map((w) => (w ? `<div class="skel" style="width:${w}"></div>` : '<br>')).join('')}</div></div>`;
}

function renderError(id, err) {
  const info = cardInfo(id);
  ui.detail.innerHTML = `<div class="page">${headHtml(id, null, info)}
    <section class="glass full"><p class="none">The description did not load: ${esc(err?.message || 'unknown error')}.</p>
      <button class="btn quiet" type="button" data-act="retry" style="margin-top:10px">Try again</button></section></div>`;
}

function renderJob(id, d) {
  const info = cardInfo(id);
  const job = { title: d.title || info?.title || '', location: info?.text || '', salary: info?.salary || '' };
  const crit = d.criteria.filter((c) => !/seniority|employment type/i.test(c.k));
  ui.detail.innerHTML = `
    <article class="page">
      <div class="head-slot"></div>
      <div class="desc">${d.descHtml}</div>
      ${crit.length ? `<div class="criteria">${crit.map((c) => `<span>${esc(c.k)} <b>${esc(c.v)}</b></span>`).join('')}</div>` : ''}
    </article>`;
  const desc = $('.desc', ui.detail);
  // Simple, safe highlights only: years of experience, money, and your own keywords.
  try { markText(desc); } catch (e) { console.warn('[Job Reader] highlight failed', e); }
  let s = null;
  try { s = summarize(desc, job, d); } catch (e) { console.warn('[Job Reader] summary failed', e); }
  $('.head-slot', ui.detail).outerHTML = headHtml(id, d, info, s);
  ui.detail.dataset.card = info ? '1' : '0';
  ui.detail.scrollTop = 0;
  fitColumns();
}

// Two columns only when the whole posting then fits in the card, so you never read down and back up.
let lastFit = '';
function fitColumns(force = true) {
  if (!ui) return;
  const desc = ui.detail.querySelector('.desc');
  if (!desc) return;
  const pr = ui.panel.getBoundingClientRect();
  const key = `${Math.round(pr.width)}x${Math.round(pr.height)}:${state.size}`;
  if (!force && key === lastFit) return;
  lastFit = key;
  desc.classList.remove('cols');
  if (pr.width < 760) return;
  const avail = ui.detail.getBoundingClientRect().bottom - desc.getBoundingClientRect().top + ui.detail.scrollTop - 16;
  if (desc.scrollHeight <= avail) return; // already fits in one column
  desc.classList.add('cols');
  if (desc.scrollHeight > avail) desc.classList.remove('cols');
}

function copyDiagnostics(btn) {
  const count = (sel) => document.querySelectorAll(sel).length;
  const hrefs = [...document.querySelectorAll('a[href*="job"]')].slice(0, 12).map((a) => a.getAttribute('href').replace(/[?&](trk|refId|trackingId|eBP)[^&]*/g, '').slice(0, 120));
  const info = {
    version: hasChrome ? chrome.runtime.getManifest().version : 'dev',
    path: location.pathname,
    params: [...new URLSearchParams(location.search).keys()],
    found: state.order.length,
    counts: {
      occludable: count('[data-occludable-job-id]'), jobId: count('[data-job-id]'), urn: count('[data-entity-urn*="jobPosting"]'),
      viewLinks: count('a[href*="/jobs/view/"]'), currentJobIdLinks: count('a[href*="currentJobId="]'), li: count('li'),
    },
    sampleLinks: hrefs,
    structure: [...document.querySelectorAll('a[href*="/jobs/view/"], a[href*="currentJobId="]')].slice(0, 3).map((a) => {
      const chain = [];
      for (let n = a, i = 0; n && n !== document.body && i < 10; n = n.parentElement, i++) {
        const cls = (n.getAttribute('class') || '').split(/\s+/).filter(Boolean).slice(0, 3).join('.');
        const data = n.getAttributeNames().filter((x) => x.startsWith('data-') || x === 'role' || x === 'componentkey').join(',');
        const r = n.getBoundingClientRect();
        chain.push(`${n.tagName.toLowerCase()}${cls ? `.${cls}` : ''}${data ? `[${data}]` : ''} @${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      return chain;
    }),
    sampleDataAttrs: [...new Set([...document.querySelectorAll('main *')].slice(0, 4000).flatMap((el) => el.getAttributeNames().filter((n) => n.startsWith('data-'))))].slice(0, 40),
  };
  navigator.clipboard.writeText(JSON.stringify(info, null, 2)).then(() => { btn.textContent = 'Copied. Paste it in your message'; }, () => { btn.textContent = 'Could not copy'; });
}

/* ============================================================ selection */
function selectJob(id) {
  if (!id) return;
  state.currentId = id;
  render();
}

function itemIndex() {
  const items = state.items || [];
  let i = items.findIndex((it) => it.id && it.id === state.currentId);
  if (i === -1 && state.lastItem) i = items.findIndex((it) => it.el === state.lastItem);
  if (i === -1) i = items.findIndex((it) => it.el.matches('[aria-current="page"], [aria-selected="true"], [class*="active"]') || it.el.querySelector('[aria-current="page"], [class*="--active"]'));
  return i;
}

// Make LinkedIn open this card, the way a click on it would.
let clickTimer = null;
function clickCard(el) {
  clearTimeout(clickTimer);
  const before = location.href;
  const target = el.querySelector('[data-job-id], [role="button"]') || el;
  target.click();
  clickTimer = setTimeout(() => {
    if (location.href !== before || state.lastItem !== el) return;
    const link = el.querySelector('a[href*="currentJobId="], a[href*="/jobs/view/"]');
    if (link) link.click();
  }, 450);
}

function move(delta) {
  scanCards();
  const items = state.items || [];
  if (!items.length) { updateStats(); return; }
  let i = itemIndex();
  i = i === -1 ? 0 : Math.max(0, Math.min(items.length - 1, i + delta));
  const it = items[i];
  state.lastItem = it.el;
  it.el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  if (it.id) selectJob(it.id);
  clickCard(it.el);
}

function dock() {
  state.rect = null;
  savePrefs();
  layout();
}

function toggleTheme() {
  state.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  savePrefs();
  applyDisplay();
}

function openWords() {
  $('#ijr-good', ui.root).value = state.words.good.join(', ');
  $('#ijr-bad', ui.root).value = state.words.bad.join(', ');
  ui.dialog.showModal();
}

function wireUi() {
  // Company logos that fail to load fall back to initials.
  ui.root.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const logo = img.closest('.logo');
    if (!logo) return;
    img.remove();
    logo.textContent = logo.dataset.initials || '';
  }, true);
  ui.root.addEventListener('click', (e) => {
    const set = e.target.closest('[data-set]');
    if (set) {
      const [k, v] = set.dataset.set.split(':');
      state[k] = k === 'theme' && v === 'auto' ? null : v;
      savePrefs();
      applyDisplay();
      layout();
      return;
    }
    if (!ui.menu.hidden && !e.target.closest('.menu, [data-act="menu"]')) ui.menu.hidden = true;
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === 'hide') setVisible(false);
    else if (act === 'apply') setPeek(true);
    else if (act === 'show') { if (state.peek) setPeek(false); else setVisible(true); }
    else if (act === 'copy-diag') { copyDiagnostics(btn); setTimeout(() => { if (ui.menu.contains(btn)) btn.textContent = 'Copy page details for a bug report'; }, 2500); }
    else if (act === 'words') { ui.menu.hidden = true; openWords(); }
    else if (act === 'menu') { ui.menu.hidden = !ui.menu.hidden; applyDisplay(); }
    else if (act === 'retry') render();
    else if (act === 'dock') { ui.menu.hidden = true; dock(); }
  });
  ui.dialog.addEventListener('close', () => {
    if (ui.dialog.returnValue !== 'save') return;
    const parse = (v) => [...new Set(v.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean))];
    state.words = { good: parse($('#ijr-good', ui.root).value), bad: parse($('#ijr-bad', ui.root).value) };
    savePrefs();
    state.order.forEach(applyMarker);
    render();
  });
  // Resize from any edge or corner; move by dragging the header; double-click the header to put it back.
  const startDrag = (e, mode) => {
    e.preventDefault();
    const start = ui.panel.getBoundingClientRect();
    const sx = e.clientX;
    const sy = e.clientY;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    ui.panel.classList.add('dragging');
    const onMove = (ev) => {
      const dx = ev.clientX - sx;
      const dy = ev.clientY - sy;
      let { left, top, width, height } = start;
      if (mode === 'move') { left += dx; top += dy; } else {
        if (mode.includes('e')) width = start.width + dx;
        if (mode.includes('s')) height = start.height + dy;
        if (mode.includes('w')) { width = Math.max(MIN_W, start.width - dx); left = start.right - width; }
        if (mode.includes('n')) { height = Math.max(MIN_H, start.height - dy); top = start.bottom - height; }
      }
      state.rect = { left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) };
      layout();
    };
    const onUp = () => {
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerup', onUp);
      ui.panel.classList.remove('dragging');
      savePrefs();
    };
    target.addEventListener('pointermove', onMove);
    target.addEventListener('pointerup', onUp);
  };
  ui.root.querySelectorAll('.h').forEach((h) => h.addEventListener('pointerdown', (e) => startDrag(e, h.dataset.h)));
  ui.bar.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('button, .menu')) return;
    startDrag(e, 'move');
  });
  ui.bar.addEventListener('dblclick', (e) => {
    if (e.target.closest('button, .menu')) return;
    dock();
  });
}

/* ============================================================ page events */
function onClick(e) {
  if (!state.active) return;
  if (ui && !ui.menu.hidden && !e.composedPath().some((n) => n === ui.menu || (n instanceof Element && n.dataset?.act === 'menu'))) ui.menu.hidden = true;
  for (const n of e.composedPath()) {
    if (n === document.body || n === ui?.host) return;
    if (n instanceof Element && state.itemSet?.has(n)) {
      if (state.peek) setPeek(false);
      state.lastItem = n;
      const id = elToId.get(n) || state.items.find((it) => it.el === n)?.id;
      if (id && id !== state.currentId) selectJob(id);
      return;
    }
  }
}

// Mouse resting on a job in the list: load it next, so it is usually ready by the time you click.
let hoverTimer = null;
let hoverEl = null;
function onHover(e) {
  if (!state.active || !state.itemSet) return;
  let el = null;
  for (const n of e.composedPath()) {
    if (n === document.body) break;
    if (n instanceof Element && state.itemSet.has(n)) { el = n; break; }
  }
  if (el === hoverEl) return;
  hoverEl = el;
  clearTimeout(hoverTimer);
  if (!el) return;
  hoverTimer = setTimeout(() => {
    const id = elToId.get(el) || state.items.find((it) => it.el === el)?.id;
    if (id && !cached(id)) loadJob(id, 'soon').catch(() => {});
  }, 90);
}

function onKey(e) {
  if (!state.active || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.composedPath()[0];
  if (t instanceof Element && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
  if (ui?.dialog.open) return;
  if (e.key === 'Escape' && ui && !ui.menu.hidden) { ui.menu.hidden = true; return; }
  // e.code works on any keyboard layout
  const handlers = {
    KeyF: () => (state.peek ? setPeek(false) : setVisible(!state.visible)),
    KeyJ: () => state.visible && move(1),
    KeyK: () => state.visible && move(-1),
    KeyO: () => state.visible && state.currentId && window.open(`/jobs/view/${state.currentId}/`, '_blank', 'noopener'),
    KeyT: () => state.visible && toggleTheme(),
  };
  const fn = handlers[e.code];
  if (!fn || (e.code !== 'KeyF' && (!state.visible || state.peek))) return;
  e.preventDefault();
  e.stopPropagation();
  fn();
}

let lastUrl = '';
let starting = false;
function checkRoute() {
  if (location.href === lastUrl) return;
  const onJobs = /^\/jobs(\/|$)/.test(location.pathname);
  // Nothing is built or read on the feed, messages or profiles: Job Reader starts on the first Jobs page.
  if (onJobs && !ui) {
    if (!starting) { starting = true; init().then(checkRoute); }
    return;
  }
  lastUrl = location.href;
  const wasActive = state.active;
  state.active = onJobs;
  if (state.active && !wasActive) state.peek = /^\/jobs\/view\//.test(location.pathname);
  if (ui && state.active !== wasActive) {
    if (state.active) observer.observe(document.documentElement, { childList: true, subtree: true });
    else { observer.disconnect(); clearTimeout(scanTimer); scanTimer = null; }
  }
  applyVisibility();
  if (!state.active) return;
  layout();
  const view = location.pathname.match(/^\/jobs\/view\/(?:[^/]*-)?(\d{5,})/);
  const cur = view ? view[1] : new URL(location.href).searchParams.get('currentJobId');
  if (cur && /^\d+$/.test(cur)) {
    if (state.lastItem && !elToId.get(state.lastItem)) { state.learned.set(state.lastItem, cur); elToId.set(state.lastItem, cur); }
    if (cur !== state.currentId) selectJob(cur);
  } else if (!state.currentId) render();
  scheduleScan();
}

if (hasChrome && chrome.runtime?.onMessage) {
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg?.type === 'ijr-toggle' && state.active) { if (state.peek) setPeek(false); else setVisible(!state.visible); }
  });
}

/* ============================================================ start */
async function init() {
  injectDocumentStyles();
  const got = await storage.get([INDEX_KEY, PREFS_KEY]);
  const prefs = got[PREFS_KEY] || {};
  if (prefs.words) state.words = prefs.words;
  // People who never changed the old defaults get the new ones (no false "citizenship" flags).
  if (prefs.words && !prefs.words.good?.length && JSON.stringify(prefs.words.bad) === JSON.stringify(OLD_DEFAULT_BAD)) state.words = { ...DEFAULT_WORDS };
  if (prefs.theme) state.theme = prefs.theme;
  if (prefs.size) state.size = prefs.size === 'S' ? 'S' : 'M';
  if (prefs.font) state.font = prefs.font;
  if (prefs.density) state.density = prefs.density;
  if (prefs.rect && prefs.rect.width > 0) state.rect = prefs.rect;
  if (typeof prefs.visible === 'boolean') state.visible = prefs.visible;
  index = got[INDEX_KEY] || {};
  state.startedAt = Date.now();
  ui = buildPanel();
  applyDisplay();
  wireUi();
  // Re-check for the diagnostics message once LinkedIn had time to render its list.
  setTimeout(() => { if (!state.currentId) render(); }, 8500);
  setTimeout(sweepStore, 15000);
  document.addEventListener('click', onClick, true);
  document.addEventListener('pointerover', onHover, { capture: true, passive: true });
  document.addEventListener('keydown', onKey, true);
  window.addEventListener('resize', queueLayout);
  window.addEventListener('scroll', queueLayout, { passive: true });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', layout);
}

setInterval(checkRoute, 400);
checkRoute();

})();
