import React from 'react';
import { MessageSquare } from 'lucide-react';
const CoachMessages: React.FC = () => {
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        پیام‌ها
      </h2>
      <div className="text-center py-12">
        <MessageSquare className="h-16 w-16 mx-auto text-secondary-400 dark:text-secondary-600 mb-4" />
        <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
          پیام‌های شما
        </h3>
        <p className="text-secondary-600 dark:text-secondary-400">
          گفتگوها با مشتریان در این بخش نمایش داده می‌شود
        </p>
      </div>
    </div>;
};
export default CoachMessages;