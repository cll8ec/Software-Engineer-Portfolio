/* ملف البيانات القابل للتعديل: النبذة، المقالات، المشاريع الموثقة، والبطاقات التفاعلية */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'محمد الحاشدي',
    firstName: 'محمد',
    lastName: 'الحاشدي',
    age: 26,
    location: 'السعودية · 26 سنة',
    timeZone: 'Asia/Riyadh',
    jobTitle: 'طالب مستوى ثالث أمن سيبراني وشبكات · مطور Laravel و Flutter · لينكس و CCNA',
    knowsAbout: ['الأمن السيبراني', 'شبكات CCNA', 'أنظمة Linux', 'Laravel', 'Flutter', 'الاستشارات والتوصيات'],
    githubUsername: 'vec8s',
    instagramUsername: 'vce8s',
    contactEmail: 'dev8mohammed@gmail.com',
    contactPhone: '+966510295421'
  },

  stories: {
    intro: {
      article: [
        'أنا محمد الحاشدي، طالب مستوى ثالث في الأمن السيبراني والشبكات، عمري 26 عاماً، وأجمع بين الحماية والتطوير العملي.',
        'أعمل على تطوير مواقع الويب بـ Laravel وتطبيقات الجوال بـ Flutter، إلى جانب هندسة الشبكات وفق منهجية CCNA وخبرة عملية في أنظمة لينكس وإدارتها.',
        'أقدّم أيضاً استشارات وتوصيات تقنية مبنية على تجربة فعلية، وخارج وقت الدراسة والعمل تجدني شغوفاً بعالم الألعاب الإلكترونية.',
        'للتعرّف على أسلوبي بسرعة، افتح قسم أبرز الأعمال للاطلاع على مشاريعي الموثقة على GitHub (vec8s)، أو جرّب محاكي الجدار الناري وحاسبة الشبكات الفرعية مباشرة.'
      ],
      blocks: [
        { type: 'title', text: 'مرحباً، أنا محمد.' },
        { type: 'photo', src: 'images/portrait.png?v=2', alt: 'محمد الحاشدي' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'fact', text: '26 سنة · مستوى ثالث' },
        { type: 'topic', label: 'تواصل معي', to: 'hello' },
        { type: 'external', label: 'github.com/vec8s', href: 'https://github.com/vec8s' },
        { type: 'subnet', cidr: 24 },
        { type: 'fact', text: 'أمن · لينكس · شبكات' },
        { type: 'photo', src: 'images/security.jpg', alt: 'مفتاح أمان عتادي وكابل شبكة برتقالي' }
      ]
    },

    about: {
      article: [
        'طالب مستوى ثالث في تخصص الأمن السيبراني والشبكات، أبلغ من العمر 26 عاماً، وأحب فهم التقنية من الجذور حتى التطبيق النهائي.',
        'اكتسبت خبرة عملية قوية في أنظمة لينكس وإدارة الخوادم وسطر الأوامر، بالإضافة إلى تأسيس الشبكات بـ CCNA وبناء المواقع بـ Laravel والتطبيقات بـ Flutter.',
        'أؤمن أن المطور الذي يفهم الشبكة وأنظمة التشغيل يستطيع كتابة برمجيات أكثر أماناً واستقراراً، وتقديم توصيات تقنية دقيقة توفر الوقت والجهد.',
        'وفي وقت فراغي، أنا هاوٍ للألعاب الإلكترونية وأستمتع بتجربة الألعاب التنافسية واستكشاف الأداء والعتاد خلفها.'
      ],
      blocks: [
        { type: 'title', text: 'محمد الحاشدي' },
        { type: 'photo', src: 'images/rack.jpg', alt: 'موزع شبكة منظم بكابلات برتقالية وعاجية' },
        { type: 'fact', text: 'العمر 26 سنة' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'subnet', cidr: 26 },
        { type: 'topic', label: 'الهوايات والمختبر', to: 'off' },
        { type: 'photo', src: 'images/portrait.png?v=2', alt: 'محمد الحاشدي' },
        { type: 'fact', text: 'خبرة في Linux' },
        { type: 'external', label: 'GitHub · vec8s', href: 'https://github.com/vec8s' }
      ]
    },

    craft: {
      article: [
        'أربع ركائز مترابطة أعمل عليها مع تقديم الاستشارات والتوصيات التقنية للمشاريع والفرق.',
        'الأمن السيبراني وأنظمة لينكس|دراسة أكاديمية وممارسة عملية في تأمين الخوادم، مراجعة الأخطاء الشائعة وفق OWASP، التعامل مع بيئات Linux والصلاحيات والجدار الناري.',
        'تطوير الويب بـ Laravel|بناء مواقع وأنظمة متكاملة مثل متجر ميرال ومنصة المدونة ونظام طوابير المرضى، مع REST APIs محمية بـ JWT و Sanctum.',
        'تطبيقات Flutter وشبكات CCNA|واجهات جوال حديثة تعمل على iOS و Android، وتخطيط شبكات VLANs و OSPF و NAT وقوائم ACLs مع توصيات تقنية عملية.'
      ],
      blocks: [
        { type: 'title', text: 'تخصصاتي' },
        { type: 'photo', src: 'images/mobile.jpg', alt: 'هاتف ذكي يعكس تطوير تطبيقات Flutter' },
        { type: 'topic', label: 'جرّب الجدار الناري', to: 'firewall' },
        { type: 'fact', text: 'Linux · CCNA' },
        { type: 'topic', label: 'مقالات تقنية', to: 'notes' },
        { type: 'topic', label: 'المهارات', to: 'stack' },
        { type: 'subnet', cidr: 24 },
        { type: 'fact', text: 'استشارات وتوصيات' },
        { type: 'photo', src: 'images/security.jpg', alt: 'مفتاح أمان عتادي' }
      ]
    },

    work: {
      article: [
        'ثلاثة مشاريع فعلية من حسابي على GitHub (vec8s)، لكل مشروع مجاله وتقنياته الواضحة.',
        '01 · متجر ميرال للمجوهرات الفاخرة (Miral Store)|متجر إلكتروني Headless عربي (RTL) مبني بـ Laravel 11 و Vue 3 و Inertia.js ومربوط بمنصة سلة (Salla API v2).',
        '02 · نظام إدارة طوابير المرضى (PQS)|نظام لحجوزات المرضى وصالة الانتظار الحية في العيادات، مبني بـ PHP و Composer PSR-4 وحماية JWT و REST API.',
        '03 · منصة مدونة (Blog Web)|منصة نشر مقالات ووسوم وتعليقات مع واجهة REST API، مبنية بـ Laravel 13.8 و Blade و Tailwind CSS v4 و JWT.'
      ],
      blocks: [
        { type: 'title', text: 'أبرز الأعمال' },
        { type: 'topic', label: 'متجر ميرال', to: 'miral' },
        { type: 'photo', src: 'images/miral.jpg', alt: 'متجر ميرال للمجوهرات الفاخرة' },
        { type: 'topic', label: 'نظام الطوابير', to: 'pqs' },
        { type: 'photo', src: 'images/pqs.jpg', alt: 'نظام إدارة طوابير وحجوزات المرضى' },
        { type: 'topic', label: 'منصة المدونة', to: 'blog' },
        { type: 'photo', src: 'images/blog.jpg', alt: 'منصة مدونة وواجهة API' },
        { type: 'external', label: 'github.com/vec8s', href: 'https://github.com/vec8s' },
        { type: 'topic', label: 'تواصل معي', to: 'hello' }
      ]
    },

    miral: {
      article: [
        'متجر ميرال للمجوهرات الفاخرة (Miral Store) — متجر إلكتروني Headless متكامل مع منصة سلة.',
        'المعمارية والتقنيات|Laravel 11 · Vue 3 · Inertia.js · Tailwind CSS · Docker · Salla API v2. يدعم اللغة العربية (RTL) بالكامل وتجربة تصفح سريعة.',
        'الربط والأمان مع سلة|مزامنة الكتالوج والخيارات، معالجة 14 حدث Webhook فوري بتوقيع رقمي (HMAC-SHA256)، وأمر Artisan CLI للجدولة.',
        'تجربة التسوق|سلة ذكية مع رسائل إهداء فاخرة، دفع إلكتروني عبر سلة أو عند الاستلام، ودعم أوضاع تشغيل احتياطية.'
      ],
      blocks: [
        { type: 'title', text: 'متجر ميرال' },
        { type: 'photo', src: 'images/miral.jpg', alt: 'مجوهرات ذهبية لمتجر ميرال الفاخر' },
        { type: 'external', label: 'المعاينة المباشرة', href: 'https://store-miral-xzmx-sage.vercel.app' },
        { type: 'external', label: 'كود GitHub', href: 'https://github.com/vec8s/store-miral' },
        { type: 'fact', text: 'متجر إلكتروني · سلة' },
        { type: 'topic', label: 'نظام الطوابير', to: 'pqs' },
        { type: 'topic', label: 'منصة المدونة', to: 'blog' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'code', text: 'Salla API · HMAC' }
      ]
    },

    pqs: {
      article: [
        'نظام إدارة طوابير وحجوزات المرضى (PQS) — نظام متكامل لتنظيم العيادات وصالات الانتظار.',
        'البنية التقنية|PHP · Composer (PSR-4 Autoloading) · RESTful API v1 · SQL · JavaScript/CSS. فصل منظم بين Auth و Database و Services و Utils.',
        'الحماية الأمنية|مصادقة وحماية لوحات الأطباء والإدارة بـ JWTService و AuthGuard، قواعد .htaccess، وعزل بيانات الاتصال في .env.',
        'الوظائف الرئيسية|استقبال المراجعين وحجز المواعيد، بحث آمن عن ملفات المرضى، وشاشة صالة انتظار حية (Live TV).'
      ],
      blocks: [
        { type: 'title', text: 'طوابير المرضى' },
        { type: 'photo', src: 'images/pqs.jpg', alt: 'مكتب استقبال عيادة ونظام انتظار طوابير المرضى' },
        { type: 'external', label: 'كود GitHub', href: 'https://github.com/vec8s/Patient-Queue-Management-System-' },
        { type: 'fact', text: 'نظام طوابير عيادات' },
        { type: 'code', text: 'PHP · PSR-4 · JWT' },
        { type: 'topic', label: 'منصة المدونة', to: 'blog' },
        { type: 'topic', label: 'متجر ميرال', to: 'miral' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'fact', text: 'Live TV Queue' }
      ]
    },

    blog: {
      article: [
        'منصة مدونة وواجهة API متكاملة (Blog Web) — مبنية بأحدث إصدارات Laravel.',
        'المكدس التقني|Laravel 13.8 · PHP 8.3 · Blade · Tailwind CSS v4 · Vite 8 · SQLite. يعتمد على tymon/jwt-auth للمصادقة وإطار Pest 4.7 للاختبارات.',
        'البيانات والأمان|استخدام معرّفات فريدة عالمياً (UUID) عبر HasUuids لحماية المسارات من التخمين، وفصل المسارات العامة عن API المحمية.',
        'الوظائف الرئيسية|إنشاء المقالات والوسوم والتعليقات ونظام الحسابات مع دليل Postman لاختبار نقاط النهاية.'
      ],
      blocks: [
        { type: 'title', text: 'منصة المدونة' },
        { type: 'photo', src: 'images/blog.jpg', alt: 'دفتر وقلم وحاسوب لمنصة المدونة والنشر' },
        { type: 'external', label: 'كود GitHub', href: 'https://github.com/vec8s/blog-web' },
        { type: 'fact', text: 'منصة مقالات · API' },
        { type: 'code', text: 'Laravel 13.8 · JWT' },
        { type: 'topic', label: 'متجر ميرال', to: 'miral' },
        { type: 'topic', label: 'نظام الطوابير', to: 'pqs' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'fact', text: 'UUID · Pest' }
      ]
    },

    firewall: {
      article: [
        'مُختبر تفاعلي لقواعد الجدار الناري (Firewall / ACL) يحاكي أسلوب تصفية المنافذ على موجهات الشبكة وخوادم لينكس.',
        'تضم الشبكة ثمانية منافذ شائعة. اضغط على أي منفذ للتبديل بين «محظور» (مظلّل) و«مسموح» (مفرّغ)، ثم شغّل فحص الحزم لمراقبة مرور الترافيك عبر كل قاعدة بالتتابع.',
        'لاحظ أن الوضع الافتراضي الآمن يغلق منافذ الإدارة وقواعد البيانات الحساسة مثل SSH و SMB و MySQL و RDP، ويبقي فقط المنافذ الأساسية مثل HTTPS و DNS و API.',
        'يمكنك رفع أو خفض معدل الفحص من العداد، وملاحظة كيف تُبنى سياسة مبدأ الحد الأدنى من الصلاحيات (Least Privilege) في بيئات الإنتاج.'
      ],
      blocks: [
        { type: 'title', text: 'جدار الحماية' },
        { type: 'control', kind: 'buttons' },
        { type: 'control', kind: 'play' },
        { type: 'stepper', kind: 'rate' },
        { type: 'photo', src: 'images/rack.jpg', alt: 'لوحة توزيع شبكة' },
        { type: 'topic', label: 'تقسيم VLANs', to: 'spring' },
        { type: 'fact', text: 'ACL · 8 منافذ' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'subnet', cidr: 28 }
      ]
    },

    subnet: {
      article: [
        'أثناء تخطيط شبكات CCNA أو تقسيم أقسام الشركات إلى VLANs، يحدد قناع الشبكة الفرعية (CIDR) عدد الأجهزة المتاحة وعنوان البث بدقة.',
        'يعرض الرسم الشريطي 32 بت مقسّمة إلى أربعة أوكتيتات (8 بت لكل مجموعة). الأعمدة الطويلة تمثل بتّات الشبكة الثابتة (1)، والأعمدة المنخفضة تمثل بتّات الأجهزة القابلة للتوزيع (0).',
        'استخدم زري + و − لتغيير البادئة بين /22 و /30 وشاهد كيف يتقلص عدد الأجهزة المتاحة للنصف مع كل بت يُضاف إلى الشبكة.',
        'يفيد هذا التقسيم الدقيق في عزل خوادم Laravel ولينكس وقواعد البيانات داخل شبكات فرعية ضيقة تقلل نطاق الحركة الجانبية عند حدوث أي اختراق.'
      ],
      blocks: [
        { type: 'title', text: 'الشبكات الفرعية' },
        { type: 'control', kind: 'subnet-viz' },
        { type: 'stepper', kind: 'cidr' },
        { type: 'subnet-info' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'topic', label: 'مسار الحزمة', to: 'packet' },
        { type: 'code', text: 'IPv4 · 32-bit' },
        { type: 'topic', label: 'جدار الحماية', to: 'firewall' },
        { type: 'fact', text: 'CCNA Lab' }
      ]
    },

    packet: {
      article: [
        'كيف يتغيّر سلوك الطلب وزمن استجابته عندما ينتقل من تطبيق Flutter إلى خادم Laravel عبر الشبكة؟',
        'يمرّ كل طلب في هذا النموذج بأربع محطات متتالية: التطبيق، موجّه CCNA، الجدار الناري، ثم خادم Laravel. اضغط على «إرسال حزمة» لمراقبة زمن الفحص والعبور.',
        'بدّل بين ثلاثة أوضاع حماية: HTTP المفتوح (أسرع لكنه مكشوف للتنصت)، و TLS 1.3 (تشفير متوازن للمصافحة والنقل)، و نفق VPN + IPSec (عزل وتشفير مزدوج للوصول الإداري والشبكات الخاصة).',
        'يساعد هذا المنظور عند تقديم التوصيات التقنية على الموازنة الذكية بين الأمان وزمن الاستجابة دون التضحية بسلاسة التجربة.'
      ],
      blocks: [
        { type: 'title', text: 'مسار الحزمة' },
        { type: 'control', kind: 'topology' },
        { type: 'control', kind: 'send' },
        { type: 'control', kind: 'modes' },
        { type: 'code', kind: 'latency' },
        { type: 'photo', src: 'images/mobile.jpg', alt: 'هاتف ذكي لتطوير Flutter' },
        { type: 'topic', label: 'مقال VLANs', to: 'spring' },
        { type: 'fact', text: '4 قفزات' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' }
      ]
    },

    stack: {
      article: [
        'توزيع عملي تقريبي لاهتماماتي ومهاراتي بين الأمن السيبراني وتطوير الأنظمة وإدارة الشبكات ولينكس.',
        'Laravel والأمن السيبراني · 30%|بناء واجهات API آمنة بـ JWT و Sanctum و Policies، ومراجعة تطبيقات الويب وفق OWASP كما في متجر ميرال ومنصة المدونة ونظام طوابير المرضى.',
        'أنظمة Linux · 25%|إدارة الخوادم، صلاحيات المستخدمين، الخدمات، الجدار الناري، أتمتة المهام وسطر الأوامر اليومي.',
        'Flutter · 25% وشبكات CCNA · 20%|تطبيقات جوال سلسة على iOS و Android، وتخطيط شبكات VLANs و Routing و NAT و ACLs.'
      ],
      blocks: [
        { type: 'title', text: 'المهارات' },
        { type: 'meter', value: 30, label: 'Laravel & الأمن' },
        { type: 'meter', value: 25, label: 'أنظمة Linux' },
        { type: 'meter', value: 25, label: 'Flutter / Dart' },
        { type: 'meter', value: 20, label: 'شبكات CCNA' },
        { type: 'topic', label: 'GitHub', to: 'github' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'subnet', cidr: 24 },
        { type: 'fact', text: 'متكامل الطبقات' }
      ]
    },

    notes: {
      article: [
        'تأمين مشاريع Laravel عملياً',
        'معظم ثغرات تطبيقات الويب لا تنجم عن ضعف إطار العمل نفسه، بل عن تخطي ضوابطه الافتراضية أثناء ضغط التسليم.',
        'أول قاعدة أطبّقها هي التحقق الصارم عبر Form Requests وحصر الحقول في fillable دون تمرير بيانات الطلب مباشرة، ثم فرض الصلاحيات في Policies لمنع ثغرات IDOR.',
        'الخطوة التالية تتعلق بواجهات API التي تتصل بتطبيقات Flutter: تفعيل Rate Limiting، تقصير عمر رموز الوصول، فرض HTTPS وترويسات CSP و HSTS، ومراقبة سجلات الدخول المشبوه.',
        'وأخيراً على بيئة Linux: فصل أسرار البيئة عن المستودع، تعطيل APP_DEBUG في الإنتاج، وتشديد صلاحيات الملفات والمنافذ المفتوحة.'
      ],
      blocks: [
        { type: 'title', text: 'تأمين Laravel' },
        { type: 'photo', src: 'images/security.jpg', alt: 'مفتاح أمان عتادي' },
        { type: 'fact', text: 'OWASP Top 10' },
        { type: 'topic', label: 'جدار الحماية', to: 'firewall' },
        { type: 'subnet', cidr: 24 },
        { type: 'topic', label: 'المقال التالي', to: 'spring' },
        { type: 'fact', text: 'API & JWT' },
        { type: 'fact', text: '01 / 02' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' }
      ]
    },

    spring: {
      article: [
        'تقسيم شبكات VLAN & ACLs',
        'ترك جميع أجهزة الشركة والخوادم في شبكة مسطحة واحدة يحوّل أي خطأ بسيط إلى خطر يمتد لكل الأنظمة.',
        'أعتمد في تصاميم CCNA على فصل واضح للمجالات: VLAN للإدارة، VLAN للخوادم وقواعد البيانات، VLAN للموظفين، و VLAN معزولة للضيوف وإنترنت الأشياء.',
        'بعد الفصل، تُضبط قوائم التحكم بالوصول (ACLs) بين الشبكات بحيث تسمح فقط بالبروتوكولات الضرورية—مثلاً منفذ 443 نحو خادم التطبيقات، ومنع أي وصول مباشر من شبكة الضيوف إلى قواعد البيانات.',
        'هذا العزل المعماري يقلّل مساحة الهجوم ويبسّط تتبع الأعطال عند مراقبة حركة المرور.'
      ],
      blocks: [
        { type: 'title', text: 'تقسيم VLANs' },
        { type: 'photo', src: 'images/rack.jpg', alt: 'موزع كابلات شبكة' },
        { type: 'fact', text: 'عزل الشبكات' },
        { type: 'topic', label: 'جرّب الحاسبة', to: 'subnet' },
        { type: 'code', text: 'VLAN 10 / 20 / 99' },
        { type: 'topic', label: 'المقال الأول', to: 'notes' },
        { type: 'fact', text: '02 / 02' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'subnet', cidr: 27 }
      ]
    },

    github: {
      article: [
        'أبرز مشاريعي العامة الموثقة على GitHub تحت حساب vec8s.',
        'store-miral|متجر إلكتروني فاخر بـ Laravel 11 و Vue 3 و Inertia.js متكامل مع Salla API v2.',
        'Patient-Queue-Management-System-|نظام إدارة طوابير وحجوزات المرضى بـ PHP و PSR-4 وحماية JWT.',
        'blog-web|منصة مدونة وواجهة API مبنية بـ Laravel 13.8 و JWT و UUID واختبارات Pest.'
      ],
      blocks: [
        { type: 'title', text: 'GitHub · vec8s' },
        { type: 'external', label: 'store-miral', href: 'https://github.com/vec8s/store-miral' },
        { type: 'external', label: 'Patient-Queue (PQS)', href: 'https://github.com/vec8s/Patient-Queue-Management-System-' },
        { type: 'external', label: 'blog-web', href: 'https://github.com/vec8s/blog-web' },
        { type: 'external', label: 'github.com/vec8s', href: 'https://github.com/vec8s' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'topic', label: 'تواصل معي', to: 'hello' },
        { type: 'photo', src: 'images/portrait.png?v=2', alt: 'محمد الحاشدي' },
        { type: 'fact', text: 'vec8s' }
      ],
      configured: {
        article: [
          'أبرز مشاريعي العامة الموثقة على GitHub تحت حساب vec8s.',
          'store-miral|متجر مجوهرات Headless بـ Laravel 11 و Vue 3 و Inertia.js مع تكامل Salla API v2 و Webhooks موقّعة بـ HMAC-SHA256.',
          'Patient-Queue-Management-System-|نظام إدارة طوابير المرضى بـ PHP و Composer PSR-4 و JWT وواجهة صالة انتظار حية.',
          'blog-web|منصة مدونة وواجهة REST API بـ Laravel 13.8 و JWT و UUID و Tailwind CSS v4.'
        ],
        blocks: [
          { type: 'title', text: 'GitHub · vec8s' },
          { type: 'external', label: 'store-miral', href: 'https://github.com/vec8s/store-miral' },
          { type: 'external', label: 'Patient-Queue (PQS)', href: 'https://github.com/vec8s/Patient-Queue-Management-System-' },
          { type: 'external', label: 'blog-web', href: 'https://github.com/vec8s/blog-web' },
          { type: 'external', label: 'حساب vec8s الكامل', href: 'https://github.com/vec8s' },
          { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
          { type: 'topic', label: 'تواصل معي', to: 'hello' },
          { type: 'photo', src: 'images/portrait.png?v=2', alt: 'محمد الحاشدي' },
          { type: 'fact', text: '8 مستودعات عامة' }
        ]
      }
    },

    years: {
      article: [
        'مسيرة مستمرة في الأمن السيبراني وتطوير الأنظمة وإدارة الشبكات وأنظمة لينكس بالتوازي مع دراستي الجامعية.',
        'حالياً · طالب مستوى ثالث أمن سيبراني وشبكات|أطوّر مشاريع الويب بـ Laravel وتطبيقات الجوال بـ Flutter، وأقدّم استشارات وتوصيات تقنية وأمنية عملية.',
        'خبرة عملية في Linux و CCNA|تجهيز بيئات التشغيل، إدارة الصلاحيات والخدمات، وتخطيط الشبكات وقواعد الجدار الناري وتأمين الاتصال.',
        'منفتح على فرص التعاون والمشاريع البرمجية والاستشارات التقنية.'
      ],
      blocks: [
        { type: 'title', text: '21—26' },
        { type: 'photo', src: 'images/portrait.png?v=2', alt: 'محمد الحاشدي' },
        { type: 'fact', text: 'مستوى ثالث · 26 سنة' },
        { type: 'topic', label: 'أبرز الأعمال', to: 'work' },
        { type: 'photo', src: 'images/rack.jpg', alt: 'لوحة شبكة منظمة' },
        { type: 'topic', label: 'تواصل معي', to: 'hello' },
        { type: 'fact', text: 'استشارات وتوصيات' },
        { type: 'topic', label: 'المهارات', to: 'stack' },
        { type: 'subnet', cidr: 24 }
      ]
    },

    off: {
      article: [
        'خلف الشاشة، أجمع بين التجارب العملية في الأمن وأنظمة لينكس وبين شغفي بعالم الألعاب الإلكترونية.',
        'هاوي للألعاب|أستمتع بالألعاب الإلكترونية والتنافسية ومتابعة أداء الأجهزة واستقرار الشبكة والاتصال أثناء اللعب.',
        'مختبر لينكس والشبكات|أجرّب إعدادات التوجيه وقواعد الجدار الناري وتشديد الحماية داخل بيئات Linux معزولة قبل استخدامها في أي مشروع.',
        'استشارات وتوصيات|أشارك توصيات واضحة حول اختيار التقنيات المناسبة، العتاد، وتأمين المشاريع الصغيرة والمتوسطة.'
      ],
      blocks: [
        { type: 'title', text: 'خلف الشاشة' },
        { type: 'photo', src: 'images/security.jpg', alt: 'مفتاح أمان عتادي أسود وكابل برتقالي' },
        { type: 'fact', text: 'هاوي للألعاب' },
        { type: 'topic', label: 'جدار الحماية', to: 'firewall' },
        { type: 'subnet', cidr: 25 },
        { type: 'topic', label: 'عن محمد', to: 'about' },
        { type: 'photo', src: 'images/rack.jpg', alt: 'كابلات شبكة برتقالية وعاجية' },
        { type: 'fact', text: 'مختبر Linux' },
        { type: 'external', label: 'github.com/vec8s', href: 'https://github.com/vec8s' }
      ]
    },

    hello: {
      article: [
        'تواصل معي مباشرة للاستشارات والتوصيات التقنية، أو لمناقشة مشاريع Laravel و Flutter والشبكات والأمن السيبراني.',
        'البريد الإلكتروني|dev8mohammed@gmail.com',
        'رقم الجوال / واتساب|+966510295421',
        'GitHub|github.com/vec8s — يمكنك أيضاً استخدام النموذج الجانبي لفتح رسالة جاهزة مباشرة في تطبيق البريد لديك.'
      ],
      blocks: [
        { type: 'title', text: 'تواصل معي' },
        { type: 'field', kind: 'email' },
        { type: 'field', kind: 'message' },
        { type: 'submit' },
        { type: 'external', label: '+966510295421', href: 'tel:+966510295421' },
        { type: 'external', label: 'github.com/vec8s', href: 'https://github.com/vec8s' },
        { type: 'status' },
        { type: 'photo', src: 'images/portrait.png?v=2', alt: 'محمد الحاشدي' },
        { type: 'subnet', cidr: 24 }
      ]
    }
  }
};
