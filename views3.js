/* ============================================================
   Views: account · myCourses · saved · notifications · wallet
          settings · support · admin
   ============================================================ */

function accountMenu() {
  const rows = [
    ['#/myCourses', 'book', t('myCourses'), `${S.enrolled.length} كورس`],
    ['#/saved', 'bookmark', t('saved'), `${S.saved.length} عنصر`],
    ['#/notifications', 'bell', t('notifications'), `${DATA.notifs.filter(n => S.notifRead.indexOf(n.id) < 0).length} جديد`],
    ['#/wallet', 'wallet', t('wallet'), `${num(S.wallet)} ج.م`],
    ['#/settings', 'settings', t('settings'), ''],
    ['#/support', 'support', t('support'), ''],
    ['#/admin', 'shield', t('admin'), 'نموذج']
  ];
  return `<div class="list">${rows.map(([href, ic, label, sub]) => `
    <button class="list-item" data-act="go" data-href="${href}">
      <span class="li-ic">${icon(ic)}</span>
      <span class="grow"><span class="li-t">${esc(label)}</span>${sub ? `<span class="li-s">${esc(sub)}</span>` : ''}</span>
      <span class="chev-f">${icon('fwd')}</span>
    </button>`).join('')}</div>`;
}

VIEWS.account = function () {
  const a = S.auth || { name: 'أحمد محمود', role: 'student' };
  return `
  <div class="acc-head">
    <div class="avatar">${avatar(a.avatar || 3)}</div>
    <div class="grow">
      <div class="acc-name">${esc(a.name)}</div>
      <div class="acc-mail">${esc(a.email || '')}</div>
      <span class="chip glass acc-chip">${esc(roleLabel(a.role))}</span>
    </div>
    <button class="icon-btn" style="background:rgba(255,255,255,.14);border:none;color:#fff" data-act="go" data-href="#/settings">${icon('settings')}</button>
  </div>
  <div class="acc-stats">
    <div class="stat"><b>${S.enrolled.length}</b><span>${esc(t('myCourses'))}</span></div>
    <div class="stat"><b>${num(S.wallet)}</b><span>${esc(t('balance'))}</span></div>
    <div class="stat"><b>${S.saved.length}</b><span>${esc(t('saved'))}</span></div>
  </div>
  <div style="height:14px"></div>
  ${accountMenu()}
  <button class="btn ghost block" style="margin-top:14px;color:var(--red)" data-act="logout">${icon('logout')} ${esc(t('logout'))}</button>
  ${footerHTML()}`;
};

VIEWS.myCourses = function () {
  const list = DATA.courses.filter(c => isEnrolled(c.id));
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('myCourses'))}</h3><span class="tiny muted">${list.length}</span></div>
  ${list.length ? list.map(c => {
    const p = S.progress[c.id];
    return `<div class="card pad pressable" style="margin-bottom:11px" data-act="go" data-href="#/course/${c.id}">
      <div class="row" style="gap:12px">
        <div style="width:92px;flex:none">${coverArt(c.cover, { small: true, title: false, bookmark: false })}</div>
        <div class="grow">
          <div style="font-size:13.5px;font-weight:700;line-height:1.45">${esc(c.title)}</div>
          <div class="tiny muted" style="margin-top:2px">${esc(teacherOf(c).name)}</div>
          <div class="bar" style="margin-top:8px"><i style="width:${p ? p.pct : 0}%"></i></div>
          <div class="row between" style="margin-top:5px">
            <span class="tiny muted">${p ? p.pct + '% مكتمل' : 'لسه مبدأتش'}</span>
            <button class="btn sm soft" data-act="go" data-href="#/lesson/${c.id}/${p ? p.lesson : c.chapters[0].lessons[0].id}">${esc(t('continue'))}</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('') : `<div class="card pad center" style="padding:34px;text-align:center">
      <div class="muted">${esc(t('empty'))}</div>
      <button class="btn sm" style="margin-top:12px" data-act="go" data-href="#/courses">${esc(t('courses'))}</button></div>`}`;
};

VIEWS.saved = function () {
  const list = S.saved.map(id => course(id)).filter(Boolean);
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('saved'))}</h3><span class="tiny muted">${list.length}</span></div>
  ${list.length ? `<div class="grid-2">${list.map(c => courseCard(c)).join('')}</div>`
    : `<div class="card pad center" style="padding:34px;text-align:center">
        <div class="muted">${esc(t('empty'))}</div>
        <button class="btn sm" style="margin-top:12px" data-act="go" data-href="#/courses">${esc(t('courses'))}</button></div>`}`;
};

VIEWS.notifications = function () {
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('notifications'))}</h3>
    <button class="link" data-act="read-all">${esc(t('markAll'))}</button></div>
  <div class="list">
    ${DATA.notifs.map(n => {
      const unread = n.unread && S.notifRead.indexOf(n.id) < 0;
      return `<div class="list-item" style="align-items:flex-start">
        <span class="li-ic" style="${unread ? 'color:var(--accent)' : 'color:var(--muted)'}">${icon(n.icon || 'bell')}</span>
        <span class="grow">
          <span class="li-t">${esc(n.t)} ${unread ? '<span class="chip soft" style="height:18px;font-size:9.5px">جديد</span>' : ''}</span>
          <span class="li-s" style="line-height:1.7">${esc(n.b)}</span>
          <span class="li-s" style="opacity:.8">${esc(n.time)}</span>
        </span>
      </div>`;
    }).join('')}
  </div>`;
};

