import { BRAND_ASSETS } from "./site";
export const ctaImage = "/assets/aistudio/FB_IMG_1796167410049_7ea2c447.jpg";
export const MENU_ITEMS = [
  {
    href: "/",
    key: "home" as const,
    num: "01",
    preview: "/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg",
  },
  {
    href: "/projects",
    key: "projects" as const,
    num: "02",
    preview: "/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg",
  },
  {
    href: "/films",
    key: "films" as const,
    num: "03",
    preview: "/assets/aistudio/FB_IMG_1796167371713_6750d353.jpg",
  },
  {
    href: "/services",
    key: "services" as const,
    num: "04",
    preview: "/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg",
  },
  {
    href: "/about",
    key: "about" as const,
    num: "05",
    preview: BRAND_ASSETS.founderPortrait,
  },
  {
    href: "/contact",
    key: "contact" as const,
    num: "06",
    preview: "/portfolio/entry-mirrors.jpg",
  },
];
export const DISCIPLINES = {
  en: [
    "Interior Architecture",
    "Space Planning",
    "3D Visualization",
    "Bespoke Joinery",
    "Architectural Lighting",
    "Turnkey Execution",
    "Quiet Luxury",
  ],
  ar: [
    "العمارة الداخلية",
    "تخطيط الفراغات",
    "التصور ثلاثي الأبعاد",
    "النجارة المعمارية الخاصة",
    "الإضاءة المعمارية",
    "التنفيذ والتشطيب المتكامل",
    "الفخامة الهادئة",
  ],
};
export const SCOPE_OPTIONS = [
  {
    id: "full-turnkey",
    en: "Full Design + 3D + Turnkey Execution",
    ar: "تصميم كامل + 3D + تشطيب وتنفيذ متكامل",
  },
  {
    id: "design-3d",
    en: "Interior Design & 3D Visualization",
    ar: "تصميم داخلي وتصور ثلاثي الأبعاد",
  },
  {
    id: "execution-only",
    en: "Finishing & Site Supervision",
    ar: "تشطيب وإشراف هندسي بالموقع",
  },
  {
    id: "consultation",
    en: "Architectural Consultation",
    ar: "استشارة تصميمية وهندسية",
  },
];
export const MOOD_OPTIONS = [
  {
    id: "quiet-ivory",
    en: "Warm Ivory & Walnut Minimalism",
    ar: "عاجي دافئ وخشب الجوز الهادئ",
    swatch: "#D8D1C6",
  },
  {
    id: "monolithic-stone",
    en: "Monolithic Stone & Dark Timber",
    ar: "حجر مونوليثي وأخشاب داكنة",
    swatch: "#8B8378",
  },
  {
    id: "nocturnal-glass",
    en: "Nocturnal Smoked Glass & Warm LED",
    ar: "زجاج مدخن وإضاءة خطية دافئة",
    swatch: "#27221E",
  },
];
export const additionalText = {
  SocialConciergeDock1: {
    ar: "مرحباً استوديو أحمد حسن ديزاينز، أود مناقشة مشروع تصميم داخلي.",
    en: "Hello Ahmed Hassan Designs, I would like to discuss an interior architecture project.",
  },
  SocialConciergeDock2: {
    ar: "قنوات التواصل السريع",
    en: "Direct Studio Channels",
  },
  SocialConciergeDock3: {
    ar: "التواصل المباشر",
    en: "Direct Concierge",
  },
  SocialConciergeDock4: {
    ar: "إغلاق",
    en: "Close",
  },
  SocialConciergeDock5: {
    ar: "ابدأ موجز مشروعك",
    en: "Start Project Brief",
  },
  SocialConciergeDock6: {
    ar: "قنوات التواصل والسوشيال ميديا",
    en: "Contact & Social Channels",
  },
  SocialConciergeDock7: {
    ar: "إغلاق",
    en: "Close",
  },
  SocialConciergeDock8: {
    ar: "تواصل معنا",
    en: "Connect",
  },
  Footer9: {
    ar: "وسائل التواصل والسوشيال ميديا",
    en: "Social & Direct Channels",
  },
  EditorialMenu10: {
    ar: "تواصل مباشر والسوشيال ميديا",
    en: "Direct & Social Channels",
  },
  MaterialitySection11: {
    ar: "مكتبة الخامات والتفاصيل",
    en: "Studio Material Library",
  },
  MaterialitySection12: {
    ar: "لغة الملمس، الضوء، والحجر الطبيعي",
    en: "A Tactile Language of Stone, Timber & Light",
  },
  MaterialitySection13: {
    ar: "اختر أي خامة لاستعراض توظيفها الفعلي داخل مشاريع أحمد حسن ديزاينز.",
    en: "Select any finish specimen to inspect how it is composed inside Ahmed Hassan Designs commissions.",
  },
  MaterialitySection14: {
    ar: "عرض المشروع",
    en: "Inspect Work",
  },
  AboutPageClient15: {
    ar: "المهندس أحمد حسن خلال تفقد غرفة الملابس المضاءة بعد اكتمال التنفيذ",
    en: "Eng. Ahmed Hassan inspecting completed backlit walk-in dressing room joinery",
  },
  AboutPageClient16: {
    ar: "٠١ — معاينة تسليم غرفة الملابس المنفذة بالزجاج المدخن والإضاءة الرأسية",
    en: "01 — Handover inspection of smoked-glass backlit dressing cabinetry.",
  },
  AboutPageClient17: {
    ar: "المهندس أحمد حسن داخل الجناح الرئيسي المكتمل",
    en: "Eng. Ahmed Hassan inside the completed residential master suite",
  },
  AboutPageClient18: {
    ar: "٠٢ — الجناح الرئيسي المكتمل بعد تنسيق الإضاءة والتجاليد والأثاث",
    en: "02 — Completed master bedroom suite following final lighting and finish check.",
  },
  AboutPageClient19: {
    ar: "أحمد حسن في غرفة المعيشة",
    en: "Ahmed Hassan in the living room",
  },
  AboutPageClient20: {
    ar: "٠٣ — جلسة المعيشة",
    en: "03 — Living room seating",
  },
  ProjectDetailClient21: {
    ar: "تم نسخ الرابط",
    en: "Link Copied",
  },
  ProjectDetailClient22: {
    ar: "مشاركة المشروع",
    en: "Share",
  },
  ContactPageClient23: {
    ar: "موجز مشروع — أحمد حسن ديزاينز",
    en: "Project Brief — Ahmed Hassan Designs",
  },
  ContactPageClient24: {
    ar: "نطاق العمل",
    en: "Scope",
  },
  ContactPageClient25: {
    ar: "التوجه المعماري",
    en: "Atmosphere",
  },
  ContactPageClient26: {
    ar: "تم نسخ الموجز",
    en: "Brief Copied",
  },
  ContactPageClient27: {
    ar: "نسخ نص الموجز للواتساب",
    en: "Copy Brief Summary",
  },
  ContactPageClient28: {
    ar: "نطاق العمل المطلوب (اختياري)",
    en: "Desired Scope (Optional)",
  },
  ContactPageClient29: {
    ar: "التوجه المعماري المفضل (اختياري)",
    en: "Preferred Material Atmosphere (Optional)",
  },
  ContactPageClient30: {
    ar: "إرسال مباشر عبر واتساب",
    en: "Send via WhatsApp",
  },
  ContactPageClient31: {
    ar: "تم نسخ الموجز",
    en: "Brief Copied",
  },
  ContactPageClient32: {
    ar: "نسخ الموجز للمراسلة",
    en: "Copy Formatted Brief",
  },
};
