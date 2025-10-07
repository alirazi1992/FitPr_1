import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, Globe, Layers, ClipboardList, ArrowLeftCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';

const STORAGE_KEY = 'FITPRO_SUBMITTED_GYMS';
const SHARE_DOMAIN = 'https://fitpro.ir';
const DAY_KEYS = ['saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const;
const AMENITY_KEYS = ['weights', 'cardio', 'pool', 'sauna', 'groupClasses', 'personalTraining', 'nutrition', 'parking'] as const;

type DayKey = typeof DAY_KEYS[number];

type ScheduleState = Record<DayKey, {
  isOpen: boolean;
  open: string;
  close: string;
}>;

type ClassEntry = {
  name: string;
  coach: string;
  time: string;
  duration: string;
};

type GymSubmissionPayload = {
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  website: string;
  gymName: string;
  city: string;
  address: string;
  description: string;
  packages: string;
  otherAmenities: string;
  amenities: string[];
  extraAmenities: string[];
  schedule: ScheduleState;
  classes: ClassEntry[];
  submittedAt: string;
};

type StoredGymRecord = {
  slug: string;
  data: GymSubmissionPayload;
};

const loadStoredGyms = (): StoredGymRecord[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to read stored gyms', error);
    return [];
  }
};

const GymLandingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, language } = useLanguage();
  const [record, setRecord] = useState<StoredGymRecord | null>(null);

  useEffect(() => {
    if (!slug) {
      setRecord(null);
      return;
    }
    const stored = loadStoredGyms();
    const found = stored.find(entry => entry.slug === slug);
    setRecord(found ?? null);
  }, [slug]);

  const dayOptions = useMemo(
    () => DAY_KEYS.map(key => ({ key, label: t(`gymSubmission.days.${key}`) })),
    [t, language]
  );

  const knownAmenities = useMemo(
    () => AMENITY_KEYS.map(key => ({ key, label: t(`gymSubmission.amenities.${key}`) })),
    [t, language]
  );

  if (!slug || !record) {
    return (
      <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900 flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white dark:bg-secondary-800 rounded-xl shadow-md p-8 text-center space-y-4">
          <ArrowLeftCircle className="h-12 w-12 mx-auto text-secondary-400" />
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">{t('gymLanding.notFoundTitle')}</h1>
          <p className="text-secondary-600 dark:text-secondary-300">{t('gymLanding.notFoundMessage')}</p>
          <div className="flex justify-center">
            <Link to="/">
              <Button variant="primary">{t('gymLanding.backHome')}</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { data } = record;
  const shareUrl = `${SHARE_DOMAIN}/gyms/${slug}`;

  const translatedAmenities = knownAmenities
    .filter(option => data.amenities.includes(option.key))
    .map(option => option.label);

  const allAmenities = [...translatedAmenities, ...data.extraAmenities.filter(Boolean)];

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-12">
        <div className="container mx-auto px-4">
          <p className="text-sm text-primary-100 mb-2">{t('gymLanding.shareHeading')}</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">{data.gymName}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-primary-50">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{data.city}</span>
            </div>
            {data.address && (
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span>{data.address}</span>
              </div>
            )}
          </div>
          <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="rounded-md bg-primary-800/60 border border-primary-600 px-4 py-2 text-sm overflow-x-auto">
              <span className="text-primary-200 mr-2">{t('gymLanding.shareLabel')}:</span>
              <code className="text-white">{shareUrl}</code>
            </div>
            <div className="flex gap-3">
              <Link to="/">
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  {t('gymLanding.bookButton')}
                </Button>
              </Link>
            </div>
          </div>
          <p className="mt-4 text-primary-100 text-sm max-w-2xl">{t('gymLanding.shareDescription')}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 space-y-10">
        {data.description && (
          <section className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-3">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">{t('gymLanding.descriptionTitle')}</h2>
            <p className="text-secondary-600 dark:text-secondary-300 whitespace-pre-line">{data.description}</p>
          </section>
        )}

        <section className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-4">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">{t('gymLanding.amenitiesTitle')}</h2>
          {allAmenities.length > 0 ? (
            <ul className="flex flex-wrap gap-2 text-sm">
              {allAmenities.map((item, index) => (
                <li key={`${item}-${index}`} className="rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 px-3 py-1">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-secondary-600 dark:text-secondary-400 text-sm">
              {t('gymLanding.noAmenities')}
            </p>
          )}
        </section>

        <section className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-4">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">{t('gymLanding.scheduleTitle')}</h2>
          <div className="space-y-2">
            {dayOptions.map(day => {
              const daySchedule = data.schedule[day.key];
              if (!daySchedule) {
                return null;
              }
              return (
                <div key={day.key} className="flex flex-col md:flex-row md:items-center md:justify-between rounded-md border border-secondary-200 dark:border-secondary-700 px-3 py-2 text-sm text-secondary-700 dark:text-secondary-200">
                  <div className="flex items-center gap-2 font-medium">
                    <Clock className="h-4 w-4 text-primary-500" />
                    <span>{day.label}</span>
                  </div>
                  {daySchedule.isOpen ? (
                    <span>
                      {daySchedule.open} – {daySchedule.close}
                    </span>
                  ) : (
                    <span className="text-secondary-500 dark:text-secondary-400">{t('gymLanding.scheduleClosed')}</span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-4">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">{t('gymLanding.classesTitle')}</h2>
          {data.classes.length > 0 ? (
            <div className="space-y-3">
              {data.classes.map((classItem, index) => (
                <div key={`${classItem.name}-${index}`} className="border border-secondary-200 dark:border-secondary-700 rounded-lg px-4 py-3 text-secondary-700 dark:text-secondary-200">
                  <p className="text-lg font-semibold text-secondary-900 dark:text-white">{classItem.name}</p>
                  <p className="text-sm">
                    {classItem.coach} • {classItem.time} • {classItem.duration} {t('common.minutes')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-secondary-600 dark:text-secondary-400 text-sm">{t('gymLanding.noClasses')}</p>
          )}
        </section>

        {data.packages && (
          <section className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-3">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">{t('gymLanding.packagesTitle')}</h2>
            <p className="text-secondary-600 dark:text-secondary-300 whitespace-pre-line">{data.packages}</p>
          </section>
        )}

        <section className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-3">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">{t('gymLanding.contactTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-secondary-700 dark:text-secondary-200 text-sm">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-primary-500" />
              <span>{t('gymLanding.contactOwner')}: {data.ownerName || '--'}</span>
            </div>
            {data.ownerPhone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary-500" />
                <span>{data.ownerPhone}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary-500" />
              <span>{data.ownerEmail}</span>
            </div>
            {data.website && (
              <a href={data.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-600 dark:text-primary-300 hover:underline">
                <Globe className="h-4 w-4" />
                <span>{data.website}</span>
              </a>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default GymLandingPage;
