import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Button from '../components/UI/Button';
import { MapPin, Phone, Clock, Star, Users, Calendar, Dumbbell, CheckCircle, MessageSquare, ExternalLink } from 'lucide-react';
// Mock data for a gym
const mockGym = {
  id: '1',
  name: 'باشگاه تندرستی آریا',
  rating: 4.7,
  reviewCount: 86,
  address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک 234',
  phone: '021-88776655',
  about: 'باشگاه تندرستی آریا با بیش از 10 سال سابقه، یکی از مجهزترین باشگاه‌های تهران با امکانات متنوع و مربیان حرفه‌ای است. این مجموعه با هدف ارائه خدمات ورزشی با کیفیت در فضایی مدرن و دلنشین طراحی شده است.',
  facilities: ['سالن بدنسازی مجهز', 'استودیو ایروبیک و TRX', 'سالن پیلاتس و یوگا', 'استخر و سونا', 'کافه سلامت', 'پارکینگ اختصاصی', 'رختکن و کمدهای شخصی'],
  hours: [{
    day: 'شنبه تا پنجشنبه',
    hours: '7:00 - 23:00'
  }, {
    day: 'جمعه',
    hours: '9:00 - 20:00'
  }],
  coaches: [{
    id: 'c1',
    name: 'علی محمدی',
    specialty: 'بدنسازی',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    id: 'c2',
    name: 'سارا احمدی',
    specialty: 'پیلاتس و یوگا',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    id: 'c3',
    name: 'محمد رضایی',
    specialty: 'TRX و فانکشنال',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }],
  classes: [{
    id: 'cl1',
    name: 'بدنسازی گروهی',
    coach: 'علی محمدی',
    time: 'شنبه و دوشنبه - 18:00',
    capacity: '15 نفر'
  }, {
    id: 'cl2',
    name: 'یوگا',
    coach: 'سارا احمدی',
    time: 'یکشنبه و سه‌شنبه - 17:30',
    capacity: '12 نفر'
  }, {
    id: 'cl3',
    name: 'TRX',
    coach: 'محمد رضایی',
    time: 'دوشنبه و چهارشنبه - 19:00',
    capacity: '10 نفر'
  }],
  memberships: [{
    id: 'm1',
    name: 'اشتراک یک ماهه',
    price: 1200000,
    description: 'دسترسی به تمامی امکانات باشگاه به مدت یک ماه'
  }, {
    id: 'm2',
    name: 'اشتراک سه ماهه',
    price: 3200000,
    description: 'دسترسی به تمامی امکانات باشگاه به مدت سه ماه با 10٪ تخفیف'
  }, {
    id: 'm3',
    name: 'اشتراک شش ماهه',
    price: 5800000,
    description: 'دسترسی به تمامی امکانات باشگاه به مدت شش ماه با 20٪ تخفیف'
  }],
  images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80', 'https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'],
  reviews: [{
    id: 'r1',
    user: 'محسن کریمی',
    rating: 5,
    comment: 'تجهیزات بسیار خوب و مربیان حرفه‌ای. فضای باشگاه تمیز و مرتب است.',
    date: '2 هفته پیش'
  }, {
    id: 'r2',
    user: 'مریم حسینی',
    rating: 4,
    comment: 'کلاس‌های گروهی متنوع و با کیفیت. فقط گاهی شلوغ می‌شود.',
    date: '1 ماه پیش'
  }],
  location: {
    lat: 35.7575,
    lng: 51.4106
  }
};
// Format price with commas
const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
const GymDetailPage: React.FC = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const {
    t
  } = useLanguage();
  const [activeTab, setActiveTab] = useState<'about' | 'classes' | 'memberships' | 'reviews'>('about');
  const [selectedMembership, setSelectedMembership] = useState<string | null>(null);
  // In a real app, we would fetch the gym data based on the ID
  const gym = mockGym;
  const handleMembershipSelect = (membershipId: string) => {
    setSelectedMembership(membershipId);
  };
  const handleMembershipPurchase = () => {
    if (selectedMembership) {
      const membership = gym.memberships.find(m => m.id === selectedMembership);
      if (membership) {
        // In a real app, this would add the membership to cart or navigate to checkout
        alert(`${membership.name} به سبد خرید شما اضافه شد.`);
      }
    } else {
      alert('لطفاً یک اشتراک را انتخاب کنید.');
    }
  };
  const handleClassReservation = (classId: string) => {
    // In a real app, this would handle class reservation
    const classItem = gym.classes.find(c => c.id === classId);
    if (classItem) {
      alert(`کلاس ${classItem.name} با موفقیت رزرو شد.`);
    }
  };
  return <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-8">
        {/* Main Image Gallery */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <div className="h-80 rounded-lg overflow-hidden">
              <img src={gym.images[0]} alt={gym.name} className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-1 gap-2">
            {gym.images.slice(1, 4).map((image, index) => <div key={index} className="h-24 md:h-[calc(80px+0.5rem)] rounded-lg overflow-hidden">
                <img src={image} alt={`${gym.name} ${index + 2}`} className="w-full h-full object-cover" />
              </div>)}
          </div>
        </div>
        {/* Gym Header */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden mb-6">
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-secondary-900 dark:text-white mb-2">
                  {gym.name}
                </h1>
                <div className="flex items-center mb-4">
                  <Star className="h-5 w-5 text-yellow-500 ml-1" fill="currentColor" />
                  <span className="text-secondary-700 dark:text-secondary-300 ml-1">
                    {gym.rating}
                  </span>
                  <span className="text-secondary-500 dark:text-secondary-400">
                    ({gym.reviewCount} نظر)
                  </span>
                </div>
              </div>
              <div className="flex space-x-2 space-x-reverse mt-4 md:mt-0">
                <Button variant="primary">رزرو بازدید</Button>
                <Button variant="outline">تماس با باشگاه</Button>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                <p className="text-secondary-700 dark:text-secondary-300">
                  {gym.address}
                </p>
              </div>
              <div className="flex items-start">
                <Phone className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                <p className="text-secondary-700 dark:text-secondary-300">
                  {gym.phone}
                </p>
              </div>
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                <div>
                  {gym.hours.map((hour, index) => <p key={index} className="text-secondary-700 dark:text-secondary-300">
                      {hour.day}: {hour.hours}
                    </p>)}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden mb-6">
          <div className="border-b border-secondary-200 dark:border-secondary-700">
            <div className="flex overflow-x-auto">
              <button onClick={() => setActiveTab('about')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'about' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                درباره باشگاه
              </button>
              <button onClick={() => setActiveTab('classes')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'classes' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                کلاس‌های گروهی
              </button>
              <button onClick={() => setActiveTab('memberships')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'memberships' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                اشتراک‌ها
              </button>
              <button onClick={() => setActiveTab('reviews')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'reviews' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
                نظرات
              </button>
            </div>
          </div>
          <div className="p-6">
            {/* About Tab */}
            {activeTab === 'about' && <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  درباره باشگاه
                </h2>
                <p className="text-secondary-700 dark:text-secondary-300 mb-6">
                  {gym.about}
                </p>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  امکانات
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {gym.facilities.map((facility, index) => <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary-500 ml-2 mt-0.5" />
                      <p className="text-secondary-700 dark:text-secondary-300">
                        {facility}
                      </p>
                    </div>)}
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  مربیان باشگاه
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {gym.coaches.map(coach => <div key={coach.id} className="bg-secondary-50 dark:bg-secondary-700/30 rounded-lg p-4 flex items-center">
                      <div className="h-12 w-12 rounded-full overflow-hidden">
                        <img src={coach.image} alt={coach.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="mr-3">
                        <h4 className="font-medium text-secondary-900 dark:text-white">
                          {coach.name}
                        </h4>
                        <p className="text-sm text-secondary-600 dark:text-secondary-400">
                          {coach.specialty}
                        </p>
                      </div>
                    </div>)}
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                  موقعیت مکانی
                </h3>
                <div className="h-64 bg-secondary-200 dark:bg-secondary-700 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="h-8 w-8 text-secondary-500 dark:text-secondary-400 ml-2" />
                  <span className="text-secondary-600 dark:text-secondary-400">
                    نقشه در اینجا نمایش داده می‌شود
                  </span>
                </div>
              </div>}
            {/* Classes Tab */}
            {activeTab === 'classes' && <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  کلاس‌های گروهی
                </h2>
                <div className="space-y-6">
                  {gym.classes.map(classItem => <div key={classItem.id} className="border border-secondary-200 dark:border-secondary-700 rounded-lg overflow-hidden">
                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                          {classItem.name}
                        </h3>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center">
                            <Users className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                            <span className="text-secondary-600 dark:text-secondary-400">
                              مربی: {classItem.coach}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                            <span className="text-secondary-600 dark:text-secondary-400">
                              زمان: {classItem.time}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <Users className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                            <span className="text-secondary-600 dark:text-secondary-400">
                              ظرفیت: {classItem.capacity}
                            </span>
                          </div>
                        </div>
                        <Button variant="primary" onClick={() => handleClassReservation(classItem.id)}>
                          رزرو کلاس
                        </Button>
                      </div>
                    </div>)}
                </div>
              </div>}
            {/* Memberships Tab */}
            {activeTab === 'memberships' && <div>
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
                  اشتراک‌های باشگاه
                </h2>
                <div className="space-y-6">
                  {gym.memberships.map(membership => <div key={membership.id} className={`border ${selectedMembership === membership.id ? 'border-primary-500 dark:border-primary-400 bg-primary-50 dark:bg-primary-900/20' : 'border-secondary-200 dark:border-secondary-700'} rounded-lg overflow-hidden cursor-pointer transition-colors duration-200`} onClick={() => handleMembershipSelect(membership.id)}>
                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                          {membership.name}
                        </h3>
                        <p className="text-secondary-600 dark:text-secondary-400 mb-4">
                          {membership.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-secondary-900 dark:text-white">
                            {formatPrice(membership.price)} تومان
                          </span>
                        </div>
                      </div>
                    </div>)}
                </div>
                <div className="mt-8 p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-3">
                    خرید اشتراک
                  </h3>
                  <p className="text-secondary-700 dark:text-secondary-300 mb-4">
                    برای خرید اشتراک باشگاه، طرح مورد نظر خود را انتخاب کنید.
                  </p>
                  <Button variant="primary" fullWidth onClick={handleMembershipPurchase} disabled={!selectedMembership}>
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
                  {gym.reviews.map(review => <div key={review.id} className="border-b border-secondary-200 dark:border-secondary-700 pb-6 last:border-0">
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
        {/* Nearby Gyms */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
            باشگاه‌های مشابه در نزدیکی شما
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-secondary-300 dark:bg-secondary-600">
                  <img src={`https://images.unsplash.com/photo-15${i}0000000-000000000000?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80`} alt={`باشگاه مشابه ${i}`} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 text-secondary-900 dark:text-white">
                    باشگاه نمونه {i}
                  </h3>
                  <p className="text-secondary-600 dark:text-secondary-300 text-sm mb-3">
                    تهران، خیابان ولیعصر
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="text-yellow-500">★★★★☆</span>
                      <span className="text-secondary-600 dark:text-secondary-400 text-sm mr-1">
                        4.{i}
                      </span>
                    </div>
                    <Link to={`/gyms/${i}`}>
                      <Button variant="outline" size="sm">
                        مشاهده
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </div>;
};
export default GymDetailPage;