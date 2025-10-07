import React, { useState } from 'react';
import Button from '../../../components/UI/Button';
import { Search, Filter, Eye, Download, ShoppingBag } from 'lucide-react';
const ClientOrders: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  // Mock data for orders
  const orders = [{
    id: '#12345',
    product: 'پروتئین وی ۱۰۰٪',
    type: 'supplement',
    date: '۱۲ مرداد ۱۴۰۲',
    amount: '۹۸۰,۰۰۰ تومان',
    status: 'delivered',
    image: 'https://images.unsplash.com/photo-1579722861954-cfd6d3f15dde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: '#12344',
    product: 'برنامه تناسب اندام',
    type: 'program',
    date: '۵ مرداد ۱۴۰۲',
    amount: '۲,۹۰۰,۰۰۰ تومان',
    status: 'active',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: '#12343',
    product: 'کراتین مونوهیدرات',
    type: 'supplement',
    date: '۲۸ تیر ۱۴۰۲',
    amount: '۴۵۰,۰۰۰ تومان',
    status: 'processing',
    image: 'https://images.unsplash.com/photo-1579722639315-4d97b5f68189?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: '#12342',
    product: 'مولتی ویتامین ورزشی',
    type: 'supplement',
    date: '۲۰ تیر ۱۴۰۲',
    amount: '۳۲۰,۰۰۰ تومان',
    status: 'delivered',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: '#12341',
    product: 'برنامه کاهش وزن',
    type: 'program',
    date: '۱۵ تیر ۱۴۰۲',
    amount: '۱,۸۰۰,۰۰۰ تومان',
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }, {
    id: '#12340',
    product: 'BCAA پودری',
    type: 'supplement',
    date: '۸ تیر ۱۴۰۲',
    amount: '۵۲۰,۰۰۰ تومان',
    status: 'delivered',
    image: 'https://images.unsplash.com/photo-1606852837335-046eed58c3cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }];
  const filteredOrders = orders.filter(order => {
    const matchesFilter = activeFilter === 'all' || activeFilter === 'active' && (order.status === 'active' || order.status === 'processing') || activeFilter === 'completed' && (order.status === 'delivered' || order.status === 'completed') || activeFilter === 'supplements' && order.type === 'supplement' || activeFilter === 'programs' && order.type === 'program';
    const matchesSearch = order.product.toLowerCase().includes(searchQuery.toLowerCase()) || order.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            تحویل شده
          </span>;
      case 'processing':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
            در حال پردازش
          </span>;
      case 'active':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
            در حال اجرا
          </span>;
      case 'completed':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
            تکمیل شده
          </span>;
      default:
        return null;
    }
  };
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="relative flex-1">
          <input type="text" placeholder="جستجوی سفارش..." className="w-full py-2 px-4 pl-10 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-5 w-5" />
        </div>
        <div className="flex space-x-2 space-x-reverse">
          <Button variant={activeFilter === 'all' ? 'primary' : 'outline'} onClick={() => setActiveFilter('all')} size="sm">
            همه
          </Button>
          <Button variant={activeFilter === 'active' ? 'primary' : 'outline'} onClick={() => setActiveFilter('active')} size="sm">
            فعال
          </Button>
          <Button variant={activeFilter === 'completed' ? 'primary' : 'outline'} onClick={() => setActiveFilter('completed')} size="sm">
            تکمیل شده
          </Button>
          <Button variant={activeFilter === 'supplements' ? 'primary' : 'outline'} onClick={() => setActiveFilter('supplements')} size="sm">
            مکمل‌ها
          </Button>
          <Button variant={activeFilter === 'programs' ? 'primary' : 'outline'} onClick={() => setActiveFilter('programs')} size="sm">
            برنامه‌ها
          </Button>
        </div>
      </div>
      {filteredOrders.length > 0 ? <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
            <thead>
              <tr>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  سفارش
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  محصول
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  تاریخ
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  مبلغ
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  وضعیت
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {filteredOrders.map(order => <tr key={order.id}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white">
                    {order.id}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-md overflow-hidden">
                        <img src={order.image} alt={order.product} className="h-full w-full object-cover" />
                      </div>
                      <div className="mr-3">
                        <div className="text-sm font-medium text-secondary-900 dark:text-white">
                          {order.product}
                        </div>
                        <div className="text-xs text-secondary-500 dark:text-secondary-400">
                          {order.type === 'supplement' ? 'مکمل' : 'برنامه'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                    {order.date}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {order.amount}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    <div className="flex space-x-2 space-x-reverse">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4 ml-1" />
                        جزئیات
                      </Button>
                      {(order.status === 'delivered' || order.status === 'active' || order.status === 'completed') && <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 ml-1" />
                          دانلود
                        </Button>}
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div> : <div className="text-center py-12">
          <div className="mx-auto h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 flex items-center justify-center mb-4">
            <ShoppingBag className="h-8 w-8 text-secondary-500 dark:text-secondary-400" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            سفارشی یافت نشد
          </h3>
          <p className="text-secondary-600 dark:text-secondary-400 mb-6 max-w-md mx-auto">
            با معیارهای جستجوی فعلی هیچ سفارشی یافت نشد. لطفاً فیلترها را تغییر
            دهید یا سفارش جدیدی ثبت کنید.
          </p>
          <div className="flex justify-center space-x-2 space-x-reverse">
            <Button variant="primary" onClick={() => setActiveFilter('all')}>
              مشاهده همه سفارش‌ها
            </Button>
            <Button variant="outline" onClick={() => window.location.href = '/supplements'}>
              خرید مکمل
            </Button>
          </div>
        </div>}
    </div>;
};
export default ClientOrders;