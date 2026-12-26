/* ============================================================
   Core: الحالة، التخزين، الأيقونات، الراوتر، الهيدر، التاب بار
   ============================================================ */
const STORE_KEY = 'khatwa_d8';

const DEFAULT_STATE = {
  auth: null,                 // {name, email, role}
  route: '#/home',
  theme: 'light',
  accent: '#1D5FA8',
  lang: 'ar',
  enrolled: ['c1', 'c3'],
  progress: { c1: { lesson: 'l3', pct: 46 }, c3: { lesson: 'l1', pct: 12 } },
  completed: { c1: ['l1', 'l2'] },
  saved: ['c3', 'c8'],
  notes: {},
  ratings: {},
  notifRead: [],
  wallet: 240,
  cart: [],
  quiz: {},
  orders: [],
  tickets: [],
  seenSplash: false,
  adminTab: 'overview',
  teachersView: 'list',
  courseFilter: 'all',
  teacherFilter: 'all'
};

let S = load();

function load() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { s = {}; }
  return Object.assign({}, DEFAULT_STATE, s, {
    progress: Object.assign({}, DEFAULT_STATE.progress, s.progress || {}),
    completed: Object.assign({}, DEFAULT_STATE.completed, s.completed || {}),
    notes: Object.assign({}, s.notes || {}),
    ratings: Object.assign({}, s.ratings || {})
  });
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {}
}

/* ---------- helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n) => Number(n || 0).toLocaleString('en-US');
const t = (k) => (DATA.i18n[S.lang] && DATA.i18n[S.lang][k]) || (DATA.i18n.ar[k] || k);
const money = (n) => `<b>${num(n)}</b><small>ج.م</small>`;
const byId = (arr, id) => arr.find(x => x.id === id);
const course = (id) => byId(DATA.courses, id);
const teacher = (id) => byId(DATA.teachers, id);
const isEnrolled = (id) => S.enrolled.indexOf(id) > -1 || (course(id) && course(id).free);
const isSaved = (id) => S.saved.indexOf(id) > -1;
const teacherOf = (c) => teacher(c.teacher);

/* ---------- icons ---------- */
const ICON = {
  home: '<path d="M3 10.6 12 3l9 7.6"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.8 20v-5.4h4.4V20"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 18.2h16"/>',
  layers: '<path d="M12 3 3 7.5l9 4.5 9-4.5z"/><path d="M3 12.2 12 16.7l9-4.5"/><path d="M3 16.6 12 21l9-4.4"/>',
  store: '<path d="M4 9h16l-1 11H5z"/><path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 20.2c.9-3.6 3.8-5.6 7.2-5.6s6.3 2 7.2 5.6"/>',
  bell: '<path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.4 5.6 1.4 5.6H4.6S6 13.5 6 9.5"/><path d="M10 18.5a2 2 0 0 0 4 0"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  fwd: '<path d="M9 5l7 7-7 7"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
  unlock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.3-1.3"/>',
  play: '<path d="M8 5.5v13l10-6.5z"/>',
  pause: '<rect x="8" y="5.5" width="3" height="13" rx="1"/><rect x="13.5" y="5.5" width="3" height="13" rx="1"/>',
  star: '<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/>',
  check: '<path d="m5 12.6 4.4 4.4L19 6.6"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="m20 20-4.2-4.2"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
  list: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  wallet: '<rect x="3.5" y="6" width="17" height="12" rx="3"/><path d="M16 12h2.5"/><path d="M3.5 9.5h17"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M4.2 7.6l1.9 1.1M17.9 15.3l1.9 1.1M4.2 16.4l1.9-1.1M17.9 8.7l1.9-1.1"/>',
  support: '<path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1"/><rect x="2.8" y="12.6" width="3.6" height="5.4" rx="1.6"/><rect x="17.6" y="12.6" width="3.6" height="5.4" rx="1.6"/><path d="M19.4 18v.6a2.6 2.6 0 0 1-2.6 2.6h-2.6"/>',
  logout: '<path d="M14 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H14"/><path d="M17 8.5 20.5 12 17 15.5"/><path d="M10 12h10.5"/>',
  shield: '<path d="M12 3.2 5 6v6c0 4.4 3 7.6 7 8.8 4-1.2 7-4.4 7-8.8V6z"/><path d="m9 12 2.2 2.2L15.4 10"/>',
  quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.1 1-1.1 1.9"/><path d="M12 17.2h.01"/>',
  notes: '<path d="M6 3.5h9L19 8v12.5H6z"/><path d="M14.5 3.5V8H19"/><path d="M9 12.5h7M9 16h5"/>',
  download: '<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M5 19h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  users: '<circle cx="9" cy="8.4" r="3.2"/><path d="M3.4 19.5c.7-3 3-4.7 5.6-4.7s4.9 1.7 5.6 4.7"/><path d="M16 5.6a3 3 0 0 1 0 5.6"/><path d="M17.6 14.9c1.6.6 2.7 2.2 3.1 4.3"/>',
  tag: '<path d="M4 11.5V5.2A1.2 1.2 0 0 1 5.2 4h6.3L20 12.5 12.5 20z"/><circle cx="8" cy="8" r="1.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  verified: '<path d="m12 3 2.3 1.8 2.9-.2.9 2.8 2.4 1.7-1.2 2.7 1.2 2.7-2.4 1.7-.9 2.8-2.9-.2L12 21l-2.3-1.8-2.9.2-.9-2.8L3.5 14.9l1.2-2.7L3.5 9.5l2.4-1.7.9-2.8 2.9.2z"/><path d="m8.8 12.2 2.2 2.2 4.2-4.2"/>',
  bookmark: '<path d="M6.5 4.5h11v16l-5.5-4-5.5 4z"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  calc: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8 8h8"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/>',
  phone: '<path d="M7.5 3.8 9.9 8 8 10.2c.9 2.3 2.5 3.9 4.8 4.8L15 13.2l4.2 2.4c.5.3.7.9.5 1.4l-.9 2.1c-.3.7-1 1.1-1.8 1C9.7 19.4 4.6 14.3 3.9 6.9c-.1-.8.3-1.5 1-1.8l2.1-.9c.5-.2 1.1 0 1.4.5"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.4 3.4V16H6.5A2.5 2.5 0 0 1 4 13.5z"/>',
  pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21"/><circle cx="12" cy="10" r="2.4"/>',
  home2: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 10v9.5h12V10"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/>',
  trash: '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>'
};
function icon(name, cls) {
  const p = ICON[name] || '';
  return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}
