import React from 'react';
import Button from '../../../components/UI/Button';
import { Eye } from 'lucide-react';
const AdminOrders: React.FC = () => {
  const orders = [{
    id: '#12345',
    product: 'پروتئین وی ۱۰۰٪',
    customer: 'علی محمدی',
    date: '۱۲ مرداد ۱۴۰۲',
    amount: '۹۸۰,۰۰۰ تومان',
    status: 'completed'
  }, {
    id: '#12344',
    product: 'برنامه تناسب اندام',
    customer: 'سارا احمدی',
    date: '۱۰ مرداد ۱۴۰۲',
    amount: '۲,۹۰۰,۰۰۰ تومان',
    status: 'processing'
  }];
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-6">
        مدیریت سفارشات
      </h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
          <thead>
            <tr>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                شماره سفارش
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                محصول
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                مشتری
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                تاریخ
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                مبلغ
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                وضعیت
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-secondary-200 dark:divide-secondary-700">
            {orders.map(order => <tr key={order.id}>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white">
                  {order.id}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  {order.product}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  {order.customer}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                  {order.date}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  {order.amount}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 rounded-full text-xs ${order.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                    {order.status === 'completed' ? 'تکمیل شده' : 'در حال پردازش'}
                  </span>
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
export default AdminOrders;