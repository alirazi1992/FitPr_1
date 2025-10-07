import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import TabNav from '../../../components/dashboard/TabNav';
import { Home, Users, FileText, Calendar, MessageSquare, DollarSign, User, Settings, ClipboardList, Briefcase, Award, BarChart2 } from 'lucide-react';
const CoachDashboardLayout: React.FC = () => {
  const {
    user
  } = useAuth();
  const tabs = [{
    name: 'داشبورد',
    path: '/dashboard/coach',
    icon: <Home size={18} />
  }, {
    name: 'مشتریان من',
    path: '/dashboard/coach/clients',
    icon: <Users size={18} />
  }, {
    name: 'برنامه‌های تمرینی',
    path: '/dashboard/coach/programs',
    icon: <ClipboardList size={18} />
  }, {
    name: 'برنامه‌های تغذیه',
    path: '/dashboard/coach/nutrition',
    icon: <FileText size={18} />
  }, {
    name: 'جلسات و تقویم',
    path: '/dashboard/coach/calendar',
    icon: <Calendar size={18} />
  }, {
    name: 'پیام‌ها',
    path: '/dashboard/coach/messages',
    icon: <MessageSquare size={18} />
  }, {
    name: 'آمار عملکرد',
    path: '/dashboard/coach/stats',
    icon: <BarChart2 size={18} />
  }, {
    name: 'درآمد',
    path: '/dashboard/coach/earnings',
    icon: <DollarSign size={18} />
  }, {
    name: 'گواهینامه‌ها',
    path: '/dashboard/coach/certifications',
    icon: <Award size={18} />
  }, {
    name: 'پروفایل حرفه‌ای',
    path: '/dashboard/coach/profile',
    icon: <User size={18} />
  }, {
    name: 'تنظیمات',
    path: '/dashboard/coach/settings',
    icon: <Settings size={18} />
  }];
  return <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          سلام، {user?.name}!
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          به پنل مربیگری خود خوش آمدید
        </p>
      </div>
      <TabNav tabs={tabs} />
      <div className="dashboard-content mt-6">
        <Outlet />
      </div>
    </div>;
};
export default CoachDashboardLayout;