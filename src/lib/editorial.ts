/*
 * Editorial metadata for AppKitX guides and information pages.
 *
 * M10.15.1 makes the editorial and information surface bilingual. English is
 * the source locale and Spanish is the existing provisional locale; every
 * guide slug, information page, hreflang alternate, sitemap pair, and language
 * switcher entry derives from this module and src/i18n/routing.ts.
 *
 * This module is deliberately free of Astro imports so unit tests can cover
 * the pure helpers (dates, reading time, related-guide selection) directly.
 */

import { defaultLocale, locales, type LocaleCode } from "../i18n/config";

/** Approved organizational byline for both English and Spanish content. */
export const EDITORIAL_NAME = "AppKitX Editorial";

/** Canonical English path for the guide index (no trailing slash). */
export const GUIDES_PATH = "/guides";

/** Canonical English path for the affiliate disclosure page. */
export const AFFILIATE_DISCLOSURE_PATH = "/affiliate-disclosure";

/**
 * Verified public contact address, approved by the owner for general
 * enquiries and support. Never replace this with an unverified address.
 */
export const CONTACT_EMAIL = "appkitx@gmail.com";

/** Date shown on the legal pages; update when their wording changes. */
export const LEGAL_LAST_UPDATED = "2026-12-17";

/** Date shown on the privacy policy after factual or wording updates. */
export const PRIVACY_LAST_UPDATED = "2026-12-17";

/** Date shown on company pages. */
export const COMPANY_LAST_UPDATED = "2026-11-01";

/** Governing jurisdiction stated on the legal pages (owner decision). */
export const GOVERNING_JURISDICTION = "India";

/** Courts named in the terms' jurisdiction clause (owner decision). */
export const GOVERNING_COURTS = "Lucknow, Uttar Pradesh, India";

/**
 * Guide categories. The enum key is stable across locales; the visible label
 * is localized through GUIDE_CATEGORY_LABELS.
 */
export const GUIDE_CATEGORIES = [
  "Choosing components",
  "Compatibility",
  "Building & upgrades",
  "Buying advice",
] as const;

export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export const GUIDE_CATEGORY_LABELS: Record<
  LocaleCode,
  Record<GuideCategory, string>
> = {
  en: {
    "Choosing components": "Choosing components",
    Compatibility: "Compatibility",
    "Building & upgrades": "Building & upgrades",
    "Buying advice": "Buying advice",
  },
  es: {
    "Choosing components": "Elegir componentes",
    Compatibility: "Compatibilidad",
    "Building & upgrades": "Montaje y actualizaciones",
    "Buying advice": "Consejos de compra",
  },
  fr: {
    "Choosing components": "Choisir les composants",
    Compatibility: "Compatibilité",
    "Building & upgrades": "Montage et mises à niveau",
    "Buying advice": "Conseils d'achat",
  },
  zh: {
    "Choosing components": "选择组件",
    Compatibility: "兼容性",
    "Building & upgrades": "装机与升级",
    "Buying advice": "购买建议",
  },
  hi: {
    "Choosing components": "कंपोनेंट चुनना",
    Compatibility: "संगतता",
    "Building & upgrades": "बिल्ड और अपग्रेड",
    "Buying advice": "खरीद सलाह",
  },
  ar: {
    "Choosing components": "اختيار المكوّنات",
    Compatibility: "التوافق",
    "Building & upgrades": "البناء والترقيات",
    "Buying advice": "نصائح الشراء",
  },
  ur: {
    "Choosing components": "اجزاء کا انتخاب",
    Compatibility: "مطابقت",
    "Building & upgrades": "بلڈنگ اور اَپ گریڈز",
    "Buying advice": "خریداری کے مشورے",
  },
};

/**
 * Stable guide slugs shared by both locales. The English and Spanish
 * Markdown files must pair on these slugs; tests enforce the pairing.
 */
export const GUIDE_SLUGS = [
  "how-to-choose-a-cpu",
  "gpu-buying-guide",
  "how-to-choose-a-compatible-motherboard",
  "ddr4-vs-ddr5",
  "how-much-ram-for-gaming",
  "ssd-buying-guide",
  "how-to-choose-the-right-power-supply",
  "pc-cooling-explained",
  "how-to-check-pc-component-compatibility",
  "a-practical-guide-to-building-your-first-desktop-pc",
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export interface GuideCopy {
  breadcrumbGuides: string;
  bylinePrefix: string;
  publishedLabel: string;
  updatedLabel: string;
  readingTimeSuffix: string;
  inThisGuide: string;
  references: string;
  referencesIntro: string;
  relatedGuides: string;
  allGuides: string;
  readGuide: string;
  guideIndexTitle: string;
  guideIndexDescription: string;
  guideIndexMetaDescription: string;
  guideCountSuffix: string;
  latestUpdateLabel: string;
  articleFallbackSuffix: string;
  authorNote: string;
  editorialPrinciplesLink: string;
  aboutAuthor: string;
}

export const GUIDE_COPY: Record<LocaleCode, GuideCopy> = {
  en: {
    breadcrumbGuides: "Guides",
    bylinePrefix: "By",
    publishedLabel: "Published",
    updatedLabel: "Updated",
    readingTimeSuffix: "min read",
    inThisGuide: "In this guide",
    references: "References",
    referencesIntro:
      "These sources document standards, platform requirements, or manufacturer specifications referenced in this guide. They are starting points, not endorsements; check the exact product documentation before buying.",
    relatedGuides: "Related guides",
    allGuides: "All guides",
    readGuide: "Read guide",
    guideIndexTitle: "PC hardware guides",
    guideIndexDescription:
      "Practical, source-checked guides to choosing PC components, checking compatibility, and building or upgrading a desktop. Written for a global audience, with the reasoning and trade-offs explained.",
    guideIndexMetaDescription:
      "Practical PC hardware guides: choosing a CPU, GPU, motherboard, memory, storage, power supply, and cooling, checking compatibility, and building your first desktop.",
    guideCountSuffix: "guides",
    latestUpdateLabel: "Latest update",
    articleFallbackSuffix: "AppKitX Guides",
    authorNote:
      "AppKitX Editorial writes practical guidance from manufacturer documentation, published standards, and established building practice. It does not claim hands-on testing, benchmark results, or product ownership.",
    editorialPrinciplesLink: "Read the editorial principles",
    aboutAuthor: "About the author",
  },
  es: {
    breadcrumbGuides: "Guías",
    bylinePrefix: "Por",
    publishedLabel: "Publicado",
    updatedLabel: "Actualizado",
    readingTimeSuffix: "min de lectura",
    inThisGuide: "En esta guía",
    references: "Referencias",
    referencesIntro:
      "Estas fuentes documentan estándares, requisitos de plataforma o especificaciones del fabricante citadas en esta guía. Son puntos de partida, no endorsos; consulta la documentación exacta del producto antes de comprar.",
    relatedGuides: "Guías relacionadas",
    allGuides: "Todas las guías",
    readGuide: "Leer guía",
    guideIndexTitle: "Guías de hardware para PC",
    guideIndexDescription:
      "Guías prácticas y documentadas para elegir componentes, comprobar la compatibilidad y montar o actualizar un PC de sobremesa. Escritas para un público global, con el razonamiento y las contrapartidas explicadas.",
    guideIndexMetaDescription:
      "Guías prácticas de hardware: elegir CPU, GPU, placa base, memoria, almacenamiento, fuente de alimentación y refrigeración, comprobar la compatibilidad y montar tu primer PC.",
    guideCountSuffix: "guías",
    latestUpdateLabel: "Última actualización",
    articleFallbackSuffix: "Guías de AppKitX",
    authorNote:
      "AppKitX Editorial escribe guías prácticas a partir de documentación de fabricantes, estándares publicados y prácticas de montaje establecidas. No afirma haber realizado pruebas físicas, benchmarks ni haber poseído los productos.",
    editorialPrinciplesLink: "Leer los principios editoriales",
    aboutAuthor: "Sobre la autoría",
  },
  fr: {
    breadcrumbGuides: "Guides",
    bylinePrefix: "Par",
    publishedLabel: "Publié",
    updatedLabel: "Mis à jour",
    readingTimeSuffix: "min de lecture",
    inThisGuide: "Dans ce guide",
    references: "Références",
    referencesIntro:
      "Ces sources documentent les normes, les exigences de plateforme ou les spécifications des fabricants citées dans ce guide. Ce sont des points de départ, pas des recommandations ; consultez la documentation exacte du produit avant d'acheter.",
    relatedGuides: "Guides associés",
    allGuides: "Tous les guides",
    readGuide: "Lire le guide",
    guideIndexTitle: "Guides de matériel PC",
    guideIndexDescription:
      "Guides pratiques et vérifiés à partir de sources pour choisir des composants, vérifier la compatibilité et monter ou moderniser un ordinateur de bureau. Rédigés pour un public mondial, avec les raisons et les compromis expliqués.",
    guideIndexMetaDescription:
      "Guides pratiques de matériel PC : choisir un processeur, une carte graphique, une carte mère, la mémoire, le stockage, l'alimentation et le refroidissement, vérifier la compatibilité et monter votre premier ordinateur de bureau.",
    guideCountSuffix: "guides",
    latestUpdateLabel: "Dernière mise à jour",
    articleFallbackSuffix: "Guides AppKitX",
    authorNote:
      "AppKitX Editorial rédige des conseils pratiques à partir de la documentation des fabricants, des normes publiées et des pratiques de montage établies. Il ne prétend pas avoir testé physiquement, mesuré les performances ni possédé les produits.",
    editorialPrinciplesLink: "Lire les principes éditoriaux",
    aboutAuthor: "À propos de l'auteur",
  },
  zh: {
    breadcrumbGuides: "指南",
    bylinePrefix: "作者",
    publishedLabel: "发布",
    updatedLabel: "更新",
    readingTimeSuffix: "分钟阅读",
    inThisGuide: "本指南内容",
    references: "参考资料",
    referencesIntro:
      "这些来源记录了本指南引用的标准、平台要求或制造商规格。它们只是起点，并非背书；购买前请查阅具体产品文档。",
    relatedGuides: "相关指南",
    allGuides: "全部指南",
    readGuide: "阅读指南",
    guideIndexTitle: "PC 硬件指南",
    guideIndexDescription:
      "以资料为依据的实用指南，介绍如何选择 PC 组件、检查兼容性以及组装或升级台式电脑。面向全球读者，并解释其中的理由与取舍。",
    guideIndexMetaDescription:
      "实用 PC 硬件指南：选择处理器、显卡、主板、内存、存储、电源和散热，检查兼容性并组装你的第一台台式电脑。",
    guideCountSuffix: "篇指南",
    latestUpdateLabel: "最近更新",
    articleFallbackSuffix: "AppKitX 指南",
    authorNote:
      "AppKitX Editorial 根据制造商文档、公开标准和常见装机实践编写实用指南。我们不声称进行过实物测试、跑分或拥有相关产品。",
    editorialPrinciplesLink: "阅读编辑原则",
    aboutAuthor: "关于作者",
  },
  hi: {
    breadcrumbGuides: "गाइड",
    bylinePrefix: "लेखक",
    publishedLabel: "प्रकाशित",
    updatedLabel: "अद्यतन",
    readingTimeSuffix: "मिनट पठन",
    inThisGuide: "इस गाइड में",
    references: "संदर्भ",
    referencesIntro:
      "ये स्रोत इस गाइड में उल्लिखित मानकों, प्लेटफ़ॉर्म आवश्यकताओं या निर्माता विनिर्देशों को दर्शाते हैं। ये शुरुआती बिंदु हैं, सिफ़ारिशें नहीं; खरीदने से पहले सटीक उत्पाद दस्तावेज़ देखें।",
    relatedGuides: "संबंधित गाइड",
    allGuides: "सभी गाइड",
    readGuide: "गाइड पढ़ें",
    guideIndexTitle: "PC हार्डवेयर गाइड",
    guideIndexDescription:
      "PC कंपोनेंट चुनने, संगतता जाँचने और डेस्कटॉप बनाने या अपग्रेड करने के लिए व्यावहारिक, स्रोत-आधारित गाइड। वैश्विक पाठकों के लिए लिखी गई, जिसमें कारण और समझौते समझाए गए हैं।",
    guideIndexMetaDescription:
      "व्यावहारिक PC हार्डवेयर गाइड: CPU, GPU, मदरबोर्ड, मेमोरी, स्टोरेज, पावर सप्लाई और कूलिंग चुनना, संगतता जाँचना और अपना पहला डेस्कटॉप बनाना।",
    guideCountSuffix: "गाइड",
    latestUpdateLabel: "अंतिम अद्यतन",
    articleFallbackSuffix: "AppKitX गाइड",
    authorNote:
      "AppKitX Editorial निर्माता दस्तावेज़, प्रकाशित मानकों और स्थापित बिल्ड प्रथाओं के आधार पर व्यावहारिक मार्गदर्शन लिखता है। यह भौतिक परीक्षण, बेंचमार्क परिणाम या उत्पाद स्वामित्व का दावा नहीं करता।",
    editorialPrinciplesLink: "संपादकीय सिद्धांत पढ़ें",
    aboutAuthor: "लेखक के बारे में",
  },
  ar: {
    breadcrumbGuides: "الأدلة",
    bylinePrefix: "بقلم",
    publishedLabel: "نُشر",
    updatedLabel: "حُدّث",
    readingTimeSuffix: "دقائق قراءة",
    inThisGuide: "في هذا الدليل",
    references: "المراجع",
    referencesIntro:
      "توثّق هذه المصادر المعايير أو متطلبات المنصات أو مواصفات الشركات المصنّعة الواردة في هذا الدليل. إنها نقاط بداية وليست توصيات؛ راجع وثائق المنتج الدقيقة قبل الشراء.",
    relatedGuides: "أدلة ذات صلة",
    allGuides: "كل الأدلة",
    readGuide: "اقرأ الدليل",
    guideIndexTitle: "أدلة عتاد الحاسوب",
    guideIndexDescription:
      "أدلة عملية مبنية على المصادر لاختيار مكوّنات الحاسوب والتحقق من التوافق وتجميع حاسوب مكتبي أو ترقيته. كُتبت لجمهور عالمي مع شرح الأسباب والمقايضات.",
    guideIndexMetaDescription:
      "أدلة عملية لعتاد الحاسوب: اختيار المعالج وكارت الرسوميات واللوحة الأم والذاكرة والتخزين ومزوّد الطاقة والتبريد، والتحقق من التوافق وتجميع أول حاسوب مكتبي لك.",
    guideCountSuffix: "أدلة",
    latestUpdateLabel: "آخر تحديث",
    articleFallbackSuffix: "أدلة AppKitX",
    authorNote:
      "يكتب AppKitX Editorial إرشادات عملية استناداً إلى وثائق الشركات المصنّعة والمعايير المنشورة وممارسات التجميع المعروفة. ولا يدّعي إجراء اختبارات مادية أو قياسات أداء أو امتلاك المنتجات.",
    editorialPrinciplesLink: "اقرأ المبادئ التحريرية",
    aboutAuthor: "عن الكاتب",
  },
  ur: {
    breadcrumbGuides: "رہنما",
    bylinePrefix: "از",
    publishedLabel: "شائع شدہ",
    updatedLabel: "تازہ کاری",
    readingTimeSuffix: "منٹ مطالعہ",
    inThisGuide: "اس رہنما میں",
    references: "حوالے",
    referencesIntro:
      "یہ ذرائع اس رہنما میں درج معیارات، پلیٹ فارم تقاضے یا مینوفیکچرر تفصیلات کی دستاویز کرتے ہیں۔ یہ ابتدائی نقطے ہیں، سفارشات نہیں؛ خریدنے سے پہلے درست مصنوعات کی دستاویز دیکھیں۔",
    relatedGuides: "متعلقہ رہنما",
    allGuides: "تمام رہنما",
    readGuide: "رہنما پڑھیں",
    guideIndexTitle: "PC ہارڈویئر رہنما",
    guideIndexDescription:
      "PC اجزاء منتخب کرنے، مطابقت جانچنے اور ڈیسک ٹاپ بنانے یا اپ گریڈ کرنے کے لیے عملی، ذرائع سے جانچے گئے رہنما۔ عالمی قارئین کے لیے لکھے گئے، وجوہات اور مصلحتیں واضح کرتے ہوئے۔",
    guideIndexMetaDescription:
      "عملی PC ہارڈویئر رہنما: CPU، GPU، مدر بورڈ، میموری، اسٹوریج، پاور سپلائی اور کولنگ کا انتخاب، مطابقت کی جانچ اور اپنا پہلا ڈیسک ٹاپ بنانا۔",
    guideCountSuffix: "رہنما",
    latestUpdateLabel: "آخری تازہ کاری",
    articleFallbackSuffix: "AppKitX رہنما",
    authorNote:
      "AppKitX Editorial مینوفیکچرر دستاویزات، شائع شدہ معیارات اور قائم بلڈ طریقوں سے عملی رہنمائی لکھتا ہے۔ یہ جسمانی جانچ، بینچ مارک نتائج یا مصنوعات کی ملکیت کا دعویٰ نہیں کرتا۔",
    editorialPrinciplesLink: "ادارتی اصول پڑھیں",
    aboutAuthor: "مصنف کے بارے میں",
  },
};

/** Static English information routes; localized paths derive from these. */
export const INFO_PAGE_PATHS = {
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  affiliateDisclosure: AFFILIATE_DISCLOSURE_PATH,
} as const;

export type InfoPageKey = keyof typeof INFO_PAGE_PATHS;

export interface InfoCopy {
  lastUpdated: string;
  information: string;
  infoAria: string;
  guidesLink: string;
  pageLabels: Record<InfoPageKey, string>;
}

export const INFO_COPY: Record<LocaleCode, InfoCopy> = {
  en: {
    lastUpdated: "Last updated",
    information: "Information",
    infoAria: "AppKitX information",
    guidesLink: "PC hardware guides",
    pageLabels: {
      about: "About AppKitX",
      contact: "Contact",
      privacy: "Privacy policy",
      terms: "Terms of use",
      affiliateDisclosure: "Affiliate disclosure",
    },
  },
  es: {
    lastUpdated: "Última actualización",
    information: "Información",
    infoAria: "Información de AppKitX",
    guidesLink: "Guías de hardware",
    pageLabels: {
      about: "Acerca de AppKitX",
      contact: "Contacto",
      privacy: "Política de privacidad",
      terms: "Términos de uso",
      affiliateDisclosure: "Divulgación de afiliados",
    },
  },
  fr: {
    lastUpdated: "Dernière mise à jour",
    information: "Informations",
    infoAria: "Informations AppKitX",
    guidesLink: "Guides de matériel PC",
    pageLabels: {
      about: "À propos d'AppKitX",
      contact: "Contact",
      privacy: "Politique de confidentialité",
      terms: "Conditions d'utilisation",
      affiliateDisclosure: "Divulgation d'affiliation",
    },
  },
  zh: {
    lastUpdated: "最后更新",
    information: "信息",
    infoAria: "AppKitX 信息",
    guidesLink: "PC 硬件指南",
    pageLabels: {
      about: "关于 AppKitX",
      contact: "联系",
      privacy: "隐私政策",
      terms: "使用条款",
      affiliateDisclosure: "联盟推广披露",
    },
  },
  hi: {
    lastUpdated: "अंतिम अद्यतन",
    information: "जानकारी",
    infoAria: "AppKitX जानकारी",
    guidesLink: "PC हार्डवेयर गाइड",
    pageLabels: {
      about: "AppKitX के बारे में",
      contact: "संपर्क",
      privacy: "गोपनीयता नीति",
      terms: "उपयोग की शर्तें",
      affiliateDisclosure: "संबद्धता प्रकटीकरण",
    },
  },
  ar: {
    lastUpdated: "آخر تحديث",
    information: "معلومات",
    infoAria: "معلومات AppKitX",
    guidesLink: "أدلة عتاد الحاسوب",
    pageLabels: {
      about: "عن AppKitX",
      contact: "اتصل بنا",
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      affiliateDisclosure: "إفصاح العمولة",
    },
  },
  ur: {
    lastUpdated: "آخری تازہ کاری",
    information: "معلومات",
    infoAria: "AppKitX معلومات",
    guidesLink: "PC ہارڈویئر رہنما",
    pageLabels: {
      about: "AppKitX کے بارے میں",
      contact: "رابطہ",
      privacy: "رازداری کی پالیسی",
      terms: "استعمال کی شرائط",
      affiliateDisclosure: "ملحقہ مارکیٹنگ کا افشا",
    },
  },
};

export interface GuideSummary {
  slug: string;
  lang: LocaleCode;
  title: string;
  description: string;
  category: GuideCategory;
  published: Date;
  updated: Date;
  readingMinutes: number;
  tags: readonly string[];
  /** Explicit related slugs from frontmatter, in author order. */
  related?: readonly string[];
}

/** Minimal content-entry shape needed to build a guide summary. */
export interface GuideEntryLike {
  id: string;
  body?: string;
  data: {
    slug: string;
    lang: LocaleCode;
    title: string;
    description: string;
    category: GuideCategory;
    published: Date;
    updated: Date;
    tags: readonly string[];
    related?: readonly string[];
  };
}

/** Map a validated content entry to the pure summary used by layouts. */
export function toGuideSummary(entry: GuideEntryLike): GuideSummary {
  return {
    slug: entry.data.slug,
    lang: entry.data.lang,
    title: entry.data.title,
    description: entry.data.description,
    category: entry.data.category,
    published: entry.data.published,
    updated: entry.data.updated,
    readingMinutes: estimateReadingMinutes(entry.body ?? ""),
    tags: entry.data.tags,
    related: entry.data.related,
  };
}

/** Group guides by category, preserving GUIDE_CATEGORIES order. */
export function groupGuidesByCategory(
  guides: readonly GuideSummary[],
): Array<{ category: GuideCategory; guides: GuideSummary[] }> {
  return GUIDE_CATEGORIES.map((category) => ({
    category,
    guides: guides.filter((guide) => guide.category === category),
  })).filter((group) => group.guides.length > 0);
}

/** Site-relative guide-index path without a trailing slash. */
export function guideIndexPath(locale: LocaleCode = defaultLocale): string {
  return locale === defaultLocale ? GUIDES_PATH : `/${locale}${GUIDES_PATH}`;
}

/** Canonical guide-index href. */
export function guideIndexHref(locale: LocaleCode = defaultLocale): string {
  return `${guideIndexPath(locale)}/`;
}

/** Site-relative guide path without a trailing slash. */
export function guidePath(
  slug: string,
  locale: LocaleCode = defaultLocale,
): string {
  return `${guideIndexPath(locale)}/${slug}`;
}

/** Canonical guide href with a trailing slash. */
export function guideHref(
  slug: string,
  locale: LocaleCode = defaultLocale,
): string {
  return `${guidePath(slug, locale)}/`;
}

/** Localized path for a static information page, without a trailing slash. */
export function infoPagePath(
  key: InfoPageKey,
  locale: LocaleCode = defaultLocale,
): string {
  const path = INFO_PAGE_PATHS[key];
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Canonical localized href for a static information page. */
export function infoPageHref(
  key: InfoPageKey,
  locale: LocaleCode = defaultLocale,
): string {
  return `${infoPagePath(key, locale)}/`;
}

/** ISO 8601 calendar date (UTC) for <time datetime> and JSON-LD. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Human-readable publication date for the requested locale. */
export function formatEditorialDate(
  date: Date,
  locale: LocaleCode = defaultLocale,
): string {
  /* English keeps the day-first editorial date; other locales use their Intl locale. */
  return new Intl.DateTimeFormat(
    locale === defaultLocale ? "en-GB" : locales[locale].intlLocale,
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    },
  ).format(date);
}

/**
 * Approximate reading time at 220 words per minute. Deliberately an estimate:
 * the page labels it "min read" and never presents it as measured data.
 */
export function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()|-]/g, " ")
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word)).length;
  return Math.max(1, Math.ceil(words / 220));
}

/**
 * Related guides: explicit frontmatter references first (in author order),
 * then same-category guides, then the remaining guides by publication date.
 * Deterministic and duplicate-free. The caller passes guides from one locale.
 */
export function selectRelatedGuides(
  guides: readonly GuideSummary[],
  currentSlug: string,
  limit = 3,
): GuideSummary[] {
  const current = guides.find((guide) => guide.slug === currentSlug);
  if (current === undefined) return [];

  const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
  const selected: GuideSummary[] = [];
  const seen = new Set<string>([currentSlug]);

  for (const slug of current.related ?? []) {
    const guide = bySlug.get(slug);
    if (guide !== undefined && !seen.has(guide.slug)) {
      selected.push(guide);
      seen.add(guide.slug);
    }
  }

  const remaining = guides
    .filter((guide) => !seen.has(guide.slug))
    .sort((a, b) => {
      const sameCategoryA = a.category === current.category ? 0 : 1;
      const sameCategoryB = b.category === current.category ? 0 : 1;
      if (sameCategoryA !== sameCategoryB) return sameCategoryA - sameCategoryB;
      return b.published.getTime() - a.published.getTime();
    });

  for (const guide of remaining) {
    if (selected.length >= limit) break;
    selected.push(guide);
    seen.add(guide.slug);
  }

  return selected.slice(0, limit);
}

/** Publication order: newest first, slug as a stable tiebreak. */
export function sortGuidesByDate(
  guides: readonly GuideSummary[],
): GuideSummary[] {
  return [...guides].sort((a, b) => {
    const delta = b.published.getTime() - a.published.getTime();
    return delta !== 0 ? delta : a.slug.localeCompare(b.slug);
  });
}
