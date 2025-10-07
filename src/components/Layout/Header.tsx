import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';

const Header: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);
  const toggleLanguage = () => setLanguage(language === 'fa' ? 'en' : 'fa');

  const languageLabel = language === 'fa' ? 'Switch to English' : 'تغییر به فارسی';
  const languageText = language === 'fa' ? 'English' : 'فارسی';

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-secondary-900 shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-xl font-bold text-primary-700 dark:text-primary-400">
              {t('brand.name')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 space-x-reverse">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.home')}
            </Link>
            <Link to="/gyms" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.gyms')}
            </Link>
            <Link to="/coaches" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.coaches')}
            </Link>
            <Link to="/packages" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.packages')}
            </Link>
            <Link to="/supplements" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.supplements')}
            </Link>
            <Link to="/gyms/submit" className="px-3 py-2 rounded-md text-sm font-medium text-primary-600 hover:bg-primary-50 dark:text-primary-300 dark:hover:bg-secondary-800">
              {t('nav.submitGym')}
            </Link>
            <Link to="/faq" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.faq')}
            </Link>
            <Link to="/contact" className="px-3 py-2 rounded-md text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.contact')}
            </Link>
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-2 space-x-reverse">
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
              aria-label={languageLabel}
            >
              <Globe className="h-5 w-5" />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
              aria-label={theme === 'dark' ? t('common.light_mode') : t('common.dark_mode')}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800 rounded-md">
              {t('nav.login')}
            </Link>
            <Link to="/signup" className="px-4 py-2 text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 rounded-md">
              {t('nav.register')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800 focus:outline-none"
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.home')}
            </Link>
            <Link to="/gyms" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.gyms')}
            </Link>
            <Link to="/coaches" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.coaches')}
            </Link>
            <Link to="/packages" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.packages')}
            </Link>
            <Link to="/supplements" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.supplements')}
            </Link>
            <Link to="/gyms/submit" className="block px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:bg-primary-50 dark:text-primary-300 dark:hover:bg-secondary-800">
              {t('nav.submitGym')}
            </Link>
            <Link to="/faq" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.faq')}
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
              {t('nav.contact')}
            </Link>
          </div>
          <div className="pt-4 pb-3 border-t border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between px-4">
              <div className="flex items-center space-x-2 space-x-reverse">
                <button
                  onClick={toggleLanguage}
                  className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
                  aria-label={languageLabel}
                >
                  <Globe className="h-5 w-5" />
                  <span className="mr-2">{languageText}</span>
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
                  aria-label={theme === 'dark' ? t('common.light_mode') : t('common.dark_mode')}
                >
                  {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  <span className="mr-2">{theme === 'dark' ? t('common.light_mode') : t('common.dark_mode')}</span>
                </button>
              </div>
            </div>
            <div className="mt-3 px-2 space-y-1">
              <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 hover:bg-secondary-100 dark:text-secondary-200 dark:hover:bg-secondary-800">
                {t('nav.login')}
              </Link>
              <Link to="/signup" className="block px-3 py-2 rounded-md text-base font-medium bg-primary-600 text-white hover:bg-primary-700">
                {t('nav.register')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