VIEWS.wallet = function () {
  return `
  <div class="wallet-card">
    <div class="w-k">${esc(t('balance'))}</div>
    <div class="w-v">${num(S.wallet)}<small> ج.م</small></div>
    <div class="tiny" style="color:#CFE1F3">رصيد قابل للاستخدام في الكورسات والمتجر</div>
    <div class="btn-row" style="margin-top:14px">
      <button class="btn" style="background:#fff;background-image:none;color:var(--navy-800)" data-act="add-balance">${esc(t('addBalance'))}</button>
      <button class="btn ghost" style="background:rgba(255,255,255,.14);border:none;color:#fff" data-act="go" data-href="#/packages">${esc(t('packages'))}</button>
    </div>
  </div>
  <div class="sec-head"><h3>${S.lang === 'en' ? 'Transactions' : 'آخر الحركات'}</h3></div>
  <div class="card pad">
    ${DATA.walletTx.map(x => `<div class="tx-row">
      <span class="tx-ic ${x.amount < 0 ? 'out' : ''}">${icon(x.amount < 0 ? 'logout' : 'plus')}</span>
      <div class="grow"><div class="tx-t">${esc(x.t)}</div><div class="tx-w">${esc(x.when)}</div></div>
      <span class="tx-a ${x.amount < 0 ? 'out' : ''}">${x.amount < 0 ? '' : '+'}${num(x.amount)} ج.م</span>
    </div>`).join('')}
    ${S.orders.map(o => `<div class="tx-row">
      <span class="tx-ic out">${icon('store')}</span>
      <div class="grow"><div class="tx-t">${esc(o.title)}</div><div class="tx-w">${esc(o.when)}</div></div>
      <span class="tx-a out">-${num(o.amount)} ج.م</span>
    </div>`).join('')}
  </div>`;
};

