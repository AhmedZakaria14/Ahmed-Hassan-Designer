export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export const BRAND_ASSETS = {
  /** Official AH architectural monogram & wordmark — background removed, original geometry preserved */
  logo: '/assets/aistudio/ah-logo-transparent.png',
  /** Official monochromatic portrait of Eng. Ahmed Hassan — preserved unaltered */
  founderPortrait: '/assets/aistudio/IMG-20261202-WA0018_72a39350.jpg',
  /** Real site & project editorial photography featuring Eng. Ahmed Hassan */
  sitePortraits: {
    suiteInspection: '/assets/aistudio/FB_IMG_1796167366894_f8a483ab.jpg',
    dressingRoom: '/assets/aistudio/FB_IMG_1796167358191_3a874e93.jpg',
    villaEntry: '/assets/aistudio/FB_IMG_1796167387520_c868acd5.jpg',
    rooftopDetail: '/assets/aistudio/FB_IMG_1796167385097_e1493359.jpg',
    medicalAtrium: '/assets/aistudio/FB_IMG_1796167374072_dc9fbfd9.jpg',
    medicalReception: '/assets/aistudio/FB_IMG_1796167376755_008e968d.jpg',
  },
} as const;

export interface HeroSlide {
  id: string;
  image: string;
  projectSlug: string;
  caption: LocalizedText;
  status: LocalizedText;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
    projectSlug: 'horizon-open-plan-residence',
    caption: {
      en: 'Horizon Open-Plan Residence — Dual Lounge & Fireplace Axis',
      ar: 'شقة هورايزون المفتوحة — محور المعيشة والمدفأة',
    },
    status: {
      en: '3D Architectural Visualization',
      ar: 'تصور معماري ثلاثي الأبعاد',
    },
    objectPosition: 'center center',
  },
  {
    id: 'slide-2',
    image: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
    projectSlug: 'private-master-suite',
    caption: {
      en: 'Private Master Suite — Custom Millwork & Ambient Illumination',
      ar: 'الجناح الرئيسي الخاص — أعمال النجارة والإضاءة المعمارية',
    },
    status: {
      en: 'Completed Project',
      ar: 'مشروع منفذ',
    },
    objectPosition: 'center center',
  },
  {
    id: 'slide-3',
    image: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
    projectSlug: 'monolithic-stone-walnut-bath',
    caption: {
      en: 'Monolithic Stone & Walnut Bath — Architectural Sanctuary',
      ar: 'حمّام الحجر وخشب الجوز — ملاذ معماري هادئ',
    },
    status: {
      en: '3D Architectural Visualization',
      ar: 'تصور معماري ثلاثي الأبعاد',
    },
    objectPosition: 'center center',
  },
  {
    id: 'slide-4',
    image: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg',
    projectSlug: 'horizon-open-plan-residence',
    caption: {
      en: 'Horizon Open-Plan Residence — Slatted Walnut & Linear Hearth',
      ar: 'شقة هورايزون المفتوحة — جدار الجوز المضلع والمدفأة الخطية',
    },
    status: {
      en: '3D Architectural Visualization',
      ar: 'تصور معماري ثلاثي الأبعاد',
    },
    objectPosition: 'center center',
  },
];

