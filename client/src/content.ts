export type Lang = "en" | "ar";

const projectLinks = {
  murjan: "https://www.behance.net/gallery/247292747/_?platform=direct",
  enshidni: "https://www.behance.net/gallery/247448565/Enshidni-App-Redesign",
  weefaq: "https://www.behance.net/gallery/249507325/Weefaq",
};

const en = {
  meta: {
    title: "Rama Alraddadi | UI/UX Designer Portfolio",
    homeLabel: "Rama Alraddadi home",
  },
  brand: "Rama Alraddadi",
  nav: { work: "Work", about: "About", contact: "Contact", label: "Primary navigation" },
  availability: "Open to full-time UI/UX roles",
  langToggle: { label: "عربي", aria: "Switch to Arabic" },
  theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode", dark: "Dark mode", light: "Light mode" },
  menu: { open: "Open menu", close: "Close menu" },
  hero: {
    eyebrow: "Based in Saudi Arabia · Designing everywhere",
    titleBefore: "Designing ",
    titleEm: "clarity",
    titleAfter: "for the digital world",
    description:
      "I’m Rama — a UI/UX designer and Computer Information Systems graduate turning complex ideas into thoughtful, useful, and quietly memorable experiences.",
    explore: "Explore selected work",
    resume: "View resume",
    orbitLabel: "Rama's design principles",
    principles: [
      { title: "User first", note: "Understand before designing" },
      { title: "Make it clear", note: "Less noise · more signal" },
      { title: "Design with care", note: "Accessible by default" },
    ],
    scroll: "Scroll to explore",
  },
  intro: {
    kicker: "/ 01 — The point of view",
    titleA: "Good design makes",
    titleB: "room for people.",
    body:
      "I’m a detail-oriented designer specialized in wireframing, prototyping, responsive design, and design systems. I collaborate with technical teams to create user-focused digital solutions — especially for products that help people move through the world with more confidence.",
    stats: [
      { value: "04", label: ["Hands-on design", "experiences"] },
      { value: "01", label: ["Government portal", "redesigned to DGA"] },
      { value: "03", label: ["Published", "case studies"] },
    ],
  },
  game: {
    kicker: "/ A tiny experiment",
    titleA: "Play with the ",
    titleB: "process.",
    collected: "collected",
    name: "Design Dash",
    won: "Nice work ✦",
    boardLabel: "Design Dash game board",
    sectionLabel: "Design Dash mini game",
    idle: "Move the RA orb and collect five design principles",
    live: "Use ↑ ↓ ← → or W A S D to move",
    wonText: "You found every principle. That’s the whole idea.",
    start: "Start the mini game",
    again: "Play again",
    collect: "Collect",
    controls: { label: "Touch controls", up: "Move up", down: "Move down", left: "Move left", right: "Move right" },
    targets: { clarity: "clarity", empathy: "empathy", systems: "systems", curiosity: "curiosity", craft: "craft" },
    helper: "A small playful corner of the portfolio — no leaderboard, no pressure, just a little curiosity.",
  },
  experience: {
    kicker: "/ 02 — Experience",
    titleA: "Where I’ve been",
    titleB: "putting it to work.",
    note: "From national digital platforms to public-sector tourism and rapid product sprints, I design with context and care.",
    items: [
      {
        period: "Aug 2026 — Present",
        role: "UI/UX Designer Trainee",
        company: "Elm Company",
        detail:
          "Designing user experiences for confidential government digital platforms — from user flows and wireframes to high-fidelity prototypes and developer handoff, in close collaboration with product and engineering teams.",
      },
      {
        period: "May — Jun 2026",
        role: "UI/UX Designer Intern",
        company: "Madinah Region Development Authority",
        detail:
          "Audited and redesigned key pages of the Rouh Al-Madinah tourism portal to DGA standards, with RTL layouts, the national component library, and production-ready handoff assets.",
      },
      {
        period: "Feb — Apr 2026",
        role: "UI/UX Bootcamp Trainee",
        company: "Tuwaiq Academy · Riyadh",
        detail: "Built structured design systems in Figma, conducted user research, and applied Design Thinking and Design Sprint methods.",
      },
      {
        period: "Jun — Aug 2024",
        role: "Co-op Trainee",
        company: "Taibah Valley · Madinah",
        detail:
          "Designed interactive prototypes, applied UX principles, completed Apple Developer Academy training, and helped organize the Waqf Challenge.",
      },
    ],
    skillsLabel: "Core practice",
    skills: ["Figma", "Design systems", "Wireframing", "Prototyping", "Responsive design", "Accessibility", "User research", "Usability testing", "Design thinking", "RTL design"],
  },
  work: {
    kicker: "/ 03 — Selected work",
    titleA: "Some things I’ve",
    titleB: "helped make.",
    note: "A small edit of product stories, visual systems, and moments of clarity.",
    viewCase: "View case study ↗",
    imageAlt: "project visual",
    projects: [
      {
        title: "Murjan",
        subtitle: "I explored how a travel app can make discovering new destinations feel easier, more inspiring, and less overwhelming.",
        type: "UI design · Case study",
      },
      {
        title: "Enshidni",
        subtitle: "I redesigned Enshidni to help people with disabilities discover accessible places with more confidence and independence.",
        type: "Accessibility · UX redesign",
      },
      {
        title: "Weefaq",
        subtitle: "I designed Weefaq to simplify roommate matching, shared housing management, and everyday communication.",
        type: "Mobile product · Showcased at LEAP",
      },
    ],
  },
  contact: {
    kicker: "/ Let’s make something useful",
    titleA: "Have a good idea?",
    titleB: "Let’s talk",
    badge: "Contact form",
    intro: "Hiring for a UI/UX role or have a project in mind? Send me a note and I’ll get back to you.",
    name: "Your name",
    namePh: "Your name",
    email: "Email address",
    emailPh: "you@example.com",
    message: "How can I help?",
    messagePh: "Tell me a little about the role or project...",
    send: "Send message",
    sending: "Sending…",
    success: "Your message was received. Thank you — I’ll get back to you soon.",
    error: "Something went wrong. Please try again or email me directly.",
    idle: "Your message will be sent securely to Rama’s inbox.",
    successTitle: "Message received",
    successNote: "Thanks for reaching out. Your note is safely on its way.",
    getInTouch: "Get in touch",
    location: "Madinah, Saudi Arabia",
    findMe: "Find me online",
    copyright: ["© 2026 Rama Alraddadi", "Portfolio released in 2026 · Designed with care."],
    top: "Top",
    topAria: "Back to top",
  },
};