const ACCENTS = ['#1D5FA8', '#0B2440', '#2E7BC4', '#17845A', '#6B4FBB', '#B8892B', '#C0392B', '#0F7C8C'];
VIEWS.settings = function () {
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('settings'))}</h3></div>
  <div class="card" style="overflow:hidden">
    <div class="set-row">
      <span class="li-ic" style="width:32px">${icon('star')}</span>
      <span class="sr-t">${esc(t('accent'))}</span>
    </div>
    <div style="padding:0 14px 14px">
      <div class="swatches">
        ${ACCENTS.map(c => `<button class="swatch ${S.accent === c ? 'on' : ''}" style="background:${c}" data-act="accent" data-c="${c}" aria-label="${c}"></button>`).join('')}
      </div>
    </div>
    <div class="set-row">
      <span class="li-ic" style="width:32px">${icon('settings')}</span>
      <span class="sr-t">${esc(t('darkMode'))}</span>
      <button class="switch ${S.theme === 'dark' ? 'on' : ''}" data-act="toggle-theme" aria-label="${esc(t('darkMode'))}"></button>
    </div>
    <div class="set-row">
      <span class="li-ic" style="width:32px">${icon('chat')}</span>
      <span class="sr-t">${esc(t('language'))}</span>
      <div class="lang-seg">
        <button class="${S.lang === 'ar' ? 'on' : ''}" data-act="lang" data-l="ar">عربي</button>
        <button class="${S.lang === 'en' ? 'on' : ''}" data-act="lang" data-l="en">EN</button>
      </div>
    </div>
    <div class="set-row">
      <span class="li-ic" style="width:32px">${icon('bell')}</span>
      <span class="sr-t">${S.lang === 'en' ? 'Push notifications' : 'إشعارات الموبايل'}</span>
      <button class="switch ${S.pushOn !== false ? 'on' : ''}" data-act="toggle-push"></button>
    </div>
    <div class="set-row">
      <span class="li-ic" style="width:32px">${icon('shield')}</span>
      <span class="sr-t">${S.lang === 'en' ? 'Data & privacy' : 'البيانات والخصوصية'}</span>
      <button class="chev" style="background:none;border:none;color:var(--muted)" data-act="soon" data-msg="الشاشة دي مش ضمن النموذج الحالي">${icon('fwd')}</button>
    </div>
  </div>
  <div class="card pad" style="margin-top:12px">
    <div class="tiny muted" style="line-height:1.9">كل الإعدادات بتتحفظ على جهازك (localStorage) وبتفضل زي ما هي بعد أي ريفريش.</div>
    <button class="btn ghost sm" style="margin-top:10px" data-act="reset">${icon('refresh')} ${S.lang === 'en' ? 'Reset demo data' : 'إعادة ضبط بيانات العرض'}</button>
  </div>`;
};

VIEWS.support = function () {
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('support'))}</h3><span class="chip green">متاحين</span></div>
  <div class="card pad" style="margin-bottom:12px;background:linear-gradient(150deg,var(--navy-700),var(--navy-950));color:#fff;border:none">
    <div style="font-size:15px;font-weight:800">فريق دعم الخطوة أكاديمي</div>
    <div class="tiny" style="color:#C6D8EC;margin-top:4px">${esc(DATA.academy.hours)} · متوسط الرد ٧ دقايق</div>
  </div>
  <button class="sup-card" data-act="soon" data-msg="هيفتح واتساب على ${esc(DATA.academy.support)} (تجريبي)">
    <span class="sup-ic">${icon('chat')}</span>
    <span class="grow"><span class="sup-t">واتساب</span><br><span class="sup-s">${esc(DATA.academy.support)}</span></span>
    <span class="chev-f">${icon('fwd')}</span>
  </button>
  <button class="sup-card" data-act="soon" data-msg="هيتصل على ${esc(DATA.academy.support)} (تجريبي)">
    <span class="sup-ic">${icon('phone')}</span>
    <span class="grow"><span class="sup-t">اتصال مباشر</span><br><span class="sup-s">${esc(DATA.academy.support)}</span></span>
    <span class="chev-f">${icon('fwd')}</span>
  </button>
  <button class="sup-card" data-act="soon" data-msg="هيفتح الإيميل على ${esc(DATA.academy.email)} (تجريبي)">
    <span class="sup-ic">${icon('mail')}</span>
    <span class="grow"><span class="sup-t">إيميل</span><br><span class="sup-s">${esc(DATA.academy.email)}</span></span>
    <span class="chev-f">${icon('fwd')}</span>
  </button>

  <div class="sec-head"><h3>ابعت رسالة</h3></div>
  <form class="card pad" data-act="ticket">
    <div class="field"><label>${esc(t('name'))}</label><input class="input" name="n" value="${esc((S.auth && S.auth.name) || '')}" placeholder="اسمك"></div>
    <div class="field"><label>${S.lang === 'en' ? 'Subject' : 'الموضوع'}</label>
      <select name="s">
        <option>مشكلة في الاشتراك</option>
        <option>مشكلة في الفيديو</option>
        <option>سؤال عن الكورسات</option>
        <option>اقتراح</option>
      </select>
    </div>
    <div class="field"><label>${S.lang === 'en' ? 'Message' : 'الرسالة'}</label><textarea name="m" placeholder="اكتب تفاصيل المشكلة…"></textarea></div>
    <button class="btn block" type="submit">${esc(t('send'))}</button>
  </form>
  <div class="card pad" style="margin-top:12px">
    <div class="row" style="gap:10px;align-items:flex-start">
      <span style="color:var(--accent)">${icon('pin')}</span>
      <div class="tiny muted" style="line-height:1.8">${esc(DATA.academy.address)}<br>${esc(DATA.academy.phone)}</div>
    </div>
  </div>`;
};

