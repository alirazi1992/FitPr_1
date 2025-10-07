import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Home, User, Users, Calendar, BarChart2, Settings, LogOut, Moon, Sun, X, ShoppingBag, MessageSquare, Clipboard, FileText, DollarSign, HelpCircle, Award, Globe } from 'lucide-react';
interface SidebarProps {
  onClose: () => void;
}
const Sidebar: React.FC<SidebarProps> = ({
  onClose
}) => {
  const {
    user,
    logout
  } = useAuth();
  const {
    theme,
    toggleTheme
  } = useTheme();
  const {
    t,
    language,
    setLanguage
  } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const toggleLanguage = () => {
    setLanguage(language === 'fa' ? 'en' : 'fa');
  };
  const getMenuItems = () => {
    const commonItems = [{
      name: 'داشبورد',
      icon: <Home className="ml-2" />,
      path: `/dashboard/${user?.role}`
    }, {
      name: 'پروفایل',
      icon: <User className="ml-2" />,
      path: `/dashboard/${user?.role}/profile`
    }, {
      name: 'تنظیمات',
      icon: <Settings className="ml-2" />,
      path: `/dashboard/${user?.role}/settings`
    }];
    const roleSpecificItems = {
      client: [{
        name: 'برنامه‌های من',
        icon: <Clipboard className="ml-2" />,
        path: '/dashboard/client/programs'
      }, {
        name: 'جلسات',
        icon: <Calendar className="ml-2" />,
        path: '/dashboard/client/sessions'
      }, {
        name: 'پیام‌ها',
        icon: <MessageSquare className="ml-2" />,
        path: '/dashboard/client/messages'
      }, {
        name: 'سفارشات',
        icon: <ShoppingBag className="ml-2" />,
        path: '/dashboard/client/orders'
      }],
      coach: [{
        name: 'مشتریان',
        icon: <Users className="ml-2" />,
        path: '/dashboard/coach/clients'
      }, {
        name: 'برنامه‌ها',
        icon: <FileText className="ml-2" />,
        path: '/dashboard/coach/programs'
      }, {
        name: 'تقویم',
        icon: <Calendar className="ml-2" />,
        path: '/dashboard/coach/calendar'
      }, {
        name: 'پیام‌ها',
        icon: <MessageSquare className="ml-2" />,
        path: '/dashboard/coach/messages'
      }, {
        name: 'درآمد',
        icon: <DollarSign className="ml-2" />,
        path: '/dashboard/coach/earnings'
      }],
      admin: [{
        name: 'کاربران',
        icon: <Users className="ml-2" />,
        path: '/dashboard/admin/users'
      }, {
        name: 'مربیان',
        icon: <Award className="ml-2" />,
        path: '/dashboard/admin/coaches'
      }, {
        name: 'سفارشات',
        icon: <ShoppingBag className="ml-2" />,
        path: '/dashboard/admin/orders'
      }, {
        name: 'گزارشات',
        icon: <BarChart2 className="ml-2" />,
        path: '/dashboard/admin/reports'
      }, {
        name: 'محتوا',
        icon: <FileText className="ml-2" />,
        path: '/dashboard/admin/content'
      }]
    };
    return [...commonItems, ...(user?.role && roleSpecificItems[user.role] ? roleSpecificItems[user.role] : [])];
  };
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  return <div className="h-full flex flex-col">
      {/* Close button - visible on mobile only */}
      <div className="md:hidden p-4 flex justify-end">
        <button onClick={onClose} className="p-1 rounded-md text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-700">
          <X className="h-6 w-6" />
        </button>
      </div>
      {/* User info */}
      <div className="p-6 border-b border-secondary-200 dark:border-secondary-700">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full overflow-hidden bg-secondary-300 dark:bg-secondary-600">
            {user?.avatar ? <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" /> : <div className="h-full w-full flex items-center justify-center bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300">
                {user?.name.charAt(0)}
              </div>}
          </div>
          <div className="mr-3">
            <h2 className="font-medium text-secondary-900 dark:text-white">
              {user?.name}
            </h2>
            <p className="text-sm text-secondary-500 dark:text-secondary-400">
              {user?.role === 'client' && 'کاربر'}
              {user?.role === 'coach' && 'مربی'}
              {user?.role === 'admin' && 'مدیر سیستم'}
            </p>
          </div>
        </div>
      </div>
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {getMenuItems().map((item, index) => <li key={index}>
              <Link to={item.path} className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${isActive(item.path) ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300' : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700'}`} onClick={onClose}>
                {item.icon}
                {item.name}
              </Link>
            </li>)}
        </ul>
        <div className="mt-6 pt-6 border-t border-secondary-200 dark:border-secondary-700">
          <ul className="space-y-1">
            <li>
              <Link to="/help" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700" onClick={onClose}>
                <HelpCircle className="ml-2" />
                راهنما و پشتیبانی
              </Link>
            </li>
            <li>
              <button onClick={toggleTheme} className="w-full flex items-center px-3 py-2 rounded-md text-sm font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                {theme === 'dark' ? <>
                    <Sun className="ml-2" />
                    حالت روشن
                  </> : <>
                    <Moon className="ml-2" />
                    حالت تاریک
                  </>}
              </button>
            </li>
            <li>
              <button onClick={toggleLanguage} className="w-full flex items-center px-3 py-2 rounded-md text-sm font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                <Globe className="ml-2" />
                {language === 'fa' ? 'English' : 'فارسی'}
              </button>
            </li>
            <li>
              <button onClick={handleLogout} className="w-full flex items-center px-3 py-2 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                <LogOut className="ml-2" />
                خروج از حساب
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </div>;
};
export default Sidebar;