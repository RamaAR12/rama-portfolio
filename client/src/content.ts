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
  availability: "Looking for a full-time UI/UX role",
  langToggle: { label: "عربي", aria: "Switch to Arabic" },
  theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode", dark: "Dark mode", light: "Light mode" },
  menu: { open: "Open menu", close: "Close menu" },
  hero: {
    eyebrow: "Based in Saudi Arabia · Designing everywhere",
    titleBefore: "Designing ",
    titleEm: "clarity",
    titleAfter: "for the digital world",
    description:
      "I’m Rama — a UI/UX designer and Computer Information Systems graduate turning complex ideas into clear, easy-to-use experiences.",
    explore: "Browse my projects",
    resume: "View resume",
    orbitLabel: "Rama's design principles",
    principles: [
      { title: "User first", note: "Understand before designing" },
      { title: "Make it clear", note: "Less noise · more signal" },
      { title: "Easy for everyone", note: "Designed for all users" },
    ],
    scroll: "Scroll to explore",
  },
  intro: {
    kicker: "/ 01 — The point of view",
    titleA: "Every design decision",
    titleB: "has a reason.",
    body:
      "I pay close attention to the small details that shape a user’s experience. I specialize in wireframing, prototyping, responsive design, and design systems. I collaborate with technical teams to create user-focused digital solutions — especially products that make everyday tasks simpler.",
    stats: [
      { value: "04", label: ["Hands-on design", "experiences"] },
      { value: "10", label: ["Projects", "worked on"] },
      { value: "03", label: ["Projects shown", "in detail"] },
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
    live: "Tap or click anywhere to move · arrow keys work too",
    wonText: "You found every principle. That’s the whole idea.",
    start: "Start the mini game",
    again: "Play again",
    collect: "Collect",
    controls: { label: "Touch controls", up: "Move up", down: "Move down", left: "Move left", right: "Move right" },
    targets: { contrast: "contrast", alignment: "alignment", hierarchy: "hierarchy", consistency: "consistency", balance: "balance" },
    notes: {
      contrast: "Elements stand apart clearly, like dark text on a light background.",
      alignment: "Elements are arranged in an organized way.",
      hierarchy: "The most important thing stands out first, then the rest.",
      consistency: "The same style, colors, and fonts are used everywhere.",
      balance: "Elements are distributed in a way that is comfortable to look at.",
    },
    helper: "A small playful corner of the portfolio — no leaderboard, no pressure, just a little curiosity.",
  },
  experience: {
    kicker: "/ 02 — Experience",
    titleA: "Where I’ve been",
    titleB: "putting it to work.",
    note: "From national digital platforms to public-sector tourism and intensive design bootcamps, I start every project by understanding its context.",
    items: [
      {
        period: "Aug 2026 — Present",
        role: "UI/UX Designer Trainee",
        company: "Elm Company",
        detail:
          "Contributed to 5 government digital platform projects: 3 in user research and 3 in UI design, including a landing page that covered both. Research work spanned user journeys, heuristic evaluation, competitive analysis, and personas, plus 2 usability tests with 13 participants (8 and 5).",
      },
      {
        period: "May — Jun 2026",
        role: "UI/UX Designer Intern",
        company: "Madinah Region Development Authority",
        detail:
          "Designed 50+ screens for the Rouh Al-Madinah tourism portal in line with DGA standards, using RTL layouts and the national component library, and delivered developer-ready handoff files.",
      },
      {
        period: "Feb — Apr 2026",
        role: "UI/UX Bootcamp Trainee",
        company: "Tuwaiq Academy · Riyadh",
        detail: "Completed 4 projects in user research and screen design over a 3-month bootcamp. Designed interfaces and built structured design systems in Figma (components, typography, styles), created wireframes and conducted user research to shape user flows, and applied Design Thinking and Design Sprint methods to ideate and validate real-world projects.",
      },
      {
        period: "Jun — Aug 2024",
        role: "Co-op Trainee",
        company: "Taibah Valley · Madinah",
        detail:
          "Designed interactive UI prototypes in Figma and applied UX principles to improve usability, completed the intensive Apple Developer Academy program for trainers, and helped organize the Waqf Challenge hackathon.",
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
    copyright: ["© 2026 Rama Alraddadi"],
    top: "Top",
    topAria: "Back to top",
  },
};

export type Content = typeof en;

const ar: Content = {
  meta: {
    title: "راما الردادي | بورتفوليو مصممة UI/UX",
    homeLabel: "الصفحة الرئيسية لراما الردادي",
  },
  brand: "راما الردادي",
  nav: { work: "شغلي", about: "عنّي", contact: "كلمني", label: "القائمة الرئيسية" },
  availability: "أبحث عن وظيفة UI/UX بدوام كامل",
  langToggle: { label: "EN", aria: "Switch to English" },
  theme: { toDark: "الوضع الداكن", toLight: "الوضع الفاتح", dark: "الوضع الداكن", light: "الوضع الفاتح" },
  menu: { open: "افتح القائمة", close: "سكّر القائمة" },
  hero: {
    eyebrow: "من المدينة المنورة · أصمم لكل مكان",
    titleBefore: "",
    titleEm: "الوضوح",
    titleAfter: "هو شغلي",
    description:
      "أنا راما، مصممة UI/UX وخريجة نظم معلومات. أحب آخذ الأفكار المعقدة وأحوّلها لتجارب سهلة وواضحة، يستخدمها الناس بدون ما يحتارون.",
    explore: "تصفّح مشاريعي",
    resume: "سيرتي الذاتية",
    orbitLabel: "مبادئي في التصميم",
    principles: [
      { title: "المستخدم أول", note: "أفهمه قبل ما أصمم" },
      { title: "خلّيها واضحة", note: "زحمة أقل · فكرة أوضح" },
      { title: "سهل للكل", note: "تصميم يناسب كل المستخدمين" },
    ],
    scroll: "انزل تحت",
  },
  intro: {
    kicker: "/ ٠١ — كيف أشوف التصميم",
    titleA: "كل قرار في التصميم",
    titleB: "له سبب.",
    body:
      "أهتم بالتفاصيل الصغيرة اللي تفرق في تجربة المستخدم. شغلي في الـ Wireframes والبروتوتايب والتصميم المتجاوب والـ Design Systems، وأحب أشتغل جنب المطورين عشان نطلع بحلول تخدم المستخدم فعلاً. وأكثر شي يحمّسني المنتجات اللي تسهّل على الناس مهامهم اليومية.",
    stats: [
      { value: "04", label: ["تجارب شغل", "في التصميم"] },
      { value: "10", label: ["مشاريع", "اشتغلت عليها"] },
      { value: "03", label: ["مشاريع معروضة", "بالتفصيل"] },
    ],
  },
  game: {
    kicker: "/ شي صغير للوناسة",
    titleA: "العب ",
    titleB: "شوي.",
    collected: "جمعتها",
    name: "Design Dash",
    won: "كفو ✦",
    boardLabel: "لوحة لعبة Design Dash",
    sectionLabel: "لعبة Design Dash",
    idle: "حرّك الدائرة واجمع مبادئ التصميم الخمسة",
    live: "اضغط بأي مكان عشان تتحرك · أو استخدم الأسهم",
    wonText: "جمعتها كلها! وهذي هي الفكرة بالضبط.",
    start: "يلا نلعب",
    again: "مرة ثانية",
    collect: "اجمع",
    controls: { label: "أزرار التحكم", up: "فوق", down: "تحت", left: "يسار", right: "يمين" },
    targets: { contrast: "التباين", alignment: "المحاذاة", hierarchy: "التسلسل", consistency: "الاتساق", balance: "التوازن" },
    notes: {
      contrast: "وضوح العناصر عن بعضها، مثل النص الغامق على خلفية فاتحة.",
      alignment: "ترتيب العناصر بطريقة منظمة.",
      hierarchy: "إبراز الأهم ثم الأقل أهمية.",
      consistency: "استخدام نفس الأسلوب والألوان والخطوط في كل مكان.",
      balance: "توزيع العناصر بشكل مريح للنظر.",
    },
    helper: "زاوية صغيرة حطيتها للوناسة، لا فيها نتايج ولا ضغط، بس شوية فضول.",
  },
  experience: {
    kicker: "/ ٠٢ — خبراتي",
    titleA: "مسيرتي",
    titleB: "العملية.",
    note: "من المنصات الحكومية الوطنية، إلى السياحة في المدينة المنورة، إلى معسكرات التصميم المكثفة، أبدأ كل مشروع بفهم سياقه.",
    items: [
      {
        period: "أغسطس ٢٠٢٦ — الحين",
        role: "متدربة UI/UX",
        company: "شركة علم",
        detail:
          "المشاركة في 5 مشاريع لمنصات حكومية رقمية: 3 في أبحاث المستخدمين و3 في تصميم الواجهات، منها صفحة هبوط (Landing Page) جمعت بين الاثنين. شملت الأبحاث رحلة المستخدم، والتقييم الاستدلالي (Heuristic Evaluation)، وتحليل المنافسين، وبناء الشخصيات (Personas)، وإجراء اختبارَي قابلية استخدام مع 13 مشاركاً (8 و5).",
      },
      {
        period: "مايو — يونيو ٢٠٢٦",
        role: "متدربة UI/UX",
        company: "هيئة تطوير منطقة المدينة المنورة",
        detail:
          "تصميم أكثر من 50 شاشة لبوابة «روح المدينة» السياحية وفق معايير هيئة الحكومة الرقمية، باستخدام تخطيطات RTL ومكتبة المكونات الوطنية، وتسليم ملفات جاهزة للتطوير.",
      },
      {
        period: "فبراير — أبريل ٢٠٢٦",
        role: "متدربة في معسكر UI/UX",
        company: "أكاديمية طويق · الرياض",
        detail: "إنجاز 4 مشاريع في أبحاث المستخدمين وتصميم الشاشات خلال معسكر مدته 3 أشهر. تصميم الواجهات وبناء Design Systems منظمة على Figma (المكونات، الخطوط، الأنماط)، وإعداد الـ Wireframes وإجراء أبحاث المستخدمين لبناء رحلات الاستخدام وتلبية احتياجاتهم، وتطبيق منهجيتي التفكير التصميمي والـ Design Sprint لتوليد الأفكار والتحقق منها في مشاريع واقعية.",
      },
      {
        period: "يونيو — أغسطس ٢٠٢٤",
        role: "متدربة تدريب تعاوني",
        company: "وادي طيبة · المدينة المنورة",
        detail:
          "تصميم نماذج أولية تفاعلية على Figma وتطبيق مبادئ تجربة المستخدم لتحسين قابلية الاستخدام، وإتمام برنامج أكاديمية Apple للمطورين المكثف للمدربين، والمشاركة في تنظيم هاكاثون تحدي الوقف.",
      },
    ],
    skillsLabel: "أدواتي ومهاراتي",
    skills: ["Figma", "Design Systems", "Wireframing", "البروتوتايب", "التصميم المتجاوب", "سهولة الوصول", "أبحاث المستخدمين", "اختبار قابلية الاستخدام", "التفكير التصميمي", "تصميم RTL"],
  },
  work: {
    kicker: "/ ٠٣ — من شغلي",
    titleA: "أشياء",
    titleB: "سويتها بحب.",
    note: "مختارات من مشاريعي، كل واحد فيه قصة وفكرة ولحظة وضوح.",
    viewCase: "شوف دراسة الحالة ↖",
    imageAlt: "صورة المشروع",
    projects: [
      {
        title: "مرجان",
        subtitle: "حبيت أجرب كيف تطبيق سفر يخلي اكتشاف الأماكن الجديدة أسهل وأمتع، بدون ما تحس إنك ضايع.",
        type: "تصميم واجهات · دراسة حالة",
      },
      {
        title: "إنشدني",
        subtitle: "أعدت تصميم «إنشدني» عشان أساعد ذوي الإعاقة يلقون الأماكن المهيأة لهم بثقة واستقلالية أكثر.",
        type: "سهولة الوصول · إعادة تصميم",
      },
      {
        title: "وفاق",
        subtitle: "صممت «وفاق» عشان أسهّل إيجاد شريك السكن المناسب، وتنظيم السكن المشترك، والتواصل اليومي بين الساكنين.",
        type: "تطبيق جوال · انعرض في LEAP",
      },
    ],
  },
  contact: {
    kicker: "/ خلنا نسوي شي مفيد",
    titleA: "عندك فكرة حلوة؟",
    titleB: "كلمني",
    badge: "تواصل معي",
    intro: "تدوّر على مصممة UI/UX لفريقك، أو عندك مشروع في بالك؟ أرسل لي وأرد عليك بأسرع وقت.",
    name: "الاسم",
    namePh: "اسمك",
    email: "الإيميل",
    emailPh: "you@example.com",
    message: "وش أقدر أساعدك فيه؟",
    messagePh: "قول لي عن الوظيفة أو المشروع...",
    send: "أرسل",
    sending: "جاري الإرسال…",
    success: "وصلتني رسالتك، شكراً! بأرد عليك قريب.",
    error: "صار خطأ، جرّب مرة ثانية أو راسلني على الإيميل مباشرة.",
    idle: "رسالتك بتوصلني على إيميلي مباشرة.",
    successTitle: "وصلت الرسالة",
    successNote: "شكراً إنك تواصلت، رسالتك وصلت بأمان.",
    getInTouch: "كلمني",
    location: "المدينة المنورة، السعودية",
    findMe: "تلقاني هنا",
    copyright: ["© ٢٠٢٦ راما الردادي"],
    top: "فوق",
    topAria: "ارجع لفوق",
  },
};

export const content: Record<Lang, Content> = { en, ar };

export const projectMedia = [
  { number: "01", image: "/assets/murjan-case-study.png", accent: "violet", link: projectLinks.murjan },
  { number: "02", image: "/assets/enshidni-case-study.png", accent: "blue", link: projectLinks.enshidni },
  { number: "03", image: "/assets/weefaq-case-study.png", accent: "teal", link: projectLinks.weefaq },
];
