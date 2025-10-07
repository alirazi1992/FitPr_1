import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import Button from "../components/UI/Button";
import SearchInput from "../components/UI/SearchInput";
import {
  Dumbbell,
  Users,
  Utensils,
  HeadsetIcon,
  ShoppingBag,
  Calendar,
  Clock,
  Package as PackageIcon,
  CheckCircle2,
} from "lucide-react";
import TopCoaches from "../components/home/TopCoaches";
import NearbyGyms from "../components/home/NearbyGyms";

/* ------------------------- DATA (kept as const) ------------------------- */

const PROGRAMS = {
  fa: [
    {
      id: "weight-loss",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      badge: "تمرینی",
      title: "برنامه کاهش وزن حرفه‌ای",
      duration: "۱۲ هفته",
      description:
        "برنامه جامع کاهش وزن با ترکیبی از تمرینات هوازی و قدرتی برای چربی‌سوزی مؤثر",
      price: "۱,۲۰۰,۰۰۰ تومان",
    },
    {
      id: "mass-gain",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      badge: "تغذیه",
      title: "برنامه تغذیه افزایش حجم",
      duration: "۸ هفته",
      description:
        "برنامه تغذیه‌ای کامل برای افزایش حجم عضلانی با محاسبه دقیق کالری و ماکروها",
      price: "۹۵۰,۰۰۰ تومان",
    },
    {
      id: "fitness",
      image:
        "https://images.unsplash.com/photo-1535743686920-55e4145369b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      badge: "ترکیبی",
      title: "برنامه جامع تناسب اندام",
      duration: "۱۶ هفته",
      description:
        "برنامه تمرینی همراه با مشاوره تغذیه برای رسیدن به تناسب اندام ایده‌آل با پشتیبانی کامل",
      price: "۱,۸۰۰,۰۰۰ تومان",
    },
  ],
  en: [
    {
      id: "weight-loss",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      badge: "Training",
      title: "Pro Weight Loss Program",
      duration: "12 weeks",
      description:
        "A comprehensive weight-loss plan blending cardio and strength for effective fat burning",
      price: "1,200,000 Tomans",
    },
    {
      id: "mass-gain",
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      badge: "Nutrition",
      title: "Lean Mass Nutrition Plan",
      duration: "8 weeks",
      description:
        "Full nutrition roadmap for lean mass gain with precise calorie and macro tracking",
      price: "950,000 Tomans",
    },
    {
      id: "fitness",
      image:
        "https://images.unsplash.com/photo-1535743686920-55e4145369b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      badge: "Hybrid",
      title: "Total Fitness Transformation",
      duration: "16 weeks",
      description:
        "Integrated training and nutrition coaching with full support to reach your ideal shape",
      price: "1,800,000 Tomans",
    },
  ],
} as const;

const SUPPLEMENTS = {
  fa: [
    {
      id: "whey",
      image:
        "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "پروتئین وی ایزوله",
      brand: "اپتیموم نوتریشن",
      size: "۲.۲۷ کیلوگرم",
      price: "۲,۵۲۰,۰۰۰ تومان",
      oldPrice: "۲,۸۰۰,۰۰۰ تومان",
      unavailable: false,
    },
    {
      id: "creatine",
      image:
        "https://images.unsplash.com/photo-1579722821273-0f6c1b1d5b5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "کراتین مونوهیدرات",
      brand: "مای‌پروتئین",
      size: "۵۰۰ گرم",
      price: "۹۵۰,۰۰۰ تومان",
      unavailable: false,
    },
    {
      id: "multivitamin",
      image:
        "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "مولتی‌ویتامین ورزشی",
      brand: "یونیورسال",
      size: "۹۰ عدد",
      price: "۶۸۰,۰۰۰ تومان",
      oldPrice: "۷۸۰,۰۰۰ تومان",
      unavailable: false,
    },
    {
      id: "preworkout",
      image:
        "https://images.unsplash.com/photo-1546868871-0f936769675e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "پری‌ورکاوت انرژی‌زا",
      brand: "سلوکور",
      size: "۴۰۰ گرم",
      price: "۱,۴۵۰,۰۰۰ تومان",
      unavailable: true,
    },
  ],
  en: [
    {
      id: "whey",
      image:
        "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "Whey Protein Isolate",
      brand: "Optimum Nutrition",
      size: "2.27 kg",
      price: "2,520,000 Tomans",
      oldPrice: "2,800,000 Tomans",
      unavailable: false,
    },
    {
      id: "creatine",
      image:
        "https://images.unsplash.com/photo-1579722821273-0f6c1b1d5b5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "Creatine Monohydrate",
      brand: "MyProtein",
      size: "500 g",
      price: "950,000 Tomans",
      unavailable: false,
    },
    {
      id: "multivitamin",
      image:
        "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "Athletic Multivitamin",
      brand: "Universal",
      size: "90 tabs",
      price: "680,000 Tomans",
      oldPrice: "780,000 Tomans",
      unavailable: false,
    },
    {
      id: "preworkout",
      image:
        "https://images.unsplash.com/photo-1546868871-0f936769675e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      title: "Energy Pre-Workout",
      brand: "Cellucor",
      size: "400 g",
      price: "1,450,000 Tomans",
      unavailable: true,
    },
  ],
} as const;

