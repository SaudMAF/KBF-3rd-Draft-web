/**
 * Card-printer catalogue data (shared by the printers list page and each
 * printer's detail page). Specs are sourced from evolis.com. Each spec row has a
 * translatable label key (see lib/i18n.ts "spec.*") and a bilingual value.
 */

export type Printer = { id: string; name: string; accent: string };

export const PRINTERS: Printer[] = [
  { id: "agilia", name: "Evolis Agilia", accent: "#F39200" },
  { id: "primacy2", name: "Evolis Primacy 2", accent: "#0d253d" },
  { id: "zenius", name: "Evolis Zenius 2", accent: "#1c3a5e" },
  { id: "badgy200", name: "Evolis Badgy", accent: "#F39200" },
  { id: "kcprime", name: "Evolis KC Prime", accent: "#0d253d" },
  { id: "quantum2", name: "Evolis Quantum 2", accent: "#F39200" },
];

export function getPrinter(id: string): Printer | undefined {
  return PRINTERS.find((p) => p.id === id);
}

export const EVOLIS_HOME = "https://www.evolis.com/";

export const EVOLIS_URLS: Record<string, string> = {
  agilia: "https://www.evolis.com/solutions/card-printers/agilia-card-printer/",
  primacy2: "https://www.evolis.com/solutions/card-printers/primacy2-card-printer/",
  zenius: "https://www.evolis.com/solutions/card-printers/zenius2-card-printer/",
  badgy200: "https://www.evolis.com/solutions/card-printers/badgy200-card-printer/",
  kcprime: "https://www.evolis.com/solutions/card-printers/kc-essential-kc-prime-kc-max-kiosk-card-printers/",
  quantum2: "https://www.evolis.com/solutions/card-printers/quantum-card-printer/",
};

export const PRINTER_PHOTOS: Record<string, string[]> = {
  agilia: ["/assets/printers/agilia-1.jpg", "/assets/printers/agilia-2.jpg", "/assets/printers/agilia-3.jpg"],
  primacy2: ["/assets/printers/primacy2-1.jpg", "/assets/printers/primacy2-2.jpg", "/assets/printers/primacy2-3.jpg"],
  zenius: ["/assets/printers/zenius-1.jpg", "/assets/printers/zenius-2.jpg", "/assets/printers/zenius-3.jpg"],
  badgy200: ["/assets/printers/badgy200-1.jpg", "/assets/printers/badgy200-2.jpg"],
  kcprime: ["/assets/printers/kcprime-1.jpg"],
  quantum2: ["/assets/printers/quantum2-1.jpg", "/assets/printers/quantum2-2.jpg", "/assets/printers/quantum2-3.jpg"],
};

export type Localized = { en: string; ar: string };

