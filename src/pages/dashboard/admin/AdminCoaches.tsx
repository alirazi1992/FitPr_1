import React from 'react';
import Button from '../../../components/UI/Button';
import { Award, Eye, Star } from 'lucide-react';
const AdminCoaches: React.FC = () => {
  const coaches = [{
    id: 1,
    name: 'علی محمدی',
    specialty: 'بدنسازی',
    clients: 24,
    rating: 4.8,
    status: 'active'
  }, {
    id: 2,
    name: 'سارا احمدی',
    specialty: 'تغذیه ورزشی',
    clients: 18,
    rating: 4.9,
    status: 'active'
  }];
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        مدیریت مربیان
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coaches.map(coach => <div key={coach.id} className="border border-secondary-200 dark:border-secondary-700 rounded-lg p-6">
            <div className="flex items-center mb-4">
              <div className="h-16 w-16 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                <Award className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="mr-4">
                <h3 className="font-medium text-secondary-900 dark:text-white">
                  {coach.name}
                </h3>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  {coach.specialty}
                </p>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  مشتریان:
                </span>
                <span className="text-sm font-medium text-secondary-900 dark:text-white">
                  {coach.clients}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  امتیاز:
                </span>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 fill-current ml-1" />
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {coach.rating}
                  </span>
                </div>
              </div>
            </div>
            <Button variant="outline" fullWidth>
              <Eye className="h-4 w-4 ml-1" />
              مشاهده جزئیات
            </Button>
          </div>)}
      </div>
    </div>;
};
export default AdminCoaches;