type ReservationMode = "gym" | "class";

const RESERVATION_PACKAGES = {
  fa: [
    {
      id: "gym-monthly",
      type: "gym",
      name: "عضویت ماهانه انعطاف‌پذیر",
      description: "دسترسی کامل به باشگاه و همه کلاس‌های عمومی در طول ماه",
      price: "1,490,000 تومان",
      commitment: "1 ماه",
    },
    {
      id: "gym-quarterly",
      type: "gym",
      name: "پکیج ۳ ماهه پیشرفت",
      description: "سه ماه تمرین نامحدود به‌همراه ارزیابی بدنی ماهانه",
      price: "3,900,000 تومان",
      commitment: "3 ماه",
      recommended: true,
    },
    {
      id: "gym-annual",
      type: "gym",
      name: "عضویت سالانه حرفه‌ای",
      description: "دسترسی 24/7، برنامه‌ریزی اختصاصی و مشاوره تغذیه فصلی",
      price: "12,900,000 تومان",
      commitment: "12 ماه",
    },
    {
      id: "class-starter",
      type: "class",
      name: "پکیج 8 جلسه‌ای شروع سریع",
      description: "دو جلسه گروهی در هفته برای ورود آسان به تمرین",
      price: "1,280,000 تومان",
      commitment: "8 جلسه",
    },
    {
      id: "class-balanced",
      type: "class",
      name: "کلاس نیمه‌خصوصی متعادل",
      description: "سه جلسه نیمه‌خصوصی در هفته به همراه پیگیری آنلاین",
      price: "1,980,000 تومان",
      commitment: "12 جلسه",
      recommended: true,
    },
    {
      id: "class-premium",
      type: "class",
      name: "کوچینگ خصوصی پریمیوم",
      description: "دو جلسه خصوصی در هفته + برنامه تمرین خانگی",
      price: "2,750,000 تومان",
      commitment: "8 جلسه خصوصی",
    },
  ],
  en: [
    {
      id: "gym-monthly",
      type: "gym",
      name: "Flexible Monthly Access",
      description: "Unlimited gym access and drop-in group classes for 30 days",
      price: "1,490,000 Tomans",
      commitment: "1 month",
    },
    {
      id: "gym-quarterly",
      type: "gym",
      name: "Quarterly Progress Pack",
      description: "Unlimited training plus monthly body composition check-ins",
      price: "3,900,000 Tomans",
      commitment: "3 months",
      recommended: true,
    },
    {
      id: "gym-annual",
      type: "gym",
      name: "Pro Annual Membership",
      description:
        "24/7 access, custom programming, and seasonal nutrition reviews",
      price: "12,900,000 Tomans",
      commitment: "12 months",
    },
    {
      id: "class-starter",
      type: "class",
      name: "Starter 8-Session Pack",
      description:
        "Two guided small-group classes per week to build consistency",
      price: "1,280,000 Tomans",
      commitment: "8 sessions",
    },
    {
      id: "class-balanced",
      type: "class",
      name: "Balanced Semi-Private",
      description:
        "Three semi-private classes weekly with in-app accountability",
      price: "1,980,000 Tomans",
      commitment: "12 sessions",
      recommended: true,
    },
    {
      id: "class-premium",
      type: "class",
      name: "Premium Personal Coaching",
      description: "Two 1-on-1 sessions per week plus a tailored home routine",
      price: "2,750,000 Tomans",
      commitment: "8 private sessions",
    },
  ],
} as const;

const RESERVATION_TIME_SLOTS = {
  fa: [
    { id: "morning", label: "صبح زود", range: "6:00 - 10:00" },
    { id: "midday", label: "میانه روز", range: "10:00 - 14:00" },
    { id: "evening", label: "عصر و شب", range: "16:00 - 21:00" },
  ],
  en: [
    { id: "morning", label: "Early Morning", range: "06:00 - 10:00" },
    { id: "midday", label: "Midday Flow", range: "10:00 - 14:00" },
    { id: "evening", label: "Evening Energy", range: "16:00 - 21:00" },
  ],
} as const;

const RESERVATION_CLASS_FORMATS = {
  fa: [
    {
      id: "open-gym",
      mode: "gym",
      label: "دسترسی آزاد باشگاه",
      description: "ورود نامحدود در ساعات کاری باشگاه",
    },
    {
      id: "small-group",
      mode: "class",
      label: "کلاس نیمه‌خصوصی",
      description: "گروه‌های 6 تا 8 نفره با برنامه مشترک",
    },
    {
      id: "personal",
      mode: "class",
      label: "تمرین خصوصی",
      description: "برنامه 100٪ شخصی‌سازی‌شده و توجه کامل مربی",
    },
    {
      id: "hybrid",
      mode: "class",
      label: "هیبرید (آنلاین + حضوری)",
      description: "یک جلسه حضوری و یک جلسه آنلاین در هفته",
    },
  ],
  en: [
    {
      id: "open-gym",
      mode: "gym",
      label: "Open Gym Access",
      description: "Unlimited entries during staffed hours",
    },
    {
      id: "small-group",
      mode: "class",
      label: "Semi-Private Class",
      description: "6-8 athletes per coach with a shared plan",
    },
    {
      id: "personal",
      mode: "class",
      label: "Personal Training",
      description: "100% individualized plan with full coach attention",
    },
    {
      id: "hybrid",
      mode: "class",
      label: "Hybrid (Online + Studio)",
      description: "One in-person class plus one remote check-in each week",
    },
  ],
} as const;

/* ----------------------------- TYPE HELPERS ----------------------------- */

type Lang = "fa" | "en";

type PackageId =
  | (typeof RESERVATION_PACKAGES)["fa"][number]["id"]
  | (typeof RESERVATION_PACKAGES)["en"][number]["id"];

type ClassFormatId =
  | (typeof RESERVATION_CLASS_FORMATS)["fa"][number]["id"]
  | (typeof RESERVATION_CLASS_FORMATS)["en"][number]["id"];

type TimeSlotId =
  | (typeof RESERVATION_TIME_SLOTS)["fa"][number]["id"]
  | (typeof RESERVATION_TIME_SLOTS)["en"][number]["id"];

type ReservationData = {
  packageId: PackageId;
  classFormat: ClassFormatId;
  timeSlot: TimeSlotId;
  startMonth: string;
  preferredTime: string;
};

/* --------------------------------- VIEW -------------------------------- */

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  const programs = PROGRAMS[language as Lang];
  const supplements = SUPPLEMENTS[language as Lang];
  const reservationPackages = RESERVATION_PACKAGES[language as Lang];
  const reservationTimeSlots = RESERVATION_TIME_SLOTS[language as Lang];
  const reservationClassFormats = RESERVATION_CLASS_FORMATS[language as Lang];

  const defaultMode: ReservationMode = reservationPackages.some(
    (pkg) => pkg.type === "gym"
  )
    ? "gym"
    : "class";

  const firstPkgForMode = (mode: ReservationMode) =>
    reservationPackages.find((p) => p.type === mode) ?? reservationPackages[0];

  const firstFormatForMode = (mode: ReservationMode) =>
    reservationClassFormats.find((f) => f.mode === mode) ??
    reservationClassFormats[0];

  const defaultPackageId = firstPkgForMode(defaultMode).id as PackageId;
  const defaultFormatId = firstFormatForMode(defaultMode).id as ClassFormatId;
  const defaultTimeSlotId = (reservationTimeSlots[0]?.id ??
    "morning") as TimeSlotId;

  const [reservationMode, setReservationMode] =
    useState<ReservationMode>(defaultMode);

  const [reservationData, setReservationData] = useState<ReservationData>({
    packageId: defaultPackageId,
    classFormat: defaultFormatId,
    timeSlot: defaultTimeSlotId,
    startMonth: "",
    preferredTime: "",
  });

  const [reservationSubmitted, setReservationSubmitted] = useState(false);
  const [reservationError, setReservationError] = useState<string | null>(null);

  const availablePackages = reservationPackages.filter(
    (pkg) => pkg.type === reservationMode
  );
  const availableFormats = reservationClassFormats.filter(
    (format) => format.mode === reservationMode
  );

  const selectedPackage = reservationPackages.find(
    (pkg) => pkg.id === reservationData.packageId
  );
  const selectedTimeSlot = reservationTimeSlots.find(
    (slot) => slot.id === reservationData.timeSlot
  );
  const selectedFormat = reservationClassFormats.find(
    (format) => format.id === reservationData.classFormat
  );

  /* ------------------------------- Handlers ------------------------------ */

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchQuery(e.target.value);

  const runSearch = () => {
    const query = searchQuery.trim();
    navigate(query ? `/gyms?query=${encodeURIComponent(query)}` : "/gyms");
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  const handleReservationModeChange = (mode: ReservationMode) => {
    setReservationMode(mode);

    // Always pick a valid id (never empty string) to satisfy the union
    const pkgsForMode = reservationPackages.filter((p) => p.type === mode);
    const formatsForMode = reservationClassFormats.filter(
      (f) => f.mode === mode
    );

    const nextPkgId = (pkgsForMode[0] ?? reservationPackages[0])
      .id as PackageId;
    const nextFormatId = (formatsForMode[0] ?? reservationClassFormats[0])
      .id as ClassFormatId;

    setReservationData((prev) => ({
      ...prev,
      packageId: nextPkgId,
      classFormat: nextFormatId,
    }));
    setReservationSubmitted(false);
    setReservationError(null);
  };

  const handlePackageSelect = (packageId: PackageId) => {
    setReservationData((prev) => ({ ...prev, packageId }));
    setReservationSubmitted(false);
    setReservationError(null);
  };

  const handleReservationFieldChange =
    (
      field: keyof Pick<
        ReservationData,
        "startMonth" | "preferredTime" | "timeSlot" | "classFormat"
      >
    ) =>
    (value: string) => {
      setReservationData((prev) => ({
        ...prev,
        [field]: value as ReservationData[typeof field],
      }));
      if (reservationError) setReservationError(null);
      setReservationSubmitted(false);
    };

  const handleReservationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !reservationData.packageId ||
      !reservationData.startMonth ||
      !reservationData.preferredTime
    ) {
      setReservationError(t("home.booking.error.missingFields"));
      setReservationSubmitted(false);
      return;
    }
    setReservationError(null);
    setReservationSubmitted(true);
  };

  const formatMonthLabel = (value: string) => {
    if (!value) return "";
    const [year, month] = value.split("-");
    const numericYear = Number(year);
    const numericMonth = Number(month);
    if (!numericYear || !numericMonth) return value;
    const formatter = new Intl.DateTimeFormat(
      language === "fa" ? "fa-IR" : "en-US",
      {
        month: "long",
        year: "numeric",
      }
    );
    return formatter.format(new Date(numericYear, numericMonth - 1));
  };

  /* -------------------------------- Render ------------------------------- */

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              {t("home.hero.title")}
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-100">
              {t("home.hero.subtitle")}
            </p>
            <div className="max-w-xl mx-auto">
              <SearchInput
                placeholder={t("home.hero.search")}
                value={searchQuery}
                onChange={handleSearchChange}
                onSubmit={handleSearchSubmit}
                className="mb-4"
              />
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Button variant="secondary" size="lg" onClick={runSearch}>
                  {t("home.hero.button")}
                </Button>
                <Link to="/gyms/submit">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-white/10 text-white border-white hover:bg-white/20"
                  >
                    {t("home.hero.addGym")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-16 bg-secondary-50 dark:bg-secondary-900">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-white dark:bg-secondary-800/80 border border-secondary-100 dark:border-secondary-700 rounded-3xl shadow-xl p-6 md:p-10">
            <div className="flex flex-col gap-3 mb-8">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-300">
                <Calendar className="h-4 w-4" />
                {t("home.booking.badge")}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white">
                {t("home.booking.title")}
              </h2>
              <p className="text-secondary-600 dark:text-secondary-300">
                {t("home.booking.subtitle")}
              </p>
            </div>

            <div className="flex bg-secondary-100 dark:bg-secondary-900/50 rounded-full p-1 mb-8">
              <button
                type="button"
                onClick={() => handleReservationModeChange("gym")}
                className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition ${
                  reservationMode === "gym"
                    ? "bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white shadow"
                    : "text-secondary-500 dark:text-secondary-300"
                }`}
              >
                {t("home.booking.mode.gym")}
              </button>
              <button
                type="button"
                onClick={() => handleReservationModeChange("class")}
                className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition ${
                  reservationMode === "class"
                    ? "bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white shadow"
                    : "text-secondary-500 dark:text-secondary-300"
                }`}
              >
                {t("home.booking.mode.class")}
              </button>
            </div>

            {availablePackages.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 mb-10">
                {availablePackages.map((pkg) => (
                  <button
                    type="button"
                    key={pkg.id}
                    onClick={() => handlePackageSelect(pkg.id as PackageId)}
                    className={`group text-left rounded-2xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                      reservationData.packageId === pkg.id
                        ? "border-primary-500 bg-primary-50/70 dark:border-primary-500/80 dark:bg-primary-900/30 shadow-lg"
                        : "border-secondary-200 bg-white dark:border-secondary-700 dark:bg-secondary-800"
                    }`}
                  >
                    <div className="p-5 h-full flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex items-center justify-center rounded-full p-2 transition ${
                            reservationData.packageId === pkg.id
                              ? "bg-primary-600/90 text-white"
                              : "bg-secondary-100 text-secondary-600 dark:bg-secondary-700 dark:text-secondary-200"
                          }`}
                        >
                          <PackageIcon className="h-5 w-5" />
                        </span>

                        {"recommended" in pkg && pkg.recommended && (
                          <span className="text-xs font-semibold uppercase tracking-wide bg-primary-600 text-white px-2.5 py-1 rounded-full">
                            {t("home.booking.recommended")}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-1">
                          {pkg.name}
                        </h3>
                        <p className="text-sm text-secondary-500 dark:text-secondary-300 leading-relaxed">
                          {pkg.description}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between text-sm">
                        <span className="font-semibold text-primary-600 dark:text-primary-300">
                          {pkg.price}
                        </span>
                        <span className="uppercase tracking-wide text-secondary-500 dark:text-secondary-400">
                          {pkg.commitment}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="mb-10 text-secondary-600 dark:text-secondary-300">
                {t("home.booking.noPackages")}
              </p>
            )}

            <form className="space-y-6" onSubmit={handleReservationSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-secondary-700 dark:text-secondary-200">
                    {t("home.booking.startMonthLabel")}
                  </label>
                  <input
                    type="month"
                    value={reservationData.startMonth}
                    onChange={(event) =>
                      handleReservationFieldChange("startMonth")(
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-4 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-secondary-700 dark:text-secondary-200">
                    {t("home.booking.timeSlotLabel")}
                  </label>
                  <select
                    value={reservationData.timeSlot}
                    onChange={(event) =>
                      handleReservationFieldChange("timeSlot")(
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-4 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {reservationTimeSlots.map((slot) => (
                      <option key={slot.id} value={slot.id}>
                        {slot.label} — {slot.range}
                      </option>
                    ))}
                  </select>
                </div>

                {availableFormats.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-secondary-700 dark:text-secondary-200">
                      {t("home.booking.classFormatLabel")}
                    </label>
                    <select
                      value={reservationData.classFormat}
                      onChange={(event) =>
                        handleReservationFieldChange("classFormat")(
                          event.target.value
                        )
                      }
                      className="w-full rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-4 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      {availableFormats.map((format) => (
                        <option key={format.id} value={format.id}>
                          {format.label}
                        </option>
                      ))}
                    </select>
                    {selectedFormat && (
                      <p className="text-xs text-secondary-500 dark:text-secondary-400">
                        {selectedFormat.description}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-secondary-700 dark:text-secondary-200">
                    {t("home.booking.preferredTimeLabel")}
                  </label>
                  <input
                    type="time"
                    value={reservationData.preferredTime}
                    onChange={(event) =>
                      handleReservationFieldChange("preferredTime")(
                        event.target.value
                      )
                    }
                    className="w-full rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-4 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              {reservationError && (
                <p className="text-sm text-red-500 dark:text-red-400">
                  {reservationError}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-secondary-600 dark:text-secondary-300">
                  <Clock className="h-5 w-5" />
                  <span>{t("home.booking.responseTime")}</span>
                </div>
                <Button type="submit" variant="primary" size="lg">
                  {t("home.booking.submit")}
                </Button>
              </div>
            </form>

            {reservationSubmitted && selectedPackage && (
              <div className="mt-8 rounded-2xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/30 p-6 md:p-7">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-4">
                  <div className="flex items-center gap-3 text-primary-700 dark:text-primary-200">
                    <CheckCircle2 className="h-6 w-6" />
                    <div>
                      <p className="text-lg font-semibold">
                        {t("home.booking.successTitle")}
                      </p>
                      <p className="text-sm text-primary-600 dark:text-primary-100/80">
                        {t("home.booking.successSubtitle")}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl bg-white dark:bg-secondary-900/60 p-4">
                    <span className="text-xs uppercase font-medium text-secondary-500 dark:text-secondary-400">
                      {t("home.booking.summaryPackage")}
                    </span>
                    <p className="mt-1 font-semibold text-secondary-900 dark:text-white">
                      {selectedPackage.name}
                    </p>
                    <p className="text-sm text-secondary-600 dark:text-secondary-300">
                      {selectedPackage.price} · {selectedPackage.commitment}
                    </p>
                  </div>
                  {selectedTimeSlot && (
                    <div className="rounded-xl bg-white dark:bg-secondary-900/60 p-4">
                      <span className="text-xs uppercase font-medium text-secondary-500 dark:text-secondary-400">
                        {t("home.booking.summarySchedule")}
                      </span>
                      <p className="mt-1 font-semibold text-secondary-900 dark:text-white">
                        {selectedTimeSlot.label}
                      </p>
                      <p className="text-sm text-secondary-600 dark:text-secondary-300">
                        {selectedTimeSlot.range} ·{" "}
                        {formatMonthLabel(reservationData.startMonth)} ·{" "}
                        {reservationData.preferredTime}
                      </p>
                    </div>
                  )}
                  {selectedFormat && (
                    <div className="rounded-xl bg-white dark:bg-secondary-900/60 p-4 md:col-span-2">
                      <span className="text-xs uppercase font-medium text-secondary-500 dark:text-secondary-400">
                        {t("home.booking.summaryFormat")}
                      </span>
                      <p className="mt-1 font-semibold text-secondary-900 dark:text-white">
                        {selectedFormat.label}
                      </p>
                      <p className="text-sm text-secondary-600 dark:text-secondary-300">
                        {selectedFormat.description}
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <p className="text-sm text-primary-700 dark:text-primary-200">
                    {t("home.booking.nextSteps")}
                  </p>
                  <Link to={`/signup?package=${selectedPackage.id}`}>
                    <Button variant="secondary" size="sm">
                      {t("home.booking.completeSignup")}
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-secondary-900">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-secondary-900 dark:text-white">
            {t("home.features.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md text-center">
              <div className="inline-flex items-center justify-center p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                <Users className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">
                {t("home.features.coaches")}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                {t("home.features.coaches.desc")}
              </p>
            </div>
            <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md text-center">
              <div className="inline-flex items-center justify-center p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                <Dumbbell className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">
                {t("home.features.gyms")}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                {t("home.features.gyms.desc")}
              </p>
            </div>
            <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md text-center">
              <div className="inline-flex items-center justify-center p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                <Utensils className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">
                {t("home.features.programs")}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                {t("home.features.programs.desc")}
              </p>
            </div>
            <div className="bg-white dark:bg-secondary-800 p-6 rounded-xl shadow-md text-center">
              <div className="inline-flex items-center justify-center p-3 bg-primary-100 dark:bg-primary-900 rounded-full mb-4">
                <HeadsetIcon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-900 dark:text-white">
                {t("home.features.support")}
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400">
                {t("home.features.support.desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Gyms Section */}
      <NearbyGyms searchQuery={searchQuery} />

      {/* Top Coaches Section */}
      <TopCoaches />

      {/* Training Programs Section */}
      <section className="py-16 bg-secondary-50 dark:bg-secondary-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-secondary-900 dark:text-white">
                {t("home.programs.title")}
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl">
                {t("home.programs.subtitle")}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link to="/programs">
                <Button variant="outline">{t("home.programs.view_all")}</Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-white dark:bg-secondary-700 rounded-lg shadow-md overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                      {program.badge}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 text-secondary-900 dark:text-white">
                    {program.title}
                  </h3>
                  <div className="flex items-center mb-3">
                    <Calendar className="h-4 w-4 text-secondary-500 dark:text-secondary-400 ml-1" />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      {program.duration}
                    </span>
                  </div>
                  <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                    {program.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-secondary-900 dark:text-white">
                      {program.price}
                    </span>
                    <Link to="/programs">
                      <Button variant="primary" size="sm">
                        {t("home.programs.details")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supplements Section */}
      <section className="py-16 bg-white dark:bg-secondary-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-secondary-900 dark:text-white">
                {t("home.supplements.title")}
              </h2>
              <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl">
                {t("home.supplements.subtitle")}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link to="/supplements">
                <Button variant="outline">
                  {t("home.supplements.view_all")}
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supplements.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {product.unavailable && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="px-3 py-1 bg-red-500 text-white rounded-md text-sm font-medium">
                        {t("home.supplements.unavailable")}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-1 text-secondary-900 dark:text-white">
                    {product.title}
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 text-sm mb-2">
                    {product.brand}
                  </p>
                  <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-3">
                    {product.size}
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-lg font-bold text-secondary-900 dark:text-white">
                        {product.price}
                      </span>
                      {"oldPrice" in product && product.oldPrice && (
                        <span className="block text-sm text-red-500 line-through">
                          {product.oldPrice}
                        </span>
                      )}
                    </div>
                    <Link to="/supplements">
                      <Button
                        variant={product.unavailable ? "outline" : "primary"}
                        size="sm"
                        disabled={product.unavailable}
                      >
                        {!product.unavailable && (
                          <ShoppingBag className="h-4 w-4 ml-1" />
                        )}
                        {product.unavailable
                          ? t("home.supplements.unavailable")
                          : t("home.supplements.add_to_cart")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {t("home.cta.title")}
          </h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            {t("home.cta.description")}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button variant="secondary" size="lg">
                {t("home.cta.primary")}
              </Button>
            </Link>
            <Link to="/programs">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-primary-700"
                size="lg"
              >
                {t("home.cta.secondary")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
