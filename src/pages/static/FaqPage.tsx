import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const FAQ_ITEMS = {
  fa: [
    {
      question: 'چطور می‌توانم مربی مناسب خود را انتخاب کنم؟',
      answer: 'با جستجو بر اساس تخصص، شهر و امتیاز مربیان، بهترین گزینه برای اهداف خود را پیدا کنید.'
    },
    {
      question: 'آیا امکان رزرو جلسه آزمایشی وجود دارد؟',
      answer: 'بله، بسیاری از مربیان جلسه اول را با تخفیف یا به صورت رایگان ارائه می‌دهند.'
    },
    {
      question: 'پرداخت‌ها چگونه انجام می‌شود؟',
      answer: 'پرداخت از طریق درگاه‌های امن بانکی انجام می‌شود و رسید برای شما ارسال خواهد شد.'
    }
  ],
  en: [
    {
      question: 'How can I choose the right coach?',
      answer: 'Use filters for expertise, city, and rating to find the best coach for your goals.'
    },
    {
      question: 'Can I book a trial session?',
      answer: 'Yes, many coaches offer discounted or free introductory sessions.'
    },
    {
      question: 'How are payments processed?',
      answer: 'All payments are handled through secure gateways and a receipt will be emailed to you.'
    }
  ]
} as const;

const FaqPage: React.FC = () => {
  const { t, language } = useLanguage();
  const items = FAQ_ITEMS[language];

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">{t('static.faq.title')}</h1>
        <p className="text-secondary-600 dark:text-secondary-300 mb-8">{t('static.faq.intro')}</p>
        <div className="space-y-6">
          {items.map(item => (
            <div key={item.question} className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">{item.question}</h2>
              <p className="text-secondary-600 dark:text-secondary-300">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqPage;
