import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary-900 text-secondary-100 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div>
            <Link to="/" className="text-xl font-bold text-white">
              {t('brand.name')}
            </Link>
            <p className="mt-3 text-secondary-300 text-sm">{t('footer.description')}</p>
            <div className="mt-4 flex space-x-4 space-x-reverse" aria-label={t('footer.follow_us')}>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-secondary-400 hover:text-white">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.twitter.com" target="_blank" rel="noreferrer" className="text-secondary-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="text-secondary-400 hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.quick_links.title')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/gyms" className="text-secondary-400 hover:text-white">
                  {t('nav.gyms')}
                </Link>
              </li>
              <li>
                <Link to="/coaches" className="text-secondary-400 hover:text-white">
                  {t('nav.coaches')}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-secondary-400 hover:text-white">
                  {t('nav.packages')}
                </Link>
              </li>
              <li>
                <Link to="/supplements" className="text-secondary-400 hover:text-white">
                  {t('nav.supplements')}
                </Link>
              </li>
              <li>
                <Link to="/gyms/submit" className="text-secondary-400 hover:text-white">
                  {t('nav.submitGym')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.support.title')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-secondary-400 hover:text-white">
                  {t('footer.support.faq')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-secondary-400 hover:text-white">
                  {t('footer.support.contact')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-secondary-400 hover:text-white">
                  {t('footer.support.privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-secondary-400 hover:text-white">
                  {t('footer.support.terms')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.contact.title')}</h3>
            <div className="space-y-3 text-secondary-400">
              <div className="flex items-start">
                <Mail className="h-5 w-5 ml-2" />
                <span>{t('footer.contact.email')}</span>
              </div>
              <div className="flex items-start">
                <Phone className="h-5 w-5 ml-2" />
                <span>{t('footer.contact.phone')}</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 ml-2" />
                <span>{t('footer.contact.address')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-secondary-800 text-center text-secondary-500 text-sm">
          &copy; {new Date().getFullYear()} {t('brand.name')}. {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
