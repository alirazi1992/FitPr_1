import React from 'react';
import { FileText } from 'lucide-react';
const CoachPrograms: React.FC = () => {
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        برنامه‌های تمرینی
      </h2>
      <div className="text-center py-12">
        <FileText className="h-16 w-16 mx-auto text-secondary-400 dark:text-secondary-600 mb-4" />
        <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
          مدیریت برنامه‌های تمرینی
        </h3>
        <p className="text-secondary-600 dark:text-secondary-400">
          برنامه‌های تمرینی خود را در این بخش مدیریت کنید
        </p>
      </div>
    </div>;
};
export default CoachPrograms;