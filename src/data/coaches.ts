import { Language } from '../types/language';

export type CoachMetricKey = 'programDesign' | 'coachManner' | 'progressImpact' | 'regimenEnjoyment';

export interface CoachMetricScores {
  programDesign: number;
  coachManner: number;
  progressImpact: number;
  regimenEnjoyment: number;
}

export interface CoachGymLocation {
  id: string;
  name: string;
  district: string;
  city: string;
  address: string;
}

export interface CoachReview {
  id: string;
  clientName: string;
  goal: string;
  date: string;
  summary: string;
  overall: number;
  scores: CoachMetricScores;
}

export interface CoachStats {
  classesDelivered: number;
  clientsServed: number;
  programsDesigned: number;
  transformations: number;
}

export interface CoachPreview {
  id: string;
  slug: string;
  name: string;
  specialty: string;
  headline: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  clients: number;
  classesDelivered: number;
  programsDesigned: number;
  image: string;
  gyms: CoachGymLocation[];
  reviewSummary: CoachMetricScores & { overall: number; total: number };
  stats: CoachStats;
}

export interface CoachProfile extends CoachPreview {
  bio: string;
  methodologies: string[];
  reviews: CoachReview[];
  highlightPrograms: string[];
  signatureQuote: string;
}

interface CoachLocaleBundle {
  previews: CoachPreview[];
  detailBySlug: Record<string, CoachProfile>;
}

const buildCoach = <
  TBase extends Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'>,
  TDetail extends Pick<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'>
>(
  base: TBase,
  detail: TDetail
): CoachProfile => ({
  ...base,
  ...detail
});