function solidIcon(name, cls) {
  const p = ICON[name] || '';
  return `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">${p}</svg>`;
}

/* ---------- avatar art (illustrated, no real faces) ---------- */
function avatar(id, size) {
  const seed = Number(id) || 1;
  const skins = ['#E7C6A6', '#D9AE86', '#F0D5BB', '#C99468', '#E3BE9C', '#D2A47A'];
  const hairs = ['#221A14', '#3A2A1E', '#1A1410', '#4A3628'];
  const cloths = ['#0B2440', '#123456', '#1D5FA8', '#26405C', '#0F3B57'];
  const skin = skins[(seed * 3) % skins.length];
  const hair = hairs[(seed * 2) % hairs.length];
  const cloth = cloths[(seed * 5) % cloths.length];
  const hijab = seed === 4 || seed === 6;
  const glasses = seed === 2 || seed === 5;
  const beard = seed === 3 || seed === 5;
  const head = hijab
    ? `<path d="M50 20c-13 0-21 9-21 21 0 9 3 15 3 20h36c0-5 3-11 3-20 0-12-8-21-21-21z" fill="${hair}" opacity=".95"/>
       <path d="M50 24c-9.6 0-16 7-16 17 0 6 1.6 10.4 2.6 14.4h26.8C64.4 51.4 66 47 66 41c0-10-6.4-17-16-17z" fill="${skin}"/>
       <path d="M28 62c2 10 8 16 22 16s20-6 22-16c-6 4-13 6-22 6s-16-2-22-6z" fill="${hair}" opacity=".92"/>`
    : `<path d="M50 22c-11 0-18 7.6-18 18.4C32 51 35 56 35 60h30c0-4 3-9 3-19.6C68 29.6 61 22 50 22z" fill="${hair}"/>
       <path d="M50 26c-8.4 0-14 6.2-14 15 0 8.6 6.2 15.4 14 15.4S64 49.6 64 41c0-8.8-5.6-15-14-15z" fill="${skin}"/>`;
  const beardSvg = beard ? `<path d="M38 46c1.4 8 6 13 12 13s10.6-5 12-13c-2.4 4-6.6 6-12 6s-9.6-2-12-6z" fill="${hair}" opacity=".85"/>` : '';
  const glassSvg = glasses ? `<g stroke="#20303F" stroke-width="1.6" fill="none" opacity=".85"><rect x="36" y="38" width="11" height="8" rx="3"/><rect x="53" y="38" width="11" height="8" rx="3"/><path d="M47 41.5h6"/></g>` : '';
  return `<svg viewBox="0 0 100 100" width="${size || '100%'}" height="${size || '100%'}" aria-hidden="true">
    <defs><linearGradient id="bg${seed}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#DCE9F6"/><stop offset="1" stop-color="#BBD3EA"/></linearGradient></defs>
    <rect width="100" height="100" fill="url(#bg${seed})"/>
    <path d="M50 66c-14 0-25 8-27 22h54c-2-14-13-22-27-22z" fill="${cloth}"/>
    <path d="M50 66c-5 0-9 1.4-12.4 4L50 82l12.4-12c-3.4-2.6-7.4-4-12.4-4z" fill="#fff" opacity=".92"/>
    ${head}${beardSvg}${glassSvg}
  </svg>`;
}

