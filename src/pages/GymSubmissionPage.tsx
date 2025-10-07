import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import { CheckCircle, Plus, Trash2 } from 'lucide-react';

const DAY_KEYS = ['saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const;
const AMENITY_KEYS = ['weights', 'cardio', 'pool', 'sauna', 'groupClasses', 'personalTraining', 'nutrition', 'parking'] as const;

const STORAGE_KEY = 'FITPRO_SUBMITTED_GYMS';
const SHARE_DOMAIN = 'https://fitpro.ir';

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

type FormValues = {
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
};

interface GymSubmissionPayload extends FormValues {
  amenities: string[];
  extraAmenities: string[];
  schedule: ScheduleState;
  classes: ClassEntry[];
  submittedAt: string;
}

interface StoredGymRecord {
  slug: string;
  data: GymSubmissionPayload;
}



const NEW_CLASS_TEMPLATE: ClassEntry = {
  name: '',
  coach: '',
  time: '',
  duration: '60'
};

const createInitialFormValues = (): FormValues => ({
  ownerName: '',
  ownerEmail: '',
  ownerPhone: '',
  website: '',
  gymName: '',
  city: '',
  address: '',
  description: '',
  packages: '',
  otherAmenities: ''
});

const createDefaultSchedule = (): ScheduleState => {
  return DAY_KEYS.reduce((acc, key) => {
    acc[key] = {
      isOpen: key !== 'friday',
      open: '07:00',
      close: '22:00'
    };
    return acc;
  }, {} as ScheduleState);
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

const persistStoredGyms = (records: StoredGymRecord[]) => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (error) {
    console.error('Failed to persist gyms', error);
  }
};

const generateSlug = (gymName: string) => {
  const normalized = gymName
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9؀-ۿ]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
  const base = normalized || 'gym';
  const suffix = Date.now().toString(36).slice(-4);
  return `${base}-${suffix}`;
};

const generateTimeOptions = () => {
  const options: string[] = [];
  for (let halfHour = 0; halfHour < 48; halfHour += 1) {
    const hour = Math.floor(halfHour / 2);
    const minutes = halfHour % 2 === 0 ? '00' : '30';
    options.push(`${hour.toString().padStart(2, '0')}:${minutes}`);
  }
  return options;
};