/** Fuller marketing overview + key highlights shown above the spec table. */
export const PRINTER_OVERVIEW: Record<string, { overview: Localized; highlights: Localized[] }> = {
  agilia: {
    overview: {
      en: "The Agilia is Evolis's flagship retransfer printer, delivering the highest print quality in the range — photographic detail printed truly over the edge of the card. It handles virtually any card material, including uneven surfaces and contactless chip cards, making it the right choice for premium national IDs and high-security government and corporate credentials.",
      ar: "الـAgilia هي الطابعة الرائدة من Evolis بتقنية الريتّرانسفر، وتوفّر أعلى جودة طباعة في التشكيلة — تفاصيل بدقة فوتوغرافية تُطبع حتى حافة البطاقة فعلياً. تتعامل مع مختلف أنواع البطاقات بما فيها الأسطح غير المستوية والبطاقات اللاتماسية، ما يجعلها الخيار الأمثل لبطاقات الهوية الوطنية والاعتمادات الحكومية والمؤسسية عالية الأمان.",
    },
    highlights: [
      { en: "Retransfer 600 dpi — photo-quality, true over-the-edge printing", ar: "ريتّرانسفر ٦٠٠ نقطة/بوصة — جودة صورة وطباعة حتى الحافة فعلياً" },
      { en: "Prints on PVC, PET, ABS, polycarbonate and contactless cards", ar: "تطبع على PVC وPET وABS والبولي كربونات والبطاقات اللاتماسية" },
      { en: "High-capacity 200-card feeder for continuous batch runs", ar: "وحدة تغذية سعة ٢٠٠ بطاقة للطباعة المتواصلة بالدفعات" },
      { en: "3-year warranty with lifetime printhead coverage", ar: "ضمان ٣ سنوات مع تغطية مدى الحياة لرأس الطباعة" },
    ],
  },
  primacy2: {
    overview: {
      en: "The Primacy 2 is the versatile workhorse of the Evolis range — fast single- or dual-sided printing with a wide choice of encoders and field-upgradable options. Its modular design suits almost any ID, access, or payment card program, from a single desk to a busy issuance office.",
      ar: "الـPrimacy 2 هي الطابعة الأكثر تنوّعاً في تشكيلة Evolis — طباعة سريعة على وجه واحد أو وجهين مع خيارات واسعة من وحدات الترميز قابلة للترقية لاحقاً. تصميمها المعياري يناسب أي برنامج بطاقات هوية أو وصول أو دفع، من مكتب واحد إلى قسم إصدار مزدحم.",
    },
    highlights: [
      { en: "Up to 280 cards/hour, single- or dual-sided", ar: "حتى ٢٨٠ بطاقة في الساعة، وجه واحد أو وجهين" },
      { en: "Wide range of magnetic and smart-card encoders", ar: "تشكيلة واسعة من مرمّزات الشريط المغناطيسي والبطاقات الذكية" },
      { en: "Optional Wi-Fi, lamination module and Kineclipse® security", ar: "خيارات واي فاي ووحدة تغليف وحماية البيانات Kineclipse®" },
      { en: "Up to 300 × 1200 dpi monochrome resolution", ar: "دقة تصل إلى ٣٠٠ × ١٢٠٠ نقطة/بوصة (أحادي اللون)" },
    ],
  },
  zenius: {
    overview: {
      en: "The Zenius 2 is a compact, eco-designed desktop printer for single-sided cards — ideal for organisations issuing badges in small to medium volumes. It is quiet, simple to operate, and quick to set up, while still offering professional encoding options on the Expert version.",
      ar: "الـZenius 2 طابعة مكتبية مدمجة وصديقة للبيئة للطباعة على وجه واحد — مثالية للجهات التي تُصدر البطاقات بكميات صغيرة إلى متوسطة. هادئة وسهلة التشغيل وسريعة الإعداد، مع خيارات ترميز احترافية في نسخة Expert.",
    },
    highlights: [
      { en: "Compact, quiet desktop design", ar: "تصميم مكتبي مدمج وهادئ" },
      { en: "Up to 700 mono / 180 color cards per hour", ar: "حتى ٧٠٠ بطاقة أحادية / ١٨٠ ملوّنة في الساعة" },
      { en: "Classic (USB) or Expert (USB + Ethernet + encoders)", ar: "نسخة Classic (USB) أو Expert (USB + إيثرنت + ترميز)" },
      { en: "Energy-efficient, eco-friendly build", ar: "تصميم موفّر للطاقة وصديق للبيئة" },
    ],
  },
  badgy200: {
    overview: {
      en: "Badgy is an all-in-one badge solution for small businesses, schools, and clubs — everything needed to design and print professional plastic cards in-house, straight out of the box. It is compact enough for any desk and requires no specialist skills to operate.",
      ar: "الـBadgy حل متكامل لإصدار البطاقات للشركات الصغيرة والمدارس والأندية — كل ما تحتاجه لتصميم وطباعة بطاقات بلاستيكية احترافية داخلياً، جاهز من العلبة. مدمج بما يكفي لأي مكتب ولا يتطلب مهارات متخصصة لتشغيله.",
    },
    highlights: [
      { en: "Complete kit: printer, software, ribbon and 100 cards", ar: "حزمة كاملة: طابعة وبرنامج وشريط و١٠٠ بطاقة" },
      { en: "Single- or dual-sided color printing", ar: "طباعة ملوّنة على وجه واحد أو وجهين" },
      { en: "Smaller than A4, only 1.7 kg", ar: "أصغر من ورقة A4 ولا يتجاوز وزنه ١٫٧ كجم" },
      { en: "Free Evolis Badge Studio® design software", ar: "برنامج التصميم المجاني Evolis Badge Studio®" },
    ],
  },
  kcprime: {
    overview: {
      en: "The KC Prime is a kiosk-grade card printer module engineered for unattended, self-service issuance — built into ATMs, bank kiosks, and government terminals to deliver cards on the spot. It is robust, modular, and designed to keep running around the clock.",
      ar: "الـKC Prime وحدة طباعة بطاقات بمواصفات الأكشاك مصمّمة للإصدار الذاتي دون تدخل بشري — تُدمج في أجهزة الصراف والأكشاك البنكية والحكومية لتسليم البطاقات فوراً. متينة ومعيارية ومصمّمة للعمل على مدار الساعة.",
    },
    highlights: [
      { en: "Designed for 24/7 unattended kiosk integration", ar: "مصمّمة للدمج في الأكشاك والعمل المتواصل دون إشراف" },
      { en: "200-card feeder for high self-service throughput", ar: "وحدة تغذية ٢٠٠ بطاقة لإنتاجية ذاتية عالية" },
      { en: "Single- or dual-sided with modular encoding", ar: "وجه واحد أو وجهين مع ترميز معياري" },
      { en: "Free Evolis Premium SDK for integration", ar: "حزمة تطوير Evolis Premium SDK مجاناً للدمج" },
    ],
  },
  quantum2: {
    overview: {
      en: "The Quantum 2 is a high-volume central-issuance printer built for large card programs — interchangeable 500-card hoppers and batch printing make it ideal for issuing thousands of cards reliably from a central location, such as a bank's card-production centre or a national ID program.",
      ar: "الـQuantum 2 طابعة إصدار مركزي عالية الإنتاجية مبنية لبرامج البطاقات الكبيرة — حاويات قابلة للتبديل سعة ٥٠٠ بطاقة وطباعة بالدفعات تجعلها مثالية لإصدار آلاف البطاقات باعتمادية من موقع مركزي، مثل مركز إنتاج البطاقات في بنك أو برنامج هوية وطني.",
    },
    highlights: [
      { en: "Interchangeable input/output hoppers, 500 cards each", ar: "حاويات إدخال/إخراج قابلة للتبديل، ٥٠٠ بطاقة لكلٍّ" },
      { en: "Built for high-volume, centralised batch issuance", ar: "مبنية للإصدار المركزي بالدفعات وبكميات كبيرة" },
      { en: "Removable, field-upgradable encoding module", ar: "وحدة ترميز قابلة للإزالة والترقية" },
      { en: "Single- or dual-sided printing", ar: "طباعة على وجه واحد أو وجهين" },
    ],
  },
};

export type SpecRow = { labelKey: string; en: string; ar: string };

export const PRINTER_SPECS: Record<string, SpecRow[]> = {
  agilia: [
    { labelKey: "spec.method", en: "Retransfer — dye-sublimation + resin thermal transfer", ar: "ريتّرانسفر — تصعيد صبغي + نقل حراري راتنجي" },
    { labelKey: "spec.resolution", en: "600 × 600 dpi, over-the-edge", ar: "٦٠٠ × ٦٠٠ نقطة/بوصة، طباعة حتى الحافة" },
    { labelKey: "spec.modes", en: "Single- or dual-sided", ar: "وجه واحد أو وجهين" },
    { labelKey: "spec.speed", en: "Up to 150 cards/hr (single) · 100 cards/hr (dual)", ar: "حتى ١٥٠ بطاقة/الساعة (وجه) · ١٠٠ (وجهين)" },
    { labelKey: "spec.capacity", en: "Feeder 200 · output 100 · reject 10", ar: "تغذية ٢٠٠ · مخرج ١٠٠ · رفض ١٠" },
    { labelKey: "spec.thickness", en: "30–50 mil — PVC, PET, ABS, polycarbonate", ar: "٣٠–٥٠ مل — PVC، PET، ABS، بولي كربونات" },
    { labelKey: "spec.connectivity", en: "USB, Ethernet", ar: "USB، إيثرنت" },
    { labelKey: "spec.encoding", en: "Magnetic (HiCo/LoCo), contact & contactless smart card", ar: "مغناطيسي (HiCo/LoCo)، بطاقة ذكية تماسية ولاتماسية" },
    { labelKey: "spec.software", en: "ID-ALL Starter Edition", ar: "ID-ALL النسخة الأساسية" },
    { labelKey: "spec.warranty", en: "3 years — printhead: lifetime", ar: "٣ سنوات — رأس الطباعة: مدى الحياة" },
    { labelKey: "spec.dimensions", en: "Compact, under 10 kg · LCD touchscreen", ar: "مدمجة، أقل من ١٠ كجم · شاشة لمس LCD" },
  ],
  primacy2: [
    { labelKey: "spec.method", en: "Direct-to-card dye-sublimation / resin thermal transfer / rewrite", ar: "طباعة مباشرة بالتصعيد الصبغي / نقل حراري راتنجي / قابلة لإعادة الكتابة" },
    { labelKey: "spec.resolution", en: "Up to 300 × 1200 dpi, edge-to-edge", ar: "حتى ٣٠٠ × ١٢٠٠ نقطة/بوصة، حتى الحواف" },
    { labelKey: "spec.modes", en: "Single- or dual-sided", ar: "وجه واحد أو وجهين" },
    { labelKey: "spec.speed", en: "Up to 280 cards/hr (single) · 170 cards/hr (dual)", ar: "حتى ٢٨٠ بطاقة/الساعة (وجه) · ١٧٠ (وجهين)" },
    { labelKey: "spec.capacity", en: "100 cards (200 optional)", ar: "١٠٠ بطاقة (٢٠٠ اختياري)" },
    { labelKey: "spec.connectivity", en: "USB, Ethernet, Wi-Fi (optional)", ar: "USB، إيثرنت، واي فاي (اختياري)" },
    { labelKey: "spec.encoding", en: "Magnetic, contact & contactless smart card", ar: "مغناطيسي، بطاقة ذكية تماسية ولاتماسية" },
    { labelKey: "spec.software", en: "ID-ALL Starter Edition", ar: "ID-ALL النسخة الأساسية" },
    { labelKey: "spec.options", en: "Lamination module, scanner, Kineclipse® security, LCD touchscreen", ar: "وحدة تغليف، ماسح ضوئي، حماية Kineclipse®، شاشة لمس" },
    { labelKey: "spec.warranty", en: "3 years", ar: "٣ سنوات" },
  ],
  zenius: [
    { labelKey: "spec.method", en: "Direct-to-card dye-sublimation / resin thermal transfer / rewrite", ar: "طباعة مباشرة بالتصعيد الصبغي / نقل حراري راتنجي / قابلة لإعادة الكتابة" },
    { labelKey: "spec.resolution", en: "Up to 300 × 1200 dpi, edge-to-edge", ar: "حتى ٣٠٠ × ١٢٠٠ نقطة/بوصة، حتى الحواف" },
    { labelKey: "spec.modes", en: "Single-sided", ar: "وجه واحد" },
    { labelKey: "spec.speed", en: "Up to 700 cards/hr (mono) · 180 cards/hr (color)", ar: "حتى ٧٠٠ بطاقة/الساعة (أحادي) · ١٨٠ (ملوّن)" },
    { labelKey: "spec.capacity", en: "Feeder 50 · output 25 (front) / 50 (rear)", ar: "تغذية ٥٠ · مخرج ٢٥ (أمامي) / ٥٠ (خلفي)" },
    { labelKey: "spec.connectivity", en: "USB (Classic) · USB + Ethernet (Expert)", ar: "USB (كلاسيك) · USB + إيثرنت (إكسبرت)" },
    { labelKey: "spec.encoding", en: "Magnetic, contact & contactless smart card (Expert)", ar: "مغناطيسي، بطاقة ذكية تماسية ولاتماسية (إكسبرت)" },
    { labelKey: "spec.software", en: "ID-ALL (by cardPresso) Starter Edition", ar: "ID-ALL (من cardPresso) النسخة الأساسية" },
    { labelKey: "spec.warranty", en: "3 years", ar: "٣ سنوات" },
  ],
  badgy200: [
    { labelKey: "spec.method", en: "Direct-to-card dye-sublimation / resin thermal transfer", ar: "طباعة مباشرة بالتصعيد الصبغي / نقل حراري راتنجي" },
    { labelKey: "spec.resolution", en: "260 × 300 dpi, edge-to-edge", ar: "٢٦٠ × ٣٠٠ نقطة/بوصة، حتى الحواف" },
    { labelKey: "spec.modes", en: "Single- or dual-sided", ar: "وجه واحد أو وجهين" },
    { labelKey: "spec.speed", en: "Color ~95 cards/hr · mono ~325 cards/hr", ar: "ملوّن ~٩٥ بطاقة/الساعة · أحادي ~٣٢٥" },
    { labelKey: "spec.capacity", en: "25–40 cards", ar: "٢٥–٤٠ بطاقة" },
    { labelKey: "spec.thickness", en: "0.50–0.76 mm (20–30 mil)", ar: "٠٫٥٠–٠٫٧٦ مم (٢٠–٣٠ مل)" },
    { labelKey: "spec.connectivity", en: "USB 2.0 — cable supplied", ar: "USB 2.0 — الكابل مرفق" },
    { labelKey: "spec.software", en: "Evolis Badge Studio®", ar: "Evolis Badge Studio®" },
    { labelKey: "spec.bundle", en: "Includes 100-print ribbon + 100 blank PVC cards", ar: "يشمل شريط ١٠٠ طباعة + ١٠٠ بطاقة PVC فارغة" },
    { labelKey: "spec.warranty", en: "2 years — printer & printhead", ar: "سنتان — الطابعة ورأس الطباعة" },
    { labelKey: "spec.dimensions", en: "Smaller than A4 · 1.7 kg", ar: "أصغر من A4 · ١٫٧ كجم" },
  ],
  kcprime: [
    { labelKey: "spec.method", en: "Color dye-sublimation, monochrome thermal transfer", ar: "تصعيد صبغي ملوّن، نقل حراري أحادي اللون" },
    { labelKey: "spec.resolution", en: "300 × 300 dpi (up to 300 × 1200 mono)", ar: "٣٠٠ × ٣٠٠ نقطة/بوصة (حتى ٣٠٠ × ١٢٠٠ أحادي)" },
    { labelKey: "spec.modes", en: "Single- or dual-sided, edge-to-edge", ar: "وجه واحد أو وجهين، حتى الحواف" },
    { labelKey: "spec.speed", en: "Single-side color ~20.5 s · dual-side ~28 s", ar: "وجه ملوّن ~٢٠٫٥ ث · وجهين ~٢٨ ث" },
    { labelKey: "spec.capacity", en: "200-card feeder · 30-card output", ar: "تغذية ٢٠٠ بطاقة · مخرج ٣٠ بطاقة" },
    { labelKey: "spec.connectivity", en: "USB, Ethernet", ar: "USB، إيثرنت" },
    { labelKey: "spec.encoding", en: "Magnetic, contact & contactless smart card (modular)", ar: "مغناطيسي، بطاقة ذكية تماسية ولاتماسية (وحدات قابلة للتركيب)" },
    { labelKey: "spec.software", en: "Evolis Premium SDK (free)", ar: "Evolis Premium SDK (مجاني)" },
    { labelKey: "spec.note", en: "Engineered for kiosk integration", ar: "مصمّمة للدمج داخل الأكشاك" },
    { labelKey: "spec.warranty", en: "2 years", ar: "سنتان" },
  ],
  quantum2: [
    { labelKey: "spec.method", en: "Direct-to-card dye-sublimation / resin thermal transfer", ar: "طباعة مباشرة بالتصعيد الصبغي / نقل حراري راتنجي" },
    { labelKey: "spec.resolution", en: "300 dpi, edge-to-edge", ar: "٣٠٠ نقطة/بوصة، حتى الحواف" },
    { labelKey: "spec.modes", en: "Single- or dual-sided", ar: "وجه واحد أو وجهين" },
    { labelKey: "spec.speed", en: "Up to 144 cards/hr (single) · 115 cards/hr (dual)", ar: "حتى ١٤٤ بطاقة/الساعة (وجه) · ١١٥ (وجهين)" },
    { labelKey: "spec.capacity", en: "Interchangeable hoppers — 500 cards each", ar: "حاويات قابلة للتبديل — ٥٠٠ بطاقة لكلٍّ" },
    { labelKey: "spec.thickness", en: "Standard PVC, 30 mil (0.76 mm)", ar: "PVC قياسي، ٣٠ مل (٠٫٧٦ مم)" },
    { labelKey: "spec.connectivity", en: "USB, Ethernet", ar: "USB، إيثرنت" },
    { labelKey: "spec.encoding", en: "Removable module — magnetic, contact & contactless", ar: "وحدة قابلة للإزالة — مغناطيسي، تماسي ولاتماسي" },
    { labelKey: "spec.software", en: "ID-ALL Starter Edition", ar: "ID-ALL النسخة الأساسية" },
    { labelKey: "spec.note", en: "Built for high-volume batch printing", ar: "مصمّمة لطباعة الدفعات بكميات كبيرة" },
    { labelKey: "spec.warranty", en: "1 year", ar: "سنة واحدة" },
  ],
};
