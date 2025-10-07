import React, { useState } from 'react';
import Button from '../../../components/UI/Button';
import { Calendar, TrendingUp, TrendingDown, Activity, Plus, Scale, Ruler, BarChart2, Heart } from 'lucide-react';
const ClientHealth: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [timeRange, setTimeRange] = useState<string>('month');
  // Mock data for health metrics
  const healthData = {
    weight: {
      current: 78,
      target: 75,
      history: [{
        date: '۱ تیر',
        value: 82
      }, {
        date: '۸ تیر',
        value: 81
      }, {
        date: '۱۵ تیر',
        value: 80
      }, {
        date: '۲۲ تیر',
        value: 79
      }, {
        date: '۲۹ تیر',
        value: 78.5
      }, {
        date: '۵ مرداد',
        value: 78
      }]
    },
    bodyFat: {
      current: 18,
      target: 15,
      history: [{
        date: '۱ تیر',
        value: 21
      }, {
        date: '۸ تیر',
        value: 20
      }, {
        date: '۱۵ تیر',
        value: 19.5
      }, {
        date: '۲۲ تیر',
        value: 19
      }, {
        date: '۲۹ تیر',
        value: 18.5
      }, {
        date: '۵ مرداد',
        value: 18
      }]
    },
    activity: {
      daily: 85,
      weekly: 80,
      steps: 8500,
      calories: 2200,
      history: [{
        date: '۱ تیر',
        value: 70
      }, {
        date: '۸ تیر',
        value: 75
      }, {
        date: '۱۵ تیر',
        value: 80
      }, {
        date: '۲۲ تیر',
        value: 78
      }, {
        date: '۲۹ تیر',
        value: 82
      }, {
        date: '۵ مرداد',
        value: 85
      }]
    },
    measurements: {
      chest: 95,
      waist: 82,
      hips: 98,
      arms: 36,
      thighs: 58
    }
  };
  // Simplified chart component (in a real app, you'd use a proper chart library)
  const SimpleChart = ({
    data,
    color
  }: {
    data: {
      date: string;
      value: number;
    }[];
    color: string;
  }) => <div className="relative h-40">
      <div className="absolute inset-0 flex items-end justify-between">
        {data.map((point, index) => <div key={index} className="flex flex-col items-center" style={{
        width: `${100 / data.length}%`
      }}>
            <div className={`w-2 rounded-t-sm ${color}`} style={{
          height: `${point.value / Math.max(...data.map(d => d.value)) * 80}%`
        }}></div>
            <span className="text-xs mt-2 text-secondary-500 dark:text-secondary-400">
              {point.date}
            </span>
          </div>)}
      </div>
    </div>;
  return <div>
      {/* Health Tabs */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm mb-6">
        <div className="border-b border-secondary-200 dark:border-secondary-700">
          <div className="flex overflow-x-auto">
            <button onClick={() => setActiveTab('overview')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'overview' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
              نمای کلی
            </button>
            <button onClick={() => setActiveTab('weight')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'weight' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
              وزن و چربی
            </button>
            <button onClick={() => setActiveTab('activity')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'activity' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
              فعالیت روزانه
            </button>
            <button onClick={() => setActiveTab('measurements')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'measurements' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
              اندازه‌گیری‌ها
            </button>
            <button onClick={() => setActiveTab('nutrition')} className={`px-6 py-4 text-sm font-medium whitespace-nowrap ${activeTab === 'nutrition' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
              تغذیه
            </button>
          </div>
        </div>
      </div>
      {/* Overview Tab */}
      {activeTab === 'overview' && <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Weight Card */}
            <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                    وزن
                  </h3>
                  <div className="flex items-center mt-1">
                    <Scale className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-1" />
                    <span className="text-2xl font-semibold text-secondary-900 dark:text-white">
                      {healthData.weight.current}{' '}
                      <span className="text-sm text-secondary-500 dark:text-secondary-400">
                        کیلوگرم
                      </span>
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-green-600 dark:text-green-400">
                  <TrendingDown className="h-5 w-5 ml-1" />
                  <span>-4 kg</span>
                </div>
              </div>
              <div className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    پیشرفت تا هدف
                  </span>
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {Math.round((healthData.weight.current - 82) / (healthData.weight.target - 82) * 100)}
                    %
                  </span>
                </div>
                <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{
                width: `${Math.round((healthData.weight.current - 82) / (healthData.weight.target - 82) * 100)}%`
              }}></div>
                </div>
              </div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">
                هدف: {healthData.weight.target} کیلوگرم
              </div>
            </div>
            {/* Body Fat Card */}
            <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                    درصد چربی
                  </h3>
                  <div className="flex items-center mt-1">
                    <Activity className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-1" />
                    <span className="text-2xl font-semibold text-secondary-900 dark:text-white">
                      {healthData.bodyFat.current}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-green-600 dark:text-green-400">
                  <TrendingDown className="h-5 w-5 ml-1" />
                  <span>-3%</span>
                </div>
              </div>
              <div className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    پیشرفت تا هدف
                  </span>
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {Math.round((healthData.bodyFat.current - 21) / (healthData.bodyFat.target - 21) * 100)}
                    %
                  </span>
                </div>
                <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{
                width: `${Math.round((healthData.bodyFat.current - 21) / (healthData.bodyFat.target - 21) * 100)}%`
              }}></div>
                </div>
              </div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">
                هدف: {healthData.bodyFat.target}%
              </div>
            </div>
            {/* Activity Card */}
            <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                    فعالیت روزانه
                  </h3>
                  <div className="flex items-center mt-1">
                    <Heart className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-1" />
                    <span className="text-2xl font-semibold text-secondary-900 dark:text-white">
                      {healthData.activity.daily}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-green-600 dark:text-green-400">
                  <TrendingUp className="h-5 w-5 ml-1" />
                  <span>+15%</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    قدم‌ها
                  </span>
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {healthData.activity.steps.toLocaleString()} / 10,000
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    کالری مصرفی
                  </span>
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {healthData.activity.calories.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Weight Chart */}
            <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                  روند وزن
                </h3>
                <div className="flex space-x-2 space-x-reverse">
                  <Button variant={timeRange === 'week' ? 'primary' : 'outline'} onClick={() => setTimeRange('week')} size="sm">
                    هفته
                  </Button>
                  <Button variant={timeRange === 'month' ? 'primary' : 'outline'} onClick={() => setTimeRange('month')} size="sm">
                    ماه
                  </Button>
                  <Button variant={timeRange === 'year' ? 'primary' : 'outline'} onClick={() => setTimeRange('year')} size="sm">
                    سال
                  </Button>
                </div>
              </div>
              <SimpleChart data={healthData.weight.history} color="bg-green-500" />
            </div>
            {/* Activity Chart */}
            <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                  روند فعالیت
                </h3>
                <div className="flex space-x-2 space-x-reverse">
                  <Button variant={timeRange === 'week' ? 'primary' : 'outline'} onClick={() => setTimeRange('week')} size="sm">
                    هفته
                  </Button>
                  <Button variant={timeRange === 'month' ? 'primary' : 'outline'} onClick={() => setTimeRange('month')} size="sm">
                    ماه
                  </Button>
                  <Button variant={timeRange === 'year' ? 'primary' : 'outline'} onClick={() => setTimeRange('year')} size="sm">
                    سال
                  </Button>
                </div>
              </div>
              <SimpleChart data={healthData.activity.history} color="bg-purple-500" />
            </div>
          </div>
          {/* Add New Measurement */}
          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                ثبت اندازه‌گیری جدید
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  وزن (کیلوگرم)
                </label>
                <input type="number" className="w-full py-2 px-4 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" placeholder="مثال: 78" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  درصد چربی
                </label>
                <input type="number" className="w-full py-2 px-4 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" placeholder="مثال: 18" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  تاریخ
                </label>
                <input type="date" className="w-full py-2 px-4 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" />
              </div>
            </div>
            <div className="mt-4">
              <Button variant="primary">
                <Plus className="ml-2 h-4 w-4" />
                ثبت اندازه‌گیری
              </Button>
            </div>
          </div>
        </div>}
      {/* Other tabs would be implemented similarly */}
      {activeTab !== 'overview' && <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
          <div className="text-center py-12">
            <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
              <BarChart2 className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
            </div>
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
              {activeTab === 'weight' && 'اطلاعات وزن و چربی بدن'}
              {activeTab === 'activity' && 'اطلاعات فعالیت روزانه'}
              {activeTab === 'measurements' && 'اندازه‌گیری‌های بدن'}
              {activeTab === 'nutrition' && 'اطلاعات تغذیه'}
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
              در نسخه کامل برنامه، اطلاعات دقیق و جزئیات بیشتری در این بخش نمایش
              داده می‌شود.
            </p>
            <Button variant="primary">ثبت اطلاعات جدید</Button>
          </div>
        </div>}
    </div>;
};
export default ClientHealth;