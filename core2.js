/* ============================================================
   Router + Shell (header / tabbar / sheet / toast)
   ============================================================ */
const VIEWS = {};
const TITLES = {
  home: 'home', courses: 'courses', course: 'courses', lesson: 'courses', quiz: 'quiz',
  teachers: 'teachers', teacher: 'teachers', packages: 'packages', store: 'store',
  account: 'account', myCourses: 'myCourses', saved: 'saved', notifications: 'notifications',
  wallet: 'wallet', settings: 'settings', support: 'support', admin: 'admin', auth: 'login'
};
const TAB_ROUTES = [
  { id: 'home', hash: '#/home', icon: 'home' },
  { id: 'courses', hash: '#/courses', icon: 'book' },
  { id: 'packages', hash: '#/packages', icon: 'layers' },
  { id: 'store', hash: '#/store', icon: 'store' },
  { id: 'account', hash: '#/account', icon: 'user' }
];

function parseHash() {
  const raw = (location.hash || '#/home').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  const view = parts[0] || 'home';
  const params = parts.slice(1);
  const qIndex = params.findIndex(p => p.indexOf('?') > -1);
  let query = {};
  if (qIndex > -1) {
    const qs = params[qIndex].split('?')[1] || '';
    params[qIndex] = params[qIndex].split('?')[0];
    qs.split('&').forEach(pair => { const [k, v] = pair.split('='); if (k) query[k] = decodeURIComponent(v || ''); });
  }
  return { view, params: params.filter(Boolean), query, raw };
}

function go(hash, opts) {
  opts = opts || {};
  if (location.hash === hash) { render(); return; }
  location.hash = hash;
}
function back() {
  if (history.length > 1) history.back(); else go('#/home');
}

function tabIdFor(view) {
  if (['home'].includes(view)) return 'home';
  if (['courses', 'course', 'lesson', 'quiz'].includes(view)) return 'courses';
  if (['packages'].includes(view)) return 'packages';
  if (['store'].includes(view)) return 'store';
  if (['account', 'myCourses', 'saved', 'notifications', 'wallet', 'settings', 'support', 'admin'].includes(view)) return 'account';
  if (['teachers', 'teacher'].includes(view)) return 'courses';
  return 'home';
}

/* ---------- header ---------- */
function headerHTML(r) {
  const v = r.view;
  const isRoot = ['home', 'courses', 'packages', 'store', 'account'].includes(v);
  const brand = `<div class="hdr-brand">
      <img class="hdr-logo" src="logo-mark.png" alt="الخطوة أكاديمي">
    </div>`;
  const title = `<div class="hdr-brand" style="min-width:0">
      <div style="min-width:0">
        <div class="hdr-title">${esc(hdrTitle(r))}</div>
        ${hdrSub(r) ? `<div class="hdr-sub">${esc(hdrSub(r))}</div>` : ''}
      </div>
    </div>`;
  const unread = DATA.notifs.filter(n => n.unread && S.notifRead.indexOf(n.id) < 0).length;
  return `
    ${!isRoot ? `<button class="icon-btn back-btn" data-act="back" aria-label="${t('back')}">${icon('back')}</button>` : ''}
    ${isRoot ? brand : title}
    <div class="hdr-actions">
      ${isRoot && S.auth ? `<button class="icon-btn" data-act="go" data-href="#/notifications" aria-label="${t('notifications')}">${icon('bell')}${unread ? '<span class="dot"></span>' : ''}</button>` : ''}
      ${isRoot && S.auth ? `<button class="icon-btn" data-act="go" data-href="#/account" aria-label="${t('account')}" style="padding:0;overflow:hidden;border:none">${avatar(S.auth.avatar || 1)}</button>` : ''}
      ${!isRoot && S.auth ? `<button class="icon-btn" data-act="go" data-href="#/support" aria-label="${t('support')}">${icon('support')}</button>` : ''}
    </div>`;
}
function hdrTitle(r) {
  switch (r.view) {
    case 'course': { const c = course(r.params[0]); return c ? c.title : t('courses'); }
    case 'lesson': { const c = course(r.params[0]); return c ? c.title : t('courses'); }
    case 'teacher': { const x = teacher(r.params[0]); return x ? x.name : t('teachers'); }
    case 'quiz': return t('quiz');
    default: return t(TITLES[r.view] || 'home');
  }
}
function hdrSub(r) {
  if (r.view === 'lesson') {
    const c = course(r.params[0]);
    const lessonId = r.params[1];
    if (!c) return '';
    for (const ch of c.chapters) { const l = ch.lessons.find(x => x.id === lessonId); if (l) return l.t; }
  }
  if (r.view === 'course') { const c = course(r.params[0]); return c ? c.catLabel : ''; }
  if (r.view === 'teacher') { const x = teacher(r.params[0]); return x ? x.subject : ''; }
  if (r.view === 'home') return DATA.academy.line;
  return '';
}

