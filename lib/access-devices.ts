/**
 * Access-control & security device catalogue (shared by the devices list page
 * and each device's detail page). Specs are sourced from zkteco.me. A device
 * gets a "Read more" detail page only once it appears in DEVICE_SPECS — until
 * then its card keeps the external "View on ZKTeco" link.
 */

export type DeviceType = "face" | "finger" | "turnstile" | "tripod" | "barrier" | "lock" | "metal";
export type Device = { id: string; name: string; type: DeviceType };

export const ATTENDANCE: Device[] = [
  { id: "speedface", name: "SpeedFace", type: "face" },
  { id: "horus", name: "Horus", type: "face" },
  { id: "g4pro", name: "G4 Pro", type: "face" },
  { id: "facedepot", name: "FaceDepot", type: "face" },
  { id: "sa40", name: "SA40", type: "finger" },
  { id: "sf300", name: "SF300", type: "finger" },
  { id: "ua300", name: "UA300", type: "finger" },
  { id: "g4l", name: "G4L", type: "face" },
  { id: "s922", name: "S922", type: "finger" },
  { id: "speedpalm", name: "SpeedPalm-V5L", type: "face" },
  { id: "f18", name: "F18", type: "finger" },
  { id: "profacexp", name: "ProFace X[P]", type: "face" },
];

export const GATES: Device[] = [
  { id: "cmp200", name: "CMP200", type: "barrier" },
  { id: "bgm1000", name: "BGM1000 Series", type: "barrier" },
  { id: "plock2", name: "Plock 2", type: "lock" },
  { id: "sbtl6200", name: "SBTL6200", type: "turnstile" },
  { id: "sbtl6000", name: "SBTL6000", type: "turnstile" },
  { id: "sbtl8000", name: "SBTL8000 Series", type: "turnstile" },
  { id: "fht2400", name: "FHT2400", type: "turnstile" },
  { id: "ts1000", name: "TS1000 Pro Series", type: "tripod" },
  { id: "zkd3180", name: "ZK-D3180V", type: "metal" },
];

export const ALL_DEVICES: Device[] = [...ATTENDANCE, ...GATES];

export function getDevice(id: string): Device | undefined {
  return ALL_DEVICES.find((d) => d.id === id);
}

export const ZK_HOME = "https://www.zkteco.me/";

export const ZK_URLS: Record<string, string> = {
  speedface: "https://www.zkteco.me/product-details/speedface-v5l",
  horus: "https://www.zkteco.me/product-details/horus-e1-series",
  g4pro: "https://www.zkteco.me/product-details/g4-pro",
  facedepot: "https://www.zkteco.me/product-details/facedepot-4a",
  sa40: "https://www.zkteco.me/product-details/biopro-sa40",
  sf300: "https://www.zkteco.com/en/SFSeries/SF300",
  ua300: "https://www.zkteco.me/product-details/ua300",
  g4l: "https://zkteco.technology/en/product/g4l/",
  s922: "https://www.zkteco.me/product-details/s922",
  speedpalm: "https://www.zkteco.me/product-details/speedpalm-v5l",
  f18: "https://www.zkteco.me/product-details/f18",
  profacexp: "https://www.zkteco.me/product-details/proface-xp",
  cmp200: "https://www.zkteco.me/product-details/cmp200",
  bgm1000: "https://www.zkteco.me/product-details/bgm1000-series",
  plock2: "https://www.zkteco.me/product-details/plock-2",
  sbtl6200: "https://www.zkteco.me/product-details/sbtl6200",
  sbtl6000: "https://www.zkteco.me/product-details/sbtl6000",
  sbtl8000: "https://www.zkteco.me/product-details/sbtl8000-series",
  fht2400: "https://www.zkteco.me/product-details/fht2400d",
  ts1000: "https://www.zkteco.me/product-details/ts1000-plus-series",
  zkd3180: "https://www.zkteco.me/product-details/zk-d3180",
};

export const ACCESS_PHOTOS: Record<string, string[]> = {
  speedface: ["/assets/access/speedface-1.png"],
  speedpalm: ["/assets/access/speedpalm-1.png"],
  f18: ["/assets/access/f18-1.png"],
  profacexp: ["/assets/access/profacexp-1.png"],
  cmp200: ["/assets/access/cmp200-1.png"],
  bgm1000: ["/assets/access/bgm1000-1.jpg"],
  plock2: ["/assets/access/plock2-1.png"],
  horus: ["/assets/access/horus-1.png", "/assets/access/horus-2.png", "/assets/access/horus-3.png"],
  g4pro: ["/assets/access/g4pro-1.jpg"],
  facedepot: ["/assets/access/facedepot-1.png"],
  sa40: ["/assets/access/sa40-1.png"],
  sf300: ["/assets/access/sf300-1.png", "/assets/access/sf300-2.png"],
  ua300: ["/assets/access/ua300-1.png"],
  g4l: ["/assets/access/g4l-1.png"],
  s922: ["/assets/access/s922-1.png"],
  fht2400: ["/assets/access/fht2400-1.png"],
  sbtl6200: ["/assets/access/sbtl6200-1.png"],
  sbtl6000: ["/assets/access/sbtl6000-1.png"],
  sbtl8000: ["/assets/access/sbtl8000-1.png"],
  ts1000: ["/assets/access/ts1000-1.png"],
  zkd3180: ["/assets/access/ZK-D3180V-1.png", "/assets/access/ZK-D3180V-2.png"],
};

export type Localized = { en: string; ar: string };
export type DeviceSpecRow = { labelEn: string; labelAr: string; en: string; ar: string };

