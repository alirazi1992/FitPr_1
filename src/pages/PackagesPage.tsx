import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import SearchInput from '../components/UI/SearchInput';
import { Filter, Star, Clock, CheckCircle } from 'lucide-react';
// Mock data for packages
const mockPackages = [{
  id: 1,
  title: 'برنامه کاهش وزن استاندارد',
  description: 'برنامه ۳ ماهه برای کاهش وزن با تمرینات منظم و برنامه غذایی',
  duration: '3 ماه',
  rating: 4.8,
  price: 2500000,
  features: ['برنامه تمرینی هفتگی', 'برنامه غذایی', 'پشتیبانی آنلاین', 'پیگیری پیشرفت'],
  image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'weight-loss'
}, {
  id: 2,
  title: 'برنامه بدنسازی حرفه‌ای',
  description: 'برنامه ۶ ماهه برای افزایش حجم عضلات و قدرت',
  duration: '6 ماه',
  rating: 4.9,
  price: 3800000,
  features: ['برنامه تمرینی پیشرفته', 'برنامه غذایی تخصصی', 'مکمل‌های پیشنهادی', 'پشتیبانی آنلاین', 'جلسات مشاوره هفتگی'],
  image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'bodybuilding'
}, {
  id: 3,
  title: 'برنامه تناسب اندام',
  description: 'برنامه ۴ ماهه برای بهبود تناسب اندام و افزایش انعطاف‌پذیری',
  duration: '4 ماه',
  rating: 4.7,
  price: 2900000,
  features: ['تمرینات کاردیو', 'یوگا و پیلاتس', 'برنامه غذایی', 'پشتیبانی آنلاین', 'جلسات مشاوره دوهفتگی'],
  image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'fitness'
}, {
  id: 4,
  title: 'برنامه آمادگی مسابقات',
  description: 'برنامه ویژه برای آماده‌سازی ورزشکاران حرفه‌ای',
  duration: '8 ماه',
  rating: 5.0,
  price: 5500000,
  features: ['برنامه تمرینی ویژه مسابقات', 'رژیم غذایی حرفه‌ای', 'مکمل‌های تخصصی', 'پشتیبانی ۲۴/۷', 'جلسات مشاوره هفتگی', 'آنالیز عملکرد'],
  image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'professional'
}, {
  id: 5,
  title: 'برنامه تغذیه سالم',
  description: 'برنامه غذایی ۲ ماهه برای بهبود سلامت و تغذیه',
  duration: '2 ماه',
  rating: 4.6,
  price: 1800000,
  features: ['برنامه غذایی هفتگی', 'دستورالعمل‌های پخت غذا', 'لیست خرید مواد غذایی', 'پشتیبانی آنلاین', 'جلسات مشاوره ماهانه'],
  image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'nutrition'
}, {
  id: 6,
  title: 'برنامه توانبخشی',
  description: 'برنامه ویژه برای بازگشت از آسیب‌دیدگی و توانبخشی',
  duration: '3 ماه',
  rating: 4.9,
  price: 3200000,
  features: ['تمرینات اصلاحی', 'فیزیوتراپی', 'برنامه غذایی بهبود', 'پشتیبانی آنلاین', 'جلسات مشاوره هفتگی'],
  image: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'rehabilitation'
}];
const PackagesPage: React.FC = () => {
  const {
    t
  } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
  };
  const filteredPackages = mockPackages.filter(pkg => {
    const matchesSearch = pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) || pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? pkg.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });
  // Format price with commas
  const formatPrice = (price: number) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  return <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-secondary-900 dark:text-white">
          برنامه‌های تمرینی و تغذیه
        </h1>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchInput placeholder="جستجوی برنامه‌ها" value={searchQuery} onChange={handleSearchChange} />
          </div>
          <Button variant="secondary" onClick={toggleFilter} className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            فیلتر
          </Button>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filter sidebar */}
          {isFilterOpen && <div className="w-full md:w-64 bg-white dark:bg-secondary-800 p-4 rounded-lg shadow-md">
              <h3 className="font-semibold text-lg mb-4 text-secondary-900 dark:text-white">
                فیلترها
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                    دسته‌بندی
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="radio" id="all" name="category" className="ml-2" checked={selectedCategory === null} onChange={() => handleCategoryChange(null)} />
                      <label htmlFor="all" className="text-secondary-700 dark:text-secondary-300">
                        همه دسته‌ها
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" id="weight-loss" name="category" className="ml-2" checked={selectedCategory === 'weight-loss'} onChange={() => handleCategoryChange('weight-loss')} />
                      <label htmlFor="weight-loss" className="text-secondary-700 dark:text-secondary-300">
                        کاهش وزن
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" id="bodybuilding" name="category" className="ml-2" checked={selectedCategory === 'bodybuilding'} onChange={() => handleCategoryChange('bodybuilding')} />
                      <label htmlFor="bodybuilding" className="text-secondary-700 dark:text-secondary-300">
                        بدنسازی
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" id="fitness" name="category" className="ml-2" checked={selectedCategory === 'fitness'} onChange={() => handleCategoryChange('fitness')} />
                      <label htmlFor="fitness" className="text-secondary-700 dark:text-secondary-300">
                        تناسب اندام
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" id="nutrition" name="category" className="ml-2" checked={selectedCategory === 'nutrition'} onChange={() => handleCategoryChange('nutrition')} />
                      <label htmlFor="nutrition" className="text-secondary-700 dark:text-secondary-300">
                        تغذیه
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" id="rehabilitation" name="category" className="ml-2" checked={selectedCategory === 'rehabilitation'} onChange={() => handleCategoryChange('rehabilitation')} />
                      <label htmlFor="rehabilitation" className="text-secondary-700 dark:text-secondary-300">
                        توانبخشی
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="radio" id="professional" name="category" className="ml-2" checked={selectedCategory === 'professional'} onChange={() => handleCategoryChange('professional')} />
                      <label htmlFor="professional" className="text-secondary-700 dark:text-secondary-300">
                        حرفه‌ای
                      </label>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                    مدت زمان
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="checkbox" id="duration-1-3" className="ml-2" />
                      <label htmlFor="duration-1-3" className="text-secondary-700 dark:text-secondary-300">
                        ۱ تا ۳ ماه
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="duration-3-6" className="ml-2" />
                      <label htmlFor="duration-3-6" className="text-secondary-700 dark:text-secondary-300">
                        ۳ تا ۶ ماه
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="duration-6+" className="ml-2" />
                      <label htmlFor="duration-6+" className="text-secondary-700 dark:text-secondary-300">
                        بیش از ۶ ماه
                      </label>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                    محدوده قیمت
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input type="checkbox" id="price-1" className="ml-2" />
                      <label htmlFor="price-1" className="text-secondary-700 dark:text-secondary-300">
                        کمتر از ۲ میلیون تومان
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="price-2" className="ml-2" />
                      <label htmlFor="price-2" className="text-secondary-700 dark:text-secondary-300">
                        ۲ تا ۴ میلیون تومان
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="price-3" className="ml-2" />
                      <label htmlFor="price-3" className="text-secondary-700 dark:text-secondary-300">
                        بیش از ۴ میلیون تومان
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredPackages.map(pkg => <div key={pkg.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
                  <div className="h-48 bg-secondary-300 dark:bg-secondary-600 relative">
                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold text-secondary-900 dark:text-white">
                        {pkg.title}
                      </h3>
                      <div className="flex items-center">
                        <Star className="h-5 w-5 text-yellow-500 ml-1" />
                        <span className="text-secondary-700 dark:text-secondary-300">
                          {pkg.rating}
                        </span>
                      </div>
                    </div>
                    <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                      {pkg.description}
                    </p>
                    <div className="flex items-center mb-4">
                      <Clock className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                      <span className="text-secondary-700 dark:text-secondary-300">
                        مدت: {pkg.duration}
                      </span>
                    </div>
                    <div className="mb-4">
                      <h4 className="font-medium text-secondary-900 dark:text-white mb-2">
                        ویژگی‌ها:
                      </h4>
                      <ul className="space-y-1">
                        {pkg.features.map((feature, index) => <li key={index} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-primary-600 dark:text-primary-400 ml-2 mt-0.5 flex-shrink-0" />
                            <span className="text-secondary-700 dark:text-secondary-300">
                              {feature}
                            </span>
                          </li>)}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <span className="text-lg font-bold text-secondary-900 dark:text-white">
                        {formatPrice(pkg.price)} تومان
                      </span>
                      <Button variant="primary">خرید برنامه</Button>
                    </div>
                  </div>
                </div>)}
            </div>
            {filteredPackages.length === 0 && <div className="text-center py-12">
                <p className="text-secondary-600 dark:text-secondary-400 text-lg">
                  هیچ برنامه‌ای با معیارهای انتخاب شده یافت نشد.
                </p>
              </div>}
          </div>
        </div>
      </div>
    </div>;
};
export default PackagesPage;