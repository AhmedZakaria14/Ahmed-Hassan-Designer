import type { LocalizedText } from './site';

export type ContactChannelId =
  | 'whatsapp'
  | 'phone'
  | 'email'
  | 'instagram'
  | 'facebook';

export interface ContactChannel {
  id: ContactChannelId;
  label: LocalizedText;
  shortAction: LocalizedText;
  /** Leave empty string until verified studio credentials are added — never fabricated */
  value: string;
  href: string;
  placeholderNote: LocalizedText;
}

/**
 * Centralized Editable Studio Contact & Social Media Settings
 * Insert verified studio links/numbers below to activate direct external deep-linking
 * across the Floating Concierge Dock, Editorial Menu, Footer, and Contact page.
 */
export const STUDIO_CONTACT = {
  studioName: {
    en: 'AHMED HASSAN DESIGNS',
    ar: 'أحمد حسن ديزاينز',
  },
  principal: {
    en: 'Eng. Ahmed Hassan',
    ar: 'م. أحمد حسن',
  },
  /** Optional WhatsApp number in international digits only (e.g. '2010xxxxxxxx') */
  whatsappDigits: '',
  channels: [
    {
      id: 'whatsapp',
      label: { en: 'WhatsApp', ar: 'واتساب' },
      shortAction: { en: 'Message on WhatsApp', ar: 'تواصل عبر واتساب' },
      value: '',
      href: '',
      placeholderNote: {
        en: 'Editable studio WhatsApp — configure in data/contact.ts',
        ar: 'واتساب المكتب المباشر — يُضبط من ملف data/contact.ts',
      },
    },
    {
      id: 'instagram',
      label: { en: 'Instagram', ar: 'إنستغرام' },
      shortAction: { en: 'Follow on Instagram', ar: 'تابعنا على إنستغرام' },
      value: '',
      href: '',
      placeholderNote: {
        en: 'Official Instagram portfolio — configure in data/contact.ts',
        ar: 'حساب إنستغرام الرسمي — يُضبط من ملف data/contact.ts',
      },
    },
    {
      id: 'facebook',
      label: { en: 'Facebook', ar: 'فيسبوك' },
      shortAction: { en: 'Visit Facebook Page', ar: 'صفحة فيسبوك الرسمية' },
      value: '',
      href: '',
      placeholderNote: {
        en: 'Official Facebook page — configure in data/contact.ts',
        ar: 'صفحة فيسبوك الرسمية — تُضبط من ملف data/contact.ts',
      },
    },
    {
      id: 'phone',
      label: { en: 'Telephone', ar: 'الهاتف' },
      shortAction: { en: 'Direct Telephone', ar: 'اتصال هاتفي مباشر' },
      value: '',
      href: '',
      placeholderNote: {
        en: 'Studio direct telephone — configure in data/contact.ts',
        ar: 'رقم الهاتف المباشر — يُضبط من ملف data/contact.ts',
      },
    },
    {
      id: 'email',
      label: { en: 'Email', ar: 'البريد الإلكتروني' },
      shortAction: { en: 'Send an Email', ar: 'أرسل بريداً إلكترونياً' },
      value: '',
      href: '',
      placeholderNote: {
        en: 'Official studio email — configure in data/contact.ts',
        ar: 'البريد الإلكتروني الرسمي — يُضبط من ملف data/contact.ts',
      },
    },
  ] as ContactChannel[],
};

export function buildWhatsAppHref(message: string): string | null {
  const digits = STUDIO_CONTACT.whatsappDigits.replace(/\D/g, '');
  if (digits) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }
  const waChannel = STUDIO_CONTACT.channels.find((c) => c.id === 'whatsapp');
  if (waChannel?.href) {
    return waChannel.href;
  }
  return null;
}

export interface StudioMaterialSpecimen {
  id: string;
  code: string;
  name: LocalizedText;
  originNote: LocalizedText;
  finishType: LocalizedText;
  swatchHex: string;
  accentHex: string;
  image: string;
  projectSlug: string;
  projectTitle: LocalizedText;
}

