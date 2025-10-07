import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import { Filter, ChevronDown, Star, ShoppingCart, Heart, Info, Check } from 'lucide-react';
// Mock data for supplements
const mockSupplements = [{
  id: 's1',
  name: 'پروتئین وی ایزوله',
  brand: 'اپتیموم نوتریشن',
  category: 'protein',
  rating: 4.9,
  reviewCount: 256,
  price: 2800000,
  discountPrice: 2520000,
  weight: '2.27 کیلوگرم',
  flavors: ['شکلات', 'وانیل', 'توت فرنگی'],
  image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'پروتئین وی ایزوله با خلوص بالا، مناسب برای افزایش حجم عضلات و ریکاوری بعد از تمرین',
  inStock: true
}, {
  id: 's2',
  name: 'کراتین مونوهیدرات',
  brand: 'مایپروتئین',
  category: 'creatine',
  rating: 4.8,
  reviewCount: 189,
  price: 950000,
  weight: '500 گرم',
  image: 'https://images.unsplash.com/photo-1579722821273-0f6c1b1d5b5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'کراتین مونوهیدرات خالص برای افزایش قدرت و عملکرد در تمرینات قدرتی',
  inStock: true
}, {
  id: 's3',
  name: 'مولتی ویتامین ورزشی',
  brand: 'یونیورسال',
  category: 'vitamins',
  rating: 4.7,
  reviewCount: 124,
  price: 780000,
  discountPrice: 680000,
  servings: '90 عدد',
  image: 'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'مولتی ویتامین کامل مخصوص ورزشکاران برای تأمین ریزمغذی‌های ضروری بدن',
  inStock: true
}, {
  id: 's4',
  name: 'پری‌ورکاوت انرژی‌زا',
  brand: 'سلوکور',
  category: 'preworkout',
  rating: 4.6,
  reviewCount: 97,
  price: 1450000,
  weight: '400 گرم',
  flavors: ['انار', 'لیموترش', 'هندوانه'],
  image: 'https://images.unsplash.com/photo-1546868871-0f936769675e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'پری‌ورکاوت قدرتمند برای افزایش انرژی، تمرکز و پمپ عضلانی قبل از تمرین',
  inStock: false
}, {
  id: 's5',
  name: 'پودر گینر افزایش وزن',
  brand: 'سریوس مس',
  category: 'gainer',
  rating: 4.5,
  reviewCount: 76,
  price: 2200000,
  discountPrice: 1980000,
  weight: '2.7 کیلوگرم',
  flavors: ['شکلات', 'وانیل'],
  image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'پودر گینر با کالری بالا برای افزایش وزن و حجم عضلانی، مناسب برای افراد لاغر',
  inStock: true
}, {
  id: 's6',
  name: 'BCAA پودری',
  brand: 'اکستند',
  category: 'amino',
  rating: 4.7,
  reviewCount: 134,
  price: 1100000,
  weight: '500 گرم',
  flavors: ['لیموترش', 'انگور', 'پرتقال'],
  image: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  description: 'مکمل آمینواسیدهای شاخه‌دار (BCAA) برای جلوگیری از تجزیه عضلات و کمک به ریکاوری',
  inStock: true
}];
// Format price with commas
const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
const SupplementsPage: React.FC = () => {
  const {
    t
  } = useLanguage();
  const [supplements, setSupplements] = useState(mockSupplements);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedFlavor, setSelectedFlavor] = useState<{
    [key: string]: string;
  }>({});
  const filterSupplements = (filter: string) => {
    setActiveFilter(filter);
    if (filter === 'all') {
      setSupplements(mockSupplements);
    } else {
      setSupplements(mockSupplements.filter(supplement => supplement.category === filter));
    }
  };
  const addToCart = (supplementId: string) => {
    const supplement = supplements.find(s => s.id === supplementId);
    if (!supplement) return;
    if (!supplement.inStock) {
      alert('این محصول در حال حاضر موجود نیست.');
      return;
    }
    if (supplement.flavors && supplement.flavors.length > 0 && !selectedFlavor[supplementId]) {
      alert('لطفاً یک طعم انتخاب کنید.');
      return;
    }
    if (!cart.includes(supplementId)) {
      setCart([...cart, supplementId]);
      alert(`${supplement.name} به سبد خرید اضافه شد.`);
    } else {
      alert('این محصول قبلاً به سبد خرید اضافه شده است.');
    }
  };
  const toggleFavorite = (supplementId: string) => {
    if (favorites.includes(supplementId)) {
      setFavorites(favorites.filter(id => id !== supplementId));
    } else {
      setFavorites([...favorites, supplementId]);
    }
  };
  const handleFlavorChange = (supplementId: string, flavor: string) => {
    setSelectedFlavor({
      ...selectedFlavor,
      [supplementId]: flavor
    });
  };
  return <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
            مکمل‌های ورزشی
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            مجموعه‌ای از مکمل‌های ورزشی با کیفیت برای بهبود عملکرد و دستیابی به
            اهداف ورزشی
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
              <div className="flex overflow-x-auto space-x-2 space-x-reverse">
                <button onClick={() => filterSupplements('all')} className={`px-3 py-1 rounded-md text-sm whitespace-nowrap ${activeFilter === 'all' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  همه
                </button>
                <button onClick={() => filterSupplements('protein')} className={`px-3 py-1 rounded-md text-sm whitespace-nowrap ${activeFilter === 'protein' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  پروتئین
                </button>
                <button onClick={() => filterSupplements('creatine')} className={`px-3 py-1 rounded-md text-sm whitespace-nowrap ${activeFilter === 'creatine' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  کراتین
                </button>
                <button onClick={() => filterSupplements('amino')} className={`px-3 py-1 rounded-md text-sm whitespace-nowrap ${activeFilter === 'amino' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  آمینو
                </button>
                <button onClick={() => filterSupplements('preworkout')} className={`px-3 py-1 rounded-md text-sm whitespace-nowrap ${activeFilter === 'preworkout' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  پری‌ورکاوت
                </button>
                <button onClick={() => filterSupplements('vitamins')} className={`px-3 py-1 rounded-md text-sm whitespace-nowrap ${activeFilter === 'vitamins' ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300'}`}>
                  ویتامین‌ها
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-secondary-600 dark:text-secondary-400 text-sm ml-2">
                {supplements.length} محصول
              </span>
            </div>
          </div>
          {/* Advanced Filters - hidden by default */}
          {showFilters && <div className="mt-4 pt-4 border-t border-secondary-200 dark:border-secondary-700 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                  برند
                </label>
                <select className="w-full rounded-md border-secondary-300 dark:border-secondary-700 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300">
                  <option value="">همه برندها</option>
                  <option value="optimum">اپتیموم نوتریشن</option>
                  <option value="myprotein">مایپروتئین</option>
                  <option value="universal">یونیورسال</option>
                  <option value="cellucor">سلوکور</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                  قیمت
                </label>
                <select className="w-full rounded-md border-secondary-300 dark:border-secondary-700 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300">
                  <option value="">همه قیمت‌ها</option>
                  <option value="low">کمتر از ۱ میلیون تومان</option>
                  <option value="medium">۱ تا ۲ میلیون تومان</option>
                  <option value="high">بیشتر از ۲ میلیون تومان</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                  موجودی
                </label>
                <select className="w-full rounded-md border-secondary-300 dark:border-secondary-700 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-300">
                  <option value="">همه</option>
                  <option value="instock">فقط کالاهای موجود</option>
                </select>
              </div>
            </div>}
        </div>
        {/* Supplements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {supplements.map(supplement => <div key={supplement.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm overflow-hidden">
              <div className="relative h-64">
                <img src={supplement.image} alt={supplement.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2">
                  <span className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                    {supplement.brand}
                  </span>
                </div>
                {!supplement.inStock && <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="px-3 py-1 bg-red-500 text-white rounded-md text-sm font-medium">
                      ناموجود
                    </span>
                  </div>}
                <button onClick={() => toggleFavorite(supplement.id)} className="absolute top-2 left-2 p-1.5 bg-white/80 dark:bg-secondary-800/80 rounded-full">
                  <Heart className={`h-5 w-5 ${favorites.includes(supplement.id) ? 'text-red-500 fill-red-500' : 'text-secondary-400 dark:text-secondary-500'}`} />
                </button>
                {supplement.discountPrice && <div className="absolute bottom-2 left-2">
                    <span className="inline-block px-2 py-1 text-xs font-medium rounded-md bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                      {Math.round((1 - supplement.discountPrice / supplement.price) * 100)}
                      % تخفیف
                    </span>
                  </div>}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-1">
                  {supplement.name}
                </h3>
                <div className="flex items-center mb-3">
                  <Star className="h-4 w-4 text-yellow-500 fill-current ml-1" />
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    {supplement.rating} ({supplement.reviewCount})
                  </span>
                  <span className="mx-2 text-secondary-400 dark:text-secondary-600">
                    •
                  </span>
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    {supplement.weight || supplement.servings}
                  </span>
                </div>
                <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2">
                  {supplement.description}
                </p>
                {/* Flavors Selection */}
                {supplement.flavors && supplement.flavors.length > 0 && <div className="mb-4">
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                      انتخاب طعم:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {supplement.flavors.map(flavor => <button key={flavor} onClick={() => handleFlavorChange(supplement.id, flavor)} className={`px-3 py-1 text-xs rounded-full ${selectedFlavor[supplement.id] === flavor ? 'bg-primary-100 text-primary-700 border border-primary-300 dark:bg-primary-900/30 dark:text-primary-400 dark:border-primary-700' : 'bg-secondary-100 text-secondary-700 border border-secondary-200 dark:bg-secondary-700 dark:text-secondary-300 dark:border-secondary-600'}`} disabled={!supplement.inStock}>
                          {flavor}
                        </button>)}
                    </div>
                  </div>}
                <div className="flex items-center justify-between">
                  <div>
                    {supplement.discountPrice ? <div>
                        <span className="text-lg font-bold text-secondary-900 dark:text-white">
                          {formatPrice(supplement.discountPrice)} تومان
                        </span>
                        <span className="block text-sm text-red-500 line-through">
                          {formatPrice(supplement.price)} تومان
                        </span>
                      </div> : <span className="text-lg font-bold text-secondary-900 dark:text-white">
                        {formatPrice(supplement.price)} تومان
                      </span>}
                  </div>
                  <Button variant={supplement.inStock ? 'primary' : 'outline'} size="sm" onClick={() => addToCart(supplement.id)} disabled={!supplement.inStock}>
                    <ShoppingCart className="h-4 w-4 ml-1" />
                    {supplement.inStock ? 'افزودن' : 'ناموجود'}
                  </Button>
                </div>
              </div>
            </div>)}
        </div>
        {/* Empty State */}
        {supplements.length === 0 && <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-8 text-center">
            <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
              <Filter className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
            </div>
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
              محصولی یافت نشد
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
              با تغییر فیلترها می‌توانید محصولات دیگری را مشاهده کنید.
            </p>
            <Button variant="outline" onClick={() => filterSupplements('all')}>
              نمایش همه محصولات
            </Button>
          </div>}
        {/* Supplement Info Section */}
        <div className="mt-12 bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <div className="flex items-start mb-4">
            <Info className="h-6 w-6 text-primary-600 dark:text-primary-400 mt-1 ml-3" />
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
              راهنمای خرید مکمل‌های ورزشی
            </h2>
          </div>
          <div className="prose prose-sm max-w-none text-secondary-700 dark:text-secondary-300">
            <p>
              مکمل‌های ورزشی می‌توانند به بهبود عملکرد و دستیابی سریع‌تر به
              اهداف ورزشی کمک کنند. اما انتخاب مکمل مناسب نیازمند آگاهی است.
            </p>
            <h3 className="text-secondary-900 dark:text-white">
              نکات مهم هنگام خرید مکمل‌ها:
            </h3>
            <ul>
              <li>کیفیت و اصالت محصول را بررسی کنید</li>
              <li>به نیازهای تمرینی خود توجه کنید</li>
              <li>برچسب تغذیه‌ای محصول را مطالعه کنید</li>
              <li>از برندهای معتبر خریداری کنید</li>
              <li>قبل از مصرف با متخصص تغذیه مشورت کنید</li>
            </ul>
            <p>
              تمامی محصولات ارائه شده در سایت ما دارای تأییدیه وزارت بهداشت بوده
              و اصالت آنها تضمین می‌شود.
            </p>
          </div>
        </div>
      </div>
    </div>;
};
export default SupplementsPage;