import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import SearchInput from '../components/UI/SearchInput';
import { Filter, Star, MapPin, Target, Users, CalendarCheck } from 'lucide-react';
import { getCoachPreviews } from '../data/coaches';

const CoachCatalogPage: React.FC = () => {
  const { t, language } = useLanguage();
  const allCoaches = useMemo(() => getCoachPreviews(language), [language]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCoaches = useMemo(() => {
    if (!normalizedQuery) {
      return allCoaches;
    }

    return allCoaches.filter(coach => {
      const gymNames = coach.gyms.map(gym => `${gym.name} ${gym.city} ${gym.district}`).join(' ');
      const haystack = `${coach.name} ${coach.specialty} ${coach.headline} ${gymNames}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [allCoaches, normalizedQuery]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const toggleFilter = () => setIsFilterOpen(previous => !previous);

  const decimalFormatter = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US', {
    maximumFractionDigits: 1
  });
  const integerFormatter = new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : 'en-US');

  const getLandingPath = (slug: string) => `/coaches/landing/${encodeURIComponent(slug)}`;

  return (
    <div className='min-h-screen bg-secondary-50 dark:bg-secondary-900'>
      <div className='container mx-auto px-4 py-8'>
        <h1 className='text-2xl md:text-3xl font-bold mb-6 text-secondary-900 dark:text-white'>
          {t('coaches.title')}
        </h1>
        <div className='flex flex-col md:flex-row gap-4 mb-6'>
          <div className='flex-1'>
            <SearchInput placeholder={t('coaches.search')} value={searchQuery} onChange={handleSearchChange} />
          </div>
          <Button variant='secondary' onClick={toggleFilter} className='flex items-center gap-2'>
            <Filter className='h-4 w-4' />
            {t('coaches.filter')}
          </Button>
        </div>

        <div className='flex flex-col md:flex-row gap-6'>
          {isFilterOpen && (
            <aside className='w-full md:w-72 bg-white dark:bg-secondary-800 p-4 rounded-xl shadow-md'>
              <h3 className='font-semibold text-lg mb-4 text-secondary-900 dark:text-white'>
                {t('coaches.filter_panel.title')}
              </h3>
              <p className='text-sm text-secondary-600 dark:text-secondary-300'>
                {t('coaches.filter_panel.helper')}
              </p>
            </aside>
          )}

          <div className='flex-1'>
            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
              {filteredCoaches.map(coach => (
                <article key={coach.id} className='bg-white dark:bg-secondary-800 rounded-3xl shadow-lg overflow-hidden border border-secondary-100/60 dark:border-secondary-700/60'>
                  <div className='p-6 flex flex-col gap-5 h-full'>
                    <div className='flex items-center gap-4'>
                      <div className='relative h-20 w-20 rounded-full overflow-hidden border-4 border-primary-500/30'>
                        <img src={coach.image} alt={coach.name} className='h-full w-full object-cover' />
                      </div>
                      <div>
                        <h2 className='text-lg font-semibold text-secondary-900 dark:text-white'>{coach.name}</h2>
                        <p className='text-sm text-primary-600 dark:text-primary-300'>{coach.specialty}</p>
                        <p className='text-xs text-secondary-500 dark:text-secondary-400 mt-1'>{coach.headline}</p>
                      </div>
                    </div>

                    <div className='flex flex-wrap gap-3 text-sm text-secondary-600 dark:text-secondary-300'>
                      <span className='inline-flex items-center gap-1 bg-secondary-50 dark:bg-secondary-900/60 px-3 py-1 rounded-full'>
                        <Star className='h-4 w-4 text-yellow-500' />
                        {decimalFormatter.format(coach.reviewSummary.overall)} · {integerFormatter.format(coach.reviewSummary.total)} {t('common.reviews')}
                      </span>
                      <span className='inline-flex items-center gap-1 bg-secondary-50 dark:bg-secondary-900/60 px-3 py-1 rounded-full'>
                        <Users className='h-4 w-4 text-primary-500' />
                        {integerFormatter.format(coach.clients)} {t('coaches.stat.clients')}
                      </span>
                      <span className='inline-flex items-center gap-1 bg-secondary-50 dark:bg-secondary-900/60 px-3 py-1 rounded-full'>
                        <CalendarCheck className='h-4 w-4 text-primary-500' />
                        {integerFormatter.format(coach.experienceYears)} {t('coaches.stat.years')}
                      </span>
                    </div>

                    <div className='space-y-3'>
                      <div>
                        <p className='text-xs font-semibold text-secondary-500 dark:text-secondary-300 uppercase tracking-wide mb-2'>
                          {t('coaches.stat.output')}
                        </p>
                        <div className='grid grid-cols-2 gap-3 text-sm'>
                          <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                            <p className='text-xs text-primary-600 dark:text-primary-300 uppercase font-medium tracking-wide'>
                              {t('coaches.stat.classes')}
                            </p>
                            <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                              {integerFormatter.format(coach.classesDelivered)}
                            </p>
                          </div>
                          <div className='rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-4'>
                            <p className='text-xs text-primary-600 dark:text-primary-300 uppercase font-medium tracking-wide'>
                              {t('coaches.stat.programs')}
                            </p>
                            <p className='text-lg font-semibold text-secondary-900 dark:text-white'>
                              {integerFormatter.format(coach.programsDesigned)}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className='text-xs font-semibold text-secondary-500 dark:text-secondary-300 uppercase tracking-wide mb-2'>
                          {t('coaches.stat.impactTitle')}
                        </p>
                        <div className='flex flex-col gap-2 text-sm text-secondary-600 dark:text-secondary-300'>
                          <div className='flex items-center gap-2'>
                            <Target className='h-4 w-4 text-primary-500' />
                            <span>
                              {t('coaches.stat.progressImpact')} · {decimalFormatter.format(coach.reviewSummary.progressImpact)} / 5
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <Users className='h-4 w-4 text-primary-500' />
                            <span>
                              {t('coaches.stat.manner')} · {decimalFormatter.format(coach.reviewSummary.coachManner)} / 5
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className='text-xs font-semibold text-secondary-500 dark:text-secondary-300 uppercase tracking-wide mb-2'>
                        {t('coaches.works_at')}
                      </p>
                      <ul className='space-y-1 text-sm text-secondary-600 dark:text-secondary-300'>
                        {coach.gyms.map(gym => (
                          <li key={gym.id} className='flex items-start gap-2'>
                            <MapPin className='h-4 w-4 text-primary-500 mt-1' />
                            <span>
                              <span className='font-medium text-secondary-900 dark:text-white'>{gym.name}</span>
                              <span className='block text-xs text-secondary-500 dark:text-secondary-400'>
                                {gym.city} · {gym.district}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className='mt-auto flex flex-col gap-3'>
                      <Link to={getLandingPath(coach.slug)}>
                        <Button variant='primary' fullWidth>
                          {t('coaches.view_portfolio')}
                        </Button>
                      </Link>
                      <Link to={`/dashboard/coach/profile?coach=${encodeURIComponent(coach.id)}`}>
                        <Button variant='outline' fullWidth>
                          {t('coaches.add_review_prompt')}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachCatalogPage;