export const DEVICE_OVERVIEW: Record<string, { overview: Localized; highlights: Localized[] }> = {
  speedface: {
    overview: {
      en: "The SpeedFace-V5L is a visible-light facial recognition terminal for fast, contactless time attendance and access control. A 5-inch touchscreen, binocular anti-spoofing camera and multi-modal verification (face, fingerprint, palm and card) deliver sub-second recognition while resisting photo, video and 3D-mask attacks.",
      ar: "جهاز SpeedFace-V5L للتعرّف على الوجه بالضوء المرئي للحضور والانصراف والتحكم بالوصول بدون لمس. شاشة لمس 5 بوصات وكاميرا ثنائية مضادة للتزييف وتحقّق متعدد (وجه، بصمة، كف، بطاقة) تتعرّف في أقل من ثانية مع مقاومة هجمات الصور والفيديو والأقنعة ثلاثية الأبعاد.",
    },
    highlights: [
      { en: "Sub-0.35s facial recognition, 30–170 cm range", ar: "تعرّف على الوجه في أقل من 0٫35 ثانية، مدى 30–170 سم" },
      { en: "Face, fingerprint, palm, card & password verification", ar: "تحقّق بالوجه والبصمة والكف والبطاقة وكلمة المرور" },
      { en: "10,000 faces / 10,000 fingerprints / 200,000 logs", ar: "10٬000 وجه / 10٬000 بصمة / 200٬000 سجل" },
      { en: "Anti-spoofing against print, video & 3D-mask attacks", ar: "مضاد للتزييف ضد الصور والفيديو والأقنعة ثلاثية الأبعاد" },
    ],
  },
  horus: {
    overview: {
      en: "The Horus E1 is a smartphone-grade Android facial recognition terminal for access control and visitor management. Its 5-inch IPS touchscreen, dual WDR camera and optional fingerprint/RFID modules pair with 4G, Wi-Fi and Bluetooth for flexible, connected deployments — recognising faces from up to 3 metres.",
      ar: "جهاز Horus E1 للتعرّف على الوجه بنظام أندرويد بمستوى الهواتف الذكية للتحكم بالوصول وإدارة الزوّار. شاشة IPS 5 بوصات وكاميرا مزدوجة WDR ووحدات بصمة/RFID اختيارية، مع 4G وواي فاي وبلوتوث لانتشار مرن ومتصل — يتعرّف على الوجه من مسافة تصل إلى 3 أمتار.",
    },
    highlights: [
      { en: "Android 8.1, 5\" smartphone-grade IPS touchscreen", ar: "أندرويد 8٫1، شاشة IPS 5 بوصات بمستوى الهواتف" },
      { en: "Face recognition up to 3 m, ±30° pose tolerance", ar: "تعرّف على الوجه حتى 3 أمتار، تحمّل زاوية ±30°" },
      { en: "4G / Wi-Fi / Bluetooth / TCP/IP connectivity", ar: "اتصال 4G / واي فاي / بلوتوث / TCP/IP" },
      { en: "Up to 10,000 faces · optional fingerprint & RFID", ar: "حتى 10٬000 وجه · بصمة وRFID اختياريان" },
    ],
  },
  g4pro: {
    overview: {
      en: "The G4 Pro is a premium 7-inch facial recognition terminal built for demanding access control. An octa-core processor, binocular camera with mask detection and a large 50,000-user capacity deliver fast, secure verification, with QR scanning, OSDP, PoE and optional 4G for enterprise integration.",
      ar: "جهاز G4 Pro المتميّز للتعرّف على الوجه بشاشة 7 بوصات مصمّم للتحكم بالوصول في البيئات المتطلّبة. معالج ثماني النواة وكاميرا ثنائية مع كشف الكمامة وسعة كبيرة 50٬000 مستخدم لتحقّق سريع وآمن، مع قارئ QR وبروتوكول OSDP وPoE و4G اختياري للدمج المؤسسي.",
    },
    highlights: [
      { en: "7\" touchscreen, octa-core 1.8 GHz processor", ar: "شاشة لمس 7 بوصات، معالج ثماني النواة 1٫8 جيجاهرتز" },
      { en: "Face recognition ≤1 s with mask detection", ar: "تعرّف على الوجه في ثانية أو أقل مع كشف الكمامة" },
      { en: "50,000 users / 50,000 faces / 1,000,000 logs", ar: "50٬000 مستخدم / 50٬000 وجه / 1٬000٬000 سجل" },
      { en: "OSDP, PoE, QR scanner & optional 4G LTE", ar: "OSDP وPoE وقارئ QR و4G LTE اختياري" },
    ],
  },
  sbtl6000: {
    overview: {
      en: "The SBTL6000 is a swing-barrier turnstile for controlled pedestrian access in lobbies, offices and transit points. A SUS304 stainless-steel cabinet with tempered-glass barriers, six pairs of infrared safety sensors and pull-out/plug-in reader modules make it secure, safe and easy to integrate with face, card, fingerprint or QR verification.",
      ar: "بوابة SBTL6000 ذات الحاجز المتأرجح للتحكم بمرور المشاة في الصالات والمكاتب ونقاط العبور. هيكل من الفولاذ المقاوم للصدأ SUS304 مع حواجز زجاج مقوّى وست أزواج من مستشعرات الأمان بالأشعة تحت الحمراء ووحدات قارئ قابلة للتركيب السريع، ما يجعلها آمنة وسهلة الدمج مع التحقّق بالوجه أو البطاقة أو البصمة أو QR.",
    },
    highlights: [
      { en: "SUS304 stainless steel with tempered-glass barriers", ar: "فولاذ مقاوم للصدأ SUS304 مع حواجز زجاج مقوّى" },
      { en: "6 pairs of infrared anti-pinch safety sensors", ar: "6 أزواج من مستشعرات الأمان بالأشعة تحت الحمراء" },
      { en: "635 mm lane width · emergency-mode support", ar: "عرض ممر 635 مم · دعم وضع الطوارئ" },
      { en: "Plug-in readers: face, card, fingerprint, QR", ar: "قارئات قابلة للتركيب: وجه، بطاقة، بصمة، QR" },
    ],
  },
  facedepot: {
    overview: {
      en: "The FaceDepot-4A is a compact wall-mounted facial recognition terminal for time attendance and access control. Its 4.3-inch touchscreen and 2 MP binocular WDR camera recognise faces from 0.3–2 m, with face, fingerprint, card and password verification and optional 4G and PoE for flexible installation.",
      ar: "جهاز FaceDepot-4A المدمج للتعرّف على الوجه للتركيب على الجدار للحضور والانصراف والتحكم بالوصول. شاشة لمس 4٫3 بوصة وكاميرا ثنائية 2 ميجابكسل WDR تتعرّف على الوجه من 0٫3–2 م، مع تحقّق بالوجه والبصمة والبطاقة وكلمة المرور و4G وPoE اختياريين للتركيب المرن.",
    },
    highlights: [
      { en: "Compact 4.3\" wall-mount face terminal", ar: "جهاز وجه مدمج 4٫3 بوصة للتركيب على الجدار" },
      { en: "Face, fingerprint, card & password verification", ar: "تحقّق بالوجه والبصمة والبطاقة وكلمة المرور" },
      { en: "10,000 faces / fingerprints / cards", ar: "10٬000 وجه / بصمة / بطاقة" },
      { en: "Optional 4G LTE and PoE", ar: "4G LTE وPoE اختياريان" },
    ],
  },
  sa40: {
    overview: {
      en: "The BioPro SA40 is a compact fingerprint time-attendance and access-control terminal with a 2.4-inch color screen and touch keypad. Built on ZKTeco's ZKFinger VX10.0 algorithm, it offers fast fingerprint and optional card verification with full access-control wiring for locks, sensors and alarms.",
      ar: "جهاز BioPro SA40 المدمج للحضور والانصراف والتحكم بالوصول بالبصمة، بشاشة ملوّنة 2٫4 بوصة ولوحة مفاتيح باللمس. مبني على خوارزمية ZKFinger VX10.0، يوفّر تحقّقاً سريعاً بالبصمة والبطاقة الاختيارية مع توصيلات كاملة للتحكم بالوصول للأقفال والمستشعرات والإنذارات.",
    },
    highlights: [
      { en: "2.4\" color screen with touch keypad", ar: "شاشة ملوّنة 2٫4 بوصة بلوحة مفاتيح لمسية" },
      { en: "ZKFinger VX10.0 fingerprint algorithm", ar: "خوارزمية بصمة ZKFinger VX10.0" },
      { en: "3,000 fingerprints · 5,000 cards (optional)", ar: "3٬000 بصمة · 5٬000 بطاقة (اختياري)" },
      { en: "Built-in access control & anti-passback", ar: "تحكم بالوصول مدمج ومنع العبور المزدوج" },
    ],
  },
  sf300: {
    overview: {
      en: "The SF300 is a simple, reliable fingerprint terminal for access control and time attendance. A 2.8-inch touch screen, ZK optical 500 DPI sensor and full access-control interfaces (lock, sensor, exit button, alarm) make it an easy single-door solution with master/slave support.",
      ar: "جهاز SF300 البسيط والموثوق للتحكم بالوصول والحضور والانصراف بالبصمة. شاشة لمس 2٫8 بوصة ومستشعر بصري ZK بدقة 500 DPI وواجهات تحكم كاملة (قفل، مستشعر، زر خروج، إنذار) تجعله حلاً سهلاً لباب واحد مع دعم رئيسي/تابع.",
    },
    highlights: [
      { en: "2.8\" touch screen, ZK 500 DPI optical sensor", ar: "شاشة لمس 2٫8 بوصة، مستشعر بصري ZK 500 DPI" },
      { en: "1,500 fingerprints · 5,000 cards · 80,000 logs", ar: "1٬500 بصمة · 5٬000 بطاقة · 80٬000 سجل" },
      { en: "Wiegand in/out, anti-passback, master/slave", ar: "Wiegand دخول/خروج، منع العبور المزدوج، رئيسي/تابع" },
      { en: "Lock, door sensor, exit button & alarm interfaces", ar: "واجهات قفل ومستشعر باب وزر خروج وإنذار" },
    ],
  },
  ua300: {
    overview: {
      en: "The UA300 is an entry-level fingerprint time-attendance terminal with a 3-inch screen and sub-second verification. Simple to deploy with TCP/IP, RS232/485 and USB connectivity and ZKTime.Net software, it suits small offices that need straightforward attendance tracking.",
      ar: "جهاز UA300 الاقتصادي للحضور والانصراف بالبصمة بشاشة 3 بوصات وتحقّق في أقل من ثانية. سهل النشر باتصال TCP/IP وRS232/485 وUSB وبرنامج ZKTime.Net، يناسب المكاتب الصغيرة التي تحتاج متابعة حضور بسيطة.",
    },
    highlights: [
      { en: "3\" screen, ≤1 s verification", ar: "شاشة 3 بوصات، تحقّق في ثانية أو أقل" },
      { en: "3,000 fingerprints · 100,000 logs", ar: "3٬000 بصمة · 100٬000 سجل" },
      { en: "TCP/IP, RS232/485 & USB connectivity", ar: "اتصال TCP/IP وRS232/485 وUSB" },
      { en: "Works with ZKTime.Net software", ar: "يعمل مع برنامج ZKTime.Net" },
    ],
  },
  g4l: {
    overview: {
      en: "The G4L is a 7-inch facial and fingerprint terminal combining visible-light face recognition with SilkID fingerprint technology for fast, accurate access control. With 10,000-template capacity, a one-million-record log and full Wiegand/RS485 wiring, it scales from a single door to a connected building.",
      ar: "جهاز G4L بشاشة 7 بوصات للتعرّف على الوجه والبصمة يجمع بين التعرّف على الوجه بالضوء المرئي وتقنية بصمة SilkID لتحكم سريع ودقيق بالوصول. بسعة 10٬000 قالب وسجل مليون عملية وتوصيلات Wiegand/RS485 كاملة، يتوسّع من باب واحد إلى مبنى متصل.",
    },
    highlights: [
      { en: "7\" touchscreen · face + SilkID fingerprint", ar: "شاشة لمس 7 بوصات · وجه + بصمة SilkID" },
      { en: "Face recognition ≤0.3 s, 0.5–2.5 m", ar: "تعرّف على الوجه في 0٫3 ث أو أقل، 0٫5–2٫5 م" },
      { en: "10,000 faces / fingerprints / cards · 1,000,000 logs", ar: "10٬000 وجه / بصمة / بطاقة · 1٬000٬000 سجل" },
      { en: "TCP/IP, Wi-Fi, Wiegand in/out, RS485", ar: "TCP/IP، واي فاي، Wiegand دخول/خروج، RS485" },
    ],
  },
  s922: {
    overview: {
      en: "The S922 is a rugged, portable fingerprint terminal built for fieldwork — IP65-rated and waterproof, dustproof and shockproof. A 7600 mAh battery plus optional Wi-Fi and 3G/4G keep it online on construction sites and remote locations, with capacity for 50,000 fingerprints.",
      ar: "جهاز S922 المتين والمحمول للبصمة مصمّم للعمل الميداني — بتصنيف IP65 مقاوم للماء والغبار والصدمات. بطارية 7600 مللي أمبير وواي فاي و3G/4G اختياريان تبقيه متصلاً في مواقع البناء والمواقع النائية، بسعة 50٬000 بصمة.",
    },
    highlights: [
      { en: "Rugged IP65 · waterproof, dustproof, shockproof", ar: "متين IP65 · مقاوم للماء والغبار والصدمات" },
      { en: "7600 mAh battery for all-day field use", ar: "بطارية 7600 مللي أمبير لاستخدام ميداني طوال اليوم" },
      { en: "50,000 fingerprints · 50,000 cards · 800,000 logs", ar: "50٬000 بصمة · 50٬000 بطاقة · 800٬000 سجل" },
      { en: "Optional Wi-Fi and 3G/4G connectivity", ar: "واي فاي و3G/4G اختياريان" },
    ],
  },
  speedpalm: {
    overview: {
      en: "The SpeedPalm-V5L is a contactless palm and facial recognition terminal with a 5-inch touchscreen and supplemental lighting for reliable reads in any condition. Palm recognition in under 0.35 s, a large 15,000-palm capacity and an aluminium-alloy housing suit high-traffic, hygiene-conscious access points.",
      ar: "جهاز SpeedPalm-V5L للتعرّف على الكف والوجه بدون لمس بشاشة لمس 5 بوصات وإضاءة مساعدة لقراءة موثوقة في أي ظرف. تعرّف على الكف في أقل من 0٫35 ثانية وسعة كبيرة 15٬000 كف وهيكل من سبيكة الألمنيوم تناسب نقاط الوصول المزدحمة المهتمّة بالنظافة.",
    },
    highlights: [
      { en: "Contactless palm + face recognition", ar: "تعرّف على الكف والوجه بدون لمس" },
      { en: "Palm recognition under 0.35 s", ar: "تعرّف على الكف في أقل من 0٫35 ثانية" },
      { en: "10,000 faces · 15,000 palms · 20,000 cards", ar: "10٬000 وجه · 15٬000 كف · 20٬000 بطاقة" },
      { en: "Aluminium-alloy housing with supplemental lighting", ar: "هيكل من سبيكة الألمنيوم مع إضاءة مساعدة" },
    ],
  },
  f18: {
    overview: {
      en: "The F18 is a fingerprint and RFID access-control terminal with a built-in web server for browser-based management. ZK optical sensing, anti-passback and full door wiring (lock, sensor, exit button, alarm) make it a dependable choice for single-door access control.",
      ar: "جهاز F18 للتحكم بالوصول بالبصمة وRFID بخادم ويب مدمج للإدارة عبر المتصفّح. استشعار بصري ZK ومنع العبور المزدوج وتوصيلات باب كاملة (قفل، مستشعر، زر خروج، إنذار) تجعله خياراً موثوقاً للتحكم بباب واحد.",
    },
    highlights: [
      { en: "Built-in web server for browser management", ar: "خادم ويب مدمج للإدارة عبر المتصفّح" },
      { en: "ZK optical fingerprint sensor", ar: "مستشعر بصمة بصري ZK" },
      { en: "3,000 fingerprints · 5,000 cards · 30,000 logs", ar: "3٬000 بصمة · 5٬000 بطاقة · 30٬000 سجل" },
      { en: "Anti-passback, Wiegand in/out, full door wiring", ar: "منع العبور المزدوج، Wiegand دخول/خروج، توصيلات باب كاملة" },
    ],
  },
  profacexp: {
    overview: {
      en: "The ProFace X[P] is a premium 8-inch facial and palm recognition terminal with a high-brightness IPS display for outdoor visibility. It performs 0.3 s facial verification with mask detection and 3-in-1 palm recognition (shape, print and vein), scaling to 100,000 faces for large enterprise deployments.",
      ar: "جهاز ProFace X[P] المتميّز للتعرّف على الوجه والكف بشاشة IPS 8 بوصات عالية السطوع للرؤية في الخارج. يؤدي تحقّقاً بالوجه في 0٫3 ثانية مع كشف الكمامة وتعرّفاً ثلاثياً على الكف (الشكل والبصمة والوريد)، ويتوسّع حتى 100٬000 وجه للمنشآت الكبيرة.",
    },
    highlights: [
      { en: "8\" high-brightness IPS touchscreen", ar: "شاشة لمس IPS 8 بوصات عالية السطوع" },
      { en: "0.3 s face verification with mask detection", ar: "تحقّق بالوجه في 0٫3 ثانية مع كشف الكمامة" },
      { en: "3-in-1 palm recognition (shape, print, vein)", ar: "تعرّف ثلاثي على الكف (الشكل، البصمة، الوريد)" },
      { en: "Up to 100,000 faces · 1,000,000+ logs", ar: "حتى 100٬000 وجه · أكثر من 1٬000٬000 سجل" },
    ],
  },
  cmp200: {
    overview: {
      en: "The CMP200 is a heavy-duty parking barrier gate with a telescopic boom of up to 6 m for car parks and controlled entrances. A cold-rolled-steel housing, built-in LED traffic lights and anti-smash detection (infrared, loop, radar) integrate with LPR and UHF readers for automated vehicle access.",
      ar: "بوابة حاجز مواقف CMP200 الثقيلة بذراع تلسكوبي حتى 6 أمتار للمواقف والمداخل المتحكّم بها. هيكل من الفولاذ المدرفل على البارد وإشارات مرور LED مدمجة وكشف مضاد للاصطدام (أشعة تحت حمراء، حلقة، رادار) يتكامل مع قارئات اللوحات LPR وUHF للدخول الآلي للمركبات.",
    },
    highlights: [
      { en: "Telescopic boom up to 6 m", ar: "ذراع تلسكوبي حتى 6 أمتار" },
      { en: "Built-in LED traffic lights", ar: "إشارات مرور LED مدمجة" },
      { en: "Anti-smash: infrared, loop & radar detection", ar: "مضاد للاصطدام: أشعة تحت حمراء وحلقة ورادار" },
      { en: "Works with LPR & UHF readers", ar: "يعمل مع قارئات اللوحات LPR وUHF" },
    ],
  },
  bgm1000: {
    overview: {
      en: "The BGM1000 Series is a fast DC brushless barrier gate for parking and access lanes, with boom options from 3 to 6 m and opening times as quick as 1.5 s. A streamlined LED casing, a programmable controller with automatic obstacle detection and ZKEasyGO app control make it modern and reliable.",
      ar: "سلسلة BGM1000 هي بوابة حاجز سريعة بمحرّك DC بدون فرش لممرات المواقف والوصول، بخيارات ذراع من 3 إلى 6 أمتار وأزمنة فتح تصل إلى 1٫5 ثانية. هيكل انسيابي بإضاءة LED ووحدة تحكم قابلة للبرمجة مع كشف تلقائي للعوائق وتحكم عبر تطبيق ZKEasyGO تجعلها عصرية وموثوقة.",
    },
    highlights: [
      { en: "Boom 3 / 4.5 / 6 m, opening from 1.5 s", ar: "ذراع 3 / 4٫5 / 6 م، فتح من 1٫5 ثانية" },
      { en: "DC 24V brushless motor, 3M-cycle MCBF", ar: "محرّك DC 24 فولت بدون فرش، ذروة 3 ملايين دورة" },
      { en: "Automatic obstacle detection", ar: "كشف تلقائي للعوائق" },
      { en: "ZKEasyGO app + remote control", ar: "تطبيق ZKEasyGO + تحكم عن بُعد" },
    ],
  },
  plock2: {
    overview: {
      en: "The Plock 2 is a remote-controlled smart parking lock that reserves and protects a parking space. Built from steel with IP67 weatherproofing, it withstands 2–3 tonnes, raises and lowers in under 6 seconds, and offers hands-free photoelectric auto-sensing with a built-in collision alarm.",
      ar: "Plock 2 قفل مواقف ذكي يتم التحكم به عن بُعد لحجز وحماية موقف السيارة. مصنوع من الفولاذ بحماية IP67 ضد الطقس، يتحمّل 2–3 أطنان، ويرتفع وينخفض في أقل من 6 ثوانٍ، ويوفّر استشعاراً تلقائياً ضوئياً بدون لمس مع إنذار اصطدام مدمج.",
    },
    highlights: [
      { en: "Remote-controlled, hands-free auto-sensing", ar: "تحكم عن بُعد واستشعار تلقائي بدون لمس" },
      { en: "IP67 weatherproof steel build", ar: "هيكل فولاذي مقاوم للطقس IP67" },
      { en: "Withstands 2–3 tonnes, raises/lowers in ≤6 s", ar: "يتحمّل 2–3 أطنان، يرتفع/ينخفض في ≤6 ث" },
      { en: "Built-in collision alarm & low-battery alert", ar: "إنذار اصطدام مدمج وتنبيه انخفاض البطارية" },
    ],
  },
  sbtl6200: {
    overview: {
      en: "The SBTL6200 is a swing-barrier turnstile with acrylic wings and a SUS304 stainless-steel cabinet for elegant pedestrian access control. Six pairs of infrared sensors, emergency-mode unlocking and pull-out/plug-in reader modules let it switch quickly between RFID, fingerprint, QR, palm and face verification.",
      ar: "بوابة SBTL6200 ذات الحاجز المتأرجح بأجنحة أكريليك وهيكل من الفولاذ المقاوم للصدأ SUS304 للتحكم الأنيق بمرور المشاة. ست أزواج من مستشعرات الأشعة تحت الحمراء وفتح في وضع الطوارئ ووحدات قارئ قابلة للتركيب السريع تتيح التبديل السريع بين RFID والبصمة وQR والكف والوجه.",
    },
    highlights: [
      { en: "Acrylic swing wings · SUS304 stainless cabinet", ar: "أجنحة أكريليك متأرجحة · هيكل فولاذ SUS304" },
      { en: "6 pairs of infrared safety sensors", ar: "6 أزواج من مستشعرات الأمان بالأشعة تحت الحمراء" },
      { en: "635 mm lane · emergency-mode unlock", ar: "ممر 635 مم · فتح في وضع الطوارئ" },
      { en: "Swappable readers: RFID, fingerprint, QR, palm, face", ar: "قارئات قابلة للتبديل: RFID، بصمة، QR، كف، وجه" },
    ],
  },
  sbtl8000: {
    overview: {
      en: "The SBTL8000 Series is a premium servo-driven swing barrier with transparent acrylic flaps and a stainless-steel chassis topped with tempered glass. Fast 0.3–0.6 s gates, up to 18 pairs of safety sensors and throughput of up to 35 people per minute make it ideal for high-end lobbies and transit.",
      ar: "سلسلة SBTL8000 هي بوابة متأرجحة متميّزة مدفوعة بمحرّك سيرفو بأجنحة أكريليك شفافة وهيكل فولاذي مغطّى بزجاج مقوّى. بوابات سريعة 0٫3–0٫6 ثانية وحتى 18 زوجاً من مستشعرات الأمان وإنتاجية تصل إلى 35 شخصاً في الدقيقة تجعلها مثالية للصالات الراقية ونقاط العبور.",
    },
    highlights: [
      { en: "Servo-driven, 0.3–0.6 s open/close", ar: "مدفوعة بسيرفو، فتح/إغلاق 0٫3–0٫6 ثانية" },
      { en: "Up to 18 pairs of safety/anti-pinch sensors", ar: "حتى 18 زوجاً من مستشعرات الأمان" },
      { en: "Up to 35 people/minute throughput", ar: "إنتاجية تصل إلى 35 شخصاً في الدقيقة" },
      { en: "Auto-unlock on power loss or fire alarm", ar: "فتح تلقائي عند انقطاع الطاقة أو إنذار الحريق" },
    ],
  },
  fht2400: {
    overview: {
      en: "The FHT2400 is a full-height rotating turnstile delivering maximum security for perimeters, utilities and industrial sites. Built from SUS304 stainless steel (SUS316 optional) with a semi-automatic mechanism and IP54 protection, it supports RFID and fingerprint readers with emergency-mode operation.",
      ar: "بوابة FHT2400 الدوّارة كاملة الارتفاع توفّر أقصى درجات الأمان للمحيطات والمرافق والمواقع الصناعية. مصنوعة من الفولاذ المقاوم للصدأ SUS304 (SUS316 اختياري) بآلية شبه آلية وحماية IP54، تدعم قارئات RFID والبصمة مع التشغيل في وضع الطوارئ.",
    },
    highlights: [
      { en: "Full-height rotating turnstile, maximum security", ar: "بوابة دوّارة كاملة الارتفاع، أقصى أمان" },
      { en: "SUS304 stainless steel (SUS316 optional)", ar: "فولاذ مقاوم للصدأ SUS304 (SUS316 اختياري)" },
      { en: "IP54 protection, 1M-cycle MCBF", ar: "حماية IP54، ذروة مليون دورة" },
      { en: "RFID & fingerprint readers, emergency mode", ar: "قارئات RFID وبصمة، وضع طوارئ" },
    ],
  },
  ts1000: {
    overview: {
      en: "The TS1000 Pro Series is a tripod turnstile for controlled, orderly pedestrian flow in offices, gyms and transit. A SUS304 stainless-steel cabinet with a 38 mm arm, automatic drop-arm on power loss and under-mount reader support make it a robust, integration-friendly entry point.",
      ar: "سلسلة TS1000 Pro هي بوابة ثلاثية الأذرع لتنظيم مرور المشاة في المكاتب والصالات الرياضية ونقاط العبور. هيكل من الفولاذ المقاوم للصدأ SUS304 بذراع 38 مم وإسقاط تلقائي للذراع عند انقطاع الطاقة ودعم قارئ مدمج يجعلها نقطة دخول متينة وسهلة الدمج.",
    },
    highlights: [
      { en: "Tripod turnstile, SUS304 stainless steel", ar: "بوابة ثلاثية الأذرع، فولاذ مقاوم للصدأ SUS304" },
      { en: "Auto drop-arm on power loss / emergency", ar: "إسقاط تلقائي للذراع عند انقطاع الطاقة/الطوارئ" },
      { en: "Up to 25 passes/minute", ar: "حتى 25 عبوراً في الدقيقة" },
      { en: "Under-mount RFID & fingerprint readers", ar: "قارئات RFID وبصمة مدمجة" },
    ],
  },
  zkd3180: {
    overview: {
      en: "The ZK-D3180V is an 18-zone walk-through metal detector for security screening at entrances, events and government facilities. With 500 sensitivity levels, synchronous sound-and-LED alarms, in/out counting and a 7-inch display, it pinpoints threats accurately while keeping queues moving.",
      ar: "جهاز ZK-D3180V كاشف معادن للمرور بـ 18 منطقة للفحص الأمني عند المداخل والفعاليات والمنشآت الحكومية. بـ 500 مستوى حساسية وإنذارات صوتية وضوئية LED متزامنة وعدّ للداخل والخارج وشاشة 7 بوصات، يحدّد التهديدات بدقة مع إبقاء الطوابير متحرّكة.",
    },
    highlights: [
      { en: "18 detection zones, 500 sensitivity levels", ar: "18 منطقة كشف، 500 مستوى حساسية" },
      { en: "Synchronous sound & LED alarm", ar: "إنذار صوتي وضوئي LED متزامن" },
      { en: "In/out passenger counting, 7\" display", ar: "عدّ الداخلين/الخارجين، شاشة 7 بوصات" },
      { en: "TCP/IP, gate linkage & app support", ar: "TCP/IP، ربط بالبوابات ودعم التطبيق" },
    ],
  },
};

