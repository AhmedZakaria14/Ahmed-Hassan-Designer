import type { LocalizedText } from './site';

export type ProjectCategoryId =
  | 'residential'
  | 'villas'
  | 'apartments'
  | 'commercial'
  | 'offices'
  | 'hospitality'
  | 'interior-details';

export type ProjectStatus = 'completed' | 'execution' | 'visualization';

export interface ProjectImage {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  orientation: 'landscape' | 'portrait' | 'square';
}

export interface ProjectMaterial {
  name: LocalizedText;
  application: LocalizedText;
  swatchHex: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  primaryCategory: ProjectCategoryId;
  categories: ProjectCategoryId[];
  status: ProjectStatus;
  featured: boolean;
  heroImage: string;
  coverOrientation: 'landscape' | 'portrait';
  location?: LocalizedText;
  area?: LocalizedText;
  scope: LocalizedText;
  concept: LocalizedText[];
  architecturalNotes: LocalizedText[];
  materials: ProjectMaterial[];
  gallery: ProjectImage[];
  /** Optional walkthrough video URL (MP4/WebM) for CMS upload; falls back to curated storyboard walkthrough */
  videoUrl?: string;
  /** Optional dedicated before-and-after site comparison photos */
  beforeAfter?: {
    beforeImage?: string;
    afterImage: string;
    beforeLabel: LocalizedText;
    afterLabel: LocalizedText;
    caption: LocalizedText;
  };
}

export const CATEGORY_LABELS: Record<ProjectCategoryId, LocalizedText> = {
  residential: { en: 'Residential', ar: 'سكني' },
  villas: { en: 'Villas', ar: 'فيلات' },
  apartments: { en: 'Apartments', ar: 'شقق سكنية' },
  commercial: { en: 'Commercial', ar: 'تجاري وطبي' },
  offices: { en: 'Offices', ar: 'مكاتب' },
  hospitality: { en: 'Hospitality', ar: 'ضيافة' },
  'interior-details': { en: 'Interior Details', ar: 'تفاصيل داخلية' },
};

export const STATUS_LABELS: Record<ProjectStatus, LocalizedText> = {
  completed: { en: 'Completed Project', ar: 'مشروع منفذ' },
  execution: { en: 'Execution Phase', ar: 'قيد التنفيذ' },
  visualization: { en: '3D Visualization', ar: 'تصور ثلاثي الأبعاد' },
};

/**
 * Editable CMS-Ready Project Archive
 * Real completed photographs, site execution records, and 3D architectural visualizations
 * are explicitly separated by `status` so visitors always see honest project provenance.
 */
