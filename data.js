/* ===========================================================
   data.js — نظام البيانات المركزي
   كل محتوى الموقع يُقرأ من هنا، ويمكن تعديله من لوحة الأدمن
   =========================================================== */

const STORAGE_KEY = 'ahmed_site_content_v4';
const AUTH_KEY = 'ahmed_site_auth';

/* ---------- المحتوى الافتراضي ---------- */
const DEFAULT_CONTENT = {
  brand: {
    name: { ar: 'CrownCraft Web', en: 'CrownCraft Web' },
    tagline: { ar: 'Crafting Digital Excellence', en: 'Crafting Digital Excellence' }
  },

  marquee: [
    'HTML',
    'CSS',
    'JavaScript',
    'PHP',
    'MySQL',
    'UI/UX',
    'Responsive',
    'SEO'
  ],

  hero: {
    badge: { ar: 'متاح لمشاريع جديدة', en: 'Available for new projects' },
    title1: { ar: 'مواقع ويب كاملة', en: 'Complete websites' },
    title2: { ar: 'من الألف إلى الياء', en: 'from A to Z' },
    subtitle: {
      ar: 'استوديو تصميم وتطوير مواقع الويب. نبني مواقع سريعة وآمنة ومتوافقة مع جميع الأجهزة، ونتولّى المشروع من مرحلة التخطيط حتى الإطلاق والدعم بعد النشر.',
      en: 'A web design and development studio. We build fast, secure, responsive websites — handling every stage from planning through launch and post-launch support.'
    },
    ctaPrimary: { ar: 'استعرض الأعمال', en: 'View selected work' },
    ctaSecondary: { ar: 'تواصل معي', en: 'Get in touch' },
    stats: []
  },

  about: {
    eyebrow: { ar: 'نبذة', en: 'Profile' },
    heading: { ar: 'من التخطيط إلى الإطلاق', en: 'From planning to launch' },
    paragraphs: [
      { ar: 'CrownCraft Web استوديو مستقل لتصميم وتطوير مواقع الويب، يعمل على تحويل الأفكار إلى تجربة رقمية واضحة وسريعة وسهلة الاستخدام.', en: 'CrownCraft Web is an independent web design and development studio focused on turning ideas into clear, fast and usable digital experiences.' },
      { ar: 'نغطي مراحل المشروع من دراسة المتطلبات وتصميم الواجهة إلى التطوير والنشر، ونقدّم حلولاً متوافقة مع احتياجات كل نشاط.', en: 'We cover each stage from requirements and interface design through development and deployment, delivering solutions aligned with each business.' }
    ],
    bullets: [
      { ar: 'تصميم واجهات الاستخدام ثم تحويلها إلى كود مطابق', en: 'Interface design, then faithfully implemented code' },
      { ar: 'تطوير الواجهة الأمامية بـ HTML و CSS و JavaScript', en: 'Front-end development in HTML, CSS and JavaScript' },
      { ar: 'بناء الخلفية وقواعد البيانات بـ PHP و MySQL', en: 'Backend and databases in PHP and MySQL' },
      { ar: 'تحسين الأداء والأمان وتهيئة محركات البحث', en: 'Performance, security and search engine optimization' }
    ],
    info: [
      { label: { ar: 'التخصص', en: 'Specialty' }, value: { ar: 'تصميم وتطوير مواقع الويب', en: 'Web design & development' } },
      { label: { ar: 'التقنيات', en: 'Technologies' }, value: { ar: 'HTML · CSS · JS · PHP · MySQL', en: 'HTML · CSS · JS · PHP · MySQL' } },
      { label: { ar: 'طريقة العمل', en: 'Working style' }, value: { ar: 'عمل مستقل ومباشر', en: 'Independent, direct collaboration' } },
      { label: { ar: 'الحالة', en: 'Availability' }, value: { ar: 'متاح لمشاريع جديدة', en: 'Open to new projects' }, highlight: true }
    ]
  },

  services: {
    eyebrow: { ar: 'الخدمات', en: 'Services' },
    heading: { ar: 'ما أقدّمه', en: 'What I offer' },
    intro: {
      ar: 'أعمل على نطاق محدّد من الخدمات بهدف واحد: موقع يخدم غرضه ويعمل بكفاءة لسنوات.',
      en: 'I focus on a defined set of services with a single objective: a website that serves its purpose and keeps performing for years.'
    },
    items: [
      {
        title: { ar: 'تصميم واجهات المواقع', en: 'Website Design' },
        desc: { ar: 'تصميم عصري متوافق مع مختلف أحجام الشاشات، يبدأ من دراسة المحتوى ثم نموذج أولي يُعتمد قبل التنفيذ.', en: 'Contemporary, responsive design that begins with content analysis and an approved prototype before any implementation.' },
        tags: ['UI/UX', 'Wireframes', 'Design System', 'Responsive']
      },
      {
        title: { ar: 'تطوير المواقع التعريفية', en: 'Corporate Websites' },
        desc: { ar: 'مواقع الشركات والمؤسسات، سريعة التحميل ومهيّأة لمحركات البحث، مع لوحة تحكم لإدارة المحتوى.', en: 'Company and institutional websites — fast, search-engine ready, with a content management panel.' },
        tags: ['HTML', 'CSS', 'JavaScript', 'PHP']
      },
      {
        title: { ar: 'المتاجر الإلكترونية', en: 'E-commerce' },
        desc: { ar: 'واجهات متاجر وصفحات منتجات منظمة، مع تنفيذ الوظائف المتفق عليها حسب متطلبات المشروع.', en: 'Well-organized storefronts and product pages, with functionality implemented to the agreed project requirements.' },
        tags: ['PHP', 'MySQL', 'Payments', 'Admin Panel']
      },
      {
        title: { ar: 'الأنظمة ولوحات التحكم', en: 'Systems & Dashboards' },
        desc: { ar: 'صفحات ولوحات واجهة مخصصة للمشروعات التي تتطلب عرض البيانات وإدارتها، بعد تحديد المتطلبات.', en: 'Custom interfaces for projects that need to display and manage information, after requirements are defined.' },
        tags: ['PHP', 'MySQL', 'Roles', 'Reporting']
      }
    ]
  },

  skills: {
    eyebrow: { ar: 'القدرات التقنية', en: 'Capabilities' },
    heading: { ar: 'من التصميم إلى النشر', en: 'From design to deployment' },
    cards: [
      {
        icon: 'design',
        title: { ar: 'تصميم الواجهات', en: 'Interface Design' },
        desc: { ar: 'تصميم واجهات واضحة وتجربة استخدام مدروسة، مع نظام تصميم متجاوب جاهز للتنفيذ.', en: 'Clear interfaces and considered user experience, with a responsive design system ready for build.' },
        tags: ['Figma', 'Wireframes', 'Design System', 'Responsive']
      },
      {
        icon: 'frontend',
        title: { ar: 'الواجهة الأمامية', en: 'Frontend' },
        desc: { ar: 'كود HTML و CSS دقيق ومتجاوب، مع JavaScript لتفاعل سلس دون مكتبات ثقيلة.', en: 'Precise, responsive HTML and CSS, with JavaScript for smooth interaction without heavy libraries.' },
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind']
      },
      {
        icon: 'backend',
        title: { ar: 'الخلفية بـ PHP', en: 'Backend in PHP' },
        desc: { ar: 'منطق تطبيق منظّم، جلسات وتسجيل دخول، وواجهات REST API آمنة.', en: 'Well-structured application logic, sessions and authentication, and secure REST APIs.' },
        tags: ['PHP', 'Sessions', 'REST API', 'Composer']
      },
      {
        icon: 'data',
        title: { ar: 'قواعد البيانات', en: 'Databases' },
        desc: { ar: 'تصميم جداول مُطبَّعة، واستعلامات محسّنة، وربط آمن بـ MySQL عبر Prepared Statements.', en: 'Normalized schemas, optimized queries, and secure MySQL access via prepared statements.' },
        tags: ['MySQL', 'Joins', 'Indexing', 'PDO']
      },
      {
        icon: 'security',
        title: { ar: 'الأمان والأداء', en: 'Security & Performance' },
        desc: { ar: 'حماية من ثغرات الحقن والسيناريو العابر، وضغط الأصول، وتفعيل التخزين المؤقت.', en: 'Protection against injection and cross-site scripting, asset compression, and caching.' },
        tags: ['SQLi / XSS', 'HTTPS', 'Caching', 'Core Web Vitals']
      },
      {
        icon: 'deploy',
        title: { ar: 'النشر والاستضافة', en: 'Deployment & Hosting' },
        desc: { ar: 'رفع الموقع على الخادم، وربط النطاق، وتفعيل شهادة الأمان، وجدولة النسخ الاحتياطي.', en: 'Server deployment, domain configuration, security certificates, and scheduled backups.' },
        tags: ['cPanel', 'SSL', 'DNS', 'Git']
      }
    ],
    bars: [
      { label: 'HTML5 / CSS3', value: 98 },
      { label: 'JavaScript', value: 92 },
      { label: 'PHP', value: 90 },
      { label: 'MySQL / SQL', value: 88 },
      { label: 'UI/UX Design', value: 85 },
      { label: 'Performance & SEO', value: 86 }
    ]
  },

  work: {
    eyebrow: { ar: 'نماذج تصميمية', en: 'Concept projects' },
    heading: { ar: 'أفكار ونماذج تجريبية', en: 'Explorations & concepts' },
    projects: [
      {
        id: 'p1',
        tag: 'E-commerce',
        title: { ar: 'نموذج متجر إلكتروني', en: 'E-commerce Concept' },
        desc: { ar: 'تصور واجهة متجر إلكتروني يوضح طريقة عرض المنتجات والتنقل بين الأقسام.', en: 'A storefront interface concept showing product presentation and clear category navigation.' },
        tech: ['PHP', 'MySQL', 'JavaScript'],
        image: '',
        link: '',
        mockup: 'chart'
      },
      {
        id: 'p2',
        tag: 'Corporate',
        title: { ar: 'نموذج موقع عقاري', en: 'Real Estate Concept' },
        desc: { ar: 'تصور لموقع عقاري يعرض الوحدات بترتيب واضح مع تجربة تصفح سهلة.', en: 'A real-estate website concept with clearly organized listings and a simple browsing experience.' },
        tech: ['HTML', 'CSS', 'PHP'],
        image: '',
        link: '',
        mockup: 'phone'
      },
      {
        id: 'p3',
        tag: 'Web Application',
        title: { ar: 'نموذج نظام حجوزات', en: 'Booking System Concept' },
        desc: { ar: 'تصور لواجهة نظام حجوزات يوضح خطوات الحجز ولوحة معلومات مبسطة.', en: 'A booking interface concept illustrating the booking flow and a simple dashboard.' },
        tech: ['PHP', 'MySQL', 'Chart.js'],
        image: '',
        link: '',
        mockup: 'grid'
      }
    ]
  },

  process: {
    eyebrow: { ar: 'منهجية العمل', en: 'Methodology' },
    heading: { ar: 'أربع مراحل واضحة', en: 'Four clear stages' },
    steps: [
      { title: { ar: 'التخطيط والتحليل', en: 'Planning' }, desc: { ar: 'تحديد الهدف والجمهور والمحتوى، وحصر الصفحات والوظائف قبل بدء أي عمل تصميمي.', en: 'Defining the objective, audience and content, and mapping pages and features before any design work begins.' } },
      { title: { ar: 'التصميم', en: 'Design' }, desc: { ar: 'إعداد نموذج أولي ثم تصميم نهائي متجاوب، يُعتمد رسمياً قبل كتابة أول سطر من الكود.', en: 'A prototype followed by the final responsive design, formally approved before the first line of code.' } },
      { title: { ar: 'التطوير', en: 'Development' }, desc: { ar: 'تنفيذ الواجهة ثم الخلفية وقاعدة البيانات، مع اختبار مستمر على المتصفحات والأجهزة.', en: 'Front-end build, then backend and database, with continuous testing across browsers and devices.' } },
      { title: { ar: 'الإطلاق والدعم', en: 'Launch & Support' }, desc: { ar: 'النشر على الخادم وتفعيل الأمان، ثم متابعة الأداء وتقديم الدعم الفني بعد الإطلاق.', en: 'Deployment and security setup, followed by performance monitoring and post-launch support.' } }
    ]
  },

  testimonials: {
    eyebrow: { ar: 'آراء العملاء', en: 'Testimonials' },
    heading: { ar: 'آراء العملاء', en: 'Client feedback' },
    items: []
  },

  contact: {
    eyebrow: { ar: 'تواصل', en: 'Contact' },
    heading: { ar: 'لنبدأ مشروعك القادم', en: 'Let’s start your next project' },
    subtitle: { ar: 'نستقبل عدداً محدوداً من المشاريع شهرياً لضمان جودة التنفيذ. أرسل تفاصيل مشروعك وسنعود إليك خلال يوم عمل واحد.', en: 'We take on a limited number of projects each month to maintain delivery quality. Send your project details and we will reply within one business day.' },
    email: 'mohammed.webuk@gmail.com',
    whatsapp: ''
  },

  footer: {
    copy: { ar: '© 2026 CrownCraft Web. جميع الحقوق محفوظة.', en: '© 2026 CrownCraft Web. All rights reserved.' }
  },

  settings: {
    theme: 'dark',
    accent: '#8b5cf6',
    showAdminLink: false
  }
};

