import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock } from 'lucide-react';
import Button from '../UI/Button';
import { useLanguage } from '../../contexts/LanguageContext';

interface NearbyGym {
  id: string;
  name: string;
  address: string;
  distance: string;
  rating: number;
  reviewCount: number;
  hours: string;
  image: string;
}

interface NearbyGymsProps {
  searchQuery: string;
}

const GYMS: Record<'fa' | 'en', NearbyGym[]> = {
  fa: [
    {
      id: '1',
      name: 'باشگاه فیت‌پرو ولنجک',
      address: 'تهران، ولنجک، خیابان سیزدهم، پلاک ۲۶',
      distance: '۱.۲ کیلومتر',
      rating: 4.7,
      reviewCount: 86,
      hours: '۷:۰۰ تا ۲۳:۰۰',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: '2',
      name: 'باشگاه آیرون فیت سعادت‌آباد',
      address: 'تهران، سعادت‌آباد، بلوار دریا، کوچه دهم',
      distance: '۲.۵ کیلومتر',
      rating: 4.5,
      reviewCount: 64,
      hours: '۶:۰۰ تا ۲۲:۰۰',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: '3',
      name: 'باشگاه آلشپ نیاوران',
      address: 'تهران، نیاوران، خیابان تبریزیان، پلاک ۳۴',
      distance: '۳.۸ کیلومتر',
      rating: 4.8,
      reviewCount: 92,
      hours: '۸:۰۰ تا ۲۳:۳۰',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
    }
  ],
  en: [
    {
      id: '1',
      name: 'FitPro Elite Gym',
      address: 'Tehran, Velenjak, 13th Street, No. 26',
      distance: '1.2 km',
      rating: 4.7,
      reviewCount: 86,
      hours: '07:00 - 23:00',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: '2',
      name: 'IronFit Saadat Abad',
      address: 'Tehran, Saadat Abad, Darya Blvd, Alley 10',
      distance: '2.5 km',
      rating: 4.5,
      reviewCount: 64,
      hours: '06:00 - 22:00',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: '3',
      name: 'AllShape Niavaran',
      address: 'Tehran, Niavaran, Tabrizian St, No. 34',
      distance: '3.8 km',
      rating: 4.8,
      reviewCount: 92,
      hours: '08:00 - 23:30',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
    }
  ]
};

const NearbyGyms: React.FC<NearbyGymsProps> = ({ searchQuery }) => {
  const { t, language } = useLanguage();
  const gyms = GYMS[language];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredGyms = normalizedQuery
    ? gyms.filter(gym =>
        [gym.name, gym.address].some(value => value.toLowerCase().includes(normalizedQuery))
      )
    : gyms;

  return (
    <section className="py-16 bg-secondary-50 dark:bg-secondary-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-secondary-900 dark:text-white">
              {t('nearbyGyms.title')}
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl">
              {t('nearbyGyms.subtitle')}
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link to="/gyms">
              <Button variant="outline">{t('nearbyGyms.view_all')}</Button>
            </Link>
          </div>
        </div>

        {filteredGyms.length === 0 ? (
          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-8 text-center text-secondary-600 dark:text-secondary-300">
            {t('nearbyGyms.no_results')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredGyms.map(gym => (
              <div
                key={gym.id}
                className="bg-white dark:bg-secondary-700 rounded-lg shadow-md overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden">
                  <img src={gym.image} alt={gym.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">{gym.name}</h3>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current ml-1" />
                      <span className="text-secondary-700 dark:text-secondary-300 text-sm">
                        {gym.rating}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 text-secondary-500 dark:text-secondary-400 mt-0.5 ml-1" />
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        {gym.address}
                        <span className="bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300 text-xs px-1.5 py-0.5 rounded ml-2">
                          {gym.distance}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-secondary-500 dark:text-secondary-400 ml-1" />
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">
                        {t('nearbyGyms.hours_label')}: {gym.hours}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-secondary-500 dark:text-secondary-400">
                      {gym.reviewCount} {t('nearbyGyms.reviews')}
                    </span>
                    <Link to={`/gyms/${gym.id}`}>
                      <Button variant="primary" size="sm">
                        {t('nearbyGyms.view_details')}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default NearbyGyms;