export interface PhilosophyPillar {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    number: '01',
    title: {
      en: 'Spatial Clarity',
      ar: 'وضوح الفراغ',
    },
    description: {
      en: 'Every commission begins with proportion, circulation, and natural sightlines — resolving how a space breathes before a single surface is chosen.',
      ar: 'يبدأ كل مشروع بدراسة النسب ومسارات الحركة وخطوط الرؤية الطبيعية؛ لنمنح الفراغ اتزانه ووضوحه قبل اختيار أي خامة أو تفصيل.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Material Honesty',
      ar: 'صدق الخامات',
    },
    description: {
      en: 'Natural stone, warm walnut veneer, fluted timber, smoked glass, and brushed architectural metals composed for tactile permanence rather than fleeting trend.',
      ar: 'الحجر الطبيعي، قشرة خشب الجوز الدافئ، الأخشاب المضلعة، الزجاج المدخن، والمعادن المعمارية المصاغة بدقة لتمنح المكان عمراً جمالياً يتجاوز الصيحات العابرة.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Disciplined Execution',
      ar: 'انضباط التنفيذ',
    },
    description: {
      en: 'Design intent is only as strong as its realization on site. Direct engineering supervision ensures concealed lighting, joinery tolerances, and finishes align faithfully.',
      ar: 'قيمة التصميم تكتمل بدقة تنفيذه على أرض الواقع؛ عبر الإشراف الهندسي المباشر الذي يضمن تطابق الإضاءة المخفية والنجارة والتشطيبات مع الرؤية الأصلية.',
    },
  },
];

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverable: LocalizedText;
}

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: {
      en: 'Discovery & Architectural Brief',
      ar: 'الاستكشاف ودراسة المتطلبات',
    },
    summary: {
      en: 'Site assessment, lifestyle dialogue, functional priorities, and spatial constraints established with clarity from the outset.',
      ar: 'معاينة الموقع والحوار حول أسلوب الحياة والأولويات الوظيفية والقيود المعمارية لبناء تصور واضح منذ البداية.',
    },
    deliverable: {
      en: 'Site Survey & Spatial Program',
      ar: 'رفع مساحي وبرنامج وظيفي',
    },
  },
  {
    number: '02',
    title: {
      en: 'Space Planning & Concept',
      ar: 'تخطيط الفراغات والمفهوم التصميمي',
    },
    summary: {
      en: 'Architectural zoning, furniture layouts, circulation flow, and a cohesive material and tonal direction tailored to the space.',
      ar: 'توزيع المناطق الوظيفية والأثاث ومسارات الحركة مع صياغة لوحة خامات وألوان متناغمة تلائم طبيعة المشروع.',
    },
    deliverable: {
      en: '2D Plans & Material Direction',
      ar: 'مخططات التوزيع وتوجه الخامات',
    },
  },
  {
    number: '03',
    title: {
      en: '3D Architectural Visualization',
      ar: 'التصور المعماري ثلاثي الأبعاد',
    },
    summary: {
      en: 'Photorealistic interior perspectives exploring daylight, artificial lighting scenes, joinery geometry, and material transitions.',
      ar: 'لقطات ثلاثية الأبعاد عالية الواقعية تستعرض الإضاءة الطبيعية والصناعية وتفاصيل النجارة وانتقالات الخامات قبل التنفيذ.',
    },
    deliverable: {
      en: 'Full Photorealistic Perspectives',
      ar: 'مناظير واقعية متكاملة للفراغات',
    },
  },
  {
    number: '04',
    title: {
      en: 'Technical Drawings & Specification',
      ar: 'الرسومات التنفيذية والتوصيف',
    },
    summary: {
      en: 'Detailed shop drawings for ceilings, lighting circuits, MEP coordination, bespoke millwork, stone cutting, and finish schedules.',
      ar: 'مخططات تنفيذية دقيقة للأسقف والإضاءة وتنسيق الأعمال الكهروميكانيكية والنجارة الخاصة وتقطيع الحجر وجداول التشطيبات.',
    },
    deliverable: {
      en: 'Construction & Joinery Package',
      ar: 'حزمة الرسومات التنفيذية والنجارة',
    },
  },
  {
    number: '05',
    title: {
      en: 'Execution & Site Supervision',
      ar: 'التنفيذ والإشراف الميداني',
    },
    summary: {
      en: 'On-site technical follow-up, craftsmanship verification, furniture curation, and final styling through turnkey handover.',
      ar: 'متابعة هندسية دقيقة في الموقع وفحص جودة التنفيذ وتنسيق الأثاث واللمسات النهائية حتى تسليم المشروع متكاملاً.',
    },
    deliverable: {
      en: 'Turnkey Realization',
      ar: 'تسليم متكامل وفق التصميم',
    },
  },
];

export interface TransformationStudy {
  id: string;
  projectSlug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  /** Real project image used for realized / material side */
  afterImage: string;
  /** Optional dedicated before site photograph when uploaded in CMS; defaults to architectural wireframe/draft tone of the realized frame */
  beforeImage?: string;
  mode: 'draft-to-realization' | 'site-to-completion';
  note: LocalizedText;
}

export const TRANSFORMATION_STUDIES: TransformationStudy[] = [
  {
    id: 'study-master-suite',
    projectSlug: 'private-master-suite',
    title: {
      en: 'Private Master Suite — Millwork & Lighting',
      ar: 'الجناح الرئيسي الخاص — النجارة والإضاءة',
    },
    subtitle: {
      en: 'From Architectural Elevation Study to Realized Atmosphere',
      ar: 'من دراسة الواجهة المعمارية إلى الأجواء المنفذة على الواقع',
    },
    beforeLabel: {
      en: 'Architectural Study',
      ar: 'الدراسة المعمارية',
    },
    afterLabel: {
      en: 'Completed Execution',
      ar: 'التنفيذ المكتمل',
    },
    afterImage: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
    mode: 'draft-to-realization',
    note: {
      en: 'Drag horizontally to examine proportion lines, recessed wall mouldings, and warm under-console grazing light.',
      ar: 'اسحب أفقياً لاستعراض خطوط النسب والبانوهات الجدارية والإضاءة المخفية أسفل وحدة التلفاز.',
    },
  },
  {
    id: 'study-horizon-lounge',
    projectSlug: 'horizon-open-plan-residence',
    title: {
      en: 'Horizon Residence — Open-Plan Volume',
      ar: 'شقة هورايزون — الفراغ المفتوح',
    },
    subtitle: {
      en: 'Spatial Composition & Warm Material Layering',
      ar: 'التكوين الفراغي وتدرج الخامات الدافئة',
    },
    beforeLabel: {
      en: 'Spatial Wireframe',
      ar: 'الهيكل الفراغي',
    },
    afterLabel: {
      en: '3D Material Realization',
      ar: 'التصور النهائي للخامات',
    },
    afterImage: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg',
    mode: 'draft-to-realization',
    note: {
      en: 'CMS-ready comparison slot: swap in raw site before-and-after photography anytime inside data/site.ts.',
      ar: 'مساحة مقارنة جاهزة للتحديث: يمكن استبدالها بصور الموقع قبل وبعد التنفيذ مباشرة من ملف البيانات.',
    },
  },
];
