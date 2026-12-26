/* ============================================================
   Actions: كل التفاعلات
   ============================================================ */
let playerTimer = null;
let searchTimer = null;

document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');

  /* elements inside a clickable card (bookmark) must not trigger the card */
  if (act === 'save') { e.stopPropagation(); e.preventDefault(); }

  switch (act) {
    case 'go': {
      const href = el.getAttribute('data-href');
      if (href) go(href);
      break;
    }
    case 'back': back(); break;

    case 'splash-go':
      S.seenSplash = true; save();
      go(S.auth ? '#/home' : '#/auth');
      break;

    case 'role':
      S.authRole = el.getAttribute('data-role'); save(); render(); break;

    case 'auth-tab':
      S.authTab = el.getAttribute('data-tab'); save(); render(); break;

    case 'save': {
      const id = el.getAttribute('data-id');
      const i = S.saved.indexOf(id);
      if (i > -1) { S.saved.splice(i, 1); toast('اتشال من المحفوظات'); }
      else { S.saved.push(id); toast('اتحفظ في المحفوظات'); }
      save(); render();
      break;
    }

    case 'cat':
      S.courseFilter = el.getAttribute('data-cat'); save(); render(); break;

    case 'chapter': {
      const ch = el.closest('.chapter');
      if (ch) ch.classList.toggle('open');
      break;
    }

    case 'lesson': {
      const locked = el.getAttribute('data-locked') === '1';
      const cid = el.getAttribute('data-course');
      const lid = el.getAttribute('data-lesson');
      if (locked) {
        const c = course(cid);
        openSheet(`<h4>الدرس مقفول</h4>
          <p class="tiny muted" style="margin:4px 0 14px">اشترك في «${esc(c.title)}» عشان تفتح كل الدروس والمرفقات والكويزات.</p>
          <div class="row between" style="padding:12px;border:1px solid var(--line);border-radius:14px;margin-bottom:12px">
            <span class="tiny muted">سعر الكورس</span><b>${num(c.price)} ج.م</b>
          </div>
          <button class="btn block" data-act="enroll" data-id="${c.id}">${esc(t('subscribe'))}</button>
          <button class="btn ghost block" style="margin-top:8px" data-act="close-sheet">رجوع</button>`);
      } else {
        go(`#/lesson/${cid}/${lid}`);
      }
      break;
    }

    case 'enroll': {
      const c = course(el.getAttribute('data-id'));
      if (!c) break;
      if (isEnrolled(c.id)) { toast('أنت مشترك بالفعل'); break; }
      openSheet(`<h4>${esc(c.title)}</h4>
        <div class="tiny muted" style="margin-bottom:12px">${c.lessons} درس · ${c.hours} ساعة · شهادة إتمام</div>
        <div class="card pad" style="box-shadow:none;margin-bottom:12px">
          <div class="row between"><span class="tiny muted">سعر الكورس</span><b>${num(c.price)} ج.م</b></div>
          ${c.oldPrice ? `<div class="row between" style="margin-top:6px"><span class="tiny muted">قبل الخصم</span><span class="tiny" style="text-decoration:line-through;color:var(--muted)">${num(c.oldPrice)} ج.م</span></div>` : ''}
          <div class="divider" style="margin:10px 0"></div>
          <div class="row between"><span style="font-size:13px;font-weight:700">الإجمالي</span><b style="font-size:16px">${num(c.price)} ج.م</b></div>
        </div>
        <div class="row" style="gap:8px;margin-bottom:12px">
          <span class="chip soft">محفظة الخطوة</span><span class="chip">بطاقة</span><span class="chip">فوري</span>
        </div>
        <button class="btn block" data-act="confirm-enroll" data-id="${c.id}">تأكيد الاشتراك — ${num(c.price)} ج.م</button>
        <div class="tiny muted" style="text-align:center;margin-top:8px">دفع تجريبي — مفيش أي مبلغ بيتخصم فعليًا</div>
        <button class="btn ghost block" style="margin-top:8px" data-act="close-sheet">إلغاء</button>`);
      break;
    }

    case 'confirm-enroll': {
      const id = el.getAttribute('data-id');
      if (S.enrolled.indexOf(id) < 0) S.enrolled.push(id);
      save(); closeSheet(); toast('تم تفعيل الاشتراك — الكورس اتفتح بالكامل');
      render();
      break;
    }

    case 'package': {
      const p = byId(DATA.packages, el.getAttribute('data-id'));
      if (!p) break;
      openSheet(`<h4>${esc(p.name)}</h4>
        <div class="tiny muted" style="margin-bottom:10px">${esc(t('packagesSub'))}</div>
        <div class="row between" style="padding:12px;background:var(--accent-soft);border-radius:14px;margin-bottom:12px">
          <b style="font-size:20px">${num(p.price)} ج.م</b>
          ${p.oldPrice ? `<span class="tiny" style="text-decoration:line-through;color:var(--muted)">${num(p.oldPrice)} ج.م</span>` : ''}
        </div>
        <ul style="list-style:none;padding:0;margin:0 0 14px;display:flex;flex-direction:column;gap:8px">
          ${p.features.map(f => `<li class="row" style="gap:8px;font-size:12.5px"><span style="color:var(--green)">${icon('check')}</span><span>${esc(f)}</span></li>`).join('')}
        </ul>
        <button class="btn block" data-act="confirm-package" data-id="${p.id}">تأكيد الاشتراك في الباقة</button>
        <div class="tiny muted" style="text-align:center;margin-top:8px">دفع تجريبي — مفيش أي مبلغ بيتخصم فعليًا</div>
        <button class="btn ghost block" style="margin-top:8px" data-act="close-sheet">إلغاء</button>`);
      break;
    }

    case 'confirm-package': {
      const p = byId(DATA.packages, el.getAttribute('data-id'));
      S.package = p.id;
      DATA.courses.forEach(c => { if (S.enrolled.indexOf(c.id) < 0) S.enrolled.push(c.id); });
      save(); closeSheet(); toast(`تم تفعيل ${p.name} — كل الكورسات اتفتحت`);
      render();
      break;
    }

    case 'close-sheet': closeSheet(); break;

    case 'play': {
      const pl = $('#player');
      if (!pl) break;
      pl.classList.add('playing');
      if (playerTimer) clearInterval(playerTimer);
      let pct = 0;
      const bar = $('#pl-bar'); const time = $('#pl-time');
      playerTimer = setInterval(() => {
        pct += 1.2;
        if (pct >= 100) { pct = 100; clearInterval(playerTimer); }
        if (bar) bar.style.width = pct + '%';
        if (time) {
          const total = 900; const sec = Math.round(total * pct / 100);
          time.textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
        }
      }, 220);
      toast('تشغيل الفيديو (نموذج — الفيديو الحقيقي هيبقى هنا)');
      break;
    }

    case 'complete': {
      const cid = el.getAttribute('data-course');
      const lid = el.getAttribute('data-lesson');
      S.completed[cid] = S.completed[cid] || [];
      if (S.completed[cid].indexOf(lid) < 0) S.completed[cid].push(lid);
      const c = course(cid);
      const total = c.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
      S.progress[cid] = { lesson: lid, pct: Math.min(100, Math.round(S.completed[cid].length / total * 100)) };
      save(); render(); toast('اتسجل إنك خلصت الدرس');
      break;
    }

    case 'lesson-tab':
      S.lessonTab = el.getAttribute('data-tab'); save(); render(); break;

    case 'save-note': {
      const cid = el.getAttribute('data-course');
      const lid = el.getAttribute('data-lesson');
      const box = $('#note-box');
      S.notes[cid + ':' + lid] = box ? box.value : '';
      save(); toast('اتحفظت الملاحظة على جهازك');
      break;
    }

    case 'rate': {
      const cid = el.getAttribute('data-course');
      const n = Number(el.getAttribute('data-n'));
      S.ratings[cid] = n; save(); render();
      toast(`شكرًا — قيّمت الكورس ${n} من ٥`);
      break;
    }

    case 'answer': {
      const st = S.quiz[0] || { i: 0, answers: [], done: false };
      st.answers[st.i] = Number(el.getAttribute('data-i'));
      S.quiz[0] = st; save(); render();
      break;
    }
    case 'quiz-next': {
      const st = S.quiz[0];
      if (!st) break;
      if (st.i < DATA.quiz.questions.length - 1) { st.i++; save(); render(); }
      else {
        let correct = 0;
        DATA.quiz.questions.forEach((q, i) => { if (st.answers[i] === q.correct) correct++; });
        st.score = Math.round(correct / DATA.quiz.questions.length * 100);
        st.done = true; save(); render();
      }
      break;
    }
    case 'quiz-prev': {
      const st = S.quiz[0];
      if (st && st.i > 0) { st.i--; save(); render(); }
      break;
    }
    case 'quiz-restart':
      S.quiz[0] = { i: 0, answers: [], done: false, score: 0 };
      S.quizReview = false; save(); render(); break;
    case 'quiz-review':
      S.quizReview = !S.quizReview; save(); render(); break;

    case 'teacher-filter':
      S.teacherFilter = el.getAttribute('data-f'); save(); render(); break;
    case 'teachers-view':
      S.teachersView = el.getAttribute('data-v'); save(); render(); break;

    case 'cart': {
      const id = el.getAttribute('data-id');
      S.cart.push(id); save();
      const p = byId(DATA.products, id);
      toast(`اتضاف للسلة: ${p.name}`);
      if (location.hash.indexOf('#/store') > -1) render();
      break;
    }
    case 'open-cart': {
      const items = S.cart.map(id => byId(DATA.products, id)).filter(Boolean);
      const total = items.reduce((a, p) => a + p.price, 0);
      openSheet(`<h4>${esc(t('cart'))}</h4>
        ${items.length ? `
          <div class="card pad" style="box-shadow:none;margin-bottom:12px">
            ${items.map((p, i) => `<div class="att-row">
              <span class="att-ic">${icon(p.icon)}</span>
              <span class="grow"><span style="font-size:12.5px;font-weight:600">${esc(p.name)}</span><div class="tiny muted">${num(p.price)} ج.م</div></span>
              <button class="icon-btn" style="width:30px;height:30px" data-act="cart-remove" data-i="${i}">${icon('x')}</button>
            </div>`).join('')}
          </div>
          <div class="row between" style="margin-bottom:12px"><span class="tiny muted">${esc(t('total'))}</span><b style="font-size:16px">${num(total)} ج.م</b></div>
          <button class="btn block" data-act="checkout">${esc(t('checkout'))} — ${num(total)} ج.م</button>
          <div class="tiny muted" style="text-align:center;margin-top:8px">دفع تجريبي — مفيش أي مبلغ بيتخصم فعليًا</div>`
        : `<div class="tiny muted" style="padding:18px 0">${esc(t('empty'))}</div>
           <button class="btn ghost block" data-act="close-sheet">${esc(t('continue'))}</button>`}`);
      break;
    }
    case 'cart-remove': {
      S.cart.splice(Number(el.getAttribute('data-i')), 1); save();
      closeSheet(); setTimeout(() => { const b = document.querySelector('[data-act="open-cart"]'); if (b) b.click(); }, 120);
      break;
    }
    case 'checkout': {
      const items = S.cart.map(id => byId(DATA.products, id)).filter(Boolean);
      const total = items.reduce((a, p) => a + p.price, 0);
      if (total > S.wallet) { toast('الرصيد مش كفاية — اشحن المحفظة الأول'); break; }
      S.wallet -= total;
      S.orders.push({ title: items.map(p => p.name).join(' + '), amount: total, when: 'النهاردة' });
      S.cart = []; save(); closeSheet();
      toast('تم إتمام الشراء (تجريبي) — الطلب ظهر في المحفظة');
      render();
      break;
    }

    case 'add-balance': {
      openSheet(`<h4>${esc(t('addBalance'))}</h4>
        <div class="tiny muted" style="margin-bottom:12px">اختر المبلغ اللي عايز تشحنه (تجريبي).</div>
        <div class="btn-row" style="grid-template-columns:1fr 1fr 1fr">
          ${[100, 250, 500].map(v => `<button class="btn ghost" data-act="balance-add" data-v="${v}">${num(v)} ج.م</button>`).join('')}
        </div>
        <button class="btn ghost block" style="margin-top:10px" data-act="close-sheet">إلغاء</button>`);
      break;
    }
    case 'balance-add': {
      const v = Number(el.getAttribute('data-v'));
      S.wallet += v; save(); closeSheet(); render();
      toast(`تم شحن ${num(v)} ج.م (تجريبي)`);
      break;
    }

    case 'read-all':
      S.notifRead = DATA.notifs.map(n => n.id); save(); render(); toast('اتعلم الكل كمقروء'); break;

    case 'accent':
      S.accent = el.getAttribute('data-c'); save(); applyAppearance(); render(); break;
    case 'toggle-theme':
      S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyAppearance(); render(); break;
    case 'lang':
      S.lang = el.getAttribute('data-l'); save(); applyAppearance(); render(); break;
    case 'toggle-push':
      S.pushOn = S.pushOn === false ? true : false; save(); render(); break;
    case 'reset':
      localStorage.removeItem(STORE_KEY); location.hash = '#/splash'; location.reload(); break;

    case 'logout':
      S.auth = null; S.route = '#/auth'; save(); location.hash = '#/auth'; render(); break;

    case 'admin-tab':
      S.adminTab = el.getAttribute('data-tab'); save(); render(); break;

    case 'soon':
      toast(el.getAttribute('data-msg') || t('soon'));
      break;
  }
});

