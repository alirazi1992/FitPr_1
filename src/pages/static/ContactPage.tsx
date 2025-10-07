import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">{t('static.contact.title')}</h1>
        <p className="text-secondary-600 dark:text-secondary-300 mb-8">{t('static.contact.subtitle')}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 space-y-4">
            <div className="flex items-start">
              <Mail className="h-5 w-5 text-primary-500 ml-2" />
              <span className="text-secondary-700 dark:text-secondary-200">{t('static.contact.email')}</span>
            </div>
            <div className="flex items-start">
              <Phone className="h-5 w-5 text-primary-500 ml-2" />
              <span className="text-secondary-700 dark:text-secondary-200">{t('static.contact.phone')}</span>
            </div>
            <div className="flex items-start">
              <MapPin className="h-5 w-5 text-primary-500 ml-2" />
              <span className="text-secondary-700 dark:text-secondary-200">{t('static.contact.address')}</span>
            </div>
            <div className="flex items-start">
              <Clock className="h-5 w-5 text-primary-500 ml-2" />
              <span className="text-secondary-700 dark:text-secondary-200">08:00 - 20:00</span>
            </div>
          </div>

          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
            <iframe
              title="FitPro office map"
              className="w-full h-64 rounded-lg"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.789973574404!2d51.38897367613647!3d35.74468952529015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f8e063e483d7411%3A0x19fd68fbe4c2d76e!2sValiasr%20St%2C%20Tehran%2C%20Iran!5e0!3m2!1sen!2s!4v1696600000000!5m2!1sen!2s"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