/* ---------- cover art ---------- */
const COVER_ICON = {
  nursing: '<path d="M6 8.5a3.5 3.5 0 0 1 5-3.2l2 1.1 2-1.1a3.5 3.5 0 1 1 3.4 5.8l-6.6 6.2a1.4 1.4 0 0 1-1.9 0L4.3 11.3"/><path d="M12 9v6M9 12h6"/>',
  code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="M13.5 6 10.5 18"/>',
  physics: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>',
  chemistry: '<path d="M9 3h6"/><path d="M10 3v5.5L5.5 17a2.5 2.5 0 0 0 2.2 3.5h8.6a2.5 2.5 0 0 0 2.2-3.5L14 8.5V3"/><path d="M7.5 14h9"/>',
  survey: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  aviation: '<path d="M3 13.5 21 7l-3.5 8.5-5-1.5-2 4-1.5-4.5z"/>',
  business: '<rect x="3.5" y="7.5" width="17" height="11" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3.5 12.5h17"/>',
  biology: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5c-3 3-3 5.5 0 8.5s3 5.5 0 8.5"/><path d="M12 3.5c3 3 3 5.5 0 8.5s-3 5.5 0 8.5"/>',
  study: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5z"/><path d="M8 8h8M8 11.5h5"/>'
};
function coverArt(subject, opts) {
  opts = opts || {};
  const ic = COVER_ICON[subject] || COVER_ICON.study;
  return `<div class="cover ${opts.small ? 'sm' : ''}" data-subject="${subject}">
    <div class="cv-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></div>
    ${opts.chip ? `<span class="chip glass chip-img">${esc(opts.chip)}</span>` : ''}
    ${opts.bookmark !== false && opts.courseId ? `<button class="bookmark ${isSaved(opts.courseId) ? 'on' : ''}" data-act="save" data-id="${opts.courseId}" aria-label="حفظ">${icon('bookmark')}</button>` : ''}
    ${opts.title !== false ? `<div class="cv-label">
      <div class="cv-kicker">${esc(opts.kicker || DATA.academy.latin)}</div>
      <div class="cv-title">${esc(opts.title || '')}</div>
    </div>` : ''}
  </div>`;
}

function stars(rating, count) {
  const full = Math.round(rating);
  let out = '<span class="stars">';
  for (let i = 0; i < 5; i++) out += solidIcon('star', i < full ? '' : 'dim');
  out += '</span>';
  return `<span class="rate-line">${out}<b>${rating}</b>${count != null ? `<span>(${num(count)})</span>` : ''}</span>`;
}