export const DEVICE_SPECS: Record<string, DeviceSpecRow[]> = {
  speedface: [
    { labelEn: "Display", labelAr: "الشاشة", en: "5\" IPS color touchscreen (720 × 1280)", ar: "شاشة لمس IPS ملوّنة 5 بوصات (720 × 1280)" },
    { labelEn: "Processor", labelAr: "المعالج", en: "Quad-core A55 @1.2 GHz · 1 GB RAM · 8 GB ROM · Linux", ar: "رباعي النواة A55 1٫2 جيجاهرتز · 1 جيجابايت رام · 8 جيجابايت تخزين · لينكس" },
    { labelEn: "Camera", labelAr: "الكاميرا", en: "2 MP WDR binocular camera", ar: "كاميرا ثنائية 2 ميجابكسل بتقنية WDR" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Face · fingerprint · palm (optional) · card · password", ar: "وجه · بصمة · كف (اختياري) · بطاقة · كلمة مرور" },
    { labelEn: "Capacity", labelAr: "السعة", en: "10,000 faces · 10,000 fingerprints · 10,000 cards · 200,000 logs", ar: "10٬000 وجه · 10٬000 بصمة · 10٬000 بطاقة · 200٬000 سجل" },
    { labelEn: "Recognition speed", labelAr: "سرعة التعرّف", en: "Face < 0.35 s · fingerprint < 0.5 s", ar: "وجه أقل من 0٫35 ث · بصمة أقل من 0٫5 ث" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, Wi-Fi (dual-band, optional), RS485, Wiegand in/out", ar: "TCP/IP، واي فاي (ثنائي النطاق، اختياري)، RS485، Wiegand دخول/خروج" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 3A", ar: "تيار مستمر 12 فولت / 3 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−10 °C to 45 °C · 10–90% RH", ar: "−10 إلى 45 °م · رطوبة 10–90٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "202.9 × 91.9 × 21.5 mm", ar: "202٫9 × 91٫9 × 21٫5 مم" },
  ],
  horus: [
    { labelEn: "Display", labelAr: "الشاشة", en: "5\" IPS touchscreen (720 × 1280)", ar: "شاشة لمس IPS 5 بوصات (720 × 1280)" },
    { labelEn: "Platform", labelAr: "المنصّة", en: "Android 8.1 · quad-core 1.5 GHz · 2 GB RAM · 16 GB ROM", ar: "أندرويد 8٫1 · رباعي النواة 1٫5 جيجاهرتز · 2 جيجابايت رام · 16 جيجابايت تخزين" },
    { labelEn: "Camera", labelAr: "الكاميرا", en: "2 MP dual camera with WDR", ar: "كاميرا مزدوجة 2 ميجابكسل بتقنية WDR" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Face · optional fingerprint · optional RFID card", ar: "وجه · بصمة اختيارية · بطاقة RFID اختيارية" },
    { labelEn: "Capacity", labelAr: "السعة", en: "Up to 10,000 faces · 10,000 fingerprints · 10,000 cards", ar: "حتى 10٬000 وجه · 10٬000 بصمة · 10٬000 بطاقة" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "Wi-Fi (dual-band), 4G/3G/GSM, Bluetooth 4.0, TCP/IP, USB", ar: "واي فاي (ثنائي النطاق)، 4G/3G/GSM، بلوتوث 4٫0، TCP/IP، USB" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 2A", ar: "تيار مستمر 12 فولت / 2 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−10 °C to 50 °C · 20–80% RH", ar: "−10 إلى 50 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "158 × 74 × 15.6 mm", ar: "158 × 74 × 15٫6 مم" },
  ],
  g4pro: [
    { labelEn: "Display", labelAr: "الشاشة", en: "7\" touchscreen (720 × 1280)", ar: "شاشة لمس 7 بوصات (720 × 1280)" },
    { labelEn: "Processor", labelAr: "المعالج", en: "64-bit octa-core 1.8 GHz · 2 GB RAM · 16 GB eMMC", ar: "ثماني النواة 64-بت 1٫8 جيجاهرتز · 2 جيجابايت رام · 16 جيجابايت تخزين" },
    { labelEn: "Camera", labelAr: "الكاميرا", en: "2 MP binocular camera with mask detection", ar: "كاميرا ثنائية 2 ميجابكسل مع كشف الكمامة" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Face ≤1 s (0.3–1.2 m) · optional fingerprint · QR · card", ar: "وجه في ثانية أو أقل (0٫3–1٫2 م) · بصمة اختيارية · QR · بطاقة" },
    { labelEn: "Capacity", labelAr: "السعة", en: "50,000 users · 50,000 faces · 50,000 cards · 1,000,000 logs", ar: "50٬000 مستخدم · 50٬000 وجه · 50٬000 بطاقة · 1٬000٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, Wi-Fi, Bluetooth, RS485, Wiegand, USB · optional 4G LTE", ar: "TCP/IP، واي فاي، بلوتوث، RS485، Wiegand، USB · 4G LTE اختياري" },
    { labelEn: "Access control", labelAr: "التحكم بالوصول", en: "OSDP v2.1.7, anti-passback, duress mode, access levels", ar: "OSDP v2.1.7، منع العبور المزدوج، وضع الإكراه، مستويات وصول" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V/3A or PoE (802.3af/at)", ar: "تيار مستمر 12 فولت/3 أمبير أو PoE (802.3af/at)" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−20 °C to 55 °C · < 90% RH", ar: "−20 إلى 55 °م · رطوبة أقل من 90٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "264 × 120 × 51 mm", ar: "264 × 120 × 51 مم" },
  ],
  sbtl6000: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "SUS304 stainless steel · tempered-glass barrier", ar: "فولاذ مقاوم للصدأ SUS304 · حاجز زجاج مقوّى" },
    { labelEn: "Lane width", labelAr: "عرض الممر", en: "635 mm", ar: "635 مم" },
    { labelEn: "Mechanism", labelAr: "الآلية", en: "Swing barrier · 6 pairs of IR sensors · emergency mode", ar: "حاجز متأرجح · 6 أزواج مستشعرات أشعة تحت الحمراء · وضع طوارئ" },
    { labelEn: "Readers", labelAr: "القارئات", en: "Modular pull-out/plug-in: RFID, fingerprint, QR, palm, face", ar: "وحدات قابلة للتركيب: RFID، بصمة، QR، كف، وجه" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 100–120V / 200–240V, 50/60 Hz", ar: "تيار متردد 100–120 فولت / 200–240 فولت، 50/60 هرتز" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−28 °C to 60 °C · 20–95% RH · indoor / sheltered outdoor", ar: "−28 إلى 60 °م · رطوبة 20–95٪ · داخلي / خارجي مظلّل" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "1400 × 180 × 1000 mm (L × W × H)", ar: "1400 × 180 × 1000 مم (طول × عرض × ارتفاع)" },
  ],
  facedepot: [
    { labelEn: "Display", labelAr: "الشاشة", en: "4.3\" TFT color touchscreen (480 × 800)", ar: "شاشة لمس TFT ملوّنة 4٫3 بوصة (480 × 800)" },
    { labelEn: "Processor", labelAr: "المعالج", en: "Quad-core 1.2 GHz · 1 GB RAM · 8 GB ROM", ar: "رباعي النواة 1٫2 جيجاهرتز · 1 جيجابايت رام · 8 جيجابايت تخزين" },
    { labelEn: "Camera", labelAr: "الكاميرا", en: "2 MP WDR binocular, 0.3–2 m", ar: "كاميرا ثنائية 2 ميجابكسل WDR، 0٫3–2 م" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Face · fingerprint · card · password", ar: "وجه · بصمة · بطاقة · كلمة مرور" },
    { labelEn: "Capacity", labelAr: "السعة", en: "10,000 faces · 10,000 fingerprints · 10,000 users · 100,000 logs (exp. 200,000)", ar: "10٬000 وجه · 10٬000 بصمة · 10٬000 مستخدم · 100٬000 سجل (قابلة للتوسعة 200٬000)" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, Wi-Fi (dual-band), Wiegand, RS485, USB · optional 4G/PoE", ar: "TCP/IP، واي فاي (ثنائي النطاق)، Wiegand، RS485، USB · 4G/PoE اختياري" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V", ar: "تيار مستمر 12 فولت" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 45 °C · 20–80% RH", ar: "0 إلى 45 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "193 × 100 × 32.4 mm · 0.4 kg", ar: "193 × 100 × 32٫4 مم · 0٫4 كجم" },
  ],
  sa40: [
    { labelEn: "Display", labelAr: "الشاشة", en: "2.4\" TFT LCD color screen", ar: "شاشة LCD TFT ملوّنة 2٫4 بوصة" },
    { labelEn: "Sensor", labelAr: "المستشعر", en: "BioID / Z-ID sensor · ZKFinger VX10.0", ar: "مستشعر BioID / Z-ID · ZKFinger VX10.0" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Fingerprint · card (optional)", ar: "بصمة · بطاقة (اختياري)" },
    { labelEn: "Capacity", labelAr: "السعة", en: "3,000 fingerprints · 5,000 cards · 30,000 logs", ar: "3٬000 بصمة · 5٬000 بطاقة · 30٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, RS232/485, Wi-Fi, USB-host", ar: "TCP/IP، RS232/485، واي فاي، USB" },
    { labelEn: "Access control", labelAr: "التحكم بالوصول", en: "Anti-passback, lock, door sensor, exit button, alarm", ar: "منع العبور المزدوج، قفل، مستشعر باب، زر خروج، إنذار" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 3A", ar: "تيار مستمر 12 فولت / 3 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 45 °C · 20–80% RH", ar: "0 إلى 45 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "159.8 × 80.7 × 19.4 mm", ar: "159٫8 × 80٫7 × 19٫4 مم" },
  ],
  sf300: [
    { labelEn: "Display", labelAr: "الشاشة", en: "2.8\" resistive touch screen", ar: "شاشة لمس مقاومة 2٫8 بوصة" },
    { labelEn: "Sensor", labelAr: "المستشعر", en: "ZK optical 500 DPI · ZKFinger V10.0", ar: "مستشعر بصري ZK 500 DPI · ZKFinger V10.0" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Fingerprint · card (EM/IC optional)", ar: "بصمة · بطاقة (EM/IC اختياري)" },
    { labelEn: "Capacity", labelAr: "السعة", en: "1,500 fingerprints · 5,000 cards · 80,000 logs", ar: "1٬500 بصمة · 5٬000 بطاقة · 80٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, USB-host, Wiegand in/out", ar: "TCP/IP، USB، Wiegand دخول/خروج" },
    { labelEn: "Access control", labelAr: "التحكم بالوصول", en: "Lock, sensor, exit button, alarm, anti-passback", ar: "قفل، مستشعر، زر خروج، إنذار، منع العبور المزدوج" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 3A", ar: "تيار مستمر 12 فولت / 3 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 45 °C · 20–80% RH", ar: "0 إلى 45 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "105 × 105 × 34 mm", ar: "105 × 105 × 34 مم" },
  ],
  ua300: [
    { labelEn: "Display", labelAr: "الشاشة", en: "3\" screen", ar: "شاشة 3 بوصات" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Fingerprint · card (optional) · ≤1 s", ar: "بصمة · بطاقة (اختياري) · في ثانية أو أقل" },
    { labelEn: "Capacity", labelAr: "السعة", en: "3,000 fingerprints · 10,000 cards (optional) · 100,000 logs", ar: "3٬000 بصمة · 10٬000 بطاقة (اختياري) · 100٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, RS232/485, USB client", ar: "TCP/IP، RS232/485، USB" },
    { labelEn: "Software", labelAr: "البرنامج", en: "ZKTime.Net 3.0", ar: "ZKTime.Net 3.0" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 5V / 0.8A", ar: "تيار مستمر 5 فولت / 0٫8 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 45 °C · 20–80% RH", ar: "0 إلى 45 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "180 × 135 × 37 mm · 0.7 kg", ar: "180 × 135 × 37 مم · 0٫7 كجم" },
  ],
  g4l: [
    { labelEn: "Display", labelAr: "الشاشة", en: "7\" touchscreen", ar: "شاشة لمس 7 بوصات" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Visible-light face · SilkID fingerprint · card · password", ar: "وجه بالضوء المرئي · بصمة SilkID · بطاقة · كلمة مرور" },
    { labelEn: "Recognition", labelAr: "التعرّف", en: "≤0.3 s · 0.5–2.5 m", ar: "في 0٫3 ث أو أقل · 0٫5–2٫5 م" },
    { labelEn: "Capacity", labelAr: "السعة", en: "10,000 users · 10,000 faces · 10,000 fingerprints · 10,000 cards · 1,000,000 logs", ar: "10٬000 مستخدم · 10٬000 وجه · 10٬000 بصمة · 10٬000 بطاقة · 1٬000٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, Wi-Fi, RS485, USB-host, Wiegand in/out", ar: "TCP/IP، واي فاي، RS485، USB، Wiegand دخول/خروج" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 3A", ar: "تيار مستمر 12 فولت / 3 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 50 °C · < 90% RH", ar: "0 إلى 50 °م · رطوبة أقل من 90٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "264 × 112 × 54.8 mm", ar: "264 × 112 × 54٫8 مم" },
  ],
  s922: [
    { labelEn: "Display", labelAr: "الشاشة", en: "3.5\" TFT screen", ar: "شاشة TFT 3٫5 بوصة" },
    { labelEn: "Sensor", labelAr: "المستشعر", en: "ZK optical · ZKFinger VX10.0", ar: "مستشعر بصري ZK · ZKFinger VX10.0" },
    { labelEn: "Capacity", labelAr: "السعة", en: "50,000 fingerprints · 50,000 cards · 800,000 logs", ar: "50٬000 بصمة · 50٬000 بطاقة · 800٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, USB-host · optional Wi-Fi, 3G/4G", ar: "TCP/IP، USB · واي فاي و3G/4G اختياري" },
    { labelEn: "Battery", labelAr: "البطارية", en: "Built-in 7600 mAh · DC 12V/3A", ar: "بطارية مدمجة 7600 مللي أمبير · تيار مستمر 12 فولت/3 أمبير" },
    { labelEn: "Protection", labelAr: "الحماية", en: "IP65 — waterproof, dustproof, shockproof", ar: "IP65 — مقاوم للماء والغبار والصدمات" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 45 °C · 20–80% RH", ar: "0 إلى 45 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "225 × 235 × 125 mm", ar: "225 × 235 × 125 مم" },
  ],
  speedpalm: [
    { labelEn: "Display", labelAr: "الشاشة", en: "5\" color touchscreen (720 × 1280)", ar: "شاشة لمس ملوّنة 5 بوصات (720 × 1280)" },
    { labelEn: "Processor", labelAr: "المعالج", en: "Dual-core 1 GHz · 1 GB RAM · 8 GB ROM", ar: "ثنائي النواة 1 جيجاهرتز · 1 جيجابايت رام · 8 جيجابايت تخزين" },
    { labelEn: "Camera", labelAr: "الكاميرا", en: "2 MP WDR low-light camera", ar: "كاميرا 2 ميجابكسل WDR للإضاءة المنخفضة" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Palm · face · card · password", ar: "كف · وجه · بطاقة · كلمة مرور" },
    { labelEn: "Capacity", labelAr: "السعة", en: "10,000 faces · 15,000 palms · 20,000 cards · 200,000 logs", ar: "10٬000 وجه · 15٬000 كف · 20٬000 بطاقة · 200٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, Wi-Fi (dual-band), Wiegand, RS485", ar: "TCP/IP، واي فاي (ثنائي النطاق)، Wiegand، RS485" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 3A", ar: "تيار مستمر 12 فولت / 3 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−10 °C to 45 °C · 10–90% RH", ar: "−10 إلى 45 °م · رطوبة 10–90٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "227.3 × 92.3 × 24.5 mm", ar: "227٫3 × 92٫3 × 24٫5 مم" },
  ],
  f18: [
    { labelEn: "Display", labelAr: "الشاشة", en: "TFT LCD color screen", ar: "شاشة LCD TFT ملوّنة" },
    { labelEn: "Sensor", labelAr: "المستشعر", en: "ZK optical · ZKFinger VX9.0 & 10.0", ar: "مستشعر بصري ZK · ZKFinger VX9.0 و10.0" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Fingerprint · card (smart card optional)", ar: "بصمة · بطاقة (بطاقة ذكية اختيارية)" },
    { labelEn: "Capacity", labelAr: "السعة", en: "3,000 fingerprints · 5,000 cards · 30,000 logs", ar: "3٬000 بصمة · 5٬000 بطاقة · 30٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, RS232/485, USB-host, Wiegand in/out", ar: "TCP/IP، RS232/485، USB، Wiegand دخول/خروج" },
    { labelEn: "Access control", labelAr: "التحكم بالوصول", en: "Web server, anti-passback, lock, sensor, exit button, alarm", ar: "خادم ويب، منع العبور المزدوج، قفل، مستشعر، زر خروج، إنذار" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V / 3A", ar: "تيار مستمر 12 فولت / 3 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "0 °C to 45 °C · 20–80% RH", ar: "0 إلى 45 °م · رطوبة 20–80٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "80 × 183 × 42 mm", ar: "80 × 183 × 42 مم" },
  ],
  profacexp: [
    { labelEn: "Display", labelAr: "الشاشة", en: "8\" high-brightness IPS touchscreen", ar: "شاشة لمس IPS 8 بوصات عالية السطوع" },
    { labelEn: "Processor", labelAr: "المعالج", en: "900 MHz dual-core CV CPU · 512 MB RAM · 8 GB Flash", ar: "معالج رؤية ثنائي النواة 900 ميجاهرتز · 512 ميجابايت رام · 8 جيجابايت تخزين" },
    { labelEn: "Camera", labelAr: "الكاميرا", en: "2 MP WDR low-light starlight camera", ar: "كاميرا 2 ميجابكسل WDR ستارلايت للإضاءة المنخفضة" },
    { labelEn: "Verification", labelAr: "طرق التحقّق", en: "Face (0.3 s, mask detection) · 3-in-1 palm · card", ar: "وجه (0٫3 ث، كشف كمامة) · كف ثلاثي · بطاقة" },
    { labelEn: "Capacity", labelAr: "السعة", en: "30,000 faces (100,000 opt.) · 5,000 palms · 1,000,000 logs", ar: "30٬000 وجه (100٬000 اختياري) · 5٬000 كف · 1٬000٬000 سجل" },
    { labelEn: "Connectivity", labelAr: "التوصيل", en: "TCP/IP, Wiegand in/out, Wi-Fi (optional), RS485/RS232", ar: "TCP/IP، Wiegand دخول/خروج، واي فاي (اختياري)، RS485/RS232" },
    { labelEn: "Power", labelAr: "الطاقة", en: "DC 12V · < 2000 mA", ar: "تيار مستمر 12 فولت · أقل من 2000 مللي أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−30 °C to 60 °C", ar: "−30 إلى 60 °م" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "227 × 143 × 26.1 mm", ar: "227 × 143 × 26٫1 مم" },
  ],
  cmp200: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "Cold-rolled steel · 45 kg", ar: "فولاذ مدرفل على البارد · 45 كجم" },
    { labelEn: "Boom", labelAr: "الذراع", en: "Telescopic, 4.5 m or 6 m (aluminium & wood)", ar: "ذراع تلسكوبي، 4٫5 م أو 6 م (ألمنيوم وخشب)" },
    { labelEn: "Speed", labelAr: "السرعة", en: "3 s (4.5 m) · 6 s (6 m) · 90° ±2°", ar: "3 ث (4٫5 م) · 6 ث (6 م) · 90° ±2°" },
    { labelEn: "Motor", labelAr: "المحرّك", en: "MCBF 1,000,000 cycles", ar: "ذروة 1٬000٬000 دورة" },
    { labelEn: "Features", labelAr: "المزايا", en: "LED traffic lights, anti-smash (IR/loop/radar), reversible arm", ar: "إشارات مرور LED، مضاد اصطدام (أشعة/حلقة/رادار)، ذراع قابل للعكس" },
    { labelEn: "Remote", labelAr: "التحكم عن بُعد", en: "≤30 m · 430 MHz", ar: "≤30 م · 430 ميجاهرتز" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 110/220V, 50/60 Hz · 100W (max 120W)", ar: "تيار متردد 110/220 فولت، 50/60 هرتز · 100 واط (حتى 120)" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−25 °C to 75 °C · ≤90% RH", ar: "−25 إلى 75 °م · رطوبة ≤90٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "350 × 280 × 1010 mm", ar: "350 × 280 × 1010 مم" },
  ],
  bgm1000: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "Streamlined casing with LED", ar: "هيكل انسيابي بإضاءة LED" },
    { labelEn: "Boom", labelAr: "الذراع", en: "3 m / 4.5 m / 6 m", ar: "3 م / 4٫5 م / 6 م" },
    { labelEn: "Speed", labelAr: "السرعة", en: "1.5 s to 5 s (by model)", ar: "من 1٫5 ث إلى 5 ث (حسب الطراز)" },
    { labelEn: "Motor", labelAr: "المحرّك", en: "DC 24V brushless · 120W · 3,000,000 MCBF", ar: "محرّك DC 24 فولت بدون فرش · 120 واط · 3٬000٬000 دورة" },
    { labelEn: "Features", labelAr: "المزايا", en: "Programmable controller, auto obstacle detection, emergency open", ar: "وحدة تحكم قابلة للبرمجة، كشف تلقائي للعوائق، فتح طوارئ" },
    { labelEn: "Control", labelAr: "التحكم", en: "ZKEasyGO app · remote ≤30 m", ar: "تطبيق ZKEasyGO · تحكم عن بُعد ≤30 م" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 220V/50 Hz or 110V/60 Hz · 6A", ar: "تيار متردد 220 فولت/50 هرتز أو 110 فولت/60 هرتز · 6 أمبير" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−35 °C to 70 °C", ar: "−35 إلى 70 °م" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "350 × 280 × 1000 mm · 45 kg", ar: "350 × 280 × 1000 مم · 45 كجم" },
  ],
  plock2: [
    { labelEn: "Material", labelAr: "المادة", en: "Steel · IP67 dustproof/waterproof", ar: "فولاذ · IP67 مقاوم للغبار والماء" },
    { labelEn: "Control", labelAr: "التحكم", en: "Remote control ≤20 m · auto-sensing", ar: "تحكم عن بُعد ≤20 م · استشعار تلقائي" },
    { labelEn: "Battery", labelAr: "البطارية", en: "4 × D alkaline · DC 6V · low-battery alert", ar: "4 × D قلوية · تيار مستمر 6 فولت · تنبيه انخفاض" },
    { labelEn: "Strength", labelAr: "التحمّل", en: "2–3 tonne pressure resistance", ar: "مقاومة ضغط 2–3 أطنان" },
    { labelEn: "Response", labelAr: "زمن الاستجابة", en: "≤6 s raise / lower", ar: "≤6 ث للرفع / الخفض" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−10 °C to 55 °C", ar: "−10 إلى 55 °م" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "460 × 460 × 75 mm · 8 kg", ar: "460 × 460 × 75 مم · 8 كجم" },
  ],
  sbtl6200: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "SUS304 stainless steel · acrylic wings", ar: "فولاذ مقاوم للصدأ SUS304 · أجنحة أكريليك" },
    { labelEn: "Lane width", labelAr: "عرض الممر", en: "635 mm", ar: "635 مم" },
    { labelEn: "Mechanism", labelAr: "الآلية", en: "Swing barrier · 6 pairs IR sensors · emergency mode", ar: "حاجز متأرجح · 6 أزواج مستشعرات أشعة · وضع طوارئ" },
    { labelEn: "Readers", labelAr: "القارئات", en: "Modular: RFID, fingerprint, QR, palm, face", ar: "وحدات: RFID، بصمة، QR، كف، وجه" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 100–120V / 200–240V, 50/60 Hz", ar: "تيار متردد 100–120 / 200–240 فولت، 50/60 هرتز" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−28 °C to 60 °C · 20–95% RH", ar: "−28 إلى 60 °م · رطوبة 20–95٪" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "1400 × 180 × 1000 mm", ar: "1400 × 180 × 1000 مم" },
  ],
  sbtl8000: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "SUS304 stainless · aluminium top · tempered glass", ar: "فولاذ SUS304 · غطاء ألمنيوم · زجاج مقوّى" },
    { labelEn: "Flap", labelAr: "الجناح", en: "Transparent acrylic (715 × 295 mm)", ar: "أكريليك شفاف (715 × 295 مم)" },
    { labelEn: "Lane width", labelAr: "عرض الممر", en: "660 mm (1000 mm optional)", ar: "660 مم (1000 مم اختياري)" },
    { labelEn: "Mechanism", labelAr: "الآلية", en: "Servo swing · 0.3–0.6 s", ar: "سيرفو متأرجح · 0٫3–0٫6 ث" },
    { labelEn: "Sensors", labelAr: "المستشعرات", en: "12 pairs (standard) / 18 pairs (optional)", ar: "12 زوجاً (قياسي) / 18 زوجاً (اختياري)" },
    { labelEn: "Throughput", labelAr: "الإنتاجية", en: "Up to 35/min (RFID) · 30/min (face/QR)", ar: "حتى 35/دقيقة (RFID) · 30/دقيقة (وجه/QR)" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 100–220V, 50/60 Hz", ar: "تيار متردد 100–220 فولت، 50/60 هرتز" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−20 °C to 70 °C", ar: "−20 إلى 70 °م" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "1613 × 134 × 1017.5 mm", ar: "1613 × 134 × 1017٫5 مم" },
  ],
  fht2400: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "SUS304 stainless (SUS316 optional) · IP54", ar: "فولاذ SUS304 (SUS316 اختياري) · IP54" },
    { labelEn: "Lane width", labelAr: "عرض الممر", en: "580 mm", ar: "580 مم" },
    { labelEn: "Mechanism", labelAr: "الآلية", en: "Semi-automatic rotating, full-height · 1M MCBF", ar: "دوّارة شبه آلية كاملة الارتفاع · ذروة مليون دورة" },
    { labelEn: "Throughput", labelAr: "الإنتاجية", en: "Up to 20/min (RFID) · 15/min (fingerprint)", ar: "حتى 20/دقيقة (RFID) · 15/دقيقة (بصمة)" },
    { labelEn: "Readers", labelAr: "القارئات", en: "RFID, fingerprint · emergency mode", ar: "RFID، بصمة · وضع طوارئ" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 110/220V, 50/60 Hz", ar: "تيار متردد 110/220 فولت، 50/60 هرتز" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−28 °C to 60 °C", ar: "−28 إلى 60 °م" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "2018 × 1324 × 2220 mm · 161.5 kg", ar: "2018 × 1324 × 2220 مم · 161٫5 كجم" },
  ],
  ts1000: [
    { labelEn: "Housing", labelAr: "الهيكل", en: "SUS304 stainless steel (1.2 mm)", ar: "فولاذ مقاوم للصدأ SUS304 (1٫2 مم)" },
    { labelEn: "Arm", labelAr: "الذراع", en: "SUS304, 38 mm dia · up to 40 kg load", ar: "ذراع SUS304، قطر 38 مم · حتى 40 كجم" },
    { labelEn: "Lane width", labelAr: "عرض الممر", en: "550 mm", ar: "550 مم" },
    { labelEn: "Mechanism", labelAr: "الآلية", en: "Rotating · auto drop-arm on emergency", ar: "دوّارة · إسقاط تلقائي للذراع عند الطوارئ" },
    { labelEn: "Throughput", labelAr: "الإنتاجية", en: "Up to 25/min (RFID) · 20/min (fingerprint)", ar: "حتى 25/دقيقة (RFID) · 20/دقيقة (بصمة)" },
    { labelEn: "Communication", labelAr: "الاتصال", en: "RS485 · fire-alarm relay", ar: "RS485 · مرحّل إنذار حريق" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 110/220V, 50/60 Hz · DC 12V", ar: "تيار متردد 110/220 فولت، 50/60 هرتز · تيار مستمر 12 فولت" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−20 °C to 70 °C", ar: "−20 إلى 70 °م" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "780 × 750 × 1000 mm · 20 kg", ar: "780 × 750 × 1000 مم · 20 كجم" },
  ],
  zkd3180: [
    { labelEn: "Detection", labelAr: "الكشف", en: "18 zones · 500 sensitivity levels", ar: "18 منطقة · 500 مستوى حساسية" },
    { labelEn: "Alarm", labelAr: "الإنذار", en: "Synchronous sound & LED", ar: "إنذار صوتي وضوئي LED متزامن" },
    { labelEn: "Frequency", labelAr: "التردد", en: "5.7–9.6 kHz", ar: "5٫7–9٫6 كيلوهرتز" },
    { labelEn: "Display", labelAr: "الشاشة", en: "7\" LCD · in/out counting", ar: "شاشة LCD 7 بوصات · عدّ داخل/خارج" },
    { labelEn: "Communication", labelAr: "الاتصال", en: "TCP/IP · gate linkage · app", ar: "TCP/IP · ربط بالبوابات · تطبيق" },
    { labelEn: "Power", labelAr: "الطاقة", en: "AC 100–240V (DC 12V/3A) · 14W", ar: "تيار متردد 100–240 فولت (تيار مستمر 12 فولت/3 أمبير) · 14 واط" },
    { labelEn: "Operating", labelAr: "بيئة التشغيل", en: "−20 °C to 55 °C · <95% RH", ar: "−20 إلى 55 °م · رطوبة أقل من 95٪" },
    { labelEn: "Lane", labelAr: "الممر", en: "2000 × 710 × 498 mm", ar: "2000 × 710 × 498 مم" },
    { labelEn: "Dimensions", labelAr: "الأبعاد", en: "2226 × 845 × 580 mm · 52 kg", ar: "2226 × 845 × 580 مم · 52 كجم" },
  ],
};

export function hasDetail(id: string): boolean {
  return id in DEVICE_SPECS;
}

export const DETAIL_DEVICE_IDS = Object.keys(DEVICE_SPECS);
