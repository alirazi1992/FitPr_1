import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/UI/Button';
import { Calendar, Clock, Search, Filter, Check, X } from 'lucide-react';
const ClientPrograms: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const programs = [{
    id: 1,
    name: 'برنامه کاهش وزن',
    coach: 'علی محمدی',
    progress: 65,
    startDate: '۱۵ تیر ۱۴۰۲',
    endDate: '۱۵ مهر ۱۴۰۲',
    nextSession: 'شنبه، ۱۵ مرداد - ۱۸:۰۰',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: 2,
    name: 'برنامه تناسب اندام',
    coach: 'سارا احمدی',
    progress: 100,
    startDate: '۱۰ فروردین ۱۴۰۲',
    endDate: '۱۰ تیر ۱۴۰۲',
    nextSession: 'تکمیل شده',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: 3,
    name: 'برنامه تغذیه ورزشی',
    coach: 'محمد رضایی',
    progress: 0,
    startDate: '۲۰ مرداد ۱۴۰۲',
    endDate: '۲۰ آبان ۱۴۰۲',
    nextSession: 'هنوز شروع نشده',
    status: 'upcoming',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }];
  const filteredPrograms = programs.filter(program => {
    const matchesFilter = activeFilter === 'all' || program.status === activeFilter;
    const matchesSearch = program.name.toLowerCase().includes(searchQuery.toLowerCase()) || program.coach.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
  return <div>
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="relative flex-1">
            <input type="text" placeholder="جستجوی برنامه..." className="w-full py-2 px-4 pl-10 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-5 w-5" />
          </div>
          <div className="flex space-x-2 space-x-reverse">
            <Button variant={activeFilter === 'all' ? 'primary' : 'outline'} onClick={() => setActiveFilter('all')}>
              همه
            </Button>
            <Button variant={activeFilter === 'active' ? 'primary' : 'outline'} onClick={() => setActiveFilter('active')}>
              فعال
            </Button>
            <Button variant={activeFilter === 'completed' ? 'primary' : 'outline'} onClick={() => setActiveFilter('completed')}>
              تکمیل شده
            </Button>
            <Button variant={activeFilter === 'upcoming' ? 'primary' : 'outline'} onClick={() => setActiveFilter('upcoming')}>
              آینده
            </Button>
          </div>
        </div>
        <div className="space-y-6">
          {filteredPrograms.length > 0 ? filteredPrograms.map(program => <div key={program.id} className={`border rounded-lg overflow-hidden ${program.status === 'active' ? 'border-primary-300 dark:border-primary-700' : program.status === 'completed' ? 'border-green-300 dark:border-green-700' : 'border-secondary-300 dark:border-secondary-700'}`}>
                <div className="md:flex">
                  <div className="md:w-1/4">
                    <img src={program.image} alt={program.name} className="h-48 md:h-full w-full object-cover" />
                  </div>
                  <div className="p-6 md:w-3/4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-xl font-semibold text-secondary-900 dark:text-white">
                        {program.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${program.status === 'active' ? 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400' : program.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/30 dark:text-secondary-400'}`}>
                        {program.status === 'active' ? 'در حال اجرا' : program.status === 'completed' ? 'تکمیل شده' : 'آینده'}
                      </span>
                    </div>
                    <p className="text-secondary-600 dark:text-secondary-400 mt-2 mb-4">
                      مربی: {program.coach}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                        <div>
                          <p className="text-sm text-secondary-700 dark:text-secondary-300">
                            تاریخ شروع:
                          </p>
                          <p className="text-sm font-medium text-secondary-900 dark:text-white">
                            {program.startDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                        <div>
                          <p className="text-sm text-secondary-700 dark:text-secondary-300">
                            تاریخ پایان:
                          </p>
                          <p className="text-sm font-medium text-secondary-900 dark:text-white">
                            {program.endDate}
                          </p>
                        </div>
                      </div>
                    </div>
                    {program.status !== 'upcoming' && <div className="mb-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-secondary-600 dark:text-secondary-400">
                            پیشرفت
                          </span>
                          <span className="text-sm font-medium text-secondary-900 dark:text-white">
                            {program.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                          <div className={`h-2 rounded-full ${program.status === 'completed' ? 'bg-green-500' : 'bg-primary-600'}`} style={{
                    width: `${program.progress}%`
                  }}></div>
                        </div>
                      </div>}
                    <div className="flex items-center text-secondary-600 dark:text-secondary-400 text-sm mb-6">
                      <Clock className="h-4 w-4 ml-1" />
                      جلسه بعدی: {program.nextSession}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="primary">مشاهده جزئیات</Button>
                      {program.status === 'active' && <Button variant="outline">دانلود برنامه</Button>}
                      {program.status === 'upcoming' && <Button variant="outline">تغییر زمان شروع</Button>}
                    </div>
                  </div>
                </div>
              </div>) : <div className="text-center py-12">
              <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
                <X className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
              </div>
              <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
                هیچ برنامه‌ای یافت نشد
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
                با معیارهای جستجوی فعلی هیچ برنامه‌ای یافت نشد. لطفاً فیلترها را
                تغییر دهید یا برنامه جدیدی اضافه کنید.
              </p>
            </div>}
        </div>
        <div className="mt-8 text-center">
          <Link to="/packages">
            <Button variant="primary">خرید برنامه جدید</Button>
          </Link>
        </div>
      </div>
    </div>;
};
export default ClientPrograms;