const FA_BUNDLE: CoachLocaleBundle = (() => {
  const baseKaveh: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'> = {
    id: 'coach-kaveh',
    slug: 'کاوه-مرادی',
    name: 'کاوه مرادی',
    specialty: 'مربی عملکرد و فیتنس عملکردی',
    headline: 'برنامه‌های قدرتی شخصی‌سازی شده برای ورزشکاران پرمشغله',
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 127,
    clients: 48,
    classesDelivered: 780,
    programsDesigned: 122,
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=640&q=80',
    gyms: [
      {
        id: 'gym-valiasr',
        name: 'باشگاه ولـیعصر پرو',
        district: 'منطقه ۳',
        city: 'تهران',
        address: 'خیابان ولیعصر، نبش کوچه کامرانیه'
      },
      {
        id: 'gym-shahrakegharb',
        name: 'استودیو شَپ کانسپت',
        district: 'منطقه ۲',
        city: 'تهران',
        address: 'شهرک غرب، بلوار فرحزادی'
      }
    ],
    reviewSummary: {
      overall: 4.9,
      total: 127,
      programDesign: 4.9,
      coachManner: 4.8,
      progressImpact: 4.9,
      regimenEnjoyment: 4.7
    },
    stats: {
      classesDelivered: 780,
      clientsServed: 48,
      programsDesigned: 122,
      transformations: 36
    },
    reviews: [
      {
        id: 'rv1',
        clientName: 'الناز ساعی',
        goal: 'کاهش وزن و فرم‌دهی',
        date: 'فروردین ۱۴۰۳',
        summary: 'برنامه دقیق و قابل‌پیگیری که کمک کرد توی سه ماه ۶ کیلو کم کنم.',
        overall: 5,
        scores: {
          programDesign: 5,
          coachManner: 5,
          progressImpact: 5,
          regimenEnjoyment: 4.5
        }
      },
      {
        id: 'rv2',
        clientName: 'پرهام وثوقی',
        goal: 'افزایش قدرت در کراس‌فیت',
        date: 'آبان ۱۴۰۲',
        summary: 'با اصلاح تکنیک و تمرینات هدفمند، توانستم رکورد اسنچ را ۱۰ کیلو بالا ببرم.',
        overall: 4.8,
        scores: {
          programDesign: 5,
          coachManner: 4.5,
          progressImpact: 4.8,
          regimenEnjoyment: 4.7
        }
      }
    ],
    highlightPrograms: [
      'پروتکل قدرت ۱۰ هفته‌ای برای شاغلان',
      'پکیج آماده‌سازی مسابقات کراس‌فیت',
      'برنامه اصلاح الگوی حرکتی و ثبات مرکزی'
    ],
    signatureQuote: '«پیشرفت پایدار حاصل برنامه‌ریزی دقیق، پایش منظم و تعهد مربی و شاگرد است.»'
  };

  const baseBahareh: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'> = {
    id: 'coach-bahareh',
    slug: 'بهاره-کریمی',
    name: 'بهاره کریمی',
    specialty: 'متخصص تمرین اصلاحی و قدرتی بانوان',
    headline: 'همراهی کنار شما از اولین جلسه تا رسیدن به فرم ایده‌آل',
    experienceYears: 6,
    rating: 4.8,
    reviewCount: 93,
    clients: 36,
    classesDelivered: 640,
    programsDesigned: 98,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=640&q=80',
    gyms: [
      {
        id: 'gym-niavaran',
        name: 'استودیو نیلوفر آبی',
        district: 'منطقه ۱',
        city: 'تهران',
        address: 'نیاوران، خیابان مژده'
      }
    ],
    reviewSummary: {
      overall: 4.8,
      total: 93,
      programDesign: 4.7,
      coachManner: 4.9,
      progressImpact: 4.8,
      regimenEnjoyment: 4.8
    },
    stats: {
      classesDelivered: 640,
      clientsServed: 36,
      programsDesigned: 98,
      transformations: 28
    },
    reviews: [
      {
        id: 'rv3',
        clientName: 'فرشته ادیب',
        goal: 'بازتوانی بعد از آسیب زانو',
        date: 'دی ۱۴۰۲',
        summary: 'تمرینات خیلی دقیق و مرحله‌بندی شده بود و درد زانو بعد از دو ماه تقریباً صفر شد.',
        overall: 4.9,
        scores: {
          programDesign: 4.8,
          coachManner: 5,
          progressImpact: 4.9,
          regimenEnjoyment: 4.7
        }
      }
    ],
    highlightPrograms: [
      'پکیج اصلاحی ۶ هفته‌ای ویژه زانو',
      'تقویت میان‌تنه برای بانوان',
      'چالش ۳۰ روزه فرم‌دهی پایین‌تنه'
    ],
    signatureQuote: '«اعتماد، پیگیری و صبر همان چیزی است که تغییر پایدار را می‌سازد.»'
  };

  const baseShayan: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'> = {
    id: 'coach-shayan',
    slug: 'شایان-رضوی',
    name: 'شایان رضوی',
    specialty: 'برنامه‌نویس تمرین و تغذیه برای آقایان',
    headline: 'مهندسی دقیق تمرین و تغذیه برای افزایش حجم خشک',
    experienceYears: 10,
    rating: 4.9,
    reviewCount: 145,
    clients: 55,
    classesDelivered: 1020,
    programsDesigned: 186,
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=640&q=80',
    gyms: [
      {
        id: 'gym-andarzgoo',
        name: 'باشگاه آندرزگو فیتنس',
        district: 'منطقه ۱',
        city: 'تهران',
        address: 'بلوار اندرزگو، بن‌بست فروزانفر'
      },
      {
        id: 'gym-vanak',
        name: 'آیرون‌لب ونک',
        district: 'منطقه ۶',
        city: 'تهران',
        address: 'میدان ونک، کوچه نیلوفر'
      }
    ],
    reviewSummary: {
      overall: 4.9,
      total: 145,
      programDesign: 5,
      coachManner: 4.7,
      progressImpact: 4.9,
      regimenEnjoyment: 4.6
    },
    stats: {
      classesDelivered: 1020,
      clientsServed: 55,
      programsDesigned: 186,
      transformations: 44
    },
    reviews: [
      {
        id: 'rv4',
        clientName: 'مانی فرضی',
        goal: 'هایپرتروفی و تفکیک عضلات',
        date: 'مرداد ۱۴۰۲',
        summary: 'به کمک ساختار تغذیه و تمرین دقیق سه کیلو عضله خالص اضافه کردم.',
        overall: 4.8,
        scores: {
          programDesign: 5,
          coachManner: 4.6,
          progressImpact: 4.9,
          regimenEnjoyment: 4.5
        }
      }
    ],
    highlightPrograms: [
      'ماکروکلاس طراحی برنامه حجم خشک',
      'کوچینگ پریمیوم مسابقات فیزیک',
      'پروتکل ریکاوری و بازسازی حرفه‌ای'
    ],
    signatureQuote: '«هر رکوردی که امروز ثبت می‌کنیم نتیجه تحلیل دقیق دیروز است.»'
  };

  const build = (profile: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'>, copy: {
    bio: string;
    methodologies: string[];
    highlightPrograms: string[];
    signatureQuote: string;
  }): CoachProfile =>
    buildCoach(profile, copy);

  const profiles = [
    build(baseKaveh, {
      bio: 'کاوه با تمرکز بر تقویت عملکرد حرکتی و قدرت کاربردی، برنامه‌هایی طراحی می‌کند که به ورزشکاران شاغل کمک می‌کند بدون آسیب دیدگی و با بازده بالا تمرین کنند.',
      methodologies: ['ارزیابی حرکتی FMS', 'پریودایز بهینه برای افراد پرمشغله', 'پایش آنلاین تمرین و تغذیه'],
      highlightPrograms: baseKaveh.highlightPrograms,
      signatureQuote: baseKaveh.signatureQuote
    }),
    build(baseBahareh, {
      bio: 'بهاره متخصص اصلاح الگوهای حرکتی و ارتقای قدرت عملکردی بانوان است و رویکردی تربیت‌محور در طول مسیر پیشرفت دارد.',
      methodologies: ['اصلاح الگوی حرکتی', 'تمرین استقامتی ویژه بانوان', 'کوچینگ ذهنی برای تداوم تمرین'],
      highlightPrograms: baseBahareh.highlightPrograms,
      signatureQuote: baseBahareh.signatureQuote
    }),
    build(baseShayan, {
      bio: 'شایان با ترکیب برنامه‌نویسی تمرین علمی و تغذیه هدفمند، مسیر افزایش حجم خشک را برای آقایان قابل اندازه‌گیری می‌کند.',
      methodologies: ['پیگیری ماکروهای روزانه', 'ارزیابی ترکیب بدنی هر دو هفته', 'تمرینات فازبندی شده قدرت و حجم'],
      highlightPrograms: baseShayan.highlightPrograms,
      signatureQuote: baseShayan.signatureQuote
    })
  ];

  return {
    previews: profiles,
    detailBySlug: profiles.reduce<Record<string, CoachProfile>>((acc, coach) => {
      acc[coach.slug] = coach;
      return acc;
    }, {})
  };
})();

