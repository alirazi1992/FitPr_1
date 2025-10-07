import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import { Star, Users, CalendarCheck, ClipboardList, Activity, MessageSquare, Sparkles } from 'lucide-react';
import { CoachMetricKey, CoachMetricScores, CoachReview, getCoachProfileBySlug } from '../../data/coaches';

interface ReviewFormState extends CoachMetricScores {
  overall: number;
  summary: string;
  goal: string;
}

const defaultScores: CoachMetricScores = {
  programDesign: 5,
  coachManner: 5,
  progressImpact: 5,
  regimenEnjoyment: 5
};

const CoachLandingPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const decodedSlug = decodeURIComponent(slug);
  const { t, language } = useLanguage();
  const coach = getCoachProfileBySlug(language, decodedSlug);
  const [reviewForm, setReviewForm] = useState<ReviewFormState>({
    ...defaultScores,
    overall: 5,
    summary: '',
    goal: ''
  });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const metricLabels: Record<CoachMetricKey, string> = useMemo(
    () => ({
      programDesign: t('coachLanding.metrics.programDesign'),
      coachManner: t('coachLanding.metrics.coachManner'),
      progressImpact: t('coachLanding.metrics.progressImpact'),
      regimenEnjoyment: t('coachLanding.metrics.regimenEnjoyment')
    }),
    [t]
  );

  const handleScoreChange = (key: CoachMetricKey | 'overall') => (value: number) => {
    setReviewForm(prev => ({
      ...prev,
      [key]: value
    }));
    if (reviewSubmitted) {
      setReviewSubmitted(false);
    }
    setReviewError(null);
  };

  const handleTextChange = (key: 'summary' | 'goal') => (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setReviewForm(prev => ({
      ...prev,
      [key]: event.target.value
    }));
    setReviewError(null);
  };

  const handleReviewSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reviewForm.summary.trim() || !reviewForm.goal.trim()) {
      setReviewError(t('coachLanding.reviewForm.errorRequired'));
      setReviewSubmitted(false);
      return;
    }
    setReviewSubmitted(true);
  };

  const shareOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const shareUrl = `${shareOrigin}/coaches/landing/${encodeURIComponent(decodedSlug)}`;

  if (!coach) {
    return (
      <div className='min-h-screen bg-secondary-50 dark:bg-secondary-900 flex flex-col items-center justify-center px-4 text-center'>
        <Sparkles className='h-12 w-12 text-primary-500 mb-4' />
        <h1 className='text-2xl font-semibold text-secondary-900 dark:text-white mb-2'>
          {t('coachLanding.notFoundTitle')}
        </h1>
        <p className='text-secondary-600 dark:text-secondary-300 mb-6'>
          {t('coachLanding.notFoundCopy')}
        </p>
        <Link to='/coaches'>
          <Button variant='primary'>{t('coachLanding.backToCatalog')}</Button>
        </Link>
      </div>
    );
  }

  const integerFormatter = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US');
  const decimalFormatter = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 1
  });

  return (
    <div className='min-h-screen bg-secondary-50 dark:bg-secondary-900'>
      <div className='bg-gradient-to-br from-primary-700 to-primary-900 text-white'>
        <div className='container mx-auto px-4 py-16 lg:py-20'>
          <div className='grid gap-10 lg:grid-cols-[2fr,1fr] items-center'>
            <div>
              <div className='inline-flex items-center gap-2 bg-white/10 text-white px-3 py-1 rounded-full text-sm mb-4'>
                <Sparkles className='h-4 w-4' />
                <span>{t('coachLanding.hero.badge')}</span>
              </div>
              <h1 className='text-3xl lg:text-5xl font-bold mb-4'>{coach.name}</h1>
              <p className='text-lg lg:text-xl text-primary-100 mb-4'>{coach.specialty}</p>
              <p className='text-primary-50 leading-relaxed max-w-2xl'>{coach.headline}</p>

              <div className='mt-8 flex flex-wrap gap-4 text-sm text-primary-100'>
                <span className='inline-flex items-center gap-2'>
                  <Star className='h-5 w-5 text-yellow-300' />
                  {decimalFormatter.format(coach.reviewSummary.overall)} {'·'} {integerFormatter.format(coach.reviewSummary.total)} {t('common.reviews')}
                </span>
                <span className='inline-flex items-center gap-2'>
                  <Users className='h-5 w-5 text-primary-100' />
                  {integerFormatter.format(coach.clients)} {t('topCoaches.clients')}
                </span>
                <span className='inline-flex items-center gap-2'>
                  <CalendarCheck className='h-5 w-5 text-primary-100' />
                  {integerFormatter.format(coach.experienceYears)} {t('topCoaches.experienceYears')}
                </span>
              </div>

              <div className='mt-8 flex flex-wrap gap-3'>
                <Button variant='secondary' size='lg'>
                  {t('coachLanding.hero.ctaPrimary')}
                </Button>
                <Button variant='outline' size='lg' className='border-white text-white hover:bg-white/10'>
                  {t('coachLanding.hero.ctaSecondary')}
                </Button>
              </div>
            </div>

            <div className='bg-white/10 rounded-3xl p-6 backdrop-blur-md'>
              <h2 className='text-lg font-semibold mb-4 text-white'>{t('coachLanding.hero.summaryTitle')}</h2>
              <div className='space-y-4 text-sm text-primary-50'>
                <div className='flex items-center justify-between'>
                  <span>{t('coachLanding.hero.summaryClients')}</span>
                  <strong className='text-white'>{integerFormatter.format(coach.stats.clientsServed)}</strong>
                </div>
                <div className='flex items-center justify-between'>
                  <span>{t('coachLanding.hero.summaryClasses')}</span>
                  <strong className='text-white'>{integerFormatter.format(coach.stats.classesDelivered)}</strong>
                </div>
                <div className='flex items-center justify-between'>
                  <span>{t('coachLanding.hero.summaryPrograms')}</span>
                  <strong className='text-white'>{integerFormatter.format(coach.stats.programsDesigned)}</strong>
                </div>
                <div className='flex items-center justify-between'>
                  <span>{t('coachLanding.hero.summaryTransformations')}</span>
                  <strong className='text-white'>{integerFormatter.format(coach.stats.transformations)}</strong>
                </div>
              </div>
              <div className='mt-6 text-xs text-primary-100 break-all'>
                {t('coachLanding.hero.shareLink')}: {shareUrl}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='container mx-auto px-4 py-12 lg:py-16 space-y-16'>
        <section className='grid gap-10 lg:grid-cols-[2fr,1fr]'>
          <div className='bg-white dark:bg-secondary-800 rounded-3xl shadow-lg p-8 space-y-6'>
            <h2 className='text-2xl font-semibold text-secondary-900 dark:text-white'>
              {t('coachLanding.sections.about')}
            </h2>
            <p className='text-secondary-600 dark:text-secondary-300 leading-relaxed'>{coach.bio}</p>
            <div>
              <h3 className='text-lg font-semibold text-secondary-900 dark:text-white mb-3'>
                {t('coachLanding.sections.methodologies')}
              </h3>
              <ul className='grid gap-3 sm:grid-cols-2 text-sm text-secondary-600 dark:text-secondary-300'>
                {coach.methodologies.map(item => (
                  <li key={item} className='flex items-start gap-2 rounded-2xl bg-secondary-50 dark:bg-secondary-900/60 p-3'>
                    <ClipboardList className='h-4 w-4 text-primary-500 mt-0.5' />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className='text-lg font-semibold text-secondary-900 dark:text-white mb-3'>
                {t('coachLanding.sections.programs')}
              </h3>
              <ul className='space-y-3 text-sm text-secondary-600 dark:text-secondary-300'>
                {coach.highlightPrograms.map(program => (
                  <li key={program} className='flex items-start gap-3'>
                    <Activity className='h-4 w-4 text-primary-500 mt-1' />
                    <span>{program}</span>
                  </li>
                ))}
              </ul>
            </div>
            <blockquote className='border-r-4 border-primary-500 pr-4 text-primary-700 dark:text-primary-300 italic text-lg'>
              {coach.signatureQuote}
            </blockquote>
          </div>

          <aside className='bg-white dark:bg-secondary-800 rounded-3xl shadow-lg p-8 space-y-6'>
            <div>
              <h2 className='text-xl font-semibold text-secondary-900 dark:text-white mb-4'>
                {t('coachLanding.sections.gyms')}
              </h2>
              <ul className='space-y-4 text-sm text-secondary-600 dark:text-secondary-300'>
                {coach.gyms.map(gym => (
                  <li key={gym.id} className='rounded-2xl bg-secondary-50 dark:bg-secondary-900/60 p-4'>
                    <p className='font-semibold text-secondary-900 dark:text-white'>{gym.name}</p>
                    <p className='text-xs text-secondary-500 dark:text-secondary-400'>
                      {gym.city} {'·'} {gym.district}
                    </p>
                    <p className='mt-2'>{gym.address}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className='text-sm font-semibold text-secondary-500 dark:text-secondary-300 uppercase tracking-wide mb-3'>
                {t('coachLanding.sections.statsTitle')}
              </h3>
              <div className='grid grid-cols-2 gap-3 text-sm'>
                <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                  <p className='text-xs uppercase text-primary-600 dark:text-primary-300'>{t('coachLanding.sections.statsClients')}</p>
                  <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                    {integerFormatter.format(coach.stats.clientsServed)}
                  </p>
                </div>
                <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                  <p className='text-xs uppercase text-primary-600 dark:text-primary-300'>{t('coachLanding.sections.statsPrograms')}</p>
                  <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                    {integerFormatter.format(coach.stats.programsDesigned)}
                  </p>
                </div>
                <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                  <p className='text-xs uppercase text-primary-600 dark:text-primary-300'>{t('coachLanding.sections.statsClasses')}</p>
                  <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                    {integerFormatter.format(coach.stats.classesDelivered)}
                  </p>
                </div>
                <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                  <p className='text-xs uppercase text-primary-600 dark:text-primary-300'>{t('coachLanding.sections.statsTransformations')}</p>
                  <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                    {integerFormatter.format(coach.stats.transformations)}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className='bg-white dark:bg-secondary-800 rounded-3xl shadow-lg p-8 space-y-8'>
          <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6'>
            <div>
              <h2 className='text-2xl font-semibold text-secondary-900 dark:text-white'>
                {t('coachLanding.sections.reviews')}
              </h2>
              <p className='text-secondary-600 dark:text-secondary-300'>
                {t('coachLanding.sections.reviewsSubtitle')}
              </p>
            </div>
            <div className='flex items-center gap-3 bg-secondary-50 dark:bg-secondary-900/60 rounded-2xl px-4 py-3'>
              <Star className='h-6 w-6 text-yellow-500' />
              <div>
                <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                  {decimalFormatter.format(coach.reviewSummary.overall)} / 5
                </p>
                <p className='text-xs text-secondary-500 dark:text-secondary-400'>
                  {integerFormatter.format(coach.reviewSummary.total)} {t('common.reviews')}
                </p>
              </div>
            </div>
          </div>

          <div className='grid gap-6 lg:grid-cols-[2fr,1fr]'>
            <div className='space-y-6'>
              {coach.reviews.map((review: CoachReview) => (
                <article key={review.id} className='border border-secondary-100 dark:border-secondary-700 rounded-2xl p-5'>
                  <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3'>
                    <div>
                      <h3 className='font-semibold text-secondary-900 dark:text-white'>{review.clientName}</h3>
                      <p className='text-xs text-secondary-500 dark:text-secondary-400'>{review.goal}</p>
                    </div>
                    <span className='inline-flex items-center gap-1 text-sm text-primary-600 dark:text-primary-300'>
                      <Star className='h-4 w-4 text-yellow-500' />
                      {decimalFormatter.format(review.overall)} / 5
                    </span>
                  </div>
                  <p className='text-secondary-600 dark:text-secondary-300 leading-relaxed'>{review.summary}</p>
                  <div className='mt-4 grid sm:grid-cols-2 gap-3 text-xs text-secondary-500 dark:text-secondary-400'>
                    {(Object.keys(metricLabels) as CoachMetricKey[]).map(key => (
                      <div key={`${review.id}-${key}`} className='flex items-center gap-2'>
                        <span className='font-medium text-secondary-700 dark:text-secondary-200'>{metricLabels[key]}</span>
                        <span>{decimalFormatter.format(review.scores[key])} / 5</span>
                      </div>
                    ))}
                  </div>
                  <p className='mt-3 text-xs text-secondary-400 dark:text-secondary-500'>{review.date}</p>
                </article>
              ))}
            </div>

            <div className='bg-secondary-50 dark:bg-secondary-900/60 rounded-2xl p-6'>
              <h3 className='text-lg font-semibold text-secondary-900 dark:text-white mb-3'>
                {t('coachLanding.reviewForm.title')}
              </h3>
              <p className='text-sm text-secondary-600 dark:text-secondary-300 mb-4'>
                {t('coachLanding.reviewForm.subtitle')}
              </p>
              <form className='space-y-4' onSubmit={handleReviewSubmit}>
                <div className='grid grid-cols-2 gap-3'>
                  <label className='flex flex-col gap-2 text-xs text-secondary-600 dark:text-secondary-300'>
                    {t('coachLanding.reviewForm.overall')}
                    <input
                      className='rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-2 text-secondary-900 dark:text-white'
                      type='number'
                      min={1}
                      max={5}
                      step={0.1}
                      value={reviewForm.overall}
                      onChange={event => handleScoreChange('overall')(Number(event.target.value))}
                    />
                  </label>
                  {(Object.keys(metricLabels) as CoachMetricKey[]).map(key => (
                    <label key={key} className='flex flex-col gap-2 text-xs text-secondary-600 dark:text-secondary-300'>
                      {metricLabels[key]}
                      <input
                        className='rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-2 text-secondary-900 dark:text-white'
                        type='number'
                        min={1}
                        max={5}
                        step={0.1}
                        value={reviewForm[key]}
                        onChange={event => handleScoreChange(key)(Number(event.target.value))}
                      />
                    </label>
                  ))}
                </div>
                <label className='flex flex-col gap-2 text-xs text-secondary-600 dark:text-secondary-300'>
                  {t('coachLanding.reviewForm.goal')}
                  <input
                    className='rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-2 text-secondary-900 dark:text-white'
                    value={reviewForm.goal}
                    onChange={handleTextChange('goal')}
                    placeholder={t('coachLanding.reviewForm.goalPlaceholder')}
                  />
                </label>
                <label className='flex flex-col gap-2 text-xs text-secondary-600 dark:text-secondary-300'>
                  {t('coachLanding.reviewForm.summary')}
                  <textarea
                    className='rounded-xl border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-900 px-3 py-2 text-secondary-900 dark:text-white min-h-[100px]'
                    value={reviewForm.summary}
                    onChange={handleTextChange('summary')}
                    placeholder={t('coachLanding.reviewForm.summaryPlaceholder')}
                  />
                </label>
                {reviewError && <p className='text-xs text-red-500'>{reviewError}</p>}
                {reviewSubmitted && !reviewError && (
                  <p className='text-xs text-primary-600 dark:text-primary-300'>
                    {t('coachLanding.reviewForm.success')}
                  </p>
                )}
                <Button type='submit' variant='primary' fullWidth>
                  <span className='flex items-center justify-center gap-2'>
                    <MessageSquare className='h-4 w-4' />
                    {t('coachLanding.reviewForm.submit')}
                  </span>
                </Button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CoachLandingPage;









