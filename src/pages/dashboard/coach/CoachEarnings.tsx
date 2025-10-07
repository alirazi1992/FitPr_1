import React from 'react';
import { DollarSign } from 'lucide-react';
const CoachEarnings: React.FC = () => {
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        درآمد و تراکنش‌ها
      </h2>
      <div className="text-center py-12">
        <DollarSign className="h-16 w-16 mx-auto text-secondary-400 dark:text-secondary-600 mb-4" />
        <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
          گزارش درآمد
        </h3>
        <p className="text-secondary-600 dark:text-secondary-400">
          گزارش درآمد و تراکنش‌های مالی در این بخش نمایش داده می‌شود
        </p>
      </div>
    </div>;
};
export default CoachEarnings;