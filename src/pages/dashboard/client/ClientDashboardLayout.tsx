import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import TabNav from '../../../components/dashboard/TabNav';
import { Home, Clipboard, Calendar, MessageSquare, ShoppingBag, Activity, User, Settings } from 'lucide-react';
const ClientDashboardLayout: React.FC = () => {
  const {
    user
  } = useAuth();
  const tabs = [{
    name: 'داشبورد',
    path: '/dashboard/client',
    icon: <Home size={18} />
  }, {
    name: 'برنامه‌های من',
    path: '/dashboard/client/programs',
    icon: <Clipboard size={18} />
  }, {
    name: 'جلسات',
    path: '/dashboard/client/sessions',
    icon: <Calendar size={18} />
  }, {
    name: 'پیام‌ها',
    path: '/dashboard/client/messages',
    icon: <MessageSquare size={18} />
  }, {
    name: 'سفارشات',
    path: '/dashboard/client/orders',
    icon: <ShoppingBag size={18} />
  }, {
    name: 'سلامت',
    path: '/dashboard/client/health',
    icon: <Activity size={18} />
  }, {
    name: 'پروفایل',
    path: '/dashboard/client/profile',
    icon: <User size={18} />
  }, {
    name: 'تنظیمات',
    path: '/dashboard/client/settings',
    icon: <Settings size={18} />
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
      <TabNav tabs={tabs} />
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>;
};
export default ClientDashboardLayout;