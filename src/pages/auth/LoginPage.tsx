import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../../components/UI/Button';
import { Mail, Lock, AlertCircle } from 'lucide-react';
const LoginPage: React.FC = () => {
  const {
    t
  } = useLanguage();
  const {
    login
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const from = location.state?.from?.pathname || '/dashboard/client';
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await login(email, password);
      navigate(from, {
        replace: true
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در ورود به سیستم');
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="min-h-screen flex items-center justify-center bg-secondary-50 dark:bg-secondary-900 px-4">
      <div className="max-w-md w-full bg-white dark:bg-secondary-800 rounded-lg shadow-md overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">
              ورود به حساب کاربری
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">
              وارد حساب کاربری خود شوید تا از امکانات سایت استفاده کنید
            </p>
          </div>
          {error && <div className="mb-6 p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-800 rounded-md">
              <div className="flex items-center text-red-700 dark:text-red-400">
                <AlertCircle className="h-5 w-5 ml-2 flex-shrink-0" />
                <span>{error}</span>
              </div>
            </div>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                ایمیل
              </label>
              <div className="relative">
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} className="block w-full pr-10 py-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="email@example.com" />
              </div>
              <div className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                برای تست: client@example.com یا coach@example.com یا
                admin@example.com
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                رمز عبور
              </label>
              <div className="relative">
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="block w-full pr-10 py-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="********" />
              </div>
              <div className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                هر رمز عبوری قابل قبول است
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember_me" name="remember_me" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-secondary-300 dark:border-secondary-700 rounded" />
                <label htmlFor="remember_me" className="mr-2 block text-sm text-secondary-700 dark:text-secondary-300">
                  مرا به خاطر بسپار
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300">
                  فراموشی رمز عبور؟
                </a>
              </div>
            </div>
            <div>
              <Button type="submit" variant="primary" fullWidth disabled={isLoading} className="py-3">
                {isLoading ? 'در حال ورود...' : 'ورود به حساب'}
              </Button>
            </div>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              حساب کاربری ندارید؟{' '}
              <Link to="/signup" className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 font-medium">
                ثبت نام کنید
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>;
};
export default LoginPage;