export const projects: ProjectItem[] = [
  {
    slug: 'private-master-suite',
    number: '01',
    title: {
      en: 'Private Master Suite & Dressing Sanctuary',
      ar: 'الجناح الرئيسي وغرفة الملابس الخاصة',
    },
    subtitle: {
      en: 'Realized Residential Suite — Warm Illumination & Smoked Glass Joinery',
      ar: 'جناح سكني منفذ — إضاءة دافئة ونجارة بالزجاج المدخن',
    },
    primaryCategory: 'apartments',
    categories: ['residential', 'apartments', 'interior-details'],
    status: 'completed',
    featured: true,
    heroImage: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
    coverOrientation: 'square' as 'landscape',
    scope: {
      en: 'Interior Architecture, Custom Joinery, Architectural Lighting & Turnkey Execution',
      ar: 'التصميم الداخلي، النجارة الخاصة، الإضاءة المعمارية والتنفيذ المتكامل',
    },
    concept: [
      {
        en: 'Conceived as an intimate nocturnal sanctuary, this completed master suite balances architectural wall framing with bespoke floating millwork and concealed warm illumination.',
        ar: 'صُمم هذا الجناح الرئيسي المنفذ ليكون ملاذاً هادئاً يوازن بين الخطوط المعمارية الجدارية والوحدات المعلقة المصممة خصيصاً مع إضاءة مخفية دافئة.',
      },
      {
        en: 'Adjacent to the sleeping zone, a walk-in dressing gallery pairs full-height black aluminum framing and tinted glass doors with integrated vertical LED channels — turning daily storage into a quiet architectural display.',
        ar: 'وبجوار منطقة النوم، تتكامل غرفة الملابس بإطارات ألمنيوم سوداء ممتدة حتى السقف وزجاج مدخن مع قنوات إضاءة خطية رأسية مدمجة، لتتحول الخزائن إلى تكوين معماري راقٍ.',
      },
    ],
    architecturalNotes: [
      {
        en: 'Cantilevered dual-tier media console with concealed warm grazing LED wash across the floor plane.',
        ar: 'وحدة تلفاز معلقة بمستويين متدرجين مع إضاءة سفلية مخفية تبرز ملمس الأرضية.',
      },
      {
        en: 'Tinted bronze-glass wardrobe elevations with dark timber interiors and integrated vertical lighting profiles.',
        ar: 'واجهات خزائن من الزجاج المدخن البرونزي مع تقسيمات خشبية داكنة وإضاءة رأسية مدمجة.',
      },
      {
        en: 'Upholstered taupe headboard set against architectural wall panels, vertical mirror accents, and layered drapery.',
        ar: 'خلفية سرير منجدة بلون رمادي دافئ أمام ألواح جدارية معمارية وشرائح مرايا رأسية وستائر مزدوجة.',
      },
    ],
    materials: [
      {
        name: { en: 'Smoked Architectural Glass', ar: 'زجاج معماري مدخن' },
        application: { en: 'Dressing Room Doors', ar: 'أبواب غرفة الملابس' },
        swatchHex: '#25211D',
      },
      {
        name: { en: 'Warm Matte Lacquer', ar: 'لاكيه مطفي دافئ' },
        application: { en: 'Floating Media Console & Mouldings', ar: 'الوحدة المعلقة والبانوهات' },
        swatchHex: '#B9AE9E',
      },
      {
        name: { en: 'Dark Walnut Millwork', ar: 'أخشاب الجوز الداكن' },
        application: { en: 'Wardrobe Cabinetry Interiors', ar: 'دواخل خزائن الملابس' },
        swatchHex: '#463325',
      },
      {
        name: { en: 'Black Anodized Aluminum', ar: 'ألمنيوم أسود مؤكسد' },
        application: { en: 'Cabinet Frames & Glazing Channels', ar: 'إطارات الخزائن والزجاج' },
        swatchHex: '#151515',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
        alt: {
          en: 'Completed floating media console with warm concealed lighting and wall mouldings',
          ar: 'وحدة التلفاز المعلقة المنفذة مع الإضاءة المخفية الدافئة والبانوهات الجدارية',
        },
        caption: {
          en: 'Fig. 01 — Completed floating media console & backlit moulding elevation.',
          ar: 'شكل ٠١ — وحدة التلفاز المعلقة المنفذة والواجهة الجدارية المضاءة.',
        },
        orientation: 'square',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167371713_6750d353.jpg',
        alt: {
          en: 'Detail of smoked glass wardrobe with vertical warm linear LED lighting',
          ar: 'تفصيل خزانة الزجاج المدخن مع الإضاءة الخطية الرأسية الدافئة',
        },
        caption: {
          en: 'Fig. 02 — Vertical LED profile integration inside smoked glass cabinetry.',
          ar: 'شكل ٠٢ — دمج شرائط الإضاءة الرأسية داخل خزائن الزجاج المدخن.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167358191_3a874e93.jpg',
        alt: {
          en: 'Eng. Ahmed Hassan inspecting the completed backlit walk-in dressing room',
          ar: 'المهندس أحمد حسن خلال تفقد غرفة الملابس المضاءة بعد اكتمال التنفيذ',
        },
        caption: {
          en: 'Fig. 03 — Walk-in dressing room handover inspection on site.',
          ar: 'شكل ٠٣ — معاينة التسليم النهائي لغرفة الملابس في الموقع.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167366894_f8a483ab.jpg',
        alt: {
          en: 'Eng. Ahmed Hassan inside the finished master bedroom suite',
          ar: 'المهندس أحمد حسن داخل غرفة النوم الرئيسية بعد اكتمال التشطيب',
        },
        caption: {
          en: 'Fig. 04 — Master suite acoustic wall paneling, mirror strip, and warm chandelier.',
          ar: 'شكل ٠٤ — تجاليد الجدران وشريحة المرآة والإضاءة الرئيسية في الجناح المكتمل.',
        },
        orientation: 'landscape',
      },
    ],
    beforeAfter: {
      afterImage: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
      beforeLabel: { en: 'Architectural Elevation Study', ar: 'دراسة الواجهة المعمارية' },
      afterLabel: { en: 'Completed Site Execution', ar: 'التنفيذ المكتمل بالموقع' },
      caption: {
        en: 'Comparison between monochrome architectural line study and the completed warm-lit media wall.',
        ar: 'مقارنة بين الدراسة الخطية المعمارية والواجهة المنفذة بالإضاءة الدافئة.',
      },
    },
  },
  {
    slug: 'horizon-open-plan-residence',
    number: '02',
    title: {
      en: 'Horizon Open-Plan Residence',
      ar: 'شقة هورايزون ذات الفراغ المفتوح',
    },
    subtitle: {
      en: 'Fluid Living, Dining & Open Kitchen Architecture',
      ar: 'تناغم فراغي بين الاستقبال والسفرة والمطبخ المفتوح',
    },
    primaryCategory: 'apartments',
    categories: ['residential', 'apartments'],
    status: 'visualization',
    featured: true,
    heroImage: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
    coverOrientation: 'landscape',
    scope: {
      en: 'Space Planning, Full 3D Architectural Visualization, Lighting & Material Direction',
      ar: 'تخطيط الفراغات، التصور المعماري ثلاثي الأبعاد، وتصميم الإضاءة والخامات',
    },
    concept: [
      {
        en: 'Designed around an uninterrupted spatial axis, Horizon Residence unites formal reception, dining, family hearth, and an open culinary bar within a single calm architectural language.',
        ar: 'صُممت شقة هورايزون حول محور بصري مفتوح يجمع بين الصالون الرسمي ومنطقة السفرة وجلسة المعيشة والمدفأة والمطبخ المفتوح بلغة معمارية واحدة هادئة.',
      },
      {
        en: 'Soft ivory plaster walls with gently radiused corners guide circulation effortlessly, anchored by vertical walnut cladding, dark reflective glass slits, matte taupe kitchen joinery, and magnetic recessed ceiling tracks.',
        ar: 'تقود الجدران العاجية ذات الحواف المنحنية حركة الساكنين بانسيابية، وترتكز التكوينات على تجاليد خشب الجوز الرأسية وفواصل الزجاج الداكن وخزائن المطبخ الرمادية الدافئة وإضاءة المسارات المغناطيسية.',
      },
    ],
    architecturalNotes: [
      {
        en: 'Dual-zone reception pairing curved bouclé sofas and charcoal velvet lounge chairs around sculpted walnut plinth tables.',
        ar: 'منطقتا جلوس متكاملتان تجمعان بين الأرائك المنحنية والكراسي المخملية الرمادية حول طاولات من خشب الجوز.',
      },
      {
        en: 'Monolithic living wall integrating slatted walnut acoustics, flush upper storage, and a linear hearth.',
        ar: 'جدار معيشة متكامل يجمع بين الخشب المضلع ووحدات التخزين المخفية والمدفأة الخطية.',
      },
      {
        en: 'Calacatta-veined marble waterfall breakfast bar bridging the matte greige kitchen with the family lounge.',
        ar: 'كاونتر رخامي متصل بتعريقات الكلكتا يربط المطبخ المطفي بجلسة المعيشة العائلية.',
      },
      {
        en: 'Entry threshold defined by custom sculptural line-art relief, full-height backlit mirror, and walnut flush door.',
        ar: 'مدخل مميز يضم عملاً فنياً خطياً ومرآة ممتدة بإضاءة خلفية وباباً رئيسياً من خشب الجوز.',
      },
    ],
    materials: [
      {
        name: { en: 'Natural Walnut Veneer', ar: 'قشرة خشب الجوز الطبيعي' },
        application: { en: 'Fluted Wall Cladding & Millwork', ar: 'تجاليد الجدران والأعمال الخشبية' },
        swatchHex: '#7A5F49',
      },
      {
        name: { en: 'Calacatta Veined Stone', ar: 'رخام كلكتا المعرق' },
        application: { en: 'Kitchen Waterfall Island & Backsplash', ar: 'جزيرة المطبخ وتجاليد الحائط' },
        swatchHex: '#E8E5DF',
      },
      {
        name: { en: 'Warm Greige Porcelain', ar: 'بورسلين رمادي دافئ' },
        application: { en: 'Continuous Floor Plane', ar: 'الأرضيات المتصلة للفراغ' },
        swatchHex: '#B6AEA3',
      },
      {
        name: { en: 'Cognac Velvet & Charcoal Weave', ar: 'مخمل كونيـاك ونسيج فحمي' },
        application: { en: 'Dining & Lounge Seating', ar: 'تنجيد السفرة والاستقبال' },
        swatchHex: '#8E6443',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
        alt: {
          en: 'Panoramic view across dining table, formal lounge, and linear fireplace living room',
          ar: 'منظور بانورامي يجمع منطقة السفرة والصالون الرسمي وغرفة المعيشة بالمدفأة الخطية',
        },
        caption: {
          en: 'Fig. 01 — Sweeping sightline connecting dining, formal lounge, and fireplace.',
          ar: 'شكل ٠١ — محور بصري يربط منطقة السفرة والاستقبال بالمدفأة الخطية.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167408159_6a6481e3.jpg',
        alt: {
          en: 'Formal living lounge with curved ivory seating and walnut wall paneling',
          ar: 'صالون الاستقبال الرسمي بأرائك عاجية منحنية وتجاليد خشب الجوز',
        },
        caption: {
          en: 'Fig. 02 — Formal reception salon with walnut & dark-mirror vertical rhythm.',
          ar: 'شكل ٠٢ — الصالون الرسمي بإيقاع رأسي من خشب الجوز والمرايا الداكنة.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg',
        alt: {
          en: 'Family living area with monolithic media wall and glowing linear fireplace',
          ar: 'منطقة المعيشة العائلية بجدار التلفاز المتكامل والمدفأة الخطية',
        },
        caption: {
          en: 'Fig. 03 — Monolithic media wall, slatted walnut niche, and linear hearth.',
          ar: 'شكل ٠٣ — جدار المعيشة والمدفأة الخطية وتجويفات العرض المضاءة.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167414118_3d6c3573.jpg',
        alt: {
          en: 'Dining salon with oval stone table, cognac velvet chairs, and sculptural walnut panel',
          ar: 'منطقة السفرة بطاولة بيضاوية وكراسي مخملية ولوحة جوز محفورة',
        },
        caption: {
          en: 'Fig. 04 — Sculpted dining zone with backlit vertical mirror and walnut panelling.',
          ar: 'شكل ٠٤ — منطقة السفرة مع مرآة رأسية مضاءة وتجليد خشبي بارز.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167441033_8084cafa.jpg',
        alt: {
          en: 'Minimalist open kitchen with matte taupe cabinetry and marble waterfall bar',
          ar: 'مطبخ مفتوح بتصميم هادئ وخزائن رمادية دافئة وكاونتر رخامي',
        },
        caption: {
          en: 'Fig. 05 — Open culinary zone with matte taupe cabinetry and dark appliances.',
          ar: 'شكل ٠٥ — المطبخ المفتوح بخزائن مطفية وأجهزة مدمجة سوداء.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167410049_7ea2c447.jpg',
        alt: {
          en: 'Plaster relief wall artwork framing the transition to the open kitchen and living room',
          ar: 'عمل فني جصي بارز يؤطر الانتقال نحو المطبخ المفتوح وغرفة المعيشة',
        },
        caption: {
          en: 'Fig. 06 — Framed sculptural plaster relief anchoring the central partition.',
          ar: 'شكل ٠٦ — عمل فني بارز يرسخ التوازن البصري على الجدار الوسطي المنحني.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167432364_2d093607.jpg',
        alt: {
          en: 'Entry foyer with minimalist black line-art feature wall and walnut entrance door',
          ar: 'بهو المدخل مع الجدار الفني الخطي وباب المدخل الخشبي',
        },
        caption: {
          en: 'Fig. 07 — Entry threshold overlooking the continuous porcelain floor and open plan.',
          ar: 'شكل ٠٧ — مدخل الشقة المطل على الامتداد المفتوح والأرضيات المتصلة.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167434223_a742ecfd.jpg',
        alt: {
          en: 'Family modular sectional sofa directly aligned with the open kitchen island',
          ar: 'أريكة المعيشة المعيارية بمحور مباشر مع جزيرة المطبخ المفتوح',
        },
        caption: {
          en: 'Fig. 08 — Family lounge and breakfast bar spatial relationship.',
          ar: 'شكل ٠٨ — العلاقة الفراغية بين جلسة المعيشة العائلية وبار الإفطار.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167438047_dc91f446.jpg',
        alt: {
          en: 'Kitchen wet zone with under-cabinet LED wash over veined marble and foyer wall art',
          ar: 'منطقة التحضير بالمطبخ مع إضاءة خطية فوق الرخام وجدار المدخل الفني',
        },
        caption: {
          en: 'Fig. 09 — Linear LED detailing across kitchen cabinetry and foyer transition.',
          ar: 'شكل ٠٩ — تفاصيل الإضاءة الخطية في خزائن المطبخ والمدخل.',
        },
        orientation: 'landscape',
      },
    ],
    beforeAfter: {
      afterImage: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg',
      beforeLabel: { en: 'Architectural Concept Grid', ar: 'الشبكة المعمارية الأولية' },
      afterLabel: { en: 'Final 3D Materiality', ar: 'التصور النهائي للخامات' },
      caption: {
        en: 'Exploring the transition from structural proportioning to warm walnut and firelight atmosphere.',
        ar: 'استعراض التحول من خطوط النسب الهندسية إلى دفء خشب الجوز وأجواء المدفأة.',
      },
    },
  },
  {
    slug: 'monolithic-stone-walnut-bath',
    number: '03',
    title: {
      en: 'Monolithic Stone & Walnut Bath',
      ar: 'حمّام الحجر المونوليثي وخشب الجوز',
    },
    subtitle: {
      en: 'Tactile Spa Architecture in Veined Limestone & Dark Timber',
      ar: 'عمارة داخلية هادئة بالحجر المعرق والخشب الداكن',
    },
    primaryCategory: 'interior-details',
    categories: ['residential', 'interior-details'],
    status: 'visualization',
    featured: true,
    heroImage: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
    coverOrientation: 'landscape',
    scope: {
      en: 'Interior Detailing, Wet-Zone Architecture, Stone & Lighting Specification',
      ar: 'تصميم التفاصيل الداخلية، عمارة الحمامات، وتوصيف الحجر والإضاءة',
    },
    concept: [
      {
        en: 'Treated as an architectural volume rather than a utility room, this bathroom composes full-height veined stone slabs against a floor-to-ceiling flush walnut door and matte black brassware.',
        ar: 'صُمم هذا الحمّام كفراغ معماري متكامل يزاوج بين ألواح الحجر الطبيعي المعرق وباب خشب الجوز الممتد بكامل الارتفاع مع خلاطات سوداء مطفية.',
      },
      {
        en: 'Indirect linear lighting wraps the full-height mirror, cantilevers beneath the double-tier slate vanity, and softly illuminates recessed monolithic niches within the walk-in shower.',
        ar: 'تلتف الإضاءة الخطية المخفية حول المرآة الرأسية وأسفل وحدة الحوض المعلقة ذات المستويين، وتضيء التجويفات الجدارية المدمجة داخل منطقة الاستحمام بهدوء مدروس.',
      },
    ],
    architecturalNotes: [
      {
        en: 'Double-tier cantilevered dark stone and timber vanity with countertop sculptural vessel basin.',
        ar: 'وحدة حوض معلقة بمستويين من الحجر الداكن والخشب مع حوض علوي منحوت.',
      },
      {
        en: 'Floor-to-ceiling flush walnut door panel creating a seamless vertical architectural datum.',
        ar: 'باب خشب جوز مخفي الإطار وممتد حتى السقف لتحقيق استمرارية رأسية نقية.',
      },
      {
        en: 'Recessed four-tier illuminated shower niches paired with frameless glass and matte black rain shower.',
        ar: 'تجويفات جدارية مضاءة داخل منطقة الاستحمام مع فاصل زجاجي نقي وإكسسوارات سوداء مطفية.',
      },
    ],
    materials: [
      {
        name: { en: 'Veined Taupe Marble Slab', ar: 'ألواح رخام رمادي معرق' },
        application: { en: 'Feature Wall & Wet Zone', ar: 'الجدار الرئيسي ومنطقة الاستحمام' },
        swatchHex: '#9C9488',
      },
      {
        name: { en: 'Smoked Walnut Timber', ar: 'خشب الجوز المدخن' },
        application: { en: 'Flush Door & Concealed Cistern Volume', ar: 'الباب الكامل وتجليد الصندوق المخفي' },
        swatchHex: '#4E3F33',
      },
      {
        name: { en: 'Matte Black Architectural Steel', ar: 'معدن أسود مطفي' },
        application: { en: 'Brassware, Heated Rail & Framing', ar: 'الخلاطات وحامل المناشف والإطارات' },
        swatchHex: '#181818',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
        alt: {
          en: 'Bathroom vanity elevation with backlit full-height mirror and veined stone shower',
          ar: 'واجهة الحوض بمرآة كاملة بإضاءة خلفية ومنطقة استحمام مكسوة بالرخام المعرق',
        },
        caption: {
          en: 'Fig. 01 — Full-height backlit mirror, cantilevered dark vanity, and veined stone wet zone.',
          ar: 'شكل ٠١ — المرآة الرأسية المضاءة ووحدة الحوض المعلقة ومنطقة الاستحمام الحجرية.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167463218_47cdad74.jpg',
        alt: {
          en: 'Flush full-height walnut door and illuminated recessed shower niches',
          ar: 'باب خشب الجوز الممتد بكامل الارتفاع والتجويفات المضاءة داخل الاستحمام',
        },
        caption: {
          en: 'Fig. 02 — Flush full-height walnut door and recessed backlit storage niches.',
          ar: 'شكل ٠٢ — باب الجوز الكامل والتجويفات الجدارية المضاءة بتفصيل دقيق.',
        },
        orientation: 'landscape',
      },
    ],
  },
  {
    slug: 'medical-center-atrium',
    number: '04',
    title: {
      en: 'Medical Center & Atrium Execution',
      ar: 'المركز الطبي والبهو الرئيسي',
    },
    subtitle: {
      en: 'Commercial Healthcare Architecture — Atrium, Reception & Clinical Corridors',
      ar: 'تنفيذ معماري لمشروع طبي — البهو المزدوج، الاستقبال والممرات',
    },
    primaryCategory: 'commercial',
    categories: ['commercial'],
    status: 'completed',
    featured: true,
    heroImage: '/assets/aistudio/FB_IMG_1796167378911_5071ede4.jpg',
    coverOrientation: 'portrait',
    scope: {
      en: 'Commercial Interior Finishing, Circulation Detailing & On-Site Engineering Execution',
      ar: 'التشطيبات التجارية والطبية، تنظيم الحركة، والإشراف والتنفيذ الميداني',
    },
    concept: [
      {
        en: 'Large-scale healthcare environments demand durability, visual legibility, and effortless wayfinding. This realized medical center combines bright veined marble surfaces, polished high-traffic porcelain flooring, and clear chromatic zoning.',
        ar: 'تتطلب المشاريع الطبية الكبرى توازناً دقيقاً بين المتانة العالية ووضوح المسارات وسهولة التوجيه؛ حيث يجمع هذا المركز الطبي المنفذ بين تجاليد الرخام الفاتح وأرضيات البورسلين عالية التحمل وتحديد مسارات الحركة بوضوح.',
      },
      {
        en: 'From the double-height curved mezzanine atrium to the emergency reception desk and inpatient clinical corridors, every junction was overseen on site for clean execution and institutional longevity.',
        ar: 'بدءاً من البهو الرئيسي ذي الارتفاع المزدوج والميزانين المنحني، وصولاً إلى استقبال الطوارئ والممرات الداخلية، جرى تنفيذ وإشراف جميع التفاصيل الميدانية لضمان أعلى كفاءة تشغيلية.',
      },
    ],
    architecturalNotes: [
      {
        en: 'Double-height curved atrium lobby uniting reception, elevator bank, and mezzanine circulation.',
        ar: 'بهو استقبال رئيسي بارتفاع مزدوج يربط الاستقبال والمصاعد بدور الميزانين.',
      },
      {
        en: 'Diagonal polished floor tiling bordered by inlaid wayfinding bands guiding visitors through clinical wings.',
        ar: 'بلاط أرضيات مصقول بتطعيمات طولية تحدد مسارات الحركة بوضوح عبر الأجنحة الطبية.',
      },
      {
        en: 'Veined marble reception counters and durable wall protection rails engineered for high daily footfall.',
        ar: 'كاونترات استقبال مكسوة بالرخام وحواجز حماية جدارية مصممة للاستخدام المكثف.',
      },
    ],
    materials: [
      {
        name: { en: 'Polished Veined Marble', ar: 'رخام معرق مصقول' },
        application: { en: 'Reception Desks & Lobby Cladding', ar: 'كاونترات الاستقبال وتجاليد البهو' },
        swatchHex: '#DCDAD5',
      },
      {
        name: { en: 'Heavy-Duty Granite & Porcelain', ar: 'جرانيت وبورسلين عالي التحمل' },
        application: { en: 'Atrium & Corridor Flooring', ar: 'أرضيات البهو والممرات' },
        swatchHex: '#8E9193',
      },
      {
        name: { en: 'Architectural Curtain Glass', ar: 'واجهات زجاجية معمارية' },
        application: { en: 'Curved Building Envelope', ar: 'الواجهة المنحنية للمبنى' },
        swatchHex: '#596F7B',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/FB_IMG_1796167378911_5071ede4.jpg',
        alt: {
          en: 'Completed clinical corridor with inlaid floor border and marble reception counter',
          ar: 'ممر طبي مكتمل بأرضيات محددة المسار وكاونتر استقبال رخامي',
        },
        caption: {
          en: 'Fig. 01 — Completed clinical wing corridor and marble-clad nursing reception.',
          ar: 'شكل ٠١ — ممر الأجنحة الطبية المنفذ وكاونتر الاستقبال الرخامي.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167374072_dc9fbfd9.jpg',
        alt: {
          en: 'Eng. Ahmed Hassan in the double-height curved atrium lobby of the medical center',
          ar: 'المهندس أحمد حسن في البهو المزدوج المنحني للمركز الطبي',
        },
        caption: {
          en: 'Fig. 02 — Double-height curved mezzanine atrium lobby during site walkthrough.',
          ar: 'شكل ٠٢ — البهو الرئيسي ذو الارتفاع المزدوج خلال الجولة الميدانية.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167376755_008e968d.jpg',
        alt: {
          en: 'Eng. Ahmed Hassan at the emergency wing corridor and veined marble reception',
          ar: 'المهندس أحمد حسن في جناح الطوارئ واستقبال الرخام',
        },
        caption: {
          en: 'Fig. 03 — Emergency department reception and marble wall cladding.',
          ar: 'شكل ٠٣ — استقبال قسم الطوارئ وتجاليد الرخام الجدارية.',
        },
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167381314_f9706253.jpg',
        alt: {
          en: 'Curved reflective glass curtain-wall exterior facade of the medical facility',
          ar: 'الواجهة الزجاجية المنحنية الخارجية للمبنى الطبي',
        },
        caption: {
          en: 'Fig. 04 — Exterior curved reflective glass facade.',
          ar: 'شكل ٠٤ — الواجهة الخارجية المنحنية من الزجاج العاكس.',
        },
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'private-limestone-villa',
    number: '05',
    title: {
      en: 'Private Limestone Villa — Architectural Execution',
      ar: 'فيلا الحجر الطبيعي — مرحلة التنفيذ المعماري',
    },
    subtitle: {
      en: 'Carved Stone Elevation, Custom Ironwork & Technical Terrace Detailing',
      ar: 'واجهات الحجر الطبيعي، الأعمال الحديدية وتفاصيل السطح',
    },
    primaryCategory: 'villas',
    categories: ['residential', 'villas'],
    status: 'execution',
    featured: false,
    heroImage: '/assets/aistudio/FB_IMG_1796167387520_c868acd5.jpg',
    coverOrientation: 'portrait',
    scope: {
      en: 'Exterior Cladding Supervision, Architectural Metalwork & On-Site Engineering',
      ar: 'الإشراف على تجاليد الواجهات، الأعمال المعدنية المعمارية والهندسة الميدانية',
    },
    concept: [
      {
        en: 'Documented directly during site execution, this private residence pairs natural sand-toned limestone facade cladding with deep basalt-grey entrance steps and custom ornamental wrought-iron gates.',
        ar: 'توثق هذه اللقطات الميدانية مرحلة تنفيذ فيلا خاصة تجمع بين واجهات الحجر الجيري الطبيعي ودرجات المدخل الرمادية الداكنة وبوابات الحديد المشغول.',
      },
      {
        en: 'Even technical rooftop elements are resolved architecturally: custom matte-black slatted steel enclosures conceal mechanical units while preserving airflow and clean terrace geometry.',
        ar: 'وحتى العناصر الخدمية على السطح حُلت معمارياً عبر أغطية معدنية شرائحية سوداء مطفية تخفي الوحدات الميكانيكية مع الحفاظ على التهوية ونقاء خطوط السطح.',
      },
    ],
    architecturalNotes: [
      {
        en: 'Natural carved limestone ashlar cladding with crisp reveals and clay-tile roof eaves.',
        ar: 'تجليد خارجي بالحجر الطبيعي بتقطيعات منتظمة مع أفاريز قرميدية.',
      },
      {
        en: 'Dark brushed granite threshold steps leading from the wrought-iron entry gate to the main portal.',
        ar: 'درجات مدخل من الجرانيت الداكن تقود من البوابة الحديدية إلى المدخل الرئيسي.',
      },
      {
        en: 'Bespoke louvered black steel rooftop enclosure integrating mechanical screening into the architecture.',
        ar: 'تجليد معدني شرائحي أسود لإخفاء الوحدات الميكانيكية على السطح بأسلوب معماري منظم.',
      },
    ],
    materials: [
      {
        name: { en: 'Natural Limestone Cladding', ar: 'حجر طبيعي للواجهات' },
        application: { en: 'Exterior Facade Massing', ar: 'الكتل والواجهات الخارجية' },
        swatchHex: '#CFC5B3',
      },
      {
        name: { en: 'Matte Black Louvered Steel', ar: 'حديد شرائحي أسود مطفي' },
        application: { en: 'Gates & Mechanical Enclosures', ar: 'البوابات وأغطية الوحدات الميكانيكية' },
        swatchHex: '#191A1C',
      },
      {
        name: { en: 'Flamed Dark Granite', ar: 'جرانيت داكن معالج' },
        application: { en: 'Entrance Threshold Steps', ar: 'درجات وأرضيات المدخل' },
        swatchHex: '#4A4D50',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/FB_IMG_1796167387520_c868acd5.jpg',
        alt: {
          en: 'Eng. Ahmed Hassan inspecting the limestone facade and wrought-iron entry gate on site',
          ar: 'المهندس أحمد حسن خلال الإشراف الميداني على واجهة الفيلا الحجرية والمدخل',
        },
        caption: {
          en: 'Fig. 01 — Limestone facade cladding, granite steps, and entry gate during execution.',
          ar: 'شكل ٠١ — واجهة الحجر الطبيعي ودرجات المدخل وبوابة الحديد خلال التنفيذ.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167385097_e1493359.jpg',
        alt: {
          en: 'Eng. Ahmed Hassan beside the custom black slatted steel mechanical enclosure on the villa roof',
          ar: 'المهندس أحمد حسن بجوار التجليد المعدني الشرائحي لإخفاء الوحدات على السطح',
        },
        caption: {
          en: 'Fig. 02 — Custom slatted black steel architectural screening for rooftop MEP units.',
          ar: 'شكل ٠٢ — غطاء معدني شرائحي مصمم خصيصاً لتنظيم وإخفاء الوحدات الميكانيكية بالسطح.',
        },
        orientation: 'portrait',
      },
    ],
  },
  {
    slug: 'family-villa-junior-suites',
    number: '06',
    title: {
      en: 'Family Villa — Bespoke Junior Suites & Bath',
      ar: 'فيلا عائلية — أجنحة الأبناء والحمّام الخاص',
    },
    subtitle: {
      en: 'Architectural Millwork, Playful Geometry & Sculptural Bathroom Design',
      ar: 'نجارة معمارية مبتكرة وهندسة مبهجة لأجنحة الأبناء والحمّام',
    },
    primaryCategory: 'villas',
    categories: ['residential', 'villas', 'interior-details'],
    status: 'visualization',
    featured: false,
    heroImage: '/assets/aistudio/FB_IMG_1796167508384_d9b6e032.jpg',
    coverOrientation: 'portrait',
    scope: {
      en: 'Private Villa Junior Suites, Custom Architectural Millwork & Bathroom Visualization',
      ar: 'تصميم أجنحة الأبناء، النجارة المعمارية الخاصة، وتصور الحمّام ثلاثي الأبعاد',
    },
    concept: [
      {
        en: 'Children and youth spaces within a luxury villa deserve the same architectural rigor as formal reception rooms. Each suite translates imagination into bespoke timber joinery, restrained pastel palettes, and adaptable study and storage zones.',
        ar: 'تستحق أجنحة الأبناء في الفيلات الخاصة ذات الدقة المعمارية التي تحظى بها فراغات الاستقبال؛ حيث يترجم كل جناح الخيال والمرح إلى نجارة خشبية متقنة ولوحات ألوان هادئة ومساحات دراسة وتخزين مرنة.',
      },
      {
        en: 'From a two-level gabled timber play mezzanine to a serene dove-grey bedroom and a fluted-brass junior bathroom overlooking the garden, every room balances character with architectural longevity.',
        ar: 'بدءاً من الميزانين الخشبي ذي الواجهة المعمارية المبهجة، ومروراً بغرف النوم الهادئة، وصولاً إلى الحمّام ذي الوحدة النحاسية المضلعة المطلة على الحديقة، يجمع التصميم بين الشخصية المميزة والاتزان البصري.',
      },
    ],
    architecturalNotes: [
      {
        en: 'Custom architectural timber loft integrating a sleeping/play mezzanine, timber slide, climbing holds, and indoor swing.',
        ar: 'ميزانين خشبي مصمم خصيصاً يجمع بين منطقة اللعب العلوية والمنزلق الخشبي والأرجوحة الداخلية.',
      },
      {
        en: 'Junior bath pairing reeded brass-framed shower glass, sculptural freestanding tub, and fluted brass vanity cabinetry.',
        ar: 'حمّام خاص يجمع بين الزجاج المضلع بإطار نحاسي وحوض استحمام منحوت ووحدة مغسلة مضلعة بلون النحاس.',
      },
      {
        en: 'Tailored youth bedrooms featuring fluted acoustic panels, integrated study alcoves, and custom sculpted chandeliers.',
        ar: 'غرف نوم للشباب والأطفال بتجاليد جدارية مضلعة ومكاتب دراسة مدمجة ووحدات إضاءة منحوتة.',
      },
    ],
    materials: [
      {
        name: { en: 'Natural Pale Oak', ar: 'خشب بلوط فاتح طبيعي' },
        application: { en: 'Loft Structure & Flooring', ar: 'هيكل الميزانين والأرضيات' },
        swatchHex: '#C5B69F',
      },
      {
        name: { en: 'Fluted Brushed Brass', ar: 'نحاس مصقول مضلع' },
        application: { en: 'Vanity Cabinetry & Shower Trim', ar: 'وحدة المغسلة وإطار الزجاج' },
        swatchHex: '#B69A64',
      },
      {
        name: { en: 'Slate & Powder Blue Ceramic', ar: 'سيراميك أزرق هادئ ومضلع' },
        application: { en: 'Bath Walls & Fluted Accents', ar: 'جدران الحمّام والتجاليد' },
        swatchHex: '#8EA7B5',
      },
    ],
    gallery: [
      {
        src: '/assets/aistudio/FB_IMG_1796167508384_d9b6e032.jpg',
        alt: {
          en: 'Custom timber mezzanine playhouse loft with slide and indoor swing',
          ar: 'ميزانين خشبي مصمم خصيصاً لغرفة الأطفال مع منزلق وأرجوحة داخلية',
        },
        caption: {
          en: 'Fig. 01 — Bespoke gabled timber play mezzanine beside full-height garden glazing.',
          ar: 'شكل ٠١ — ميزانين اللعب الخشبي بجوار الواجهات الزجاجية المطلة على الحديقة.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167473331_6b3e29af.jpg',
        alt: {
          en: 'Junior bathroom with sculptural blue pebble freestanding tub and reeded glass shower',
          ar: 'حمّام بحوض استحمام منحوت باللون الأزرق الهادئ وزجاج مضلع بإطار نحاسي',
        },
        caption: {
          en: 'Fig. 02 — Sculptural freestanding tub framed by reeded glass and garden view.',
          ar: 'شكل ٠٢ — حوض الاستحمام المنحوت مؤطراً بالزجاج المضلع وإطلالة الحديقة.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167481022_ffa3d080.jpg',
        alt: {
          en: 'Fluted brass vanity cabinet with striped ceramic tile wall and oval mirror',
          ar: 'وحدة مغسلة مضلعة بلون النحاس مع بلاط رأسي ومرآة بيضاوية',
        },
        caption: {
          en: 'Fig. 03 — Fluted brass vanity elevation with custom oval framed mirror.',
          ar: 'شكل ٠٣ — واجهة المغسلة المضلعة بلون النحاس والمرآة البيضاوية.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167476699_8a49f1f6.jpg',
        alt: {
          en: 'Youth bedroom with fluted navy wall panels, sculpted headboard, and globe chandelier',
          ar: 'غرفة نوم بتجاليد كحلية مضلعة وخلفية سرير منحنية وثريا كروية',
        },
        caption: {
          en: 'Fig. 04 — Youth suite with fluted navy panels and sculptural chandelier.',
          ar: 'شكل ٠٤ — جناح شبابي بتجاليد كحلية مضلعة وثريا معمارية.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167479103_f4decdd7.jpg',
        alt: {
          en: 'Custom built-in study desk and arched wardrobe doors in youth suite',
          ar: 'مكتب دراسة مدمج وخزائن بأبواب مقوسة في جناح الأبناء',
        },
        caption: {
          en: 'Fig. 05 — Integrated study desk, backlit shelves, and custom wardrobe joinery.',
          ar: 'شكل ٠٥ — مكتب الدراسة المدمج والرفوف المضاءة ونجارة الخزائن.',
        },
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167516715_f28ece02.jpg',
        alt: {
          en: 'Soft dove-grey and dusty-rose junior bedroom with ring LED chandelier',
          ar: 'غرفة نوم هادئة بالرمادي والوردي الترابي مع وحدة إضاءة حلقية',
        },
        caption: {
          en: 'Fig. 06 — Serene dove-grey and muted blush suite with fluted vanity alcove.',
          ar: 'شكل ٠٦ — جناح هادئ بالرمادي والوردي الترابي مع ركن تسريحة مضلع.',
        },
        orientation: 'square',
      },
    ],
  },
];

/** Returns ONLY categories that are actively supported by uploaded projects */
export function getActiveCategories(): ProjectCategoryId[] {
  const present = new Set<ProjectCategoryId>();
  projects.forEach((p) => {
    p.categories.forEach((cat) => present.add(cat));
  });
  const ordered: ProjectCategoryId[] = [
    'residential',
    'villas',
    'apartments',
    'commercial',
    'offices',
    'hospitality',
    'interior-details',
  ];
  return ordered.filter((c) => present.has(c));
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectItem;
  next: ProjectItem;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