/* ---------- tabbar ---------- */
function tabbarHTML(r) {
  if (!S.auth) return '';
  const active = tabIdFor(r.view);
  return TAB_ROUTES.map(tb => `<button class="tab ${active === tb.id ? 'on' : ''}" data-act="go" data-href="${tb.hash}">
      ${icon(tb.icon)}<span>${esc(t(tb.id))}</span></button>`).join('');
}

/* ---------- render ---------- */
let lastScrollY = 0;
function render() {
  const r = parseHash();
  if (!S.auth && r.view !== 'auth' && r.view !== 'splash') {
    S.route = '#/auth'; save();
    location.hash = '#/auth';
    return;
  }
  const view = VIEWS[r.view];
  if (!view) { location.hash = S.auth ? '#/home' : '#/auth'; return; }

  S.route = location.hash || '#/home'; save();

  const hdr = $('#hdr');
  const main = $('#main');
  const tab = $('#tabbar');

  const bare = ['splash', 'auth'].includes(r.view);
  hdr.style.display = bare ? 'none' : 'flex';
  tab.style.display = bare || !S.auth ? 'none' : 'grid';
  hdr.innerHTML = bare ? '' : headerHTML(r);
  hdr.classList.remove('hidden');

  main.classList.toggle('no-tab', bare || !S.auth);
  const html = view(r);
  main.innerHTML = bare ? html : `<div class="view">${html}</div>`;
  tab.innerHTML = bare ? '' : tabbarHTML(r);
  tab.classList.remove('hidden');

  applyAppearance();
  window.scrollTo({ top: 0, behavior: 'auto' });
  document.title = `${hdrTitle(r)} — ${DATA.academy.name}`;
}

function applyAppearance() {
  const root = document.documentElement;
  root.setAttribute('data-theme', S.theme === 'dark' ? 'dark' : 'light');
  root.style.setProperty('--accent', S.accent);
  root.setAttribute('dir', S.lang === 'en' ? 'ltr' : 'rtl');
  root.setAttribute('lang', S.lang === 'en' ? 'en' : 'ar');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', S.theme === 'dark' ? '#061320' : '#0B2440');
}

/* ---------- toast / sheet ---------- */
function toast(msg) {
  const host = $('#toast-host');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; el.style.transition = 'all .3s'; }, 2100);
  setTimeout(() => el.remove(), 2500);
}

function openSheet(html, opts) {
  opts = opts || {};
  const host = $('#sheet-host');
  host.innerHTML = `<div class="sheet ${opts.wide ? 'wide' : ''}"><div class="grab"></div>${html}</div>`;
  host.setAttribute('aria-hidden', 'false');
  $('#overlay').classList.add('on');
  requestAnimationFrame(() => $('.sheet', host).classList.add('on'));
  if (!opts.sticky) {
    $('#overlay').onclick = closeSheet;
  }
}
function closeSheet() {
  const host = $('#sheet-host');
  const sh = $('.sheet', host);
  if (sh) { sh.classList.remove('on'); setTimeout(() => { host.innerHTML = ''; }, 280); }
  host.setAttribute('aria-hidden', 'true');
  $('#overlay').classList.remove('on');
}

/* ---------- scroll behaviour: bottom bar hides on scroll down ---------- */
let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY || 0;
    const tab = $('#tabbar');
    if (tab) {
      if (y > 80 && y > lastScrollY + 6) tab.classList.add('hidden');
      else if (y < lastScrollY - 6 || y < 60) tab.classList.remove('hidden');
    }
    lastScrollY = y;
    scrollTicking = false;
  });
}, { passive: true });

/* ---------- boot ---------- */
function boot() {
  const q = new URLSearchParams(location.search);
  if (q.get('u') === 'demo' && !S.auth) {
    S.auth = { name: 'أحمد محمود', email: 'ahmed@example.com', role: 'student', avatar: 3 };
    S.seenSplash = true; save();
  }
  if (!location.hash) location.hash = S.auth ? (S.route || '#/home') : '#/splash';
  window.addEventListener('hashchange', render);
  render();
  if (!S.seenSplash && !S.auth) {
    setTimeout(() => {
      S.seenSplash = true; save();
      if (location.hash === '#/splash') location.hash = '#/auth';
    }, 2200);
  }
}
