import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import SearchInput from '../components/UI/SearchInput';
import { MapPin, Clock, Star, Filter, List, MapIcon } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
// Mock data for gyms
const mockGyms = [{
  id: 1,
  name: 'باشگاه فیتنس پلاس',
  address: 'تهران، خیابان ولیعصر، نرسیده به میدان ونک',
  rating: 4.5,
  openHours: '۸ صبح تا ۱۰ شب',
  facilities: ['پارکینگ', 'سونا', 'استخر'],
  location: [35.7219, 51.3347],
  image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
}, {
  id: 2,
  name: 'باشگاه بدنسازی المپیک',
  address: 'تهران، سعادت آباد، میدان کاج',
  rating: 4.2,
  openHours: '۷ صبح تا ۱۱ شب',
  facilities: ['پارکینگ', 'کافه', 'مربی خصوصی'],
  location: [35.7719, 51.3547],
  image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
}, {
  id: 3,
  name: 'باشگاه ورزشی ستاره',
  address: 'تهران، میرداماد، نبش خیابان شمس تبریزی',
  rating: 4.8,
  openHours: '۶ صبح تا ۱۲ شب',
  facilities: ['پارکینگ', 'سونا', 'استخر', 'کافه'],
  location: [35.7519, 51.4047],
  image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
}, {
  id: 4,
  name: 'مجموعه ورزشی آفتاب',
  address: 'تهران، پاسداران، بوستان دوم',
  rating: 3.9,
  openHours: '۸ صبح تا ۱۰ شب',
  facilities: ['پارکینگ', 'مربی خصوصی'],
  location: [35.7919, 51.4647],
  image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
}, {
  id: 5,
  name: 'باشگاه تناسب اندام نوین',
  address: 'تهران، شهرک غرب، فاز ۱',
  rating: 4.0,
  openHours: '۹ صبح تا ۹ شب',
  facilities: ['سونا', 'استخر', 'کافه'],
  location: [35.7619, 51.3247],
  image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
}];
type ViewMode = 'list' | 'map';
const GymDiscoveryPage: React.FC = () => {
  const {
    t
  } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredGyms = useMemo(() => {
    if (!normalizedQuery) {
      return mockGyms;
    }
    return mockGyms.filter(gym => {
      const haystack = `${gym.name} ${gym.address}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
    }, [normalizedQuery]);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  const toggleViewMode = () => {
    setViewMode(viewMode === 'list' ? 'map' : 'list');
  };
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-secondary-900 dark:text-white">
          {t('gyms.title')}
        </h1>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchInput placeholder={t('gyms.search')} value={searchQuery} onChange={handleSearchChange} />
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={toggleFilter} className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              {t('gyms.filter')}
            </Button>
            <Button variant="secondary" onClick={toggleViewMode} className="flex items-center gap-2">
              {viewMode === 'list' ? <>
                  <MapIcon className="h-4 w-4" />
                  {t('gyms.view.map')}
                </> : <>
                  <List className="h-4 w-4" />
                  {t('gyms.view.list')}
                </>}
            </Button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filter sidebar - would be expanded/collapsed based on isFilterOpen */}
          {isFilterOpen && <div className="w-full md:w-64 bg-white dark:bg-secondary-800 p-4 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-4 text-secondary-900 dark:text-white">
                فیلترها
              </h3>
              {/* Filter options would go here */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                    {t('common.city')}
                  </label>
                  <select className="w-full p-2 border border-secondary-300 dark:border-secondary-700 rounded-md bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white">
                    <option value="">انتخاب شهر</option>
                    <option value="tehran">تهران</option>
                    <option value="mashhad">مشهد</option>
                    <option value="isfahan">اصفهان</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                    {t('common.district')}
                  </label>
                  <select className="w-full p-2 border border-secondary-300 dark:border-secondary-700 rounded-md bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white">
                    <option value="">انتخاب محله</option>
                    <option value="velenjak">ولنجک</option>
                    <option value="saadat-abad">سعادت آباد</option>
                    <option value="vanak">ونک</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                    امکانات
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="checkbox" id="parking" className="ml-2" />
                      <label htmlFor="parking" className="text-secondary-700 dark:text-secondary-300">
                        پارکینگ
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="sauna" className="ml-2" />
                      <label htmlFor="sauna" className="text-secondary-700 dark:text-secondary-300">
                        سونا
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="pool" className="ml-2" />
                      <label htmlFor="pool" className="text-secondary-700 dark:text-secondary-300">
                        استخر
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="cafe" className="ml-2" />
                      <label htmlFor="cafe" className="text-secondary-700 dark:text-secondary-300">
                        کافه
                      </label>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                    {t('common.rating')}
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="radio" name="rating" id="rating4" className="ml-2" />
                      <label htmlFor="rating4" className="text-secondary-700 dark:text-secondary-300">
                        4 ستاره و بالاتر
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" name="rating" id="rating3" className="ml-2" />
                      <label htmlFor="rating3" className="text-secondary-700 dark:text-secondary-300">
                        3 ستاره و بالاتر
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" name="rating" id="ratingAll" className="ml-2" />
                      <label htmlFor="ratingAll" className="text-secondary-700 dark:text-secondary-300">
                        همه
                      </label>
                    </div>
                  </div>
                </div>
                <Button variant="primary" fullWidth>
                  اعمال فیلترها
                </Button>
              </div>
            </div>}
          {/* Main content area */}
          <div className="flex-1">
            {viewMode === 'list' ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGyms.map(gym => <div key={gym.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
                    <div className="h-48 bg-secondary-300 dark:bg-secondary-600 relative">
                      <img src={gym.image} alt={gym.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-2 text-secondary-900 dark:text-white">
                        {gym.name}
                      </h3>
                      <div className="flex items-start mb-2">
                        <MapPin className="h-4 w-4 text-secondary-500 dark:text-secondary-400 ml-1 mt-0.5 flex-shrink-0" />
                        <p className="text-secondary-600 dark:text-secondary-300 text-sm">
                          {gym.address}
                        </p>
                      </div>
                      <div className="flex items-center mb-2">
                        <Clock className="h-4 w-4 text-secondary-500 dark:text-secondary-400 ml-1 flex-shrink-0" />
                        <p className="text-secondary-600 dark:text-secondary-300 text-sm">
                          {gym.openHours}
                        </p>
                      </div>
                      <div className="flex items-center mb-3">
                        <Star className="h-4 w-4 text-yellow-500 ml-1 flex-shrink-0" />
                        <p className="text-secondary-600 dark:text-secondary-300 text-sm">
                          {gym.rating}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {gym.facilities.map((facility, index) => <span key={index} className="px-2 py-1 bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded text-xs">
                            {facility}
                          </span>)}
                      </div>
                      <Link to={`/gyms/${gym.id}`}>
                        <Button variant="primary" fullWidth>
                          {t('gyms.details')}
                        </Button>
                      </Link>
                    </div>
                  </div>)}
              </div> : <div className="h-[600px] rounded-lg overflow-hidden shadow-md">
                <MapContainer center={[35.7219, 51.3347]} zoom={12} style={{
              height: '100%',
              width: '100%'
            }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
                  {filteredGyms.map(gym => <Marker key={gym.id} position={gym.location as [number, number]}>
                      <Popup>
                        <div className="text-right">
                          <h3 className="font-semibold">{gym.name}</h3>
                          <p className="text-sm">{gym.address}</p>
                          <div className="flex items-center justify-end mt-1">
                            <span className="text-sm">{gym.rating}</span>
                            <Star className="h-3 w-3 text-yellow-500 mr-1" />
                          </div>
                        </div>
                      </Popup>
                    </Marker>)}
                </MapContainer>
              </div>}
          </div>
        </div>
      </div>
    </div>;
};
export default GymDiscoveryPage;