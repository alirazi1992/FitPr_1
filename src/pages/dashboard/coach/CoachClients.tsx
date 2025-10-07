import React from 'react';
import Button from '../../../components/UI/Button';
import { Eye, User } from 'lucide-react';
const CoachClients: React.FC = () => {
  const clients = [{
    id: 1,
    name: 'رضا کریمی',
    goal: 'کاهش وزن',
    progress: 75,
    startDate: '۱۵ تیر ۱۴۰۲'
  }, {
    id: 2,
    name: 'سارا محمدی',
    goal: 'تناسب اندام',
    progress: 60,
    startDate: '۲ مرداد ۱۴۰۲'
  }];
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        مشتریان من
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
          <thead>
            <tr>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                مشتری
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                هدف
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                تاریخ شروع
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                پیشرفت
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">
            {clients.map(client => <tr key={client.id}>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="mr-3">
                      <div className="text-sm font-medium text-secondary-900 dark:text-white">
                        {client.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  {client.goal}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                  {client.startDate}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2 mr-4">
                      <div className="bg-primary-600 h-2 rounded-full" style={{
                    width: `${client.progress}%`
                  }}></div>
                    </div>
                    <span className="text-sm text-secondary-900 dark:text-white">
                      {client.progress}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 ml-1" />
                    مشاهده
                  </Button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
};
export default CoachClients;