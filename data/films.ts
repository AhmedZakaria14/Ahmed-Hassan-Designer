import type { LocalizedText } from './site';

export type FilmCategory = 'walkthrough' | 'completed' | 'concept' | 'behind-the-scenes';

export interface FilmItem {
  id: string;
  number: string;
  projectSlug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: FilmCategory;
  aspect: 'landscape' | 'portrait';
  duration: string;
  poster: string;
  /** Optional direct MP4/WebM URL when real video files are uploaded into /public/videos/ or CDN */
  videoUrl?: string;
  /** Curated real project frames played in smooth cinematic Ken Burns sequence when videoUrl is not yet attached */
  frames: {
    src: string;
    caption: LocalizedText;
  }[];
  description: LocalizedText;
}

export const FILM_CATEGORY_LABELS: Record<FilmCategory, LocalizedText> = {
  walkthrough: { en: 'Architectural Walkthrough', ar: 'جولة معمارية' },
  completed: { en: 'Completed Project', ar: 'مشروع منفذ' },
  concept: { en: 'Design Concept', ar: 'دراسة تصميمية' },
  'behind-the-scenes': { en: 'Site Execution', ar: 'من كواليس التنفيذ' },
};

/**
 * Editable Films & Motion Reels Archive
 * Supports both 16:9 landscape and 9:16 portrait reels without awkward cropping.
 * Drop real MP4 URLs into `videoUrl` to switch seamlessly from Cinema Storyboard Reel to native video playback.
 */