export const STUDIO_MATERIAL_LIBRARY: StudioMaterialSpecimen[] = [
  {
    id: 'smoked-glass',
    code: 'M·01',
    name: { en: 'Smoked Bronze Glass & Black Aluminum', ar: 'زجاج برونزي مدخن وألمنيوم أسود' },
    originNote: {
      en: 'Paired with concealed vertical 2700K LED channels for depth and nocturnal calm.',
      ar: 'مقترن بقنوات إضاءة خطية دافئة 2700K لإبراز العمق والهدوء الليلي.',
    },
    finishType: { en: 'Architectural Glazing', ar: 'زجاج ومقاطع معمارية' },
    swatchHex: '#241E1A',
    accentHex: '#B3AA9A',
    image: '/assets/aistudio/FB_IMG_1796167371713_6750d353.jpg',
    projectSlug: 'private-master-suite',
    projectTitle: { en: 'Private Master Suite', ar: 'الجناح الرئيسي الخاص' },
  },
  {
    id: 'fluted-walnut',
    code: 'M·02',
    name: { en: 'Fluted Natural Walnut Veneer', ar: 'قشرة خشب الجوز الطبيعي المضلع' },
    originNote: {
      en: 'Full-height vertical wall cladding anchoring reception zones and flush doors.',
      ar: 'تجاليد جدارية ممتدة بكامل الارتفاع تمنح الاستقبال والأبواب المخفية دفئاً متزناً.',
    },
    finishType: { en: 'Natural Timber', ar: 'أخشاب طبيعية' },
    swatchHex: '#6F5541',
    accentHex: '#C5B49F',
    image: '/assets/aistudio/FB_IMG_1796167414118_3d6c3573.jpg',
    projectSlug: 'horizon-open-plan-residence',
    projectTitle: { en: 'Horizon Open-Plan Residence', ar: 'شقة هورايزون المفتوحة' },
  },
  {
    id: 'veined-marble',
    code: 'M·03',
    name: { en: 'Veined Taupe & Calacatta Stone', ar: 'أحجار الكلكتا والرخام الرمادي المعرق' },
    originNote: {
      en: 'Large-format seamless slabs across waterfall islands and monolithic wet zones.',
      ar: 'ألواح كبيرة متصلة لجزيرة المطبخ وفراغات الحمامات المعمارية.',
    },
    finishType: { en: 'Monolithic Stone', ar: 'رخام وأحجار طبيعية' },
    swatchHex: '#A79F93',
    accentHex: '#EDEAE4',
    image: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
    projectSlug: 'monolithic-stone-walnut-bath',
    projectTitle: { en: 'Monolithic Stone & Walnut Bath', ar: 'حمّام الحجر وخشب الجوز' },
  },
  {
    id: 'matte-greige',
    code: 'M·04',
    name: { en: 'Warm Matte Greige Lacquer', ar: 'لاكيه مطفي بلون الرمادي الدافئ' },
    originNote: {
      en: 'Velvety non-reflective cabinetry surfaces designed to soften daylight and conceal joints.',
      ar: 'أسطح خزائن مطفية ناعمة الملمس تهدئ انعكاس الضوء وتُخفي الفواصل بدقة.',
    },
    finishType: { en: 'Bespoke Millwork', ar: 'أعمال النجارة الخاصة' },
    swatchHex: '#B6ADA0',
    accentHex: '#777570',
    image: '/assets/aistudio/FB_IMG_1796167441033_8084cafa.jpg',
    projectSlug: 'horizon-open-plan-residence',
    projectTitle: { en: 'Horizon Open-Plan Residence', ar: 'شقة هورايزون المفتوحة' },
  },
  {
    id: 'carved-limestone',
    code: 'M·05',
    name: { en: 'Carved Natural Limestone & Slatted Steel', ar: 'الحجر الجيري الطبيعي والحديد الشرائحي' },
    originNote: {
      en: 'Architectural exterior massing balanced with dark granite steps and black louvered steel.',
      ar: 'كتل واجهات خارجية متزنة مع درجات الجرانيت الداكن والأغطية المعدنية الشرائحية.',
    },
    finishType: { en: 'Exterior Envelope', ar: 'واجهات وخامات خارجية' },
    swatchHex: '#CFC5B3',
    accentHex: '#222222',
    image: '/assets/aistudio/FB_IMG_1796167387520_c868acd5.jpg',
    projectSlug: 'private-limestone-villa',
    projectTitle: { en: 'Private Limestone Villa', ar: 'فيلا الحجر الطبيعي' },
  },
];
