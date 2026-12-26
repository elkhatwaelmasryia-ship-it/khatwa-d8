/* ============================================================
   Views: splash · auth · home · courses · course
   ============================================================ */

VIEWS.splash = function () {
  return `<div class="splash" data-act="splash-go">
    <div class="splash-inner">
      <div class="splash-logo"><img src="logo.png" alt="الخطوة أكاديمي"></div>
      <div class="splash-tag">${esc(DATA.academy.tagline)}</div>
      <div class="splash-line"><i></i></div>
    </div>
    <div class="splash-skip">${esc(DATA.academy.line)} · نسخة تجريبية</div>
  </div>`;
};

VIEWS.auth = function () {
  const role = (S.authRole || 'student');
  return `
  <div class="auth-head">
    <div class="auth-logo"><img src="logo.png" alt="الخطوة أكاديمي"></div>
    <div class="auth-title">أهلاً بيك في الخطوة أكاديمي</div>
    <div class="auth-sub">${esc(DATA.academy.tagline)} — اختار دورك وابدأ</div>
  </div>
  <div class="roles" role="radiogroup" aria-label="${t('role')}">
    ${[['student', 'student', 'user'], ['parent', 'parent', 'users'], ['lecturer', 'lecturer', 'shield']].map(([k, label, ic]) => `
      <button class="role ${role === k ? 'on' : ''}" data-act="role" data-role="${k}" role="radio" aria-checked="${role === k}">
        ${icon(ic)}<span>${esc(t(label))}</span>
      </button>`).join('')}
  </div>
  <div class="tabs" role="tablist">
    <button class="${(S.authTab || 'login') === 'login' ? 'on' : ''}" data-act="auth-tab" data-tab="login">${esc(t('login'))}</button>
    <button class="${(S.authTab || 'login') === 'signup' ? 'on' : ''}" data-act="auth-tab" data-tab="signup">${esc(t('signup'))}</button>
  </div>
  <form data-act="auth-submit" novalidate>
    ${(S.authTab || 'login') === 'signup' ? `
      <div class="field"><label>${esc(t('name'))}</label><input class="input" name="name" placeholder="اكتب اسمك بالكامل" autocomplete="name"></div>` : ''}
    <div class="field"><label>${esc(t('email'))}</label><input class="input" name="email" type="email" placeholder="name@example.com" autocomplete="email"></div>
    <div class="field"><label>${esc(t('password'))}</label><input class="input" name="password" type="password" placeholder="••••••••" autocomplete="current-password"></div>
    <button class="btn block" type="submit" style="margin-top:6px">${esc((S.authTab || 'login') === 'signup' ? t('signup') : t('login'))}</button>
  </form>
  <div class="auth-note">نسخة تجريبية للتصميم — الدخول وهمي ولا يوجد دفع أو باك اند.<br>أي بيانات تكتبها بتفضل على جهازك بس.</div>`;
};

/* ---------- shared course card ---------- */
function courseCard(c, opts) {
  opts = opts || {};
  const enrolled = isEnrolled(c.id);
  const prog = S.progress[c.id];
  return `<article class="course-card pressable" data-act="go" data-href="#/course/${c.id}">
    <div style="position:relative">
      ${coverArt(c.cover, { chip: c.bestseller ? 'الأكثر طلبًا' : c.catLabel, title: c.title, kicker: c.catLabel, courseId: c.id })}
    </div>
    <div class="cc-body">
      <div class="cc-title">${esc(c.title)}</div>
      <div class="row tiny muted" style="margin-top:6px;gap:6px">
        ${icon('user')}<span class="cc-name">${esc(teacherOf(c).name)}</span>
        <span class="cc-rate">${solidIcon('star')} ${c.rating}</span>
      </div>
      <div class="cc-meta">
        ${enrolled
          ? `<span class="chip green">${esc(t('subscribed'))}</span>`
          : c.free ? `<span class="chip green">${esc(t('free'))}</span>` : `<span class="cc-price">${money(c.price)}${c.oldPrice ? `<span class="cc-old">${num(c.oldPrice)}</span>` : ''}</span>`}
        <span class="tiny muted">${num(c.lessons)} ${esc(t('lessons'))}</span>
      </div>
      ${prog ? `<div class="bar" style="margin-top:9px"><i style="width:${prog.pct}%"></i></div>` : ''}
    </div>
  </article>`;
}