export const films: FilmItem[] = [
  {
    id: 'film-horizon-walkthrough',
    number: '01',
    projectSlug: 'horizon-open-plan-residence',
    title: {
      en: 'Horizon Residence — Spatial Walkthrough',
      ar: 'شقة هورايزون — جولة فراغية متكاملة',
    },
    subtitle: {
      en: 'Movement from Entry Foyer through Dining, Hearth & Open Kitchen',
      ar: 'انتقال بصري من بهو المدخل عبر السفرة والمدفأة والمطبخ المفتوح',
    },
    category: 'walkthrough',
    aspect: 'landscape',
    duration: '01:24',
    poster: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
    description: {
      en: 'A slow architectural study tracing the continuous daylight axis, walnut paneling rhythm, linear hearth, and Calacatta kitchen island of Horizon Open-Plan Residence.',
      ar: 'دراسة بصرية هادئة تتبع محور الإضاءة الطبيعية وإيقاع تجاليد الجوز والمدفأة الخطية وجزيرة المطبخ الرخامية في شقة هورايزون.',
    },
    frames: [
      {
        src: '/assets/aistudio/FB_IMG_1796167432364_2d093607.jpg',
        caption: { en: '01 — Entry Foyer & Line-Art Threshold', ar: '٠١ — بهو المدخل والجدار الفني' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167414118_3d6c3573.jpg',
        caption: { en: '02 — Sculpted Walnut Dining Salon', ar: '٠٢ — منطقة السفرة وتجليد الجوز' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167408159_6a6481e3.jpg',
        caption: { en: '03 — Formal Reception Lounge', ar: '٠٣ — صالون الاستقبال الرسمي' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg',
        caption: { en: '04 — Monolithic Hearth & Family Living', ar: '٠٤ — جدار المدفأة والمعيشة العائلية' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167441033_8084cafa.jpg',
        caption: { en: '05 — Minimalist Taupe & Marble Kitchen', ar: '٠٥ — المطبخ المفتوح بالرخام والرمادي الدافئ' },
      },
    ],
  },
  {
    id: 'film-master-suite-reel',
    number: '02',
    projectSlug: 'private-master-suite',
    title: {
      en: 'Private Master Suite — Nocturnal Light Study',
      ar: 'الجناح الرئيسي — دراسة الإضاءة الليلية',
    },
    subtitle: {
      en: 'Vertical Reel — Completed Joinery, Smoked Glass & On-Site Handover',
      ar: 'فيلم رأسي — النجارة المنفذة والزجاج المدخن ومعاينة التسليم',
    },
    category: 'completed',
    aspect: 'portrait',
    duration: '00:52',
    poster: '/assets/aistudio/FB_IMG_1796167371713_6750d353.jpg',
    description: {
      en: 'Vertical architectural reel capturing warm grazing light beneath the cantilevered media console and inside the smoked-glass walk-in dressing sanctuary.',
      ar: 'لقطات رأسية تبرز الإضاءة الدافئة أسفل الوحدة المعلقة وداخل خزائن غرفة الملابس بالزجاج المدخن بعد اكتمال التنفيذ.',
    },
    frames: [
      {
        src: '/assets/aistudio/FB_IMG_1796167371713_6750d353.jpg',
        caption: { en: '01 — Vertical Linear LED Profile Detail', ar: '٠١ — تفصيل الإضاءة الخطية الرأسية' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167358191_3a874e93.jpg',
        caption: { en: '02 — Walk-In Dressing Room Inspection', ar: '٠٢ — تفقد غرفة الملابس المنفذة' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
        caption: { en: '03 — Cantilevered Media Console Glow', ar: '٠٣ — إضاءة وحدة التلفاز المعلقة' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167366894_f8a483ab.jpg',
        caption: { en: '04 — Master Suite Completed Atmosphere', ar: '٠٤ — الجناح الرئيسي المكتمل' },
      },
    ],
  },
  {
    id: 'film-monolithic-bath',
    number: '03',
    projectSlug: 'monolithic-stone-walnut-bath',
    title: {
      en: 'Monolithic Stone & Walnut — Material Study',
      ar: 'حمّام الحجر والجوز — دراسة الخامات والضوء',
    },
    subtitle: {
      en: 'Veined Marble, Flush Walnut & Architectural Backlighting',
      ar: 'الرخام المعرق وباب الجوز الكامل والإضاءة المخفية',
    },
    category: 'concept',
    aspect: 'landscape',
    duration: '00:46',
    poster: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
    description: {
      en: 'An atmospheric exploration of natural stone veining, cantilevered vanity planes, and warm concealed illumination.',
      ar: 'استكشاف هادئ لتعريقات الحجر الطبيعي وتوازن الخطوط المعلقة والإضاءة المعمارية المخفية.',
    },
    frames: [
      {
        src: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
        caption: { en: '01 — Vanity Elevation & Wet Zone', ar: '٠١ — واجهة الحوض ومنطقة الاستحمام' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167463218_47cdad74.jpg',
        caption: { en: '02 — Flush Walnut Door & Recessed Niches', ar: '٠٢ — باب الجوز الكامل والتجويفات المضاءة' },
      },
    ],
  },
  {
    id: 'film-site-supervision',
    number: '04',
    projectSlug: 'private-limestone-villa',
    title: {
      en: 'On Site — Villa & Medical Center Supervision',
      ar: 'من الموقع — الإشراف الميداني على التنفيذ',
    },
    subtitle: {
      en: 'Vertical Behind-the-Scenes — Eng. Ahmed Hassan Across Active Sites',
      ar: 'لقطات ميدانية رأسية — المهندس أحمد حسن في مواقع التنفيذ',
    },
    category: 'behind-the-scenes',
    aspect: 'portrait',
    duration: '01:08',
    poster: '/assets/aistudio/FB_IMG_1796167387520_c868acd5.jpg',
    description: {
      en: 'Real site documentation following Eng. Ahmed Hassan across limestone villa facades, rooftop architectural metalwork, and completed medical center atriums.',
      ar: 'توثيق ميداني حقيقي يرافق المهندس أحمد حسن بين واجهات الفيلا الحجرية وتفاصيل السطح المعدنية والبهو الرئيسي للمركز الطبي.',
    },
    frames: [
      {
        src: '/assets/aistudio/FB_IMG_1796167387520_c868acd5.jpg',
        caption: { en: '01 — Limestone Villa Entry Supervision', ar: '٠١ — الإشراف على مدخل الفيلا الحجرية' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167385097_e1493359.jpg',
        caption: { en: '02 — Rooftop Louvered Steel Detail', ar: '٠٢ — تفصيل الغطاء المعدني الشرائحي' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167378911_5071ede4.jpg',
        caption: { en: '03 — Completed Medical Wing Corridor', ar: '٠٣ — الممر الطبي بعد اكتمال التشطيب' },
      },
      {
        src: '/assets/aistudio/FB_IMG_1796167374072_dc9fbfd9.jpg',
        caption: { en: '04 — Double-Height Atrium Lobby', ar: '٠٤ — البهو المزدوج للمركز الطبي' },
      },
    ],
  },
];