const EN_BUNDLE: CoachLocaleBundle = (() => {
  const baseKaveh: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'> = {
    id: 'coach-kaveh',
    slug: 'kaveh-moradi',
    name: 'Kaveh Moradi',
    specialty: 'Performance & Functional Fitness Coach',
    headline: 'Customized strength programming built for busy athletes',
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 127,
    clients: 48,
    classesDelivered: 780,
    programsDesigned: 122,
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=640&q=80',
    gyms: [
      {
        id: 'gym-valiasr',
        name: 'Valiasr Pro Gym',
        district: 'District 3',
        city: 'Tehran',
        address: 'Valiasr St, Kamraniyeh Alley'
      },
      {
        id: 'gym-shahrakegharb',
        name: 'Shape Concept Studio',
        district: 'District 2',
        city: 'Tehran',
        address: 'Farahzadi Blvd, Shahrak-e Gharb'
      }
    ],
    reviewSummary: {
      overall: 4.9,
      total: 127,
      programDesign: 4.9,
      coachManner: 4.8,
      progressImpact: 4.9,
      regimenEnjoyment: 4.7
    },
    stats: {
      classesDelivered: 780,
      clientsServed: 48,
      programsDesigned: 122,
      transformations: 36
    },
    reviews: [
      {
        id: 'rv1',
        clientName: 'Elnaz Saei',
        goal: 'Lose weight & tone',
        date: 'April 2024',
        summary: 'Structured plan with weekly check-ins helped me drop 6kg in three months.',
        overall: 5,
        scores: {
          programDesign: 5,
          coachManner: 5,
          progressImpact: 5,
          regimenEnjoyment: 4.5
        }
      },
      {
        id: 'rv2',
        clientName: 'Parham Vosoughi',
        goal: 'Boost CrossFit strength',
        date: 'November 2023',
        summary: 'Dialed my technique and cycle; snatch PR went up by 10kg.',
        overall: 4.8,
        scores: {
          programDesign: 5,
          coachManner: 4.5,
          progressImpact: 4.8,
          regimenEnjoyment: 4.7
        }
      }
    ],
    highlightPrograms: [
      '10-week Strength Protocol for Busy Pros',
      'CrossFit Competition Prep Intensive',
      'Movement Pattern Reset & Core Stability'
    ],
    signatureQuote: '"Sustainable progress comes from precision, consistent tracking, and total coach-athlete trust."'
  };

  const baseBahareh: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'> = {
    id: 'coach-bahareh',
    slug: 'bahareh-karimi',
    name: 'Bahareh Karimi',
    specialty: 'Strength & Corrective Specialist for Women',
    headline: 'From first session to final goal with an empowering coach in your corner',
    experienceYears: 6,
    rating: 4.8,
    reviewCount: 93,
    clients: 36,
    classesDelivered: 640,
    programsDesigned: 98,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=640&q=80',
    gyms: [
      {
        id: 'gym-niavaran',
        name: 'Blue Lotus Studio',
        district: 'District 1',
        city: 'Tehran',
        address: 'Mojdeh St, Niavaran'
      }
    ],
    reviewSummary: {
      overall: 4.8,
      total: 93,
      programDesign: 4.7,
      coachManner: 4.9,
      progressImpact: 4.8,
      regimenEnjoyment: 4.8
    },
    stats: {
      classesDelivered: 640,
      clientsServed: 36,
      programsDesigned: 98,
      transformations: 28
    },
    reviews: [
      {
        id: 'rv3',
        clientName: 'Fereshteh Adib',
        goal: 'Post-knee injury rehab',
        date: 'January 2024',
        summary: 'Progressive training blocks got my knee pain to almost zero after eight weeks.',
        overall: 4.9,
        scores: {
          programDesign: 4.8,
          coachManner: 5,
          progressImpact: 4.9,
          regimenEnjoyment: 4.7
        }
      }
    ],
    highlightPrograms: [
      '6-week Knee Rehab Rebuild',
      'Women’s Core & Midline Strength',
      '30-day Lower Body Sculpt Challenge'
    ],
    signatureQuote: '"Trust, consistency, and patience are the pillars of long-term change."'
  };

  const baseShayan: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'> = {
    id: 'coach-shayan',
    slug: 'shayan-razavi',
    name: 'Shayan Razavi',
    specialty: 'Training & Nutrition Programming for Men',
    headline: 'Engineering lean mass gains with measurable checkpoints',
    experienceYears: 10,
    rating: 4.9,
    reviewCount: 145,
    clients: 55,
    classesDelivered: 1020,
    programsDesigned: 186,
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=640&q=80',
    gyms: [
      {
        id: 'gym-andarzgoo',
        name: 'Andarzgoo Performance Club',
        district: 'District 1',
        city: 'Tehran',
        address: 'Andarzgoo Blvd, Forouzanfar Alley'
      },
      {
        id: 'gym-vanak',
        name: 'IronLab Vanak',
        district: 'District 6',
        city: 'Tehran',
        address: 'Vanak Sq, Niloufar Alley'
      }
    ],
    reviewSummary: {
      overall: 4.9,
      total: 145,
      programDesign: 5,
      coachManner: 4.7,
      progressImpact: 4.9,
      regimenEnjoyment: 4.6
    },
    stats: {
      classesDelivered: 1020,
      clientsServed: 55,
      programsDesigned: 186,
      transformations: 44
    },
    reviews: [
      {
        id: 'rv4',
        clientName: 'Mani Farzi',
        goal: 'Hypertrophy & muscle definition',
        date: 'August 2023',
        summary: 'The nutrition and training protocol added over 3kg of lean mass in 12 weeks.',
        overall: 4.8,
        scores: {
          programDesign: 5,
          coachManner: 4.6,
          progressImpact: 4.9,
          regimenEnjoyment: 4.5
        }
      }
    ],
    highlightPrograms: [
      'Lean Mass Engineering Intensive',
      'Premium Men’s Competition Coaching',
      'Advanced Recovery & Rebuild Blueprint'
    ],
    signatureQuote: '"Every PR we hit today is the product of yesterday’s precise planning."'
  };

  const build = (
    profile: Omit<CoachProfile, 'bio' | 'methodologies' | 'highlightPrograms' | 'signatureQuote'>,
    copy: {
      bio: string;
      methodologies: string[];
      highlightPrograms: string[];
      signatureQuote: string;
    }
  ): CoachProfile =>
    buildCoach(profile, copy);

  const profiles = [
    build(baseKaveh, {
      bio: 'Kaveh specializes in performance-based strength training that keeps high-achievers pain-free and progressing.',
      methodologies: ['FMS movement screening', 'Periodized strength blocks for busy pros', 'Weekly remote check-ins'],
      highlightPrograms: baseKaveh.highlightPrograms,
      signatureQuote: baseKaveh.signatureQuote
    }),
    build(baseBahareh, {
      bio: 'Bahareh guides women through corrective exercise and progressive strength training with a supportive coaching style.',
      methodologies: ['Movement pattern restoration', 'Women-specific strength modules', 'Mindset coaching for consistency'],
      highlightPrograms: baseBahareh.highlightPrograms,
      signatureQuote: baseBahareh.signatureQuote
    }),
    build(baseShayan, {
      bio: 'Shayan pairs scientific programming with precise nutrition to engineer measurable hypertrophy for men.',
      methodologies: ['Daily macro accountability', 'Bi-weekly body composition tracking', 'Phased strength and volume cycles'],
      highlightPrograms: baseShayan.highlightPrograms,
      signatureQuote: baseShayan.signatureQuote
    })
  ];

  return {
    previews: profiles,
    detailBySlug: profiles.reduce<Record<string, CoachProfile>>((acc, coach) => {
      acc[coach.slug] = coach;
      return acc;
    }, {})
  };
})();

const bundles: Record<Language, CoachLocaleBundle> = {
  fa: FA_BUNDLE,
  en: EN_BUNDLE
};

export const getCoachPreviews = (language: Language): CoachPreview[] => bundles[language].previews;

export const getCoachProfileBySlug = (language: Language, slug: string): CoachProfile | undefined =>
  bundles[language].detailBySlug[slug];

export const getCoachProfileById = (language: Language, id: string): CoachProfile | undefined => {
  const bundle = bundles[language];
  return Object.values(bundle.detailBySlug).find(profile => profile.id === id);
};