/* ---------- home ---------- */
VIEWS.home = function () {
  const name = (S.auth && S.auth.name) ? S.auth.name.split(' ')[0] : 'طالب';
  const cont = S.progress.c1 ? course('c1') : null;
  const contLesson = cont ? findLesson(cont, S.progress.c1.lesson) : null;
  const featured = DATA.courses.filter(c => !c.free).slice(0, 5);
  const newOnes = DATA.courses.slice(2, 5);

  return `
  <div class="home-top">
    <div>
      <div class="home-hi">${S.lang === 'en' ? 'Welcome back' : 'أهلاً بيك تاني'}</div>
      <div class="home-name">${esc(name)}</div>
    </div>
    <span class="chip soft">${esc(roleLabel(S.auth && S.auth.role))}</span>
  </div>

  ${cont ? `
  <section class="hero">
    <div class="hero-kicker">${esc(t('continueWatching'))}</div>
    <div class="hero-title">${esc(cont.title)}</div>
    <div class="hero-sub">${esc(contLesson ? contLesson.t : '')}</div>
    <div class="hero-progress">
      <div class="bar"><i style="width:${S.progress.c1.pct}%"></i></div>
      <span>${S.progress.c1.pct}%</span>
    </div>
    <button class="btn block" data-act="go" data-href="#/lesson/${cont.id}/${S.progress.c1.lesson}">
      ${icon('play')} ${esc(t('resume'))}
    </button>
  </section>` : ''}

  <div class="stats">
    <div class="stat"><b>${num(S.enrolled.length)}</b><span>${esc(t('myCourses'))}</span></div>
    <div class="stat"><b>12</b><span>${S.lang === 'en' ? 'hours watched' : 'ساعة مشاهدة'}</span></div>
    <div class="stat"><b>340</b><span>${S.lang === 'en' ? 'points' : 'نقطة'}</span></div>
  </div>

  <div class="sec-head"><h3>${esc(t('courses'))}</h3><button class="link" data-act="go" data-href="#/courses">${esc(t('viewAll'))}</button></div>
  <div class="hscroll">${featured.map(c => courseCard(c)).join('')}</div>

  <div class="sec-head"><h3>${esc(t('packages'))}</h3><button class="link" data-act="go" data-href="#/packages">${esc(t('viewAll'))}</button></div>
  <div class="hscroll">
    ${DATA.packages.map(p => `<article class="pkg-card" style="width:250px;flex:none" data-act="package" data-id="${p.id}">
      <div class="pkg-tag">${esc(p.tag)}</div>
      <div class="pkg-name">${esc(p.name)}</div>
      <div class="pkg-price">${num(p.price)}<small>ج.م</small></div>
      <div class="pkg-feat">${p.features.slice(0, 3).map(f => `<i>• ${esc(f)}</i>`).join('')}</div>
    </article>`).join('')}
  </div>

  <div class="sec-head"><h3>${esc(t('teachers'))}</h3><button class="link" data-act="go" data-href="#/teachers">${esc(t('viewAll'))}</button></div>
  <div class="hscroll">
    ${DATA.teachers.map(x => `<div class="teacher-pill" data-act="go" data-href="#/teacher/${x.id}">
      <div class="avatar">${avatar(x.avatar)}</div>
      <div class="tp-n">${esc(x.name)}</div>
      <div class="tp-s">${esc(x.subject)}</div>
    </div>`).join('')}
  </div>

  <div class="sec-head"><h3>${esc(t('store'))}</h3><button class="link" data-act="go" data-href="#/store">${esc(t('viewAll'))}</button></div>
  <div class="grid-2">
    ${DATA.products.slice(0, 2).map(p => productCard(p)).join('')}
  </div>

  ${footerHTML()}`;
};

function findLesson(c, lessonId) {
  for (const ch of c.chapters) { const l = ch.lessons.find(x => x.id === lessonId); if (l) return l; }
  return null;
}
function roleLabel(role) {
  return role === 'parent' ? t('parent') : role === 'lecturer' ? t('lecturer') : t('student');
}

function productCard(p) {
  return `<article class="store-card">
    <div class="store-art">${icon(p.icon)}</div>
    <div class="store-body">
      <div class="store-name">${esc(p.name)}</div>
      <div class="tiny muted ellipsis">${esc(p.sub)}</div>
      <div class="store-foot">
        <span class="store-price">${num(p.price)}<small>ج.م</small></span>
        <button class="btn sm soft" data-act="cart" data-id="${p.id}">${esc(t('buy'))}</button>
      </div>
    </div>
  </article>`;
}

function footerHTML() {
  return `<footer class="foot">
    <div class="foot-logo"><img src="logo.png" alt="الخطوة أكاديمي"></div>
    <div class="foot-line">${esc(DATA.academy.name)} — ${esc(DATA.academy.line)}<br>${esc(DATA.academy.address)}</div>
    <div class="foot-links">
      <button data-act="go" data-href="#/support">${esc(t('support'))}</button>
      <button data-act="go" data-href="#/packages">${esc(t('packages'))}</button>
      <button data-act="go" data-href="#/teachers">${esc(t('teachers'))}</button>
      <button data-act="go" data-href="#/admin">${esc(t('admin'))}</button>
    </div>
    <div class="foot-copy">© ${new Date().getFullYear()} ${esc(DATA.academy.latin)} · نموذج تصميم تجريبي</div>
  </footer>`;
}

