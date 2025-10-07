import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import { Filter, ChevronDown, Clock, Calendar, Star, ShoppingCart, Heart, User } from 'lucide-react';
// Mock data for programs
const mockPrograms = [{
  id: 'p1',
  title: 'برنامه کاهش وزن حرفه‌ای',
  type: 'تمرینی',
  category: 'weight-loss',
  coach: 'علی محمدی',
  rating: 4.8,
  reviewCount: 124,
  duration: '12 هفته',
  level: 'متوسط',
  price: 1200000,
  image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'برنامه جامع کاهش وزن با ترکیبی از تمرینات هوازی و قدرتی برای چربی سوزی موثر و حفظ توده عضلانی'
}, {
  id: 'p2',
  title: 'برنامه تغذیه افزایش حجم',
  type: 'تغذیه',
  category: 'muscle-gain',
  coach: 'سارا احمدی',
  rating: 4.9,
  reviewCount: 98,
  duration: '8 هفته',
  level: 'پیشرفته',
  price: 950000,
  image: 'https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'برنامه تغذیه‌ای کامل برای افزایش حجم عضلانی با محاسبه دقیق کالری و ماکروها'
}, {
  id: 'p3',
  title: 'تمرینات بدنسازی خانگی',
  type: 'تمرینی',
  category: 'home-workout',
  coach: 'محمد رضایی',
  rating: 4.7,
  reviewCount: 156,
  duration: '4 هفته',
  level: 'مبتدی',
  price: 750000,
  image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'برنامه تمرینی مخصوص در خانه با حداقل تجهیزات برای افرادی که امکان حضور در باشگاه را ندارند'
}, {
  id: 'p4',
  title: 'برنامه جامع تناسب اندام',
  type: 'ترکیبی',
  category: 'fitness',
  coach: 'نیلوفر کریمی',
  rating: 4.9,
  reviewCount: 210,
  duration: '16 هفته',
  level: 'متوسط',
  price: 1800000,
  image: 'https://images.unsplash.com/photo-1535743686920-55e4145369b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'برنامه جامع تمرینی و تغذیه‌ای برای رسیدن به تناسب اندام ایده‌آل با پشتیبانی کامل'
}, {
  id: 'p5',
  title: 'برنامه غذایی رژیم کتوژنیک',
  type: 'تغذیه',
  category: 'keto',
  coach: 'امیر حسینی',
  rating: 4.6,
  reviewCount: 87,
  duration: '6 هفته',
  level: 'پیشرفته',
  price: 1100000,
  image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'برنامه غذایی کامل رژیم کتوژنیک با دستورالعمل‌های دقیق و لیست خرید هفتگی'
}, {
  id: 'p6',
  title: 'برنامه آمادگی جسمانی',
  type: 'تمرینی',
  category: 'fitness',
  coach: 'رضا محمدی',
  rating: 4.8,
  reviewCount: 132,
  duration: '10 هفته',
  level: 'مبتدی تا پیشرفته',
  price: 1350000,
  image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'برنامه تمرینی برای بهبود آمادگی جسمانی، استقامت قلبی-عروقی و قدرت عضلانی'
}];
// Format price with commas
const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
const ProgramsPage: React.FC = () => {
  const {
    t
  } = useLanguage();
  const [programs, setPrograms] = useState(mockPrograms);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const filterPrograms = (filter: string) => {
    setActiveFilter(filter);
    if (filter === 'all') {
      setPrograms(mockPrograms);
    } else if (filter === 'training') {
      setPrograms(mockPrograms.filter(program => program.type === 'تمرینی'));
    } else if (filter === 'nutrition') {
      setPrograms(mockPrograms.filter(program => program.type === 'تغذیه'));
    } else if (filter === 'combined') {
      setPrograms(mockPrograms.filter(program => program.type === 'ترکیبی'));
    }
  };
  const addToCart = (programId: string) => {
    if (!cart.includes(programId)) {
      setCart([...cart, programId]);
      alert('برنامه به سبد خرید اضافه شد.');
    } else {
      alert('این برنامه قبلاً به سبد خرید اضافه شده است.');
    }
  };
  const toggleFavorite = (programId: string) => {
    if (favorites.includes(programId)) {
      setFavorites(favorites.filter(id => id !== programId));
    } else {
      setFavorites([...favorites, programId]);
    }
  };
  return <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
            برنامه‌های تمرینی و تغذیه
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            مجموعه‌ای از برنامه‌های تمرینی و تغذیه‌ای حرفه‌ای برای رسیدن به
            اهداف ورزشی شما
          </p>
        </div>
        {/* Filters */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <button onClick={() => setShowFilters(!showFilters)} className="flex items-center text-secondary-700 dark:text-secondary-300 mr-4">
                <Filter className="h-5 w-5 ml-1" />
                فیلترها
                <ChevronDown className={`h-4 w-4 mr-1 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              <div className="flex space-x-2 space-x-reverse">
                <button onClick={() => filterPrograms('all')} className={`px-3 py-1 rounded-md text-sm ${activeFilter === 'all' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  همه
                </button>
                <button onClick={() => filterPrograms('training')} className={`px-3 py-1 rounded-md text-sm ${activeFilter === 'training' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  تمرینی
                </button>
                <button onClick={() => filterPrograms('nutrition')} className={`px-3 py-1 rounded-md text-sm ${activeFilter === 'nutrition' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  تغذیه
                </button>
                <button onClick={() => filterPrograms('combined')} className={`px-3 py-1 rounded-md text-sm ${activeFilter === 'combined' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  ترکیبی
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-secondary-600 dark:text-secondary-400 text-sm ml-2">
                {programs.length} برنامه
              </span>
            </div>
          </div>
          {/* Advanced Filters - hidden by default */}
          {showFilters && <div className="mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-700 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                  سطح
                </label>
                <select className="w-full rounded-md border-secondary-300 dark:border-secondary-700 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300">
                  <option value="">همه سطوح</option>
                  <option value="beginner">مبتدی</option>
                  <option value="intermediate">متوسط</option>
                  <option value="advanced">پیشرفته</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                  مدت زمان
                </label>
                <select className="w-full rounded-md border-secondary-300 dark:border-secondary-700 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300">
                  <option value="">همه</option>
                  <option value="short">کوتاه مدت (تا 4 هفته)</option>
                  <option value="medium">میان مدت (4-8 هفته)</option>
                  <option value="long">بلند مدت (بیش از 8 هفته)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                  دسته‌بندی
                </label>
                <select className="w-full rounded-md border-secondary-300 dark:border-secondary-700 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300">
                  <option value="">همه دسته‌ها</option>
                  <option value="weight-loss">کاهش وزن</option>
                  <option value="muscle-gain">افزایش حجم</option>
                  <option value="fitness">تناسب اندام</option>
                  <option value="home-workout">تمرین در خانه</option>
                </select>
              </div>
            </div>}
        </div>
        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map(program => <div key={program.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm overflow-hidden">
              <div className="relative h-48">
                <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2">
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-md ${program.type === 'تمرینی' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' : program.type === 'تغذیه' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'}`}>
                    {program.type}
                  </span>
                </div>
                <button onClick={() => toggleFavorite(program.id)} className="absolute top-2 left-2 p-1.5 bg-white/80 dark:bg-secondary-800/80 rounded-full">
                  <Heart className={`h-5 w-5 ${favorites.includes(program.id) ? 'text-red-500 fill-red-500' : 'text-secondary-400 dark:text-secondary-500'}`} />
                </button>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                  {program.title}
                </h3>
                <div className="flex items-center mb-3">
                  <User className="h-4 w-4 text-secondary-500 dark:text-secondary-400 ml-1" />
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    {program.coach}
                  </span>
                  <div className="flex items-center mr-3">
                    <Star className="h-4 w-4 text-yellow-500 fill-current ml-1" />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      {program.rating} ({program.reviewCount})
                    </span>
                  </div>
                </div>
                <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                  {program.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-secondary-600 dark:text-secondary-400 text-sm">
                    <Clock className="h-4 w-4 ml-1" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="text-secondary-600 dark:text-secondary-400 text-sm">
                    سطح: {program.level}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-secondary-900 dark:text-white">
                    {formatPrice(program.price)} تومان
                  </div>
                  <Button variant="primary" size="sm" onClick={() => addToCart(program.id)}>
                    <ShoppingCart className="h-4 w-4 ml-1" />
                    افزودن
                  </Button>
                </div>
              </div>
            </div>)}
        </div>
        {/* Empty State */}
        {programs.length === 0 && <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-8 text-center">
            <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
              <Filter className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
            </div>
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
              برنامه‌ای یافت نشد
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
              با تغییر فیلترها می‌توانید برنامه‌های دیگری را مشاهده کنید.
            </p>
            <Button variant="outline" onClick={() => filterPrograms('all')}>
              نمایش همه برنامه‌ها
            </Button>
          </div>}
      </div>
    </div>;
};
export default ProgramsPage;