/* ---------- التخزين ---------- */
function deepMerge(base, patch) {
  if (Array.isArray(patch)) return patch;
  if (patch && typeof patch === 'object' && !Array.isArray(base) && base && typeof base === 'object') {
    const out = { ...base };
    Object.keys(patch).forEach(k => { out[k] = deepMerge(base[k], patch[k]); });
    return out;
  }
  return patch === undefined ? base : patch;
}

function loadContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONTENT);
    return deepMerge(structuredClone(DEFAULT_CONTENT), JSON.parse(raw));
  } catch (e) {
    console.warn('Failed to load content, using defaults', e);
    return structuredClone(DEFAULT_CONTENT);
  }
}

function saveContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  window.dispatchEvent(new CustomEvent('content:updated', { detail: content }));
}

function resetContent() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('content:updated', { detail: structuredClone(DEFAULT_CONTENT) }));
}

let SITE = loadContent();
window.SITE = SITE;

/* لوحة الإدارة غير مضمّنة في نسخة النشر العامة. */

/* ---------- أيقونات المهارات ---------- */
const SKILL_ICONS = {
  design: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  frontend: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  backend: '<path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="3"/>',
  data: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  security: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  deploy: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 100-9 6 6 0 00-11.6-1.6A4 4 0 006 19h11.5z"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'
};
