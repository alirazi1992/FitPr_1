import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Users, DollarSign, BarChart2, ShoppingBag, User, Award, AlertCircle, CheckCircle, TrendingUp, FileText, Settings, Activity, Eye } from 'lucide-react';
import Button from '../../components/UI/Button';
const AdminDashboard: React.FC = () => {
  const {
    user
  } = useAuth();
  // Mock data
  const stats = [{
    label: 'کاربران',
    value: '2,543',
    icon: <Users className="h-6 w-6 text-blue-500" />,
    change: '+12%'
  }, {
    label: 'مربیان',
    value: '152',
    icon: <Award className="h-6 w-6 text-purple-500" />,
    change: '+5%'
  }, {
    label: 'درآمد ماهانه',
    value: '۱۸۵,۴۰۰,۰۰۰ تومان',
    icon: <DollarSign className="h-6 w-6 text-green-500" />,
    change: '+23%'
  }, {
    label: 'سفارشات',
    value: '1,248',
    icon: <ShoppingBag className="h-6 w-6 text-orange-500" />,
    change: '+18%'
  }];
  const recentUsers = [{
    id: 1,
    name: 'علی محمدی',
    email: 'ali@example.com',
    type: 'client',
    date: '۱۲ مرداد ۱۴۰۲',
    status: 'active'
  }, {
    id: 2,
    name: 'سارا احمدی',
    email: 'sara@example.com',
    type: 'coach',
    date: '۱۰ مرداد ۱۴۰۲',
    status: 'active'
  }, {
    id: 3,
    name: 'محمد رضایی',
    email: 'mohammad@example.com',
    type: 'client',
    date: '۸ مرداد ۱۴۰۲',
    status: 'pending'
  }, {
    id: 4,
    name: 'نیلوفر کریمی',
    email: 'niloofar@example.com',
    type: 'client',
    date: '۶ مرداد ۱۴۰۲',
    status: 'active'
  }];
  const recentOrders = [{
    id: '#12345',
    product: 'پروتئین وی ۱۰۰٪',
    customer: 'علی محمدی',
    date: '۱۲ مرداد ۱۴۰۲',
    amount: '۹۸۰,۰۰۰ تومان',
    status: 'completed'
  }, {
    id: '#12344',
    product: 'برنامه تناسب اندام',
    customer: 'سارا احمدی',
    date: '۱۰ مرداد ۱۴۰۲',
    amount: '۲,۹۰۰,۰۰۰ تومان',
    status: 'processing'
  }, {
    id: '#12343',
    product: 'کراتین مونوهیدرات',
    customer: 'محمد رضایی',
    date: '۸ مرداد ۱۴۰۲',
    amount: '۴۵۰,۰۰۰ تومان',
    status: 'completed'
  }, {
    id: '#12342',
    product: 'مولتی ویتامین ورزشی',
    customer: 'نیلوفر کریمی',
    date: '۶ مرداد ۱۴۰۲',
    amount: '۳۲۰,۰۰۰ تومان',
    status: 'processing'
  }];
  return <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          سلام، {user?.name}!
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          خوش آمدید به داشبورد مدیریت سیستم
        </p>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => <div key={index} className="bg-white dark:bg-secondary-800 p-6 rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-secondary-100 dark:bg-secondary-700">
                  {stat.icon}
                </div>
                <div className="mr-4">
                  <p className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
                    {stat.label}
                  </p>
                  <p className="text-xl font-semibold text-secondary-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
              </div>
              <div className="flex items-center text-green-600 dark:text-green-400">
                <TrendingUp className="h-4 w-4 ml-1" />
                <span className="text-sm font-medium">{stat.change}</span>
              </div>
            </div>
          </div>)}
      </div>
      {/* Main Dashboard Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              آمار بازدید سایت
            </h2>
            <div className="flex">
              <Button variant="ghost" size="sm">
                هفته
              </Button>
              <Button variant="ghost" size="sm">
                ماه
              </Button>
              <Button variant="ghost" size="sm">
                سال
              </Button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <Activity className="h-16 w-16 mx-auto text-secondary-400 dark:text-secondary-600 mb-3" />
              <p className="text-secondary-600 dark:text-secondary-400 mb-2">
                نمودار آمار بازدید در داشبورد واقعی نمایش داده می‌شود
              </p>
              <Link to="/dashboard/admin/analytics">
                <Button variant="outline" size="sm">
                  مشاهده آمار کامل
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Quick Actions */}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
            دسترسی سریع
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/dashboard/admin/users">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center hover:bg-blue-100 dark:hover:bg-blue-900/30 transition">
                <Users className="h-8 w-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  مدیریت کاربران
                </span>
              </div>
            </Link>
            <Link to="/dashboard/admin/coaches">
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center hover:bg-purple-100 dark:hover:bg-purple-900/30 transition">
                <Award className="h-8 w-8 mx-auto text-purple-600 dark:text-purple-400 mb-2" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  مدیریت مربیان
                </span>
              </div>
            </Link>
            <Link to="/dashboard/admin/content">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg text-center hover:bg-green-100 dark:hover:bg-green-900/30 transition">
                <FileText className="h-8 w-8 mx-auto text-green-600 dark:text-green-400 mb-2" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  مدیریت محتوا
                </span>
              </div>
            </Link>
            <Link to="/dashboard/admin/settings">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-center hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition">
                <Settings className="h-8 w-8 mx-auto text-yellow-600 dark:text-yellow-400 mb-2" />
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  تنظیمات سایت
                </span>
              </div>
            </Link>
          </div>
          <div className="mt-6 p-4 border border-primary-200 dark:border-primary-900 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <h3 className="text-sm font-medium text-primary-800 dark:text-primary-300 mb-2">
              وضعیت سیستم
            </h3>
            <div className="flex items-center">
              <div className="h-3 w-3 rounded-full bg-green-500 ml-2"></div>
              <span className="text-secondary-800 dark:text-secondary-200">
                همه سیستم‌ها فعال هستند
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Users */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            کاربران اخیر
          </h2>
          <Link to="/dashboard/admin/users">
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
                  نام
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  ایمیل
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  نوع کاربر
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  تاریخ ثبت نام
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  وضعیت
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {recentUsers.map(user => <tr key={user.id}>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-400">
                        <User className="h-5 w-5" />
                      </div>
                      <div className="mr-3">
                        <div className="text-sm font-medium text-secondary-900 dark:text-white">
                          {user.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {user.email}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {user.type === 'client' ? 'کاربر' : 'مربی'}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                    {user.date}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                      {user.status === 'active' ? 'فعال' : 'در انتظار تایید'}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 ml-1" />
                      مشاهده
                    </Button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
      {/* Recent Orders */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            سفارشات اخیر
          </h2>
          <Link to="/dashboard/admin/orders">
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
                  مشتری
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
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {recentOrders.map(order => <tr key={order.id}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white">
                    {order.id}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {order.product}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {order.customer}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                    {order.date}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {order.amount}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                      {order.status === 'completed' ? 'تکمیل شده' : 'در حال پردازش'}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4 ml-1" />
                      مشاهده
                    </Button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export default AdminDashboard;