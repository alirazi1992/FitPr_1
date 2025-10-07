import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import TabNav from '../../../components/dashboard/TabNav';
import { Home, Users, Award, ShoppingBag, BarChart2, FileText, Settings, AlertTriangle, Database, Globe, Briefcase, MessageSquare, DollarSign, Shield } from 'lucide-react';
const AdminDashboardLayout: React.FC = () => {
  const {
    user
  } = useAuth();
  const tabs = [{
    name: 'داشبورد',
    path: '/dashboard/admin',
    icon: <Home size={18} />
  }, {
    name: 'مدیریت کاربران',
    path: '/dashboard/admin/users',
    icon: <Users size={18} />
  }, {
    name: 'مدیریت مربیان',
    path: '/dashboard/admin/coaches',
    icon: <Award size={18} />
  }, {
    name: 'مدیریت باشگاه‌ها',
    path: '/dashboard/admin/gyms',
    icon: <Briefcase size={18} />
  }, {
    name: 'سفارشات و فروش',
    path: '/dashboard/admin/orders',
    icon: <ShoppingBag size={18} />
  }, {
    name: 'محصولات و مکمل‌ها',
    path: '/dashboard/admin/products',
    icon: <Database size={18} />
  }, {
    name: 'گزارشات مالی',
    path: '/dashboard/admin/finance',
    icon: <DollarSign size={18} />
  }, {
    name: 'آمار و تحلیل',
    path: '/dashboard/admin/analytics',
    icon: <BarChart2 size={18} />
  }, {
    name: 'مدیریت محتوا',
    path: '/dashboard/admin/content',
    icon: <FileText size={18} />
  }, {
    name: 'پشتیبانی و تیکت‌ها',
    path: '/dashboard/admin/support',
    icon: <MessageSquare size={18} />
  }, {
    name: 'گزارش تخلفات',
    path: '/dashboard/admin/reports',
    icon: <AlertTriangle size={18} />
  }, {
    name: 'امنیت و دسترسی‌ها',
    path: '/dashboard/admin/security',
    icon: <Shield size={18} />
  }, {
    name: 'تنظیمات سایت',
    path: '/dashboard/admin/settings',
    icon: <Settings size={18} />
  }];
  return <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          سلام، {user?.name}!
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          به پنل مدیریت سیستم خوش آمدید
        </p>
      </div>
      <TabNav tabs={tabs} />
      <div className="dashboard-content mt-6">
        <Outlet />
      </div>
    </div>;
};
export default AdminDashboardLayout;