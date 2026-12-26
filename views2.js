/* ============================================================
   Views: lesson · quiz · teachers · teacher · packages · store
   ============================================================ */

VIEWS.lesson = function (r) {
  const c = course(r.params[0]);
  if (!c) return `<div class="card pad">${esc(t('empty'))}</div>`;
  const lessonId = r.params[1] || c.chapters[0].lessons[0].id;
  const lesson = findLesson(c, lessonId) || c.chapters[0].lessons[0];
  const flat = [];
  c.chapters.forEach(ch => ch.lessons.forEach(l => flat.push(l)));
  const idx = flat.findIndex(l => l.id === lesson.id);
  const next = flat[idx + 1];
  const enrolled = isEnrolled(c.id);
  if (!enrolled && idx > 0) {
    return `<div class="card pad center" style="padding:36px 18px;text-align:center">
      ${icon('lock')}
      <h3 style="margin:10px 0 4px">الدرس مقفول</h3>
      <div class="tiny muted" style="margin-bottom:14px">اشترك في الكورس عشان تفتح كل الدروس</div>
      <button class="btn" data-act="enroll" data-id="${c.id}">${esc(t('subscribe'))} — ${num(c.price)} ج.م</button>
    </div>`;
  }
  const tab = S.lessonTab || 'next';
  const notes = S.notes[c.id + ':' + lesson.id] || '';
  const myRate = S.ratings[c.id] || 0;
  const done = (S.completed[c.id] || []).indexOf(lesson.id) > -1;

  return `
  <div class="player" id="player">
    <div class="pl-bg"></div>
    <div class="pl-ripple"></div>
    <button class="pl-play" data-act="play" aria-label="تشغيل">${icon('play')}</button>
    <div class="pl-title">${esc(lesson.t)}</div>
    <div class="pl-ctrl">
      <span class="t" id="pl-time">00:00</span>
      <div class="bar"><i id="pl-bar" style="width:0%"></i></div>
      <span class="t">${esc(lesson.d)}</span>
    </div>
  </div>

  <div class="lesson-h">
    <div>
      <div class="lesson-t">${esc(lesson.t)}</div>
      <div class="lesson-s">${esc(c.title)} · الدرس ${idx + 1} من ${flat.length}</div>
    </div>
    <button class="btn sm ${done ? 'soft' : 'ghost'}" data-act="complete" data-course="${c.id}" data-lesson="${lesson.id}">
      ${done ? icon('check') + ' مكتمل' : 'تمّيت الدرس'}
    </button>
  </div>

  <div class="seg">
    ${[['next', t('nextLesson'), 'play'], ['files', t('attachments'), 'download'], ['quiz', t('quiz'), 'quiz'],
       ['notes', t('notes'), 'notes'], ['rate', t('rating'), 'star'], ['help', t('support'), 'support']]
      .map(([k, label, ic]) => `<button class="${tab === k ? 'on' : ''}" data-act="lesson-tab" data-tab="${k}">${esc(label)}</button>`).join('')}
  </div>

  <div class="panel">
    ${tab === 'next' ? `
      ${next ? `<div class="next-card" data-act="go" data-href="#/lesson/${c.id}/${next.id}">
        <div class="nc-th">${icon('play')}</div>
        <div class="grow"><div class="nc-k">${esc(t('nextLesson'))}</div><div class="nc-t">${esc(next.t)}</div></div>
        <span class="chev-f">${icon('fwd')}</span>
      </div>` : `<div class="tiny muted">مفيش دروس تانية في الكورس — خلصت المسار كامل.</div>`}
    ` : ''}

    ${tab === 'files' ? `
      ${[['ملزمة الدرس (PDF)', '1.2 MB'], ['سلايدات الشرح (PDF)', '3.4 MB'], ['ملف بيانات التمرين (XLSX)', '420 KB']]
        .map(([n, s]) => `<div class="att-row">
          <div class="att-ic">${icon('download')}</div>
          <div class="grow"><div style="font-size:12.5px;font-weight:600">${esc(n)}</div><div class="tiny muted">${esc(s)}</div></div>
          <button class="btn sm ghost" data-act="soon" data-msg="المرفقات هتتاح للتحميل في النسخة النهائية">${icon('download')}</button>
        </div>`).join('')}
    ` : ''}

    ${tab === 'quiz' ? `
      <div class="row between">
        <div>
          <div style="font-size:13.5px;font-weight:700">كويز الدرس — ٥ أسئلة</div>
          <div class="tiny muted">النجاح من ٦٠٪ · محاولات غير محدودة</div>
        </div>
        <button class="btn sm" data-act="go" data-href="#/quiz/${c.id}">${esc(t('start'))}</button>
      </div>
      ${S.quiz[0] && S.quiz[0].done ? `<div class="divider"></div><div class="row between"><span class="tiny muted">آخر نتيجة</span><b>${S.quiz[0].score}%</b></div>` : ''}
    ` : ''}

    ${tab === 'notes' ? `
      <div style="font-size:13px;font-weight:700;margin-bottom:8px">${esc(t('notes'))}</div>
      <textarea id="note-box" placeholder="اكتب ملاحظاتك على الدرس هنا…">${esc(notes)}</textarea>
      <button class="btn sm block" style="margin-top:10px" data-act="save-note" data-course="${c.id}" data-lesson="${lesson.id}">${esc(t('saveNote'))}</button>
    ` : ''}

    ${tab === 'rate' ? `
      <div style="font-size:13px;font-weight:700">${esc(t('rateCourse'))}</div>
      <div class="rate-stars">
        ${[1, 2, 3, 4, 5].map(n => `<button class="${myRate >= n ? 'on' : ''}" data-act="rate" data-course="${c.id}" data-n="${n}" aria-label="${n}">${solidIcon('star')}</button>`).join('')}
      </div>
      <div class="tiny muted">${myRate ? `قيّمت الكورس ${myRate} من ٥ — شكرًا لك` : 'اختار عدد النجوم'}</div>
    ` : ''}

    ${tab === 'help' ? `
      <div style="font-size:13px;font-weight:700;margin-bottom:4px">${esc(t('support'))}</div>
      <div class="tiny muted" style="margin-bottom:12px">عندك مشكلة في الفيديو أو في الاشتراك؟ كلّمنا.</div>
      <div class="btn-row">
        <button class="btn ghost" data-act="go" data-href="#/support">${icon('chat')} ${esc(t('support'))}</button>
        <button class="btn ghost" data-act="soon" data-msg="هنتواصل معاك على رقمك خلال دقائق (تجريبي)">${icon('phone')} اتصال</button>
      </div>
    ` : ''}
  </div>

  <div class="sec-head"><h3>محتوى الكورس</h3><span class="tiny muted">${flat.length} ${esc(t('lessons'))}</span></div>
  <div class="card" style="overflow:hidden">
    ${c.chapters.map((ch, i) => `<div class="chapter" style="border:none;border-radius:0;margin:0;box-shadow:none;border-bottom:1px solid var(--line-2)">
      <button class="chapter-h" data-act="chapter"><span class="ch-n">${i + 1}</span><span class="ch-t">${esc(ch.t)}</span><span class="chev">${icon('chev')}</span></button>
      <div class="chapter-b" ${i === 0 ? 'style="display:block"' : ''}>
        ${ch.lessons.map(l => `<button class="lesson-row ${l.id === lesson.id ? '' : ''}" data-act="go" data-href="#/lesson/${c.id}/${l.id}">
          <span class="lr-ic">${l.id === lesson.id ? icon('pause') : icon('play')}</span>
          <span class="lr-t">${esc(l.t)}</span><span class="lr-d">${esc(l.d)}</span>
        </button>`).join('')}
      </div>
    </div>`).join('')}
  </div>`;
};