const GymSubmissionPage: React.FC = () => {
  const { t, language } = useLanguage();
  const [formValues, setFormValues] = useState<FormValues>(() => createInitialFormValues());
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [schedule, setSchedule] = useState<ScheduleState>(() => createDefaultSchedule());
  const [classes, setClasses] = useState<ClassEntry[]>([]);
  const [newClass, setNewClass] = useState<ClassEntry>({ ...NEW_CLASS_TEMPLATE });
  const [error, setError] = useState<string | null>(null);
  const [createdLanding, setCreatedLanding] = useState<{ slug: string; shareUrl: string; appPath: string } | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeOptions = useMemo(() => generateTimeOptions(), []);
  const amenityOptions = useMemo(
    () => AMENITY_KEYS.map(key => ({ key, label: t(`gymSubmission.amenities.${key}`) })),
    [t, language]
  );
  const dayOptions = useMemo(
    () => DAY_KEYS.map(key => ({ key, label: t(`gymSubmission.days.${key}`) })),
    [t, language]
  );

  const handleInputChange = (field: keyof FormValues) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = event.target;
    setFormValues(prev => ({ ...prev, [field]: value }));
  };

  const toggleAmenity = (amenityKey: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenityKey)
        ? prev.filter(item => item !== amenityKey)
        : [...prev, amenityKey]
    );
  };

  const handleScheduleToggle = (day: DayKey) => {
    setSchedule(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        isOpen: !prev[day].isOpen
      }
    }));
  };

  const handleScheduleTimeChange = (day: DayKey, field: 'open' | 'close') => (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    setSchedule(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value
      }
    }));
  };

  const handleNewClassChange = (field: keyof ClassEntry) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { value } = event.target;
    setNewClass(prev => ({ ...prev, [field]: value }));
  };

  const handleAddClass = () => {
    if (!newClass.name.trim() || !newClass.coach.trim() || !newClass.time) {
      setError(t('gymSubmission.classes.error'));
      return;
    }

    setError(null);
    setClasses(prev => [...prev, newClass]);
    setNewClass({ ...NEW_CLASS_TEMPLATE });
  };

  const handleRemoveClass = (index: number) => {
    setClasses(prev => prev.filter((_, idx) => idx !== index));
  };

  const resetForm = () => {
    setFormValues(createInitialFormValues());
    setSelectedAmenities([]);
    setSchedule(createDefaultSchedule());
    setClasses([]);
    setNewClass({ ...NEW_CLASS_TEMPLATE });
    setError(null);
  };

  const handleNewSubmission = () => {
    resetForm();
    setError(null);
    setCreatedLanding(null);
    setSuccess(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    const requiredFields: Array<keyof FormValues> = ['ownerName', 'ownerEmail', 'gymName', 'city', 'address'];
    const isMissing = requiredFields.some(field => !formValues[field].trim());

    if (isMissing) {
      setError(t('gymSubmission.error.required'));
      return;
    }

    setIsSubmitting(true);

    const extraAmenities = formValues.otherAmenities
      .split(',')
      .map(item => item.trim())
      .filter(Boolean);

    const payload: GymSubmissionPayload = {
      ...formValues,
      amenities: selectedAmenities,
      extraAmenities,
      schedule,
      classes,
      submittedAt: new Date().toISOString()
    };

    let slug = generateSlug(formValues.gymName);
    const stored = loadStoredGyms();
    while (stored.some(record => record.slug === slug)) {
      slug = generateSlug(`${formValues.gymName}-${Math.random().toString(36).slice(-2)}`);
    }

    const shareUrl = `${SHARE_DOMAIN}/gyms/${slug}`;
    const appPath = `/gyms/landing/${slug}`;

    stored.push({ slug, data: payload });
    persistStoredGyms(stored);

    setCreatedLanding({ slug, shareUrl, appPath });
    console.log('Gym submission payload', payload);

    setTimeout(() => {
      resetForm();
      setIsSubmitting(false);
      setSuccess(true);
    }, 600);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900 py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white dark:bg-secondary-800 rounded-xl shadow-md p-8 text-center space-y-6">
          <div className="flex justify-center mb-2">
            <CheckCircle className="h-12 w-12 text-primary-500" />
          </div>
          <div className="space-y-3">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
              {t('gymSubmission.successTitle')}
            </h1>
            <p className="text-secondary-600 dark:text-secondary-300">
              {t('gymSubmission.successMessage')}
            </p>
          </div>
          {createdLanding && (
            <div className="rounded-lg border border-primary-200 bg-primary-50/60 p-4 text-right dark:border-primary-400/40 dark:bg-primary-900/10">
              <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">{t('gymSubmission.successShareTitle')}</h2>
              <p className="text-sm text-secondary-600 dark:text-secondary-300 mb-3">
                {t('gymSubmission.successShareDescription')}
              </p>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="rounded-md bg-white dark:bg-secondary-900 border border-secondary-200 dark:border-secondary-700 px-3 py-2 text-sm text-secondary-700 dark:text-secondary-200 overflow-x-auto">
                  <span className="font-medium text-secondary-500 dark:text-secondary-400 mr-2">{t('gymSubmission.successShareLabel')}:</span>
                  <code className="text-primary-600 dark:text-primary-300">{createdLanding.shareUrl}</code>
                </div>
                <Link to={createdLanding.appPath} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary">{t('gymSubmission.actions.viewLanding')}</Button>
                </Link>
              </div>
            </div>
          )}
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Button variant="primary" onClick={handleNewSubmission}>
              {t('gymSubmission.actions.newSubmission')}
            </Button>
            <Link to="/">
              <Button variant="outline">
                {t('gymSubmission.actions.backHome')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white dark:bg-secondary-800 rounded-xl shadow-md p-6 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
            {t('gymSubmission.title')}
          </h1>
          <p className="text-secondary-600 dark:text-secondary-300">{t('gymSubmission.subtitle')}</p>
          <p className="text-sm text-secondary-500 dark:text-secondary-400 mt-2">
            {t('gymSubmission.form.requiredHint')}
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-md border border-red-300 bg-red-100 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Owner information */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
              {t('gymSubmission.sections.basic')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="ownerName">
                  {t('gymSubmission.fields.ownerName')}
                </label>
                <input
                  id="ownerName"
                  type="text"
                  value={formValues.ownerName}
                  onChange={handleInputChange('ownerName')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="ownerEmail">
                  {t('gymSubmission.fields.ownerEmail')}
                </label>
                <input
                  id="ownerEmail"
                  type="email"
                  value={formValues.ownerEmail}
                  onChange={handleInputChange('ownerEmail')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="ownerPhone">
                  {t('gymSubmission.fields.ownerPhone')}
                </label>
                <input
                  id="ownerPhone"
                  type="tel"
                  value={formValues.ownerPhone}
                  onChange={handleInputChange('ownerPhone')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="website">
                  {t('gymSubmission.fields.website')}
                </label>
                <input
                  id="website"
                  type="url"
                  value={formValues.website}
                  onChange={handleInputChange('website')}
                  placeholder={t('gymSubmission.fields.websitePlaceholder')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          </section>

          {/* Gym information */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
              {t('gymSubmission.sections.gym')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="gymName">
                  {t('gymSubmission.fields.gymName')}
                </label>
                <input
                  id="gymName"
                  type="text"
                  value={formValues.gymName}
                  onChange={handleInputChange('gymName')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="city">
                  {t('gymSubmission.fields.city')}
                </label>
                <input
                  id="city"
                  type="text"
                  value={formValues.city}
                  onChange={handleInputChange('city')}
                  placeholder={t('gymSubmission.fields.cityPlaceholder')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="address">
                {t('gymSubmission.fields.address')}
              </label>
              <input
                id="address"
                type="text"
                value={formValues.address}
                onChange={handleInputChange('address')}
                placeholder={t('gymSubmission.fields.addressPlaceholder')}
                className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="description">
                {t('gymSubmission.fields.description')}
              </label>
              <textarea
                id="description"
                value={formValues.description}
                onChange={handleInputChange('description')}
                placeholder={t('gymSubmission.fields.descriptionPlaceholder')}
                rows={4}
                className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </section>

          {/* Amenities */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
              {t('gymSubmission.sections.amenities')}
            </h2>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              {t('gymSubmission.amenities.instructions')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {amenityOptions.map(option => {
                const isChecked = selectedAmenities.includes(option.key);
                return (
                  <label
                    key={option.key}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                      isChecked
                        ? 'border-primary-500 bg-primary-50 dark:border-primary-400 dark:bg-primary-900/20'
                        : 'border-secondary-300 dark:border-secondary-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleAmenity(option.key)}
                      className="h-4 w-4"
                    />
                    <span className="text-secondary-700 dark:text-secondary-200">{option.label}</span>
                  </label>
                );
              })}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="otherAmenities">
                {t('gymSubmission.amenities.otherLabel')}
              </label>
              <textarea
                id="otherAmenities"
                value={formValues.otherAmenities}
                onChange={handleInputChange('otherAmenities')}
                placeholder={t('gymSubmission.amenities.otherPlaceholder')}
                rows={3}
                className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </section>

          {/* Schedule */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
              {t('gymSubmission.sections.schedule')}
            </h2>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              {t('gymSubmission.schedule.instructions')}
            </p>
            <div className="space-y-3">
              {dayOptions.map(day => {
                const daySchedule = schedule[day.key];
                return (
                  <div key={day.key} className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border border-secondary-200 dark:border-secondary-700 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <label className="text-sm font-medium text-secondary-800 dark:text-secondary-200">
                        {day.label}
                      </label>
                      <label className="flex items-center gap-2 text-sm text-secondary-600 dark:text-secondary-300">
                        <input
                          type="checkbox"
                          checked={!daySchedule.isOpen}
                          onChange={() => handleScheduleToggle(day.key)}
                        />
                        {t('gymSubmission.schedule.closed')}
                      </label>
                    </div>
                    {daySchedule.isOpen ? (
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-sm text-secondary-700 dark:text-secondary-200">
                          <span>{t('gymSubmission.schedule.open')}</span>
                          <select
                            value={daySchedule.open}
                            onChange={handleScheduleTimeChange(day.key, 'open')}
                            className="rounded-md border border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-900 px-2 py-1"
                          >
                            {timeOptions.map(option => (
                              <option key={`${day.key}-open-${option}`} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-secondary-700 dark:text-secondary-200">
                          <span>{t('gymSubmission.schedule.close')}</span>
                          <select
                            value={daySchedule.close}
                            onChange={handleScheduleTimeChange(day.key, 'close')}
                            className="rounded-md border border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-900 px-2 py-1"
                          >
                            {timeOptions.map(option => (
                              <option key={`${day.key}-close-${option}`} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Classes */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
                {t('gymSubmission.sections.classes')}
              </h2>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                {t('gymSubmission.classes.sectionDescription')}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="className">
                  {t('gymSubmission.classes.nameLabel')}
                </label>
                <input
                  id="className"
                  type="text"
                  value={newClass.name}
                  onChange={handleNewClassChange('name')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="classCoach">
                  {t('gymSubmission.classes.coachLabel')}
                </label>
                <input
                  id="classCoach"
                  type="text"
                  value={newClass.coach}
                  onChange={handleNewClassChange('coach')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="classTime">
                  {t('gymSubmission.classes.timeLabel')}
                </label>
                <select
                  id="classTime"
                  value={newClass.time}
                  onChange={handleNewClassChange('time')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="" disabled>
                    --
                  </option>
                  {timeOptions.map(option => (
                    <option key={`class-time-${option}`} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1" htmlFor="classDuration">
                  {t('gymSubmission.classes.durationLabel')}
                </label>
                <input
                  id="classDuration"
                  type="number"
                  min="15"
                  step="5"
                  value={newClass.duration}
                  onChange={handleNewClassChange('duration')}
                  className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <Button type="button" variant="outline" onClick={handleAddClass} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              {t('gymSubmission.classes.add')}
            </Button>
            {classes.length > 0 && (
              <div className="space-y-3">
                {classes.map((classItem, index) => (
                  <div key={`${classItem.name}-${index}`} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-lg border border-secondary-200 dark:border-secondary-700 px-4 py-3">
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">{classItem.name}</p>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        {classItem.coach} • {classItem.time} • {classItem.duration} {t('common.minutes')}
                      </p>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={() => handleRemoveClass(index)} className="flex items-center gap-1 text-red-500">
                      <Trash2 className="h-4 w-4" />
                      {t('gymSubmission.classes.remove')}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Packages */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
              {t('gymSubmission.sections.packages')}
            </h2>
            <textarea
              value={formValues.packages}
              onChange={handleInputChange('packages')}
              placeholder={t('gymSubmission.fields.packagesPlaceholder')}
              rows={4}
              className="w-full rounded-lg border border-secondary-300 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-3 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </section>

          <div className="flex justify-end">
            <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
              {isSubmitting ? t('gymSubmission.submitting') : t('gymSubmission.submit')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GymSubmissionPage;