import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const PRIVACY_PARAGRAPHS = {
  fa: [
    'فیت‌پرو تنها برای ایجاد حساب، اتصال شما به مربیان و مدیریت پرداخت‌ها به اطلاعات ورود دسترسی دارد و بدون اجازه شما هیچ داده شخصی‌ای را به اشتراک نمی‌گذارد.',
    'برای حذف حساب یا درخواست دسترسی به اطلاعات ذخیره‌شده، از طریق صفحه تماس با ما پیام ارسال کنید تا تیم پشتیبانی در اسرع وقت پاسخ دهد.'
  ],
  en: [
    'FitPro only uses your information to manage your account, connect you with coaches, and process payments. We never share personal data without your consent.',
    'If you would like to delete your account or request a copy of your stored data, reach out through the contact page and our support team will get back to you promptly.'
  ]
} as const;

const PrivacyPage: React.FC = () => {
  const { t, language } = useLanguage();
  const paragraphs = PRIVACY_PARAGRAPHS[language];

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">{t('static.privacy.title')}</h1>
        <p className="text-secondary-500 dark:text-secondary-300 mb-6">{t('static.privacy.updated')}</p>
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-4 text-secondary-700 dark:text-secondary-200">
          <p>{t('static.privacy.summary')}</p>
          {paragraphs.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
