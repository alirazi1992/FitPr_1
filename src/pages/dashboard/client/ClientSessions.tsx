import React, { useState } from 'react';
import Button from '../../../components/UI/Button';
import { Calendar, Clock, ChevronLeft, ChevronRight, User, Video, MapPin } from 'lucide-react';
const ClientSessions: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  // Mock data for sessions
  const sessions = [{
    id: 1,
    title: 'جلسه تمرینی',
    coach: 'علی محمدی',
    date: new Date(2023, 7, 15),
    time: '18:00 - 19:30',
    type: 'in-person',
    location: 'باشگاه فیتنس پلاس، ونک',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: 2,
    title: 'مشاوره تغذیه',
    coach: 'سارا احمدی',
    date: new Date(2023, 7, 17),
    time: '16:30 - 17:30',
    type: 'online',
    location: 'تماس ویدیویی',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: 3,
    title: 'جلسه تمرینی',
    coach: 'علی محمدی',
    date: new Date(2023, 7, 22),
    time: '18:00 - 19:30',
    type: 'in-person',
    location: 'باشگاه فیتنس پلاس، ونک',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }];
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };
  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    const dayNames = ['یک', 'دو', 'سه', 'چهار', 'پنج', 'جمعه', 'شنبه'];
    const monthNames = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    const days = [];
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="p-2"></div>);
    }
    // Add cells for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday = date.toDateString() === new Date().toDateString();
      const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
      const hasSession = sessions.some(session => session.date.getDate() === day && session.date.getMonth() === month && session.date.getFullYear() === year);
      days.push(<div key={day} className={`p-2 text-center cursor-pointer rounded-md transition-colors ${isToday ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300' : isSelected ? 'bg-primary-500 text-white' : hasSession ? 'bg-secondary-100 dark:bg-secondary-800 text-secondary-900 dark:text-white' : 'hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-700 dark:text-secondary-300'}`} onClick={() => setSelectedDate(date)}>
          <span className="text-sm">{day}</span>
          {hasSession && <div className="mt-1 h-1 w-1 bg-primary-500 rounded-full mx-auto"></div>}
        </div>);
    }
    return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))} className="p-1 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-700">
            <ChevronRight className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
          </button>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
            {monthNames[month]} {year}
          </h3>
          <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))} className="p-1 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-700">
            <ChevronLeft className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map(day => <div key={day} className="p-2 text-center text-sm font-medium text-secondary-600 dark:text-secondary-400">
              {day}
            </div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">{days}</div>
      </div>;
  };
  // Filter sessions for the selected date
  const filteredSessions = selectedDate ? sessions.filter(session => session.date.getDate() === selectedDate.getDate() && session.date.getMonth() === selectedDate.getMonth() && session.date.getFullYear() === selectedDate.getFullYear()) : sessions;
  return <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        {renderCalendar()}
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6 mt-6">
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
            جلسات آینده
          </h3>
          <div className="space-y-4">
            {sessions.map(session => <div key={session.id} className="flex items-start p-3 border border-secondary-200 dark:border-secondary-700 rounded-lg">
                <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                  <Calendar className="h-5 w-5" />
                </div>
                <div className="mr-3">
                  <h4 className="font-medium text-secondary-900 dark:text-white">
                    {session.title}
                  </h4>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">
                    {session.date.toLocaleDateString('fa-IR')} • {session.time}
                  </p>
                </div>
              </div>)}
          </div>
          <div className="mt-4">
            <Button variant="outline" fullWidth>
              درخواست جلسه جدید
            </Button>
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-6">
            {selectedDate ? `جلسات ${selectedDate.toLocaleDateString('fa-IR')}` : 'همه جلسات'}
          </h3>
          {filteredSessions.length > 0 ? <div className="space-y-6">
              {filteredSessions.map(session => <div key={session.id} className="border border-secondary-200 dark:border-secondary-700 rounded-lg overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/4">
                      <img src={session.image} alt={session.coach} className="h-32 md:h-full w-full object-cover" />
                    </div>
                    <div className="p-6 md:w-3/4">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xl font-semibold text-secondary-900 dark:text-white">
                          {session.title}
                        </h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${session.type === 'online' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'}`}>
                          {session.type === 'online' ? 'آنلاین' : 'حضوری'}
                        </span>
                      </div>
                      <div className="flex items-center mt-2 mb-4">
                        <User className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                        <p className="text-secondary-600 dark:text-secondary-400">
                          مربی: {session.coach}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center">
                          <Calendar className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                          <div>
                            <p className="text-sm text-secondary-700 dark:text-secondary-300">
                              تاریخ:
                            </p>
                            <p className="text-sm font-medium text-secondary-900 dark:text-white">
                              {session.date.toLocaleDateString('fa-IR')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                          <div>
                            <p className="text-sm text-secondary-700 dark:text-secondary-300">
                              زمان:
                            </p>
                            <p className="text-sm font-medium text-secondary-900 dark:text-white">
                              {session.time}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center mb-6">
                        {session.type === 'online' ? <Video className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" /> : <MapPin className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />}
                        <p className="text-secondary-600 dark:text-secondary-400">
                          {session.location}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {session.type === 'online' ? <Button variant="primary">ورود به جلسه آنلاین</Button> : <Button variant="primary">مشاهده آدرس</Button>}
                        <Button variant="outline">لغو جلسه</Button>
                        <Button variant="outline">تغییر زمان</Button>
                      </div>
                    </div>
                  </div>
                </div>)}
            </div> : <div className="text-center py-12">
              <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
                <Calendar className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
              </div>
              <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
                هیچ جلسه‌ای یافت نشد
              </h3>
              <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
                {selectedDate ? `هیچ جلسه‌ای برای تاریخ ${selectedDate.toLocaleDateString('fa-IR')} تنظیم نشده است.` : 'هیچ جلسه‌ای در تقویم شما وجود ندارد.'}
              </p>
              <Button variant="primary">درخواست جلسه جدید</Button>
            </div>}
        </div>
      </div>
    </div>;
};
export default ClientSessions;