/* ---------- courses list ---------- */
const CATS = [
  { k: 'all', ar: 'الكل' }, { k: 'health', ar: 'صحة' }, { k: 'code', ar: 'برمجة' },
  { k: 'secondary', ar: 'ثانوي' }, { k: 'survey', ar: 'مساحة' },
  { k: 'hospitality', ar: 'ضيافة' }, { k: 'business', ar: 'أعمال' }
];
VIEWS.courses = function (r) {
  const q = (S.courseQuery || '').trim();
  const cat = S.courseFilter || 'all';
  let list = DATA.courses.slice();
  if (cat !== 'all') list = list.filter(c => c.cat === cat);
  if (q) list = list.filter(c => (c.title + ' ' + c.catLabel + ' ' + teacherOf(c).name + ' ' + c.sub).indexOf(q) > -1);

  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('courses'))}</h3><span class="tiny muted">${num(list.length)} ${esc(t('coursesCount'))}</span></div>
  <div class="search-wrap" style="margin-bottom:12px">
    ${icon('search')}
    <input class="input" id="course-search" placeholder="${esc(t('search'))}" value="${esc(q)}" data-act="search-input">
  </div>
  <div class="chip-row">
    ${CATS.map(c => `<button class="chip-btn ${cat === c.k ? 'on' : ''}" data-act="cat" data-cat="${c.k}">${esc(c.ar)}</button>`).join('')}
  </div>
  ${list.length ? `<div class="grid-2" style="margin-top:12px">${list.map(c => courseCard(c)).join('')}</div>`
    : `<div class="card pad center" style="padding:34px 18px;text-align:center">
        <div class="muted">${esc(t('empty'))}</div>
        <button class="btn ghost sm" style="margin-top:12px" data-act="cat" data-cat="all">${esc(t('all'))}</button>
      </div>`}
  ${footerHTML()}`;
};

/* ---------- course page ---------- */
VIEWS.course = function (r) {
  const c = course(r.params[0]);
  if (!c) return `<div class="card pad">${esc(t('empty'))}</div>`;
  const tch = teacherOf(c);
  const enrolled = isEnrolled(c.id);
  const prog = S.progress[c.id];
  const totalLessons = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
  const reviews = [
    { n: 'مريم ع.', r: 5, d: 'شرح منظم جدًا والأمثلة من الواقع بتخلي المعلومة تثبت.', w: 'منذ ٣ أسابيع' },
    { n: 'يوسف إ.', r: 4, d: 'المحتوى قوي، بس كنت عايز مسائل أكتر في آخر كل شابتر.', w: 'منذ شهر' },
    { n: 'نورهان س.', r: 5, d: 'أحسن حاجة إن كل درس قصير ومركز، قدرت أخلص جزء كبير بسرعة.', w: 'منذ شهرين' }
  ];
  return `
  <div class="cp-banner">${coverArt(c.cover, { title: c.title, kicker: c.catLabel, bookmark: false })}</div>
  <div class="cp-body">
    <div class="row" style="gap:6px;flex-wrap:wrap">
      <span class="chip solid">${esc(c.catLabel)}</span>
      ${c.bestseller ? `<span class="chip gold">الأكثر طلبًا</span>` : ''}
      ${enrolled ? `<span class="chip green">${esc(t('subscribed'))}</span>` : c.free ? `<span class="chip green">${esc(t('free'))}</span>` : `<span class="chip">${esc(c.level)}</span>`}
    </div>
    <h2 class="cp-title" style="margin-top:10px">${esc(c.title)}</h2>
    <div class="cp-sub">${esc(c.sub)}</div>
    <div class="row" style="margin-top:10px;gap:12px">
      ${stars(c.rating, c.ratings)}
      <span class="tiny muted">${num(c.lessons)} ${esc(t('lessons'))} · ${num(c.hours)} ${esc(t('hours'))}</span>
    </div>

    <div class="cp-meta">
      <div><b>${num(c.lessons)}</b><span>${esc(t('lessons'))}</span></div>
      <div><b>${num(c.hours)}</b><span>${esc(t('hours'))}</span></div>
      <div><b>${c.level}</b><span>${S.lang === 'en' ? 'Level' : 'المستوى'}</span></div>
      <div><b>${num(c.ratings)}</b><span>${esc(t('students'))}</span></div>
    </div>

    <button class="teacher-row" data-act="go" data-href="#/teacher/${tch.id}">
      <div class="avatar">${avatar(tch.avatar)}</div>
      <div class="grow">
        <div class="tr-n">${esc(tch.name)} ${tch.verified ? `<span class="verified">${icon('verified')}</span>` : ''}</div>
        <div class="tr-s">${esc(tch.title)}</div>
      </div>
      <span class="chev-f">${icon('fwd')}</span>
    </button>

    <div class="sec-head"><h3>${esc(t('chapters'))}</h3><span class="tiny muted">${num(totalLessons)} ${esc(t('lessons'))}</span></div>
    ${c.chapters.map((ch, i) => `
      <div class="chapter ${i === 0 ? 'open' : ''}">
        <button class="chapter-h" data-act="chapter">
          <span class="ch-n">${i + 1}</span>
          <span class="ch-t">${esc(ch.t)}</span>
          <span class="ch-c">${ch.lessons.length} ${esc(t('lessons'))}</span>
          <span class="chev">${icon('chev')}</span>
        </button>
        <div class="chapter-b">
          ${ch.lessons.map((l, li) => {
            const preview = !enrolled && i === 0 && li === 0;
            const locked = !enrolled && !preview;
            const done = (S.completed[c.id] || []).indexOf(l.id) > -1;
            return `<button class="lesson-row ${locked ? 'locked' : ''}" data-act="lesson" data-course="${c.id}" data-lesson="${l.id}" data-locked="${locked ? 1 : 0}">
              <span class="lr-ic">${locked ? icon('lock') : done ? icon('check') : icon('play')}</span>
              <span class="lr-t">${esc(l.t)}</span>
              ${preview ? `<span class="chip soft" style="height:20px;font-size:10px">معاينة</span>` : ''}
              <span class="lr-d">${esc(l.d)}</span>
            </button>`;
          }).join('')}
        </div>
      </div>`).join('')}

    <div class="sec-head"><h3>${esc(t('about'))}</h3></div>
    <div class="card pad"><p style="font-size:13px;color:var(--ink-2);line-height:1.85">${esc(c.desc)}</p></div>

    <div class="sec-head"><h3>${esc(t('reviews'))}</h3><span class="tiny muted">${num(c.ratings)} ${esc(t('rating'))}</span></div>
    <div class="rev-summary">
      <div class="rev-score"><b>${c.rating}</b>${stars(c.rating)}<div class="tiny muted" style="margin-top:2px">${num(c.ratings)} ${esc(t('rating'))}</div></div>
      <div class="rev-bars">
        ${[5, 4, 3, 2, 1].map(s => {
          const pct = s === 5 ? 72 : s === 4 ? 19 : s === 3 ? 6 : s === 2 ? 2 : 1;
          return `<div class="rev-bar"><span>${s}</span><div class="bar"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>`;
        }).join('')}
      </div>
    </div>
    <div class="card pad" style="margin-top:10px">
      ${reviews.map(rv => `<div class="rev-item">
        <div class="rev-head"><div class="avatar" style="width:28px;height:28px;border-radius:9px">${avatar(rv.r)}</div>
          <span class="rev-name">${esc(rv.n)}</span>${stars(rv.r)}<span class="tiny muted" style="margin-inline-start:auto">${esc(rv.w)}</span></div>
        <div class="rev-txt">${esc(rv.d)}</div>
      </div>`).join('')}
    </div>

    <div class="sec-head"><h3>${S.lang === 'en' ? 'More courses' : 'كورسات مشابهة'}</h3></div>
    <div class="hscroll">${DATA.courses.filter(x => x.id !== c.id).slice(0, 4).map(x => courseCard(x)).join('')}</div>

    <div class="buy-bar">
      ${enrolled
        ? `<div class="bb-price"><b style="color:var(--green)">${esc(t('subscribed'))}</b><span style="text-decoration:none;color:var(--muted)">${prog ? prog.pct + '% مكتمل' : 'جاهز تبدأ'}</span></div>
           <button class="btn green" data-act="go" data-href="#/lesson/${c.id}/${prog ? prog.lesson : c.chapters[0].lessons[0].id}">${esc(t('continue'))}</button>`
        : c.free
          ? `<div class="bb-price"><b style="color:var(--green)">${esc(t('free'))}</b></div>
             <button class="btn green" data-act="enroll" data-id="${c.id}">${esc(t('subscribe'))}</button>`
          : `<div class="bb-price">${money(c.price)}${c.oldPrice ? `<span>${num(c.oldPrice)} ج.م</span>` : ''}</div>
             <button class="btn" data-act="enroll" data-id="${c.id}">${esc(t('subscribe'))}</button>`}
    </div>
  </div>`;
};
