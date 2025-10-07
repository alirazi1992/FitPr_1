import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const TERMS_LIST = {
  fa: [
    'رعایت احترام متقابل در تمام ارتباطات.',
    'استفاده از اطلاعات تنها برای اهداف شخصی و غیرتجاری.',
    'پیروی از قوانین و مقررات جمهوری اسلامی ایران.'
  ],
  en: [
    'Maintain respectful communication at all times.',
    'Use provided information for personal, non-commercial purposes only.',
    'Comply with the laws of the Islamic Republic of Iran.'
  ]
} as const;

const TermsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const items = TERMS_LIST[language];

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">{t('static.terms.title')}</h1>
        <p className="text-secondary-600 dark:text-secondary-300 mb-6">{t('static.terms.intro')}</p>
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-3 text-secondary-700 dark:text-secondary-200">
          {items.map(item => (
            <div key={item} className="flex items-start">
              <span className="ml-2 text-primary-500">•</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
