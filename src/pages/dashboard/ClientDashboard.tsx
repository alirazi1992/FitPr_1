import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, TrendingUp, Utensils, Dumbbell, MessageSquare, ShoppingBag, Clock, Award, Activity } from 'lucide-react';
import Button from '../../components/UI/Button';
const ClientDashboard: React.FC = () => {
  const {
    user
  } = useAuth();
  // Mock data
  const currentPrograms = [{
    id: 1,
    name: 'برنامه کاهش وزن',
    coach: 'علی محمدی',
    progress: 65,
    nextSession: 'شنبه، ۱۵ مرداد - ۱۸:۰۰',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }];
  const recentActivity = [{
    type: 'session',
    title: 'جلسه تمرینی',
    description: 'جلسه تمرینی با علی محمدی',
    time: '۲ روز پیش'
  }, {
    type: 'nutrition',
    title: 'برنامه غذایی',
    description: 'برنامه غذایی هفتگی بروزرسانی شد',
    time: '۳ روز پیش'
  }, {
    type: 'achievement',
    title: 'دستاورد جدید',
    description: 'کاهش ۲ کیلوگرم وزن',
    time: '۱ هفته پیش'
  }, {
    type: 'message',
    title: 'پیام جدید',
    description: 'پیام جدید از مربی',
    time: '۱ هفته پیش'
  }];
  const stats = [{
    label: 'جلسات تمرینی',
    value: '12',
    icon: <Dumbbell className="h-6 w-6 text-blue-500" />
  }, {
    label: 'کاهش وزن',
    value: '4.5 kg',
    icon: <TrendingUp className="h-6 w-6 text-green-500" />
  }, {
    label: 'روزهای پیروی از رژیم',
    value: '28',
    icon: <Utensils className="h-6 w-6 text-orange-500" />
  }, {
    label: 'امتیاز کلی',
    value: '85%',
    icon: <Award className="h-6 w-6 text-purple-500" />
  }];
  return <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          سلام، {user?.name}!
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          خوش آمدید به داشبورد شخصی شما
        </p>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => <div key={index} className="bg-white dark:bg-secondary-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-secondary-100 dark:bg-secondary-700">
                {stat.icon}
              </div>
              <div className="mr-4">
                <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                  {stat.label}
                </p>
                <p className="text-2xl font-semibold text-secondary-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Programs */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
                برنامه‌های فعال
              </h2>
              <Link to="/dashboard/client/programs">
                <Button variant="ghost" size="sm">
                  مشاهده همه
                </Button>
              </Link>
            </div>
            {currentPrograms.length > 0 ? <div className="space-y-6">
                {currentPrograms.map(program => <div key={program.id} className="border border-secondary-200 dark:border-secondary-700 rounded-lg overflow-hidden">
                    <div className="md:flex">
                      <div className="md:w-1/4">
                        <img src={program.image} alt={program.name} className="h-32 md:h-full w-full object-cover" />
                      </div>
                      <div className="p-4 md:w-3/4">
                        <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
                          {program.name}
                        </h3>
                        <p className="text-secondary-600 dark:text-secondary-400 mb-3">
                          مربی: {program.coach}
                        </p>
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-secondary-600 dark:text-secondary-400">
                              پیشرفت
                            </span>
                            <span className="text-sm font-medium text-secondary-900 dark:text-white">
                              {program.progress}%
                            </span>
                          </div>
                          <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                            <div className="bg-primary-600 h-2 rounded-full" style={{
                        width: `${program.progress}%`
                      }}></div>
                          </div>
                        </div>
                        <div className="flex items-center text-secondary-600 dark:text-secondary-400 text-sm">
                          <Calendar className="h-4 w-4 ml-1" />
                          جلسه بعدی: {program.nextSession}
                        </div>
                      </div>
                    </div>
                  </div>)}
                <div className="mt-4">
                  <Link to="/packages">
                    <Button variant="outline" fullWidth>
                      افزودن برنامه جدید
                    </Button>
                  </Link>
                </div>
              </div> : <div className="text-center py-12">
                <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
                  <Dumbbell className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
                </div>
                <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
                  هیچ برنامه فعالی ندارید
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
                  برای شروع تمرینات و رسیدن به اهداف خود، یک برنامه انتخاب کنید.
                </p>
                <Link to="/packages">
                  <Button variant="primary">مشاهده برنامه‌ها</Button>
                </Link>
              </div>}
          </div>
          {/* Upcoming Sessions */}
          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6 mt-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
                جلسات آینده
              </h2>
              <Link to="/dashboard/client/sessions">
                <Button variant="ghost" size="sm">
                  مشاهده تقویم
                </Button>
              </Link>
            </div>
            <div className="space-y-4">
              <div className="flex items-center p-3 bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 rounded-lg">
                <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-800">
                  <Calendar className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="mr-4">
                  <h4 className="font-medium text-secondary-900 dark:text-white">
                    جلسه تمرینی با علی محمدی
                  </h4>
                  <div className="flex items-center text-secondary-600 dark:text-secondary-400 text-sm mt-1">
                    <Clock className="h-4 w-4 ml-1" />
                    شنبه، ۱۵ مرداد - ۱۸:۰۰
                  </div>
                </div>
              </div>
              <div className="flex items-center p-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-lg">
                <div className="p-3 rounded-full bg-secondary-100 dark:bg-secondary-700">
                  <Calendar className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
                </div>
                <div className="mr-4">
                  <h4 className="font-medium text-secondary-900 dark:text-white">
                    مشاوره تغذیه
                  </h4>
                  <div className="flex items-center text-secondary-600 dark:text-secondary-400 text-sm mt-1">
                    <Clock className="h-4 w-4 ml-1" />
                    دوشنبه، ۱۷ مرداد - ۱۶:۳۰
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Recent Activity */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
            فعالیت‌های اخیر
          </h2>
          <div className="space-y-6">
            {recentActivity.map((activity, index) => <div key={index} className="flex">
                <div className="ml-4">
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${activity.type === 'session' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : activity.type === 'nutrition' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : activity.type === 'achievement' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'}`}>
                    {activity.type === 'session' && <Dumbbell className="h-4 w-4" />}
                    {activity.type === 'nutrition' && <Utensils className="h-4 w-4" />}
                    {activity.type === 'achievement' && <Award className="h-4 w-4" />}
                    {activity.type === 'message' && <MessageSquare className="h-4 w-4" />}
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-secondary-900 dark:text-white">
                    {activity.title}
                  </h4>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    {activity.description}
                  </p>
                  <span className="text-xs text-secondary-500 dark:text-secondary-500 mt-1 block">
                    {activity.time}
                  </span>
                </div>
              </div>)}
          </div>
          {/* Health Stats */}
          <div className="mt-8">
            <h3 className="text-md font-medium text-secondary-900 dark:text-white mb-4">
              آمار سلامت
            </h3>
            <div className="bg-secondary-50 dark:bg-secondary-700/30 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  وزن فعلی
                </span>
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  78 کیلوگرم
                </span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 mb-4">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '70%'
              }}></div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  درصد چربی
                </span>
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  18%
                </span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 mb-4">
                <div className="bg-blue-500 h-2 rounded-full" style={{
                width: '60%'
              }}></div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  فعالیت روزانه
                </span>
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  85%
                </span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{
                width: '85%'
              }}></div>
              </div>
            </div>
            <div className="mt-4">
              <Link to="/dashboard/client/health">
                <Button variant="outline" fullWidth>
                  <Activity className="ml-2 h-4 w-4" />
                  مشاهده جزئیات سلامت
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Orders */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6 mt-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            سفارشات اخیر
          </h2>
          <Link to="/dashboard/client/orders">
            <Button variant="ghost" size="sm">
              مشاهده همه
            </Button>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
            <thead>
              <tr>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  شماره سفارش
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  محصول
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  تاریخ
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  مبلغ
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  وضعیت
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  #12345
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  پروتئین وی ۱۰۰٪
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                  ۱۲ مرداد ۱۴۰۲
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  ۹۸۰,۰۰۰ تومان
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                    تحویل شده
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  #12344
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  برنامه تناسب اندام
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                  ۵ مرداد ۱۴۰۲
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  ۲,۹۰۰,۰۰۰ تومان
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                    در حال اجرا
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export default ClientDashboard;