/* ---------- forms ---------- */
document.addEventListener('submit', function (e) {
  const form = e.target.closest('[data-act]');
  if (!form) return;
  const act = form.getAttribute('data-act');
  e.preventDefault();

  if (act === 'auth-submit') {
    const fd = new FormData(form);
    const email = (fd.get('email') || '').toString().trim();
    const name = (fd.get('name') || '').toString().trim();
    const role = S.authRole || 'student';
    const fallbackName = role === 'parent' ? 'ولي أمر' : role === 'lecturer' ? 'محاضر' : 'طالب';
    S.auth = {
      name: name || (email ? email.split('@')[0] : fallbackName),
      email: email || 'student@alkhotwa-academy.com',
      role, avatar: 3
    };
    save(); toast('تم الدخول (تجريبي)');
    go('#/home');
  }

  if (act === 'ticket') {
    const fd = new FormData(form);
    if (!(fd.get('m') || '').toString().trim()) { toast('اكتب نص الرسالة الأول'); return; }
    S.tickets.push({ n: fd.get('n'), s: fd.get('s'), m: fd.get('m') });
    save(); form.reset();
    toast('تم إرسال رسالتك — هيرد عليك فريق الدعم (تجريبي)');
  }
});

/* ---------- search input ---------- */
document.addEventListener('input', function (e) {
  const el = e.target.closest('[data-act="search-input"]');
  if (!el) return;
  clearTimeout(searchTimer);
  const val = el.value;
  searchTimer = setTimeout(() => {
    S.courseQuery = val; save();
    const pos = el.selectionStart;
    render();
    const n = $('#course-search');
    if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (err) {} }
  }, 260);
});

/* clear player timer on route change */
window.addEventListener('hashchange', () => { if (playerTimer) { clearInterval(playerTimer); playerTimer = null; } });