/* ---------- quiz ---------- */
VIEWS.quiz = function (r) {
  const qz = DATA.quiz;
  const st = S.quiz[0] || { i: 0, answers: [], done: false, score: 0 };
  if (st.done) {
    const score = st.score;
    const passed = score >= 60;
    const circ = 2 * Math.PI * 62;
    return `
    <div class="card pad" style="text-align:center;padding:22px 16px">
      <div class="result-ring">
        <svg width="140" height="140" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="62" stroke="var(--line-2)" stroke-width="10" fill="none"/>
          <circle cx="70" cy="70" r="62" stroke="${passed ? 'var(--green)' : 'var(--red)'}" stroke-width="10" fill="none"
            stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ - circ * score / 100}" style="transition:stroke-dashoffset .8s"/>
        </svg>
        <div><b>${score}%</b><span>${passed ? 'ناجح' : 'محتاج إعادة'}</span></div>
      </div>
      <h3 style="margin-top:6px">${passed ? 'برافو! عدّيت الكويز' : 'قريب — جرّب تاني'}</h3>
      <div class="tiny muted" style="margin-top:4px">جاوبت ${st.answers.filter(a => a != null).length} من ${qz.questions.length} — النجاح من ٦٠٪</div>
      <div class="btn-row" style="margin-top:16px">
        <button class="btn ghost" data-act="quiz-restart">${esc(t('retry'))}</button>
        <button class="btn" data-act="quiz-review">${esc(t('review'))}</button>
      </div>
    </div>
    ${(S.quizReview ? `<div class="card pad" style="margin-top:12px">
      ${qz.questions.map((q, i) => {
        const a = st.answers[i];
        const ok = a === q.correct;
        return `<div class="rev-q">
          <span class="rq-ic ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✕'}</span>
          <div class="grow">
            <div class="rq-t">${esc(q.q)}</div>
            <div class="rq-w">${ok ? `إجابتك: ${esc(q.options[a])}` : `إجابتك: ${esc(q.options[a] == null ? '—' : q.options[a])}<br>الصح: ${esc(q.options[q.correct])}`}</div>
            <div class="rq-w" style="color:var(--ink-2)">${esc(q.why)}</div>
          </div>
        </div>`;
      }).join('')}
    </div>` : '')}
    <div class="btn-row" style="margin-top:12px">
      <button class="btn ghost" data-act="go" data-href="#/lesson/${qz.courseId}/l3">رجوع للدرس</button>
      <button class="btn ghost" data-act="go" data-href="#/course/${qz.courseId}">صفحة الكورس</button>
    </div>`;
  }

  const i = st.i;
  const q = qz.questions[i];
  const sel = st.answers[i];
  const answered = st.answers.filter(a => a != null).length;
  return `
  <div class="quiz-top">
    <span class="quiz-count">${esc(t('question'))} ${i + 1} ${esc(t('of'))} ${qz.questions.length}</span>
    <span class="chip soft">${esc(qz.title)}</span>
  </div>
  <div class="bar" style="margin-bottom:16px"><i style="width:${(answered / qz.questions.length) * 100}%"></i></div>
  <div class="quiz-q">${esc(q.q)}</div>
  ${q.options.map((o, oi) => `<button class="opt ${sel === oi ? 'sel' : ''}" data-act="answer" data-i="${oi}">
      <span class="ok">${String.fromCharCode(1571 + oi)}</span><span>${esc(o)}</span>
    </button>`).join('')}
  <div class="quiz-foot">
    <button class="btn ghost" ${i === 0 ? 'disabled' : ''} data-act="quiz-prev">السابق</button>
    <button class="btn" data-act="quiz-next" ${sel == null ? 'disabled' : ''}>${i === qz.questions.length - 1 ? 'إنهاء الكويز' : 'التالي'}</button>
  </div>`;
};

/* ---------- teachers ---------- */
VIEWS.teachers = function () {
  const view = S.teachersView || 'list';
  const f = S.teacherFilter || 'all';
  let list = DATA.teachers.slice();
  if (f === 'verified') list = list.filter(x => x.verified);
  if (f === 'health') list = list.filter(x => x.subject.indexOf('تمريض') > -1 || x.subject.indexOf('الصحة') > -1);
  if (f === 'secondary') list = list.filter(x => x.subject.indexOf('الثانوية') > -1);
  const card = (x) => `<div class="teacher-card" data-act="go" data-href="#/teacher/${x.id}">
    <div class="avatar">${avatar(x.avatar)}</div>
    <div class="grow">
      <div class="tc-n">${esc(x.name)} ${x.verified ? `<span class="verified">${icon('verified')}</span>` : ''}</div>
      <div class="tc-s">${esc(x.title)}</div>
      <div class="row tiny muted" style="margin-top:4px;gap:10px">${stars(x.rating)}<span>${num(x.students)} ${esc(t('students'))}</span></div>
    </div>
    ${view === 'list' ? `<span class="chev-f">${icon('fwd')}</span>` : ''}
  </div>`;
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('teachers'))}</h3><span class="tiny muted">${num(list.length)}</span></div>
  <div class="toolbar">
    <div class="chip-row" style="flex:1;padding-bottom:0">
      ${[['all', t('all')], ['verified', 'موثّق'], ['health', 'صحة'], ['secondary', 'ثانوي']]
        .map(([k, l]) => `<button class="chip-btn ${f === k ? 'on' : ''}" data-act="teacher-filter" data-f="${k}">${esc(l)}</button>`).join('')}
    </div>
    <div class="view-toggle">
      <button class="${view === 'list' ? 'on' : ''}" data-act="teachers-view" data-v="list" aria-label="قائمة">${icon('list')}</button>
      <button class="${view === 'grid' ? 'on' : ''}" data-act="teachers-view" data-v="grid" aria-label="شبكة">${icon('grid')}</button>
    </div>
  </div>
  <div class="${view === 'grid' ? 'teacher-grid' : ''}">${list.map(card).join('')}</div>
  ${footerHTML()}`;
};

VIEWS.teacher = function (r) {
  const x = teacher(r.params[0]);
  if (!x) return `<div class="card pad">${esc(t('empty'))}</div>`;
  const list = DATA.courses.filter(c => c.teacher === x.id);
  return `
  <div class="teacher-hero">
    <div class="avatar">${avatar(x.avatar)}</div>
    <h3>${esc(x.name)} ${x.verified ? `<span class="verified" style="color:#9FD3F5">${icon('verified')}</span>` : ''}</h3>
    <div class="th-s">${esc(x.title)}</div>
    <div class="th-stats">
      <div><b>${x.rating}</b><span>${esc(t('rating'))}</span></div>
      <div><b>${num(x.students)}</b><span>${esc(t('students'))}</span></div>
      <div><b>${num(x.courses)}</b><span>${esc(t('coursesCount'))}</span></div>
    </div>
  </div>
  <div class="card pad" style="margin-top:12px">
    <div style="font-size:12.5px;font-weight:700;margin-bottom:6px">${S.lang === 'en' ? 'About' : 'نبذة'}</div>
    <p style="font-size:12.5px;color:var(--ink-2);line-height:1.85">${esc(x.bio)}</p>
  </div>
  <div class="sec-head"><h3>كورسات ${esc(x.name.split(' ')[1] || '')}</h3><span class="tiny muted">${list.length}</span></div>
  ${list.length ? `<div class="grid-2">${list.map(c => courseCard(c)).join('')}</div>`
    : `<div class="card pad center tiny muted" style="padding:28px">${esc(t('empty'))}</div>`}
  <div class="sec-head"><h3>${esc(t('packages'))}</h3></div>
  <div class="hscroll">${DATA.packages.map(p => `<article class="pkg-card" style="width:250px;flex:none" data-act="package" data-id="${p.id}">
      <div class="pkg-tag">${esc(p.tag)}</div><div class="pkg-name">${esc(p.name)}</div>
      <div class="pkg-price">${num(p.price)}<small>ج.م</small></div>
      <div class="pkg-feat">${p.features.slice(0, 2).map(f => `<i>• ${esc(f)}</i>`).join('')}</div>
    </article>`).join('')}</div>`;
};

/* ---------- packages ---------- */
VIEWS.packages = function () {
  return `
  <div class="offer-strip">
    <div class="grow">
      <div class="os-t">خصم ٢٤٪ على باقة الترم</div>
      <div class="os-s">العرض ساري لحد ٣١ ديسمبر — بيشمل كل الكورسات والملازم.</div>
    </div>
    <span class="chip gold">عرض</span>
  </div>
  ${DATA.packages.map((p, i) => `<article class="pkg-full ${i === 1 ? 'best' : ''}">
    <div class="pf-top">
      <div>
        <div class="pkg-tag">${esc(p.tag)}</div>
        <h3>${esc(p.name)}</h3>
      </div>
      ${p.oldPrice ? `<span class="chip glass">وفّر ${num(p.oldPrice - p.price)} ج.م</span>` : ''}
    </div>
    <div class="pf-price">${num(p.price)}<small>ج.م</small></div>
    <ul>${p.features.map(f => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}</ul>
    <button class="btn block" data-act="package" data-id="${p.id}">اشترك في الباقة</button>
  </article>`).join('')}
  <div class="card pad" style="margin-top:6px">
    <div class="row" style="gap:10px;align-items:flex-start">
      <span style="color:var(--accent)">${icon('shield')}</span>
      <div class="tiny muted" style="line-height:1.8">كل الباقات بتفتح مكتبة الكورسات كاملة. الاشتراك بيتجدد يدويًا — مفيش خصم تلقائي، وتقدر تلغي في أي وقت من صفحة الحساب.</div>
    </div>
  </div>
  ${footerHTML()}`;
};

/* ---------- store ---------- */
VIEWS.store = function () {
  return `
  <div class="sec-head" style="margin-top:0"><h3>${esc(t('store'))}</h3>
    <button class="link" data-act="open-cart">${esc(t('cart'))}${S.cart.length ? ` (${S.cart.length})` : ''}</button></div>
  <div class="card pad" style="margin-bottom:12px;background:var(--accent-soft);border-color:transparent">
    <div class="row" style="gap:10px;align-items:flex-start">
      <span style="color:var(--accent-ink)">${icon('store')}</span>
      <div class="tiny" style="color:var(--accent-ink);line-height:1.8">الكتب والملازم متاحة للاستلام من الأكاديمية أو للتوصيل داخل الجيزة والقاهرة.</div>
    </div>
  </div>
  <div class="grid-2">${DATA.products.map(p => productCard(p)).join('')}</div>
  <div class="sec-head"><h3>${esc(t('packages'))}</h3></div>
  <div class="hscroll">${DATA.packages.map(p => `<article class="pkg-card" style="width:250px;flex:none" data-act="package" data-id="${p.id}">
      <div class="pkg-tag">${esc(p.tag)}</div><div class="pkg-name">${esc(p.name)}</div>
      <div class="pkg-price">${num(p.price)}<small>ج.م</small></div>
      <div class="pkg-feat">${p.features.slice(0, 2).map(f => `<i>• ${esc(f)}</i>`).join('')}</div>
    </article>`).join('')}</div>
  ${footerHTML()}`;
};
