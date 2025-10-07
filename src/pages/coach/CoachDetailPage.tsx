import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import { Star, Award, MapPin, Calendar, Clock, MessageSquare, CheckCircle } from 'lucide-react';
// Mock data for a coach
const mockCoach = {
  id: '1',
  name: 'علی محمدی',
  specialties: ['بدنسازی', 'تناسب اندام', 'کاهش وزن'],
  experience: '8 سال',
  rating: 4.9,
  reviewCount: 127,
  location: 'تهران، ونک',
  about: 'مربی حرفه‌ای با بیش از ۸ سال تجربه در زمینه بدنسازی و تناسب اندام. دارای مدرک مربیگری درجه یک از فدراسیون بدنسازی و تناسب اندام. متخصص در طراحی برنامه‌های تمرینی و تغذیه‌ای اختصاصی برای اهداف مختلف از جمله کاهش وزن، افزایش حجم عضلات و بهبود قدرت.',
  education: [{
    degree: 'کارشناسی تربیت بدنی',
    institution: 'دانشگاه تهران',
    year: '1392'
  }, {
    degree: 'مدرک مربیگری درجه یک',
    institution: 'فدراسیون بدنسازی',
    year: '1394'
  }],
  certifications: ['مربی رسمی TRX', 'مربی تغذیه ورزشی', 'متخصص حرکات اصلاحی'],
  services: [{
    id: 's1',
    name: 'برنامه تمرینی شخصی',
    price: 1200000,
    duration: '3 ماه',
    description: 'برنامه تمرینی اختصاصی متناسب با اهداف و شرایط فیزیکی شما'
  }, {
    id: 's2',
    name: 'برنامه تغذیه اختصاصی',
    price: 900000,
    duration: '2 ماه',
    description: 'برنامه غذایی متناسب با اهداف شما و با در نظر گرفتن شرایط بدنی'
  }, {
    id: 's3',
    name: 'جلسات تمرینی خصوصی',
    price: 350000,
    duration: 'هر جلسه',
    description: 'جلسات تمرینی خصوصی زیر نظر مستقیم مربی'
  }, {
    id: 's4',
    name: 'پکیج کامل (تمرین + تغذیه)',
    price: 1800000,
    duration: '3 ماه',
    description: 'ترکیبی از برنامه تمرینی و تغذیه‌ای به همراه پشتیبانی کامل'
  }],
  schedule: [{
    day: 'شنبه',
    time: '9:00 - 20:00'
  }, {
    day: 'یکشنبه',
    time: '9:00 - 20:00'
  }, {
    day: 'دوشنبه',
    time: '9:00 - 20:00'
  }, {
    day: 'سه‌شنبه',
    time: '9:00 - 20:00'
  }, {
    day: 'چهارشنبه',
    time: '9:00 - 20:00'
  }, {
    day: 'پنجشنبه',
    time: '9:00 - 14:00'
  }, {
    day: 'جمعه',
    time: 'تعطیل'
  }],
  reviews: [{
    id: 1,
    user: 'رضا کریمی',
    rating: 5,
    comment: 'بهترین مربی که تا به حال داشتم. برنامه‌های ایشون واقعا نتیجه بخش بود.',
    date: '2 هفته پیش'
  }, {
    id: 2,
    user: 'سارا محمدی',
    rating: 4,
    comment: 'برنامه‌های تمرینی و تغذیه‌ای خیلی خوبی ارائه میدن و همیشه در دسترس هستند.',
    date: '1 ماه پیش'
  }, {
    id: 3,
    user: 'امیر حسینی',
    rating: 5,
    comment: 'در مدت کوتاهی با برنامه ایشون به هدفم رسیدم. بسیار حرفه‌ای و متعهد هستند.',
    date: '2 ماه پیش'
  }],
  image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  gallery: ['https://images.unsplash.com/photo-1571388208497-71bedc66e932?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1598136490941-30d885318abd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80']
};
// Format price with commas
const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
const CoachDetailPage: React.FC = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const {
    t
  } = useLanguage();
  const [activeTab, setActiveTab] = useState<'about' | 'services' | 'reviews'>('about');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  // In a real app, we would fetch the coach data based on the ID
  const coach = mockCoach;
  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };
  const handleBookConsultation = () => {
    // In a real app, this would navigate to a booking page or open a modal
    alert('درخواست مشاوره با موفقیت ثبت شد. به زودی با شما تماس خواهیم گرفت.');
  };
  const handleServicePurchase = () => {
    if (selectedService) {
      const service = coach.services.find(s => s.id === selectedService);
      if (service) {
        // In a real app, this would add the service to cart or navigate to checkout
        alert(`${service.name} به سبد خرید شما اضافه شد.`);
      }
    } else {
      alert('لطفاً یک خدمت را انتخاب کنید.');
    }
  };
  return <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-8">
        {/* Coach Header */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden mb-6">
          <div className="md:flex">
            <div className="md:w-1/3 p-6">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden">
                <img src={coach.image} alt={coach.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:w-2/3 p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white mb-2">
                    {coach.name}
                  </h1>
                  <div className="flex items-center mb-4">
                    <Star className="h-5 w-5 text-yellow-500 ml-1" fill="currentColor" />
                    <span className="text-secondary-700 dark:text-secondary-300 ml-1">
                      {coach.rating}
                    </span>
                    <span className="text-secondary-500 dark:text-secondary-400">
                      ({coach.reviewCount} نظر)
                    </span>
                  </div>
                </div>
                <Button variant="primary" onClick={handleBookConsultation}>
                  رزرو مشاوره
                </Button>
              </div>
              <div className="space-y-3">
                <div className="flex items-start">
                  <Award className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                  <div>
                    <p className="text-secondary-700 dark:text-secondary-300">
                      تخصص‌ها: {coach.specialties.join('، ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                  <p className="text-secondary-700 dark:text-secondary-300">
                    تجربه: {coach.experience}
                  </p>
                </div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                  <p className="text-secondary-700 dark:text-secondary-300">
                    محل فعالیت: {coach.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden mb-6">
          <div className="border-b border-secondary-200 dark:border-secondary-700">
            <div className="flex">
              <button onClick={() => setActiveTab('about')} className={`px-6 py-4 text-sm font-medium ${activeTab === 'about' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                درباره مربی
              </button>
              <button onClick={() => setActiveTab('services')} className={`px-6 py-4 text-sm font-medium ${activeTab === 'services' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                خدمات و برنامه‌ها
              </button>
              <button onClick={() => setActiveTab('reviews')} className={`px-6 py-4 text-sm font-medium ${activeTab === 'reviews' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                نظرات
              </button>
            </div>
          </div>
          <div className="p-6">
            {/* About Tab */}
            {activeTab === 'about' && <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  درباره من
                </h2>
                <p className="text-secondary-700 dark:text-secondary-300 mb-6">
                  {coach.about}
                </p>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  تحصیلات
                </h3>
                <div className="space-y-3 mb-6">
                  {coach.education.map((edu, index) => <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-500 ml-2 mt-0.5" />
                      <div>
                        <p className="text-secondary-900 dark:text-white font-medium">
                          {edu.degree}
                        </p>
                        <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                          {edu.institution} • {edu.year}
                        </p>
                      </div>
                    </div>)}
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  گواهینامه‌ها
                </h3>
                <div className="space-y-2 mb-6">
                  {coach.certifications.map((cert, index) => <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-500 ml-2 mt-0.5" />
                      <p className="text-secondary-700 dark:text-secondary-300">
                        {cert}
                      </p>
                    </div>)}
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  برنامه کاری
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {coach.schedule.map((item, index) => <div key={index} className="flex justify-between p-3 bg-secondary-50 dark:bg-secondary-700/30 rounded-md">
                      <span className="font-medium text-secondary-800 dark:text-secondary-200">
                        {item.day}
                      </span>
                      <span className="text-secondary-600 dark:text-secondary-400">
                        {item.time}
                      </span>
                    </div>)}
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  گالری تصاویر
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {coach.gallery.map((img, index) => <div key={index} className="h-48 rounded-lg overflow-hidden">
                      <img src={img} alt={`گالری ${index + 1}`} className="w-full h-full object-cover" />
                    </div>)}
                </div>
              </div>}
            {/* Services Tab */}
            {activeTab === 'services' && <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  خدمات و برنامه‌ها
                </h2>
                <div className="space-y-6">
                  {coach.services.map(service => <div key={service.id} className={`border ${selectedService === service.id ? 'border-primary-500 dark:border-primary-400 bg-primary-50 dark:bg-primary-900/20' : 'border-secondary-200 dark:border-secondary-700'} rounded-lg overflow-hidden cursor-pointer transition-colors duration-200`} onClick={() => handleServiceSelect(service.id)}>
                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                          {service.name}
                        </h3>
                        <p className="text-secondary-600 dark:text-secondary-400 mb-3">
                          {service.description}
                        </p>
                        <div className="flex items-center mb-4">
                          <Clock className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                          <span className="text-secondary-600 dark:text-secondary-400">
                            مدت: {service.duration}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-secondary-900 dark:text-white">
                            {formatPrice(service.price)} تومان
                          </span>
                        </div>
                      </div>
                    </div>)}
                </div>
                <div className="mt-8 p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                    سفارش برنامه
                  </h3>
                  <p className="text-secondary-700 dark:text-secondary-300 mb-4">
                    برای دریافت برنامه اختصاصی متناسب با شرایط و اهداف خود، خدمت
                    مورد نظر را انتخاب کنید.
                  </p>
                  <Button variant="primary" fullWidth onClick={handleServicePurchase} disabled={!selectedService}>
                    افزودن به سبد خرید
                  </Button>
                </div>
              </div>}
            {/* Reviews Tab */}
            {activeTab === 'reviews' && <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
                    نظرات کاربران
                  </h2>
                  <Button variant="outline">
                    <MessageSquare className="ml-2 h-4 w-4" />
                    ثبت نظر
                  </Button>
                </div>
                <div className="space-y-6">
                  {coach.reviews.map(review => <div key={review.id} className="border-b border-secondary-200 dark:border-secondary-700 pb-6 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-secondary-900 dark:text-white">
                          {review.user}
                        </h4>
                        <span className="text-secondary-500 dark:text-secondary-400 text-sm">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex items-center mb-3">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-500' : 'text-secondary-300 dark:text-secondary-600'}`} fill={i < review.rating ? 'currentColor' : 'none'} />)}
                      </div>
                      <p className="text-secondary-700 dark:text-secondary-300">
                        {review.comment}
                      </p>
                    </div>)}
                </div>
                <div className="mt-6 text-center">
                  <Button variant="outline">مشاهده همه نظرات</Button>
                </div>
              </div>}
          </div>
        </div>
        {/* Similar Coaches */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
            مربیان مشابه
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => <div key={i} className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
                <div className="p-4 text-center">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-3">
                    <img src={`https://images.unsplash.com/photo-15${i}0000000-000000000000?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80`} alt={`مربی مشابه ${i}`} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white mb-1">
                    مربی نمونه {i}
                  </h3>
                  <div className="flex items-center justify-center mb-2">
                    <Star className="h-4 w-4 text-yellow-500 ml-1" fill="currentColor" />
                    <span className="text-secondary-600 dark:text-secondary-400 text-sm">
                      4.{i}
                    </span>
                  </div>
                  <p className="text-primary-600 dark:text-primary-400 text-sm mb-3">
                    {i % 2 === 0 ? 'بدنسازی، تناسب اندام' : 'کاهش وزن، یوگا'}
                  </p>
                  <Link to={`/coaches/${i}`}>
                    <Button variant="outline" size="sm" fullWidth>
                      مشاهده پروفایل
                    </Button>
                  </Link>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </div>;
};
export default CoachDetailPage;