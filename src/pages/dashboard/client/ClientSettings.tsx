import React, { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useTheme } from '../../../contexts/ThemeContext';
import Button from '../../../components/UI/Button';
import { Bell, Globe, Lock, Moon, Sun, Shield, Smartphone, LogOut, User } from 'lucide-react';
const ClientSettings: React.FC = () => {
  const {
    logout
  } = useAuth();
  const {
    language,
    setLanguage
  } = useLanguage();
  const {
    theme,
    toggleTheme
  } = useTheme();
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: true,
    sms: false,
    marketing: false
  });
  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      checked
    } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };
  const handleLogout = () => {
    logout();
    // In a real app, this would redirect to the login page
  };
  return <div className="space-y-6">
      {/* Notification Settings */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center mb-6">
          <Bell className="h-6 w-6 text-primary-600 dark:text-primary-400 ml-3" />
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            تنظیمات اعلان‌ها
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                اعلان‌های ایمیلی
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                دریافت اعلان‌ها و به‌روزرسانی‌ها از طریق ایمیل
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" name="email" checked={notificationSettings.email} onChange={handleNotificationChange} className="sr-only peer" />
              <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                اعلان‌های پوش
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                دریافت اعلان‌ها در مرورگر یا اپلیکیشن
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" name="push" checked={notificationSettings.push} onChange={handleNotificationChange} className="sr-only peer" />
              <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                اعلان‌های پیامکی
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                دریافت اعلان‌ها از طریق پیامک
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" name="sms" checked={notificationSettings.sms} onChange={handleNotificationChange} className="sr-only peer" />
              <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                اعلان‌های بازاریابی
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                دریافت اطلاعات درباره محصولات و خدمات جدید
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" name="marketing" checked={notificationSettings.marketing} onChange={handleNotificationChange} className="sr-only peer" />
              <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
        </div>
      </div>
      {/* Appearance Settings */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center mb-6">
          {theme === 'dark' ? <Moon className="h-6 w-6 text-primary-600 dark:text-primary-400 ml-3" /> : <Sun className="h-6 w-6 text-primary-600 dark:text-primary-400 ml-3" />}
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            تنظیمات ظاهری
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                حالت تاریک
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                تغییر بین حالت روشن و تاریک
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} className="sr-only peer" />
              <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none rounded-full peer dark:bg-secondary-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-secondary-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-secondary-600 peer-checked:bg-primary-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                زبان
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                انتخاب زبان نمایش برنامه
              </p>
            </div>
            <select value={language} onChange={e => setLanguage(e.target.value)} className="py-2 px-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white">
              <option value="fa">فارسی</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>
      </div>
      {/* Security Settings */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center mb-6">
          <Shield className="h-6 w-6 text-primary-600 dark:text-primary-400 ml-3" />
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            امنیت و حریم خصوصی
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                تغییر رمز عبور
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                بروزرسانی رمز عبور حساب کاربری
              </p>
            </div>
            <Button variant="outline">
              <Lock className="ml-2 h-4 w-4" />
              تغییر رمز عبور
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                احراز هویت دو مرحله‌ای
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                افزایش امنیت حساب کاربری با تأیید دو مرحله‌ای
              </p>
            </div>
            <Button variant="outline">
              <Smartphone className="ml-2 h-4 w-4" />
              فعال‌سازی
            </Button>
          </div>
        </div>
      </div>
      {/* Account Management */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex items-center mb-6">
          <User className="h-6 w-6 text-primary-600 dark:text-primary-400 ml-3" />
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
            مدیریت حساب کاربری
          </h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-secondary-900 dark:text-white font-medium">
                دانلود اطلاعات
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                دریافت نسخه‌ای از داده‌های شخصی خود
              </p>
            </div>
            <Button variant="outline">دانلود داده‌ها</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-red-600 dark:text-red-400 font-medium">
                حذف حساب کاربری
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                حذف دائمی حساب کاربری و تمام داده‌های مرتبط
              </p>
            </div>
            <Button variant="danger">حذف حساب</Button>
          </div>
          <div className="pt-4 border-t border-secondary-200 dark:border-secondary-700">
            <Button variant="outline" fullWidth onClick={handleLogout}>
              <LogOut className="ml-2 h-4 w-4" />
              خروج از حساب کاربری
            </Button>
          </div>
        </div>
      </div>
    </div>;
};
export default ClientSettings;