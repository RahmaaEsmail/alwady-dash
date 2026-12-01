/* Default SEO texts the website uses when a field here is left empty.
   Mirror of SEO_PAGES in the website repo (alwady/lib/seo.js): keep both in sync when a default changes. */

export const SITE_URL = "https://alwady.vercel.app";
export const SITE_NAME = "شركة الوادي";

export const SEO_LIMITS = { title: 60, description: 160 } as const;

export interface SeoPageDefaults {
  name: string;
  path: string;
  title: string;
  description: string;
  keywords: string;
}

export const SEO_PAGE_KEYS = ["home", "about", "services", "projects", "blog", "faq", "contact", "privacy", "terms"] as const;
export type SeoPageKey = (typeof SEO_PAGE_KEYS)[number];

export const SEO_DEFAULTS: Record<SeoPageKey, SeoPageDefaults> = {
  home: {
    name: "الرئيسية",
    path: "/",
    title: "شركة الوادي | حفر آبار المياه ومحطات الطاقة الشمسية في مصر",
    description: "شركة الوادي لحفر آبار المياه العميقة (300–1200م) وتصميم وتنفيذ محطات الطاقة الشمسية (50–500 ك.و) في مصر. شركة مساهمة مصرية معتمدة ISO 9001:2015، مقرها طنطا.",
    keywords: "حفر آبار، حفر آبار مياه، حفر آبار ارتوازية، حفر آبار عميقة، شركة حفر آبار، حفر آبار في طنطا، محطات طاقة شمسية، طاقة شمسية في مصر، تركيب ألواح طاقة شمسية، طلمبات طاقة شمسية، ري بالطاقة الشمسية، خدمات قطاع البترول",
  },
  about: {
    name: "من نحن",
    path: "/about",
    title: "من نحن | شركة الوادي لحفر الآبار والطاقة الشمسية",
    description: "تعرّف على شركة الوادي: شركة مساهمة مصرية تأسست عام 2020، معتمدة ISO 9001:2015، متخصصة في حفر آبار المياه العميقة ومحطات الطاقة الشمسية والدعم اللوجستي لقطاع البترول.",
    keywords: "شركة حفر آبار معتمدة، شركة طاقة شمسية في مصر، ISO 9001:2015، شركة مساهمة مصرية، رؤية ورسالة شركة الوادي",
  },
  services: {
    name: "الخدمات",
    path: "/services",
    title: "خدماتنا | حفر آبار المياه والطاقة الشمسية — شركة الوادي",
    description: "خدمات شركة الوادي: حفر آبار المياه العميقة حتى 1200م، تصميم وتركيب محطات الطاقة الشمسية 50–500 ك.و، تشغيل مضخات الآبار بالطاقة الشمسية، والدعم الفني لقطاع البترول.",
    keywords: "خدمات حفر آبار، حفر بئر مياه، تركيب محطة طاقة شمسية، مضخات آبار بالطاقة الشمسية، صيانة آبار، صيانة محطات طاقة شمسية، استشارات طاقة شمسية",
  },
  projects: {
    name: "المشاريع",
    path: "/projects",
    title: "مشاريعنا | محطات طاقة شمسية وآبار منفذة — شركة الوادي",
    description: "سابقة أعمال شركة الوادي: محطات طاقة شمسية منفذة في الفرافرة وقرية أبو هريرة والصالحية الجديدة، ومشروعات حفر آبار مياه عميقة بأعماق تصل إلى 700م.",
    keywords: "مشاريع طاقة شمسية، محطة طاقة شمسية الفرافرة، سابقة أعمال حفر آبار، محطات ري بالطاقة الشمسية، آبار مياه عميقة",
  },
  blog: {
    name: "المدونة",
    path: "/blog",
    title: "المدونة | نصائح حفر الآبار والطاقة الشمسية — شركة الوادي",
    description: "مقالات ونصائح من شركة الوادي عن حفر آبار المياه، اختيار منظومة الطاقة الشمسية المناسبة، تشغيل الطلمبات بالطاقة الشمسية، وآخر أخبار مشروعاتنا.",
    keywords: "نصائح الطاقة الشمسية، اختيار منظومة طاقة شمسية، صيانة الآبار، توفير تكاليف الري، أخبار الطاقة الشمسية",
  },
  faq: {
    name: "الأسئلة الشائعة",
    path: "/faq",
    title: "الأسئلة الشائعة | حفر الآبار والطاقة الشمسية — شركة الوادي",
    description: "إجابات عن أكثر الأسئلة شيوعاً حول أعماق حفر الآبار، قدرات محطات الطاقة الشمسية، المكونات المستخدمة، الصيانة وخدمة ما بعد البيع، وشهادات اعتماد شركة الوادي.",
    keywords: "أسئلة حفر الآبار، تكلفة حفر بئر، عمق البئر، مكونات محطة الطاقة الشمسية، ضمان الطاقة الشمسية",
  },
  contact: {
    name: "اتصل بنا",
    path: "/contact",
    title: "اتصل بنا | اطلب عرض سعر — شركة الوادي",
    description: "تواصل مع شركة الوادي في طنطا لطلب معاينة وعرض سعر لحفر بئر مياه أو تركيب محطة طاقة شمسية. المبيعات: 0110 126 8910 — خدمة العملاء: 0110 126 8904.",
    keywords: "عرض سعر حفر بئر، عرض سعر طاقة شمسية، رقم شركة الوادي، شركة حفر آبار طنطا، معاينة موقع",
  },
  privacy: {
    name: "سياسة الخصوصية",
    path: "/privacy-policy",
    title: "سياسة الخصوصية — شركة الوادي",
    description: "كيف تجمع شركة الوادي بيانات التواصل التي ترسلها عبر نماذج الموقع، وكيف تستخدمها وتحميها، وحقوقك في تعديلها أو حذفها.",
    keywords: "سياسة الخصوصية، حماية البيانات",
  },
  terms: {
    name: "الشروط والأحكام",
    path: "/terms",
    title: "الشروط والأحكام — شركة الوادي",
    description: "شروط استخدام موقع شركة الوادي: طبيعة المعلومات المنشورة، عروض الأسعار، حقوق الملكية، وحدود المسؤولية.",
    keywords: "الشروط والأحكام، شروط الاستخدام",
  },
};

/** settings keys of a page's SEO fields (same rule as the website): home keeps meta_*, the others seo_<page>_* */
export function seoKeys(key: SeoPageKey) {
  return key === "home"
    ? { title: "meta_title", description: "meta_description", keywords: "meta_keywords" }
    : { title: `seo_${key}_title`, description: `seo_${key}_description`, keywords: `seo_${key}_keywords` };
}

/** share image setting key (1200x630) */
export const OG_IMAGE_KEY = "og_image";

/** every settings key managed by the SEO page */
export const ALL_SEO_KEYS: string[] = [OG_IMAGE_KEY, ...SEO_PAGE_KEYS.flatMap((k) => Object.values(seoKeys(k)))];