/* ---------- admin ---------- */
VIEWS.admin = function () {
  const tab = S.adminTab || 'overview';
  const a = DATA.admin;
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('admin'))}</h3><span class="chip soft">نموذج</span></div>
  <div class="adm-tabs">
    ${[['overview', 'نظرة عامة'], ['students', 'الطلاب'], ['courses', 'الكورسات'], ['orders', 'الطلبات']]
      .map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-act="admin-tab" data-tab="${k}">${esc(l)}</button>`).join('')}
  </div>
  ${tab === 'overview' ? `
    <div class="adm-stats">
      ${a.stats.map(s => `<div class="adm-stat">
        <div class="as-ic">${icon(s.icon)}</div>
        <b>${esc(s.v)}</b><span>${esc(s.k)}</span><div class="d">${esc(s.d)}</div>
      </div>`).join('')}
    </div>
    <div class="sec-head"><h3>الاشتراكات الشهرية</h3><span class="tiny muted">آخر ٦ شهور</span></div>
    <div class="chart">
      ${a.months.map(m => `<div class="col"><i style="height:${m.v}%"></i><span>${esc(m.m)}</span></div>`).join('')}
    </div>
    <div class="sec-head"><h3>آخر الطلاب</h3><span class="tiny muted">${a.students.length}</span></div>
    ${studentsTable()}
  ` : ''}
  ${tab === 'students' ? studentsTable() : ''}
  ${tab === 'courses' ? `
    <div class="table-wrap">
      <div class="trow head"><span class="c1">الكورس</span><span class="c2">المحاضر</span><span class="c3">الحالة</span></div>
      ${a.courses.map(c => `<div class="trow"><span class="c1">${esc(c.n)}</span><span class="c2">${esc(c.t)}</span>
        <span class="c3 chip ${c.s === 'منشور' ? 'green' : c.s === 'مراجعة' ? 'gold' : ''}" style="height:22px;font-size:10px">${esc(c.s)}</span></div>`).join('')}
    </div>
    <button class="btn ghost block" style="margin-top:12px" data-act="soon" data-msg="إضافة كورس جديد هتتاح في لوحة الأدمن النهائية">${icon('plus')} إضافة كورس</button>
  ` : ''}
  ${tab === 'orders' ? `
    <div class="table-wrap">
      <div class="trow head"><span class="c1">الطلب</span><span class="c2">النوع</span><span class="c3">المبلغ</span></div>
      ${[['باقة الترم', 'باقة', '1,290'], ['كتاب التمريض الإكلينيكي', 'متجر', '180'], ['كورس الفيزياء الحديثة', 'كورس', '240'], ['شنطة الخطوة', 'متجر', '450']]
        .map(([n, k, v]) => `<div class="trow"><span class="c1">${esc(n)}</span><span class="c2">${esc(k)}</span><span class="c3">${v} ج.م</span></div>`).join('')}
    </div>
    <div class="card pad" style="margin-top:12px"><div class="tiny muted">الإجمالي المعروض في النموذج تقريبي — الأرقام تجريبية.</div></div>
  ` : ''}`;
};

function studentsTable() {
  const a = DATA.admin;
  return `<div class="table-wrap">
    <div class="trow head"><span class="c1">الاسم</span><span class="c2">الباقة</span><span class="c3">الحالة</span></div>
    ${a.students.map(s => `<div class="trow">
      <span class="c1">${esc(s.n)}<div class="tiny muted">${esc(s.e)}</div></span>
      <span class="c2">${esc(s.p)}</span>
      <span class="c3 chip ${s.s === 'نشط' ? 'green' : ''}" style="height:22px;font-size:10px">${esc(s.s)}</span>
    </div>`).join('')}
  </div>`;
}