export type Content = typeof en;

const ar: Content = {
  meta: {
    title: "راما الردادي | معرض أعمال مصممة UI/UX",
    homeLabel: "الصفحة الرئيسية لراما الردادي",
  },
  brand: "راما الردادي",
  nav: { work: "أعمالي", about: "عنّي", contact: "تواصل", label: "التنقل الرئيسي" },
  availability: "متاحة لوظائف UI/UX بدوام كامل",
  langToggle: { label: "EN", aria: "Switch to English" },
  theme: { toDark: "التبديل إلى الوضع الداكن", toLight: "التبديل إلى الوضع الفاتح", dark: "الوضع الداكن", light: "الوضع الفاتح" },
  menu: { open: "فتح القائمة", close: "إغلاق القائمة" },
  hero: {
    eyebrow: "من السعودية · أصمم تجارب رقمية للجميع",
    titleBefore: "أصمم ",
    titleEm: "الوضوح",
    titleAfter: "للعالم الرقمي",
    description:
      "أنا راما، مصممة UI/UX وخريجة نظم معلومات حاسوبية، أحوّل الأفكار المعقدة إلى تجارب رقمية واضحة ومفيدة تبقى في الذاكرة.",
    explore: "استكشف أعمالي",
    resume: "السيرة الذاتية",
    orbitLabel: "مبادئ راما في التصميم",
    principles: [
      { title: "المستخدم أولاً", note: "أفهم قبل أن أصمم" },
      { title: "الوضوح دائماً", note: "ضوضاء أقل · رسالة أوضح" },
      { title: "تصميم بعناية", note: "سهولة الوصول من البداية" },
    ],
    scroll: "مرّر للاستكشاف",
  },
  intro: {
    kicker: "/ ٠١ — وجهة نظري",
    titleA: "التصميم الجيد",
    titleB: "يصنع مساحة للناس.",
    body:
      "مصممة تهتم بالتفاصيل، متخصصة في الـ Wireframing والنماذج التفاعلية والتصميم المتجاوب وأنظمة التصميم. أعمل جنباً إلى جنب مع الفرق التقنية لبناء حلول رقمية تتمحور حول المستخدم، خصوصاً المنتجات التي تساعد الناس على التنقل في حياتهم بثقة أكبر.",
    stats: [
      { value: "04", label: ["تجارب عملية", "في التصميم"] },
      { value: "01", label: ["منصة حكومية أعدت", "تصميمها وفق معايير DGA"] },
      { value: "03", label: ["دراسات حالة", "منشورة"] },
    ],
  },
  game: {
    kicker: "/ تجربة صغيرة",
    titleA: "العب مع ",
    titleB: "العملية.",
    collected: "تم جمعها",
    name: "Design Dash",
    won: "أحسنت ✦",
    boardLabel: "لوحة لعبة Design Dash",
    sectionLabel: "لعبة Design Dash المصغّرة",
    idle: "حرّك الدائرة واجمع خمسة مبادئ للتصميم",
    live: "استخدم الأسهم ↑ ↓ ← → أو W A S D للتحرك",
    wonText: "جمعت كل المبادئ. وهذي هي الفكرة كلها.",
    start: "ابدأ اللعبة",
    again: "العب مرة ثانية",
    collect: "اجمع",
    controls: { label: "أزرار التحكم", up: "للأعلى", down: "للأسفل", left: "لليسار", right: "لليمين" },
    targets: { clarity: "الوضوح", empathy: "التعاطف", systems: "الأنظمة", curiosity: "الفضول", craft: "الإتقان" },
    helper: "زاوية صغيرة ممتعة في المعرض: بلا منافسة ولا ضغط، فقط شيء من الفضول.",
  },
  experience: {
    kicker: "/ ٠٢ — الخبرات",
    titleA: "أين طبّقت",
    titleB: "ما تعلمته.",
    note: "من المنصات الرقمية الوطنية إلى السياحة في القطاع العام وسباقات تصميم المنتجات، أصمم بفهم للسياق وعناية بالتفاصيل.",
    items: [
      {
        period: "أغسطس ٢٠٢٦ — الآن",
        role: "متدربة تصميم UI/UX",
        company: "شركة علم",
        detail:
          "أصمم تجارب المستخدم لمنصات رقمية حكومية سرية، من رحلات المستخدم والـ Wireframes إلى النماذج عالية الدقة وتسليمها للمطورين، بالتعاون الوثيق مع فرق المنتج والتطوير.",
      },
      {
        period: "مايو — يونيو ٢٠٢٦",
        role: "متدربة تصميم UI/UX",
        company: "هيئة تطوير منطقة المدينة المنورة",
        detail:
          "أجريت تدقيقاً لتجربة المستخدم وأعدت تصميم الصفحات الرئيسية لبوابة «روح المدينة» السياحية وفق معايير هيئة الحكومة الرقمية، بتخطيط RTL ومكتبة المكونات الوطنية وملفات تسليم جاهزة للتطوير.",
      },
      {
        period: "فبراير — أبريل ٢٠٢٦",
        role: "متدربة في معسكر UI/UX",
        company: "أكاديمية طويق · الرياض",
        detail: "بنيت أنظمة تصميم متكاملة في Figma، وأجريت أبحاث مستخدمين، وطبّقت منهجيتي التفكير التصميمي وسباق التصميم.",
      },
      {
        period: "يونيو — أغسطس ٢٠٢٤",
        role: "متدربة تدريب تعاوني",
        company: "وادي طيبة · المدينة المنورة",
        detail: "صممت نماذج تفاعلية وطبّقت مبادئ تجربة المستخدم، وأكملت تدريب أكاديمية Apple للمطورين، وشاركت في تنظيم تحدي الوقف.",
      },
    ],
    skillsLabel: "أدواتي ومهاراتي",
    skills: ["Figma", "أنظمة التصميم", "Wireframing", "النماذج التفاعلية", "التصميم المتجاوب", "سهولة الوصول", "أبحاث المستخدمين", "اختبارات قابلية الاستخدام", "التفكير التصميمي", "تصميم RTL"],
  },
  work: {
    kicker: "/ ٠٣ — أعمال مختارة",
    titleA: "أشياء ساهمت",
    titleB: "في صنعها.",
    note: "مجموعة مختارة من قصص المنتجات وأنظمة التصميم ولحظات الوضوح.",
    viewCase: "عرض دراسة الحالة ↖",
    imageAlt: "صورة المشروع",
    projects: [
      {
        title: "مرجان",
        subtitle: "استكشفت كيف يمكن لتطبيق سفر أن يجعل اكتشاف الوجهات الجديدة أسهل وأكثر إلهاماً وأقل إرهاقاً.",
        type: "تصميم واجهات · دراسة حالة",
      },
      {
        title: "إنشدني",
        subtitle: "أعدت تصميم تطبيق «إنشدني» لمساعدة الأشخاص ذوي الإعاقة على اكتشاف الأماكن المهيأة لهم بثقة واستقلالية أكبر.",
        type: "سهولة الوصول · إعادة تصميم",
      },
      {
        title: "وفاق",
        subtitle: "صممت «وفاق» لتسهيل إيجاد شريك السكن المناسب، وإدارة السكن المشترك، والتواصل اليومي.",
        type: "تطبيق جوال · عُرض في LEAP",
      },
    ],
  },
  contact: {
    kicker: "/ لنصنع شيئاً مفيداً",
    titleA: "عندك فكرة جيدة؟",
    titleB: "لنتحدث",
    badge: "نموذج التواصل",
    intro: "تبحث عن مصممة UI/UX لفريقك أو عندك مشروع؟ أرسل لي رسالة وسأرد عليك قريباً.",
    name: "الاسم",
    namePh: "اسمك",
    email: "البريد الإلكتروني",
    emailPh: "you@example.com",
    message: "كيف أقدر أساعدك؟",
    messagePh: "أخبرني قليلاً عن الوظيفة أو المشروع...",
    send: "إرسال",
    sending: "جارٍ الإرسال…",
    success: "وصلتني رسالتك. شكراً لك، وسأرد عليك قريباً.",
    error: "حدث خطأ. حاول مرة أخرى أو راسلني على البريد مباشرة.",
    idle: "ستصل رسالتك بأمان إلى بريد راما.",
    successTitle: "تم استلام الرسالة",
    successNote: "شكراً لتواصلك. رسالتك في طريقها إليّ.",
    getInTouch: "تواصل معي",
    location: "المدينة المنورة، السعودية",
    findMe: "تجدني على",
    copyright: ["© ٢٠٢٦ راما الردادي", "صُمم بعناية · ٢٠٢٦"],
    top: "للأعلى",
    topAria: "العودة إلى الأعلى",
  },
};

export const content: Record<Lang, Content> = { en, ar };

export const projectMedia = [
  { number: "01", image: "/assets/murjan-case-study.png", accent: "violet", link: projectLinks.murjan },
  { number: "02", image: "/assets/enshidni-case-study.png", accent: "blue", link: projectLinks.enshidni },
  { number: "03", image: "/assets/weefaq-case-study.png", accent: "teal", link: projectLinks.weefaq },
];
