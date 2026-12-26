/* ============================================================
   الخطوة أكاديمي — بيانات تجريبية (Demo data)
   لا يوجد باك اند ولا دفع حقيقي. كل الأرقام والأسماء وهمية للعرض.
   ============================================================ */
window.DATA = (function () {

  const academy = {
    name: "الخطوة أكاديمي",
    latin: "AL-KHOTWA ACADEMY",
    tagline: "كل خطوة بتبني مستقبلك",
    line: "منصة تعليمية معتمدة",
    phone: "0100 123 4567",
    support: "0100 765 4321",
    email: "support@alkhotwa-academy.com",
    address: "الجيزة — الدقي، شارع التحرير",
    hours: "من السبت للخميس، ٩ ص — ٧ م"
  };

  const teachers = [
    { id: "t1", name: "د. منى السيد", title: "استشاري تمريض إكلينيكي", subject: "الصحة والتمريض",
      bio: "دكتوراه التمريض الباطني، ١٢ سنة تدريس جامعي وإشراف على تدريب المستشفيات. بتبسّط المهارات الإكلينيكية بالسيناريوهات الواقعية.",
      rating: 4.9, students: 1840, courses: 3, verified: true, years: 12, avatar: 1 },
    { id: "t2", name: "م. أحمد فتحي", title: "مهندس برمجيات أول", subject: "البرمجة وعلوم الحاسب",
      bio: "بكالوريوس حاسبات ومعلومات، خبرة ٩ سنين في تطوير الويب. بدرّس البرمجة من الصفر بمشاريع عملية.",
      rating: 4.7, students: 1120, courses: 2, verified: true, years: 9, avatar: 2 },
    { id: "t3", name: "أ. كريم عبد الله", title: "مدرس فيزياء — المرحلة الثانوية", subject: "الثانوية العامة",
      bio: "١٤ سنة في تدريس الفيزياء للثانوية العامة، وصاحب أعلى نسب تحسن في نتائج الطلاب خلال آخر ٣ سنوات.",
      rating: 4.9, students: 2360, courses: 4, verified: true, years: 14, avatar: 3 },
    { id: "t4", name: "د. هبة مصطفى", title: "مدرس كيمياء عضوية", subject: "الثانوية العامة",
      bio: "ماجستير كيمياء عضوية، متخصصة في تبسيط المعادلات والتفاعلات بالرسوم الذهنية والمراجعات المكثفة.",
      rating: 4.6, students: 940, courses: 2, verified: true, years: 8, avatar: 4 },
    { id: "t5", name: "م. طارق سليم", title: "مهندس مساحة وخرائط", subject: "المساحة والخرائط",
      bio: "خبرة ميدانية ١١ سنة في أعمال المساحة والرفع، وتدريب فنيي المساحة على أجهزة القياس الحديثة.",
      rating: 4.5, students: 410, courses: 2, verified: false, years: 11, avatar: 5 },
    { id: "t6", name: "أ. سارة منصور", title: "مدربة ضيافة جوية", subject: "الضيافة الجوية",
      bio: "مضيفة جوية سابقة ومدربة معتمدة، بتجهز المتدربين لمقابلات شركات الطيران واختبارات الخدمة على الطيران.",
      rating: 4.8, students: 630, courses: 2, verified: true, years: 7, avatar: 6 }
  ];

  const courses = [
    {
      id: "c1", title: "أساسيات التمريض الإكلينيكي", sub: "من الفحص الحيوي لحدود الرعاية الآمنة",
      teacher: "t1", cat: "health", catLabel: "صحة", cover: "nursing",
      price: 260, oldPrice: 340, lessons: 24, hours: 13, level: "مبتدئ", rating: 4.8, ratings: 312,
      free: false, bestseller: true,
      desc: "مسار كامل بيبدأ من مهارات التعامل مع المريض، الفحص الحيوي، والتعقيم، لحد إدارة الأدوية وتوثيق الحالة — بسيناريوهات من أرض المستشفى.",
      chapters: [
        { t: "مدخل إلى التمريض الإكلينيكي", lessons: [
          { id: "l1", t: "إيه هو التمريض الإكلينيكي؟", d: "11:20" },
          { id: "l2", t: "أخلاقيات وسرية المريض", d: "08:45" },
          { id: "l3", t: "تجهيز بيئة الرعاية", d: "14:10" }
        ]},
        { t: "الفحص الحيوي والمهارات الأساسية", lessons: [
          { id: "l4", t: "العلامات الحيوية خطوة بخطوة", d: "18:30" },
          { id: "l5", t: "قياس الضغط والنبض", d: "16:05" },
          { id: "l6", t: "التعقيم وغسل الأيدي", d: "12:40" }
        ]},
        { t: "إدارة الأدوية", lessons: [
          { id: "l7", t: "أنواع طرق إعطاء الدواء", d: "15:50" },
          { id: "l8", t: "الأخطاء الدوائية والوقاية", d: "13:15" }
        ]},
        { t: "توثيق الحالة والتسليم", lessons: [
          { id: "l9", t: "كتابة تقرير الحالة", d: "10:55" },
          { id: "l10", t: "تسليم الوردية SBAR", d: "09:30" }
        ]}
      ]
    },
    {
      id: "c2", title: "أساسيات البرمجة بلغة Python", sub: "من أول سطر كود لمشروع كامل",
      teacher: "t2", cat: "code", catLabel: "برمجة", cover: "code",
      price: 320, oldPrice: 0, lessons: 32, hours: 18, level: "مبتدئ", rating: 4.7, ratings: 198,
      free: false, bestseller: false,
      desc: "بتتعلم البرمجة من الصفر: المتغيرات، الشروط، الحلقات، الدوال، والتعامل مع الملفات — وبعدها تبني مشروع عملي كامل.",
      chapters: [
        { t: "البداية مع Python", lessons: [
          { id: "l1", t: "تنصيب بيئة العمل", d: "12:00" },
          { id: "l2", t: "المتغيرات وأنواع البيانات", d: "17:20" },
          { id: "l3", t: "العمليات والمدخلات", d: "14:35" }
        ]},
        { t: "التحكم في مسار البرنامج", lessons: [
          { id: "l4", t: "الشروط if / else", d: "15:10" },
          { id: "l5", t: "الحلقات for و while", d: "19:40" }
        ]},
        { t: "الدوال والهياكل", lessons: [
          { id: "l6", t: "الدوال والمعاملات", d: "16:25" },
          { id: "l7", t: "القوائم والقواميس", d: "18:05" }
        ]},
        { t: "مشروع تطبيقي", lessons: [
          { id: "l8", t: "برنامج إدارة مهام", d: "22:15" }
        ]}
      ]
    },
    {
      id: "c3", title: "الفيزياء الحديثة — الثالث الثانوي", sub: "شرح ومراجعة نهائية على منهج الوزارة",
      teacher: "t3", cat: "secondary", catLabel: "ثانوي", cover: "physics",
      price: 240, oldPrice: 300, lessons: 28, hours: 16, level: "متقدم", rating: 4.9, ratings: 441,
      free: false, bestseller: true,
      desc: "منهج الفيزياء الحديثة كامل بالشرح والمسائل المحلولة وأسئلة الامتحانات السابقة، مع مراجعة نهائية مركزة.",
      chapters: [
        { t: "الكهرباء التيارية", lessons: [
          { id: "l1", t: "التيار الكهربي وقانون أوم", d: "20:10" },
          { id: "l2", t: "توصيل المقاومات", d: "18:25" },
          { id: "l3", t: "مسائل محلولة", d: "24:00" }
        ]},
        { t: "الفيزياء الحديثة", lessons: [
          { id: "l4", t: "الكوانتم والإشعاع", d: "21:15" },
          { id: "l5", t: "ظاهرة كومبتون", d: "17:40" }
        ]},
        { t: "المراجعة النهائية", lessons: [
          { id: "l6", t: "مراجعة الفصل الأول", d: "26:30" },
          { id: "l7", t: "امتحانات سابقة", d: "23:45" }
        ]}
      ]
    },
    {
      id: "c4", title: "الكيمياء العضوية — الثالث الثانوي", sub: "تفاعلات ومركبات بشرح مبسط",
      teacher: "t4", cat: "secondary", catLabel: "ثانوي", cover: "chemistry",
      price: 240, oldPrice: 0, lessons: 22, hours: 12, level: "متوسط", rating: 4.6, ratings: 156,
      free: false, bestseller: false,
      desc: "شرح الكيمياء العضوية بالرسوم الذهنية: المركبات الهيدروكربونية، الكحولات، والأحماض — مع تدريبات على أسئلة الوزارة.",
      chapters: [
        { t: "المركبات الهيدروكربونية", lessons: [
          { id: "l1", t: "الألكانات", d: "16:20" },
          { id: "l2", t: "الألكينات والألكاينات", d: "18:00" }
        ]},
        { t: "الكحولات والإيثرات", lessons: [
          { id: "l3", t: "الخواص والتفاعلات", d: "19:10" }
        ]},
        { t: "الأحماض والاسترات", lessons: [
          { id: "l4", t: "تفاعلات الأحماض", d: "17:25" },
          { id: "l5", t: "مراجعة شاملة", d: "20:40" }
        ]}
      ]
    },
    {
      id: "c5", title: "مبادئ المساحة والخرائط", sub: "رفع ومعالجة البيانات الميدانية",
      teacher: "t5", cat: "survey", catLabel: "مساحة", cover: "survey",
      price: 300, oldPrice: 0, lessons: 18, hours: 10, level: "متوسط", rating: 4.5, ratings: 74,
      free: false, bestseller: false,
      desc: "مدخل عملي لأعمال المساحة: أجهزة القياس، الرفع الميداني، وحساب المساحات، ورسم الخرائط بإحداثيات دقيقة.",
      chapters: [
        { t: "أساسيات المساحة", lessons: [
          { id: "l1", t: "تعريف المساحة وأنواعها", d: "13:30" },
          { id: "l2", t: "وحدات القياس والزوايا", d: "15:00" }
        ]},
        { t: "الرفع الميداني", lessons: [
          { id: "l3", t: "الجهاز والمحطة", d: "18:20" }
        ]},
        { t: "الخرائط والإحداثيات", lessons: [
          { id: "l4", t: "حساب المساحات", d: "16:45" }
        ]}
      ]
    },
    {
      id: "c6", title: "الضيافة الجوية والخدمات الأرضية", sub: "تجهيز كامل لمقابلات شركات الطيران",
      teacher: "t6", cat: "hospitality", catLabel: "ضيافة", cover: "aviation",
      price: 350, oldPrice: 420, lessons: 20, hours: 11, level: "مبتدئ", rating: 4.8, ratings: 120,
      free: false, bestseller: false,
      desc: "من معايير المظهر والسلامة على الطيران لحد إدارة الخدمة في الكابينة، مع تدريب على أسئلة المقابلات الشخصية.",
      chapters: [
        { t: "مدخل للضيافة الجوية", lessons: [
          { id: "l1", t: "دور المضيف الجوي", d: "12:50" },
          { id: "l2", t: "معايير المظهر والانضباط", d: "14:20" }
        ]},
        { t: "السلامة على الطيران", lessons: [
          { id: "l3", t: "إجراءات الطوارئ", d: "19:35" }
        ]},
        { t: "خدمة الكابينة والمقابلات", lessons: [
          { id: "l4", t: "خدمة الدرجة السياحية", d: "16:10" },
          { id: "l5", t: "أسئلة المقابلة", d: "18:00" }
        ]}
      ]
    },
    {
      id: "c7", title: "إدارة الأعمال والمحاسبة", sub: "أساسيات السوق والإدارة المالية",
      teacher: "t5", cat: "business", catLabel: "أعمال", cover: "business",
      price: 280, oldPrice: 0, lessons: 16, hours: 9, level: "مبتدئ", rating: 4.4, ratings: 88,
      free: false, bestseller: false,
      desc: "مفاهيم إدارة الأعمال والمحاسبة الأساسية: القوائم المالية، التكاليف، واتخاذ القرار في المشروعات الصغيرة.",
      chapters: [
        { t: "مدخل إدارة الأعمال", lessons: [
          { id: "l1", t: "أنواع المشروعات", d: "11:40" }
        ]},
        { t: "المحاسبة الأساسية", lessons: [
          { id: "l2", t: "القوائم المالية", d: "17:15" },
          { id: "l3", t: "التكاليف والأرباح", d: "15:30" }
        ]}
      ]
    },
    {
      id: "c8", title: "علم الأحياء الخلوي", sub: "الخلية ووظائفها بالرسوم التوضيحية",
      teacher: "t1", cat: "health", catLabel: "صحة", cover: "biology",
      price: 220, oldPrice: 0, lessons: 14, hours: 8, level: "متوسط", rating: 4.7, ratings: 203,
      free: false, bestseller: false,
      desc: "الخلية من الداخل: الغشاء، العضيات، الانقسام الخلوي — بشرح بصري يثبت المعلومة.",
      chapters: [
        { t: "تركيب الخلية", lessons: [
          { id: "l1", t: "الغشاء البلازمي", d: "13:05" },
          { id: "l2", t: "العضيات", d: "16:40" }
        ]},
        { t: "وظائف الخلية", lessons: [
          { id: "l3", t: "الانقسام الميتوزي", d: "18:10" }
        ]}
      ]
    },
    {
      id: "c9", title: "مهارات الدراسة الجامعية", sub: "كورس تعريفي مجاني",
      teacher: "t2", cat: "code", catLabel: "مهارات", cover: "study",
      price: 0, oldPrice: 0, lessons: 6, hours: 3, level: "مبتدئ", rating: 4.6, ratings: 512,
      free: true, bestseller: false,
      desc: "كورس مجاني قصير: تنظيم الوقت، طرق المذاكرة الفعالة، وتحضير الامتحانات — هدية لكل طالب جديد على المنصة.",
      chapters: [
        { t: "التنظيم والمذاكرة", lessons: [
          { id: "l1", t: "خطة المذاكرة الأسبوعية", d: "09:20" },
          { id: "l2", t: "طرق التذكر الفعالة", d: "11:00" }
        ]},
        { t: "الاستعداد للامتحان", lessons: [
          { id: "l3", t: "إدارة وقت الامتحان", d: "10:15" }
        ]}
      ]
    }
  ];

  const packages = [
    { id: "p1", name: "باقة الشهر", price: 499, oldPrice: 0, tag: "بداية",
      features: ["كل الكورسات لمدة شهر", "كويزات ومراجعات", "دعم فني خلال أيام العمل", "شهادة إتمام"] },
    { id: "p2", name: "باقة الترم", price: 1290, oldPrice: 1690, tag: "الأكثر اختيارًا",
      features: ["كل الكورسات لمدة ٤ شهور", "كويزات ومراجعات + ملازم", "دعم فني ٧ أيام", "شهادات إتمام", "خصم ١٥٪ على المتجر"] },
    { id: "p3", name: "الباقة السنوية", price: 2190, oldPrice: 2990, tag: "أوفر سعر",
      features: ["كل الكورسات لسنة كاملة", "ملازم ومرفقات غير محدودة", "دعم فني أولوية", "شهادات إتمام", "خصم ٢٥٪ على المتجر", "جلسات أسئلة مباشرة"] }
  ];

  const products = [
    { id: "s1", name: "كتاب التمريض الإكلينيكي", sub: "نسخة مطبوعة — ٢٤٠ صفحة", price: 180, icon: "book", badge: "كتاب" },
    { id: "s2", name: "ملزمة الفيزياء الحديثة", sub: "مراجعة نهائية + مسائل", price: 90, icon: "notes", badge: "ملزمة" },
    { id: "s3", name: "شنطة الخطوة الأكاديمية", sub: "مقاومة للماء — لون كحلي", price: 450, icon: "bag", badge: "أدوات" },
    { id: "s4", name: "آلة حاسبة علمية", sub: "مناسبة للثانوية والجامعة", price: 320, icon: "calc", badge: "أدوات" }
  ];

  const notifs = [
    { id: "n1", t: "تم إضافة درس جديد", b: "أضفنا «تسليم الوردية SBAR» لكورس أساسيات التمريض الإكلينيكي.", time: "منذ ساعتين", icon: "play", unread: true },
    { id: "n2", t: "تذكير كويز", b: "كويز الوحدة الثانية متاح لحد يوم الخميس.", time: "أمس", icon: "quiz", unread: true },
    { id: "n3", t: "عرض على باقة الترم", b: "خصم ٢٤٪ على باقة الترم لحد نهاية الشهر.", time: "منذ يومين", icon: "tag", unread: false },
    { id: "n4", t: "تم تفعيل الاشتراك", b: "اشتراكك في الفيزياء الحديثة بقى مفعّل.", time: "منذ ٥ أيام", icon: "check", unread: false }
  ];

  const walletTx = [
    { t: "رصيد مرحّل من الشهر الماضي", amount: 240, when: "١ ديسمبر", dir: "in" },
    { t: "خصم على باقة الترم", amount: -100, when: "٢٠ ديسمبر", dir: "out" }
  ];

  const quiz = {
    courseId: "c1", title: "كويز — العلامات الحيوية",
    questions: [
      { q: "إيه هو المدى الطبيعي لمعدل النبض عند الشخص البالغ وقت الراحة؟",
        options: ["٤٠ – ٥٠ نبضة/دقيقة", "٦٠ – ١٠٠ نبضة/دقيقة", "١٠٠ – ١٢٠ نبضة/دقيقة", "١٢٠ – ١٤٠ نبضة/دقيقة"],
        correct: 1, why: "المدى الطبيعي للبالغ وقت الراحة من ٦٠ لـ ١٠٠ نبضة في الدقيقة، وأقل من كده بطء وأكتر من كده تسرع." },
      { q: "قياس ضغط الدم بيتم والمريض في أنهي وضع؟",
        options: ["واقف على رجليه", "جالس والذراع مسنودة على مستوى القلب", "مستلقي على بطنه", "ماشي في الغرفة"],
        correct: 1, why: "الوضع الصحيح جلوس المريض بظهر مسنود والذراع على مستوى القلب لضمان قراءة دقيقة." },
      { q: "أهم خطوة قبل لمس أي مريض؟",
        options: ["كتابة التقرير", "غسل الأيدي والتعقيم", "قياس الحرارة", "سؤال المريض عن اسمه"],
        correct: 1, why: "نظافة الأيدي هي أهم إجراء لمنع العدوى المكتسبة داخل المستشفى." },
      { q: "إيه معنى الحرف R في نظام تسليم الوردية SBAR؟",
        options: ["Recommendation", "Record", "Report", "Review"],
        correct: 0, why: "SBAR = Situation, Background, Assessment, Recommendation — والتوصية هي اللي بتحدد الخطوة الجاية." },
      { q: "قبل إعطاء أي دواء لازم تتأكد من كام عنصر أساسي؟",
        options: ["عنصرين", "ثلاثة", "خمسة", "سبعة"],
        correct: 2, why: "القاعدة الذهبية هي الحقوق الخمسة: المريض الصح، الدواء الصح، الجرعة الصح، الطريق الصح، والوقت الصح." }
    ]
  };

  const admin = {
    stats: [
      { k: "الطلاب المسجلين", v: "١,٢٨٤", d: "+١٢٪ هذا الشهر", icon: "users" },
      { k: "الكورسات المنشورة", v: "٤٢", d: "٦ تحت المراجعة", icon: "book" },
      { k: "الإيرادات", v: "٨٤,٣٠٠ ج.م", d: "+٩٪ هذا الشهر", icon: "wallet" },
      { k: "اشتراكات نشطة", v: "٣١٢", d: "٢٨ باقة هذا الأسبوع", icon: "check" }
    ],
    months: [ { m: "يوليو", v: 42 }, { m: "أغسطس", v: 58 }, { m: "سبتمبر", v: 71 }, { m: "أكتوبر", v: 64 }, { m: "نوفمبر", v: 86 }, { m: "ديسمبر", v: 95 } ],
    students: [
      { n: "أحمد محمود", e: "ahmed@example.com", p: "باقة الترم", s: "نشط", d: "٢٥ ديسمبر" },
      { n: "مريم عبد الرحمن", e: "mariam@example.com", p: "كورس التمريض", s: "نشط", d: "٢٤ ديسمبر" },
      { n: "يوسف إبراهيم", e: "youssef@example.com", p: "باقة الشهر", s: "منتهي", d: "٢٠ ديسمبر" },
      { n: "نورهان سامي", e: "nourhan@example.com", p: "كورس الفيزياء", s: "نشط", d: "١٩ ديسمبر" }
    ],
    courses: [
      { n: "أساسيات التمريض الإكلينيكي", t: "د. منى السيد", s: "منشور", e: "٣١٢" },
      { n: "الفيزياء الحديثة", t: "أ. كريم عبد الله", s: "منشور", e: "٤٤١" },
      { n: "الضيافة الجوية", t: "أ. سارة منصور", s: "مراجعة", e: "١٢٠" },
      { n: "مبادئ المساحة والخرائط", t: "م. طارق سليم", s: "مسودة", e: "٧٤" }
    ]
  };

  /* ---------- نصوص الواجهة (عربي / إنجليزي) ---------- */
  const i18n = {
    ar: {
      home: "الرئيسية", courses: "الكورسات", packages: "الباقات", store: "المتجر", account: "الحساب",
      continueWatching: "أكمل المشاهدة", resume: "كمّل من حيث وقفت", all: "الكل", viewAll: "عرض الكل",
      teachers: "المحاضرين", search: "ابحث عن كورس أو محاضر", filters: "الفلاتر",
      subscribe: "اشترك في الكورس", subscribed: "أنت مشترك", free: "مجاني", locked: "مقفول", open: "متاح",
      details: "تفاصيل", price: "السعر", lessons: "درس", hours: "ساعة", rating: "التقييم", students: "طالب",
      chapters: "محتوى الكورس", about: "عن الكورس", teacher: "المحاضر", reviews: "التقييمات",
      nextLesson: "الدرس التالي", attachments: "مرفقات", quiz: "كويز", notes: "ملاحظات", support: "الدعم",
      saveNote: "حفظ الملاحظة", rateCourse: "قيّم الكورس", send: "إرسال", login: "دخول", signup: "حساب جديد",
      email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم", phone: "رقم الموبايل",
      role: "اختار دورك", student: "طالب", parent: "ولي أمر", lecturer: "محاضر",
      logout: "تسجيل الخروج", settings: "الإعدادات", profile: "البروفايل", myCourses: "كورساتي",
      saved: "المحفوظات", notifications: "الإشعارات", wallet: "المحفظة", darkMode: "الدارك مود",
      accent: "لون الأكسنت", language: "اللغة", arabic: "عربي", english: "English",
      admin: "لوحة التحكم", cart: "السلة", buy: "اشتري", book: "احجز", total: "الإجمالي",
      checkout: "إتمام الشراء", soon: "قريبًا", balance: "الرصيد", addBalance: "إضافة رصيد",
      markAll: "تعليم الكل كمقروء", empty: "لا يوجد شيء هنا بعد", back: "رجوع",
      continue: "متابعة", start: "يلا نبدأ", result: "النتيجة", review: "مراجعة الإجابات",
      retry: "إعادة المحاولة", correct: "صح", wrong: "غلط", question: "سؤال", of: "من",
      offers: "العروض", packagesSub: "باقات بتفتح كل الكورسات", grade: "الصف", coursesCount: "كورس"
    },
    en: {
      home: "Home", courses: "Courses", packages: "Packages", store: "Store", account: "Account",
      continueWatching: "Continue watching", resume: "Resume where you left", all: "All", viewAll: "View all",
      teachers: "Instructors", search: "Search courses or instructors", filters: "Filters",
      subscribe: "Subscribe to course", subscribed: "Subscribed", free: "Free", locked: "Locked", open: "Open",
      details: "Details", price: "Price", lessons: "lessons", hours: "hours", rating: "Rating", students: "students",
      chapters: "Course content", about: "About", teacher: "Instructor", reviews: "Reviews",
      nextLesson: "Next lesson", attachments: "Attachments", quiz: "Quiz", notes: "Notes", support: "Support",
      saveNote: "Save note", rateCourse: "Rate course", send: "Send", login: "Log in", signup: "Sign up",
      email: "Email", password: "Password", name: "Name", phone: "Mobile",
      role: "Choose your role", student: "Student", parent: "Parent", lecturer: "Lecturer",
      logout: "Log out", settings: "Settings", profile: "Profile", myCourses: "My courses",
      saved: "Saved", notifications: "Notifications", wallet: "Wallet", darkMode: "Dark mode",
      accent: "Accent colour", language: "Language", arabic: "عربي", english: "English",
      admin: "Dashboard", cart: "Cart", buy: "Buy", book: "Book", total: "Total",
      checkout: "Checkout", soon: "Soon", balance: "Balance", addBalance: "Add credit",
      markAll: "Mark all as read", empty: "Nothing here yet", back: "Back",
      continue: "Continue", start: "Let's start", result: "Result", review: "Review answers",
      retry: "Try again", correct: "Correct", wrong: "Wrong", question: "Question", of: "of",
      offers: "Offers", packagesSub: "Packages that unlock every course", grade: "Grade", coursesCount: "courses"
    }
  };

  return { academy, teachers, courses, packages, products, notifs, walletTx, quiz, admin, i18n };
})();
