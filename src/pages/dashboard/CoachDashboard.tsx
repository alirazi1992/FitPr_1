import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, TrendingUp, Users, MessageSquare, DollarSign, Clock, ChevronRight, User, Activity, AlertCircle, CheckCircle, Star, BarChart2 } from 'lucide-react';
import Button from '../../components/UI/Button';
const CoachDashboard: React.FC = () => {
  const {
    user
  } = useAuth();
  // Mock data
  const stats = [{
    label: 'مشتریان فعال',
    value: '24',
    icon: <Users className="h-6 w-6 text-blue-500" />
  }, {
    label: 'درآمد ماهانه',
    value: '۸,۵۰۰,۰۰۰ تومان',
    icon: <DollarSign className="h-6 w-6 text-green-500" />
  }, {
    label: 'جلسات هفته',
    value: '18',
    icon: <Calendar className="h-6 w-6 text-orange-500" />
  }, {
    label: 'امتیاز',
    value: '4.8',
    icon: <Star className="h-6 w-6 text-yellow-500" />
  }];
  const upcomingSessions = [{
    client: 'رضا کریمی',
    type: 'تمرین شخصی',
    time: 'امروز، ۱۸:۰۰',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    client: 'سارا محمدی',
    type: 'مشاوره تغذیه',
    time: 'فردا، ۱۵:۳۰',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    client: 'امیر حسینی',
    type: 'تمرین شخصی',
    time: 'چهارشنبه، ۱۹:۰۰',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }];
  const recentClients = [{
    name: 'رضا کریمی',
    goal: 'کاهش وزن',
    progress: 75,
    startDate: '۱۵ تیر ۱۴۰۲',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    name: 'سارا محمدی',
    goal: 'تناسب اندام',
    progress: 60,
    startDate: '۲ مرداد ۱۴۰۲',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    name: 'امیر حسینی',
    goal: 'افزایش حجم',
    progress: 40,
    startDate: '۱۰ مرداد ۱۴۰۲',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }];
  const recentMessages = [{
    sender: 'رضا کریمی',
    message: 'سلام استاد، میخواستم درباره برنامه تمرینی سوالی بپرسم...',
    time: '۲ ساعت پیش',
    unread: true,
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }, {
    sender: 'سارا محمدی',
    message: 'ممنون بابت برنامه غذایی، خیلی کمک کننده بود!',
    time: '۱ روز پیش',
    unread: false,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
  }];
  return <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          سلام، {user?.name}!
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          خوش آمدید به داشبورد مربی شما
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Upcoming Sessions */}
        <div className="lg:col-span-2 bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              جلسات آینده
            </h2>
            <Link to="/dashboard/coach/calendar">
              <Button variant="ghost" size="sm">
                مشاهده تقویم
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingSessions.map((session, index) => <div key={index} className="flex items-center p-4 border border-secondary-200 dark:border-secondary-700 rounded-lg">
                <div className="h-12 w-12 rounded-full overflow-hidden">
                  <img src={session.image} alt={session.client} className="h-full w-full object-cover" />
                </div>
                <div className="mr-4 flex-1">
                  <h4 className="font-medium text-secondary-900 dark:text-white">
                    {session.client}
                  </h4>
                  <div className="flex items-center text-secondary-600 dark:text-secondary-400 text-sm">
                    <span>{session.type}</span>
                    <span className="mx-2">•</span>
                    <Clock className="h-4 w-4 ml-1" />
                    <span>{session.time}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  جزئیات
                </Button>
              </div>)}
          </div>
          <div className="mt-4">
            <Link to="/dashboard/coach/calendar">
              <Button variant="outline" fullWidth>
                <Calendar className="ml-2 h-4 w-4" />
                مدیریت جلسات
              </Button>
            </Link>
          </div>
        </div>
        {/* Recent Messages */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              پیام‌های اخیر
            </h2>
            <Link to="/dashboard/coach/messages">
              <Button variant="ghost" size="sm">
                همه پیام‌ها
              </Button>
            </Link>
          </div>
          {recentMessages.length > 0 ? <div className="space-y-4">
              {recentMessages.map((message, index) => <div key={index} className="flex p-3 rounded-lg hover:bg-secondary-50 dark:hover:bg-secondary-700/30 cursor-pointer">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full overflow-hidden">
                      <img src={message.image} alt={message.sender} className="h-full w-full object-cover" />
                    </div>
                    {message.unread && <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-primary-500"></span>}
                  </div>
                  <div className="mr-3 flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-secondary-900 dark:text-white truncate">
                        {message.sender}
                      </h4>
                      <span className="text-xs text-secondary-500 dark:text-secondary-400 whitespace-nowrap mr-2">
                        {message.time}
                      </span>
                    </div>
                    <p className="text-secondary-600 dark:text-secondary-400 text-sm truncate">
                      {message.message}
                    </p>
                  </div>
                </div>)}
            </div> : <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 mx-auto text-secondary-400 dark:text-secondary-600 mb-3" />
              <p className="text-secondary-600 dark:text-secondary-400">
                هیچ پیامی ندارید
              </p>
            </div>}
          <div className="mt-4">
            <Link to="/dashboard/coach/messages">
              <Button variant="outline" fullWidth>
                <MessageSquare className="ml-2 h-4 w-4" />
                مشاهده همه پیام‌ها
              </Button>
            </Link>
          </div>
        </div>
      </div>
      {/* Recent Clients */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            مشتریان اخیر
          </h2>
          <Link to="/dashboard/coach/clients">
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
                  مشتری
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  هدف
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  تاریخ شروع
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  پیشرفت
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {recentClients.map((client, index) => <tr key={index}>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full overflow-hidden">
                        <img src={client.image} alt={client.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="mr-3">
                        <div className="text-sm font-medium text-secondary-900 dark:text-white">
                          {client.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {client.goal}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                    {client.startDate}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 mr-4">
                        <div className="bg-primary-600 h-2 rounded-full" style={{
                      width: `${client.progress}%`
                    }}></div>
                      </div>
                      <span className="text-sm text-secondary-900 dark:text-white">
                        {client.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    <Button variant="ghost" size="sm">
                      مشاهده
                    </Button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
      {/* Earnings Chart */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            گزارش درآمد
          </h2>
          <div className="flex">
            <Button variant="ghost" size="sm">
              ماهانه
            </Button>
            <Button variant="ghost" size="sm">
              سالانه
            </Button>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center">
          <div className="text-center">
            <BarChart2 className="h-16 w-16 mx-auto text-secondary-400 dark:text-secondary-600 mb-3" />
            <p className="text-secondary-600 dark:text-secondary-400 mb-2">
              نمودار درآمد در داشبورد واقعی نمایش داده می‌شود
            </p>
            <Link to="/dashboard/coach/earnings">
              <Button variant="outline" size="sm">
                مشاهده گزارش کامل
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>;
};
export default CoachDashboard;