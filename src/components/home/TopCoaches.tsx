import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Award, MapPin, Users, Target, CalendarCheck } from 'lucide-react';
import Button from '../UI/Button';
import { useLanguage } from '../../contexts/LanguageContext';
import { getCoachPreviews } from '../../data/coaches';

const TopCoaches: React.FC = () => {
  const { t, language } = useLanguage();
  const coaches = getCoachPreviews(language);
  const decimalFormatter = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 1
  });
  const integerFormatter = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 0
  });

  const getLandingPath = (slug: string) => `/coaches/landing/${encodeURIComponent(slug)}`;

  return (
    <section className='py-16 bg-white dark:bg-secondary-900'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col md:flex-row md:items-center md:justify-between mb-12'>
          <div>
            <h2 className='text-2xl md:text-3xl font-bold mb-2 text-secondary-900 dark:text-white'>
              {t('topCoaches.title')}
            </h2>
            <p className='text-secondary-600 dark:text-secondary-400 max-w-3xl'>
              {t('topCoaches.subtitle')}
            </p>
          </div>
          <div className='mt-4 md:mt-0'>
            <Link to='/coaches'>
              <Button variant='outline'>{t('topCoaches.view_all')}</Button>
            </Link>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
          {coaches.map(coach => (
            <article
              key={coach.id}
              className='bg-white dark:bg-secondary-800 rounded-3xl shadow-lg overflow-hidden border border-secondary-100/60 dark:border-secondary-700/60 transition-transform hover:-translate-y-1 hover:shadow-xl'
            >
              <div className='p-6 md:p-8'>
                <div className='flex flex-col items-center text-center gap-4'>
                  <div className='relative'>
                    <div className='h-40 w-40 rounded-full overflow-hidden border-4 border-primary-500/40 shadow-md'>
                      <img src={coach.image} alt={coach.name} className='h-full w-full object-cover' />
                    </div>
                    <Award className='absolute bottom-2 right-2 h-7 w-7 text-primary-600' />
                  </div>
                  <div>
                    <h3 className='text-2xl font-semibold text-secondary-900 dark:text-white'>{coach.name}</h3>
                    <p className='text-primary-600 dark:text-primary-300 text-sm mt-1'>{coach.specialty}</p>
                    <p className='text-secondary-500 dark:text-secondary-300 text-sm mt-2'>{coach.headline}</p>
                  </div>
                </div>

                <div className='mt-6 flex flex-wrap justify-center gap-4 text-sm text-secondary-600 dark:text-secondary-300'>
                  <div className='flex items-center gap-2'>
                    <Star className='h-4 w-4 text-yellow-500' />
                    <span>
                      {decimalFormatter.format(coach.reviewSummary.overall)} · {integerFormatter.format(coach.reviewSummary.total)} {t('common.reviews')}
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Users className='h-4 w-4 text-primary-500' />
                    <span>
                      {integerFormatter.format(coach.clients)} {t('topCoaches.clients')}
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <CalendarCheck className='h-4 w-4 text-primary-500' />
                    <span>
                      {integerFormatter.format(coach.experienceYears)} {t('topCoaches.experienceYears')}
                    </span>
                  </div>
                </div>

                <div className='mt-6 bg-secondary-50 dark:bg-secondary-900/60 rounded-2xl p-4'>
                  <div className='flex items-center gap-2 text-secondary-700 dark:text-secondary-200 mb-3'>
                    <MapPin className='h-4 w-4 text-primary-500' />
                    <span className='text-xs font-semibold uppercase tracking-wide'>{t('topCoaches.works_at')}</span>
                  </div>
                  <ul className='space-y-2 text-sm text-secondary-600 dark:text-secondary-300'>
                    {coach.gyms.map(gym => (
                      <li key={gym.id} className='flex items-start gap-2'>
                        <span className='text-primary-500 mt-0.5'>•</span>
                        <span>
                          <span className='font-medium text-secondary-800 dark:text-secondary-100'>{gym.name}</span>
                          <span className='block text-xs text-secondary-500 dark:text-secondary-400'>
                            {gym.city} · {gym.district}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='mt-6 grid grid-cols-2 gap-3 text-sm'>
                  <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                    <p className='text-xs text-primary-600 dark:text-primary-300 uppercase font-medium tracking-wide'>
                      {t('topCoaches.stat.classes')}
                    </p>
                    <p className='mt-1 text-lg font-semibold text-secondary-900 dark:text-white'>
                      {integerFormatter.format(coach.classesDelivered)}
                    </p>
                  </div>
                  <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                    <p className='text-xs text-primary-600 dark:text-primary-300 uppercase font-medium tracking-wide'>
                      {t('topCoaches.stat.programs')}
                    </p>
                    <p className='mt-1 text-lg font-semibold text-secondary-900 dark:text-white'>
                      {integerFormatter.format(coach.programsDesigned)}
                    </p>
                  </div>
                  <div className='rounded-2xl bg-secondary-50 dark:bg-secondary-900/60 p-4 col-span-2'>
                    <p className='text-xs uppercase font-semibold tracking-wide text-secondary-500 dark:text-secondary-300'>
                      {t('topCoaches.stat.progress')}
                    </p>
                    <div className='flex items-center gap-2 mt-1'>
                      <Target className='h-4 w-4 text-primary-500' />
                      <span className='text-secondary-700 dark:text-secondary-100'>
                        {decimalFormatter.format(coach.reviewSummary.progressImpact)} / 5 · {t('topCoaches.impact_score')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className='mt-8 flex flex-col gap-3'>
                  <Link to={getLandingPath(coach.slug)}>
                    <Button variant='primary' fullWidth>
                      {t('topCoaches.view_portfolio')}
                    </Button>
                  </Link>
                  <Link to='/dashboard/coach/profile'>
                    <Button variant='outline' fullWidth>
                      {t('topCoaches.manage_profile')}
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCoaches;
