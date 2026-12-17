import type { LocaleCode } from "./config";

export interface AffiliateDisclosureCopy {
  ariaLabel: string;
  label: string;
  body: string;
  link: string;
}

/*
 * Localized affiliate disclosure copy. English and Spanish are the
 * hand-authored reference texts; the added locales are provisional
 * translations pending native-speaker review (see doc/TRANSLATION-REVIEWS.md).
 */
export const AFFILIATE_DISCLOSURE_COPY: Record<
  LocaleCode,
  AffiliateDisclosureCopy
> = {
  en: {
    ariaLabel: "Affiliate disclosure",
    label: "Affiliate disclosure",
    body: "AppKitX does not currently participate in any affiliate program and does not earn commissions from links on this site. If AppKitX joins an affiliate program in future, some outbound links may be affiliate links: AppKitX could earn a commission if you buy through them, at no additional cost to you. Any affiliate link will be disclosed clearly on the page that contains it before it is published.",
    link: "Read the full affiliate disclosure",
  },
  es: {
    ariaLabel: "Divulgación de afiliados",
    label: "Divulgación de afiliados",
    body: "AppKitX no participa actualmente en ningún programa de afiliados y no obtiene comisiones por los enlaces de este sitio. Si AppKitX se une en el futuro a un programa de afiliados, algunos enlaces externos podrían ser enlaces de afiliado: AppKitX podría obtener una comisión si compras a través de ellos, sin coste adicional para ti. Cualquier enlace de afiliado se divulgará claramente en la página que lo contenga antes de publicarse.",
    link: "Leer la divulgación de afiliados completa",
  },
  fr: {
    ariaLabel: "Divulgation d'affiliation",
    label: "Divulgation d'affiliation",
    body: "AppKitX ne participe actuellement à aucun programme d'affiliation et ne tire aucune commission des liens de ce site. Si AppKitX rejoint un programme d'affiliation à l'avenir, certains liens sortants pourraient être des liens d'affiliation : AppKitX pourrait percevoir une commission si vous achetez via ces liens, sans coût supplémentaire pour vous. Tout lien d'affiliation sera clairement divulgué sur la page qui le contient avant sa publication.",
    link: "Lire la divulgation d'affiliation complète",
  },
  zh: {
    ariaLabel: "联盟推广披露",
    label: "联盟推广披露",
    body: "AppKitX 目前不参与任何联盟推广计划，也不会从本站链接中获得佣金。如果 AppKitX 将来加入联盟推广计划，部分外部链接可能成为联盟链接：您通过这些链接购买时，AppKitX 可能获得佣金，而您无需支付额外费用。任何联盟链接在发布前都会在包含它的页面上清楚披露。",
    link: "阅读完整的联盟推广披露",
  },
  hi: {
    ariaLabel: "संबद्धता प्रकटीकरण",
    label: "संबद्धता प्रकटीकरण",
    body: "AppKitX वर्तमान में किसी भी संबद्धता कार्यक्रम में भाग नहीं लेता है और इस साइट के लिंक से कोई कमीशन नहीं कमाता है। यदि AppKitX भविष्य में किसी संबद्धता कार्यक्रम से जुड़ता है, तो कुछ बाहरी लिंक संबद्ध लिंक हो सकते हैं: आपके उनके माध्यम से खरीदने पर AppKitX को कमीशन मिल सकता है, जिसका आपको कोई अतिरिक्त शुल्क नहीं होगा। प्रकाशन से पहले किसी भी संबद्ध लिंक का उस पृष्ठ पर स्पष्ट रूप से खुलासा किया जाएगा जिसमें वह है।",
    link: "पूरा संबद्धता प्रकटीकरण पढ़ें",
  },
  ar: {
    ariaLabel: "إفصاح العمولة",
    label: "إفصاح العمولة",
    body: "لا تشارك AppKitX حالياً في أي برنامج عمولة ولا تكسب أي عمولات من روابط هذا الموقع. إذا انضمت AppKitX إلى برنامج عمولة في المستقبل، فقد تكون بعض الروابط الخارجية روابط عمولة: قد تكسب AppKitX عمولة إذا اشتريت عبرها، دون أي تكلفة إضافية عليك. سيتم الإفصاح بوضوح عن أي رابط عمولة على الصفحة التي تحتويه قبل نشره.",
    link: "اقرأ إفصاح العمولة الكامل",
  },
  ur: {
    ariaLabel: "ملحقہ مارکیٹنگ کا افشا",
    label: "ملحقہ مارکیٹنگ کا افشا",
    body: "AppKitX فی الحال کسی ملحقہ مارکیٹنگ پروگرام میں حصہ نہیں لیتا اور اس سائٹ کے لنکس سے کوئی کمیشن نہیں کماتا۔ اگر AppKitX مستقبل میں کسی ملحقہ پروگرام میں شامل ہوتا ہے تو کچھ بیرونی لنکس ملحقہ لنکس ہو سکتے ہیں: ان کے ذریعے خریدنے پر AppKitX کمیشن کما سکتا ہے، جس کا آپ کو کوئی اضافی خرچ نہیں ہوگا۔ کسی بھی ملحقہ لنک کا اس صفحے پر واضح افشا اشاعت سے پہلے کیا جائے گا جس میں وہ موجود ہو۔",
    link: "مکمل ملحقہ مارکیٹنگ افشا پڑھیں",
  },
};
