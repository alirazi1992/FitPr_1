import React, { useState } from 'react';
import Button from '../../../components/UI/Button';
import { Search, Filter, Eye, Edit, Trash2, UserPlus, User, Mail, Phone } from 'lucide-react';
const AdminUsers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const users = [{
    id: 1,
    name: 'علی محمدی',
    email: 'ali@example.com',
    phone: '09123456789',
    role: 'client',
    status: 'active',
    joinDate: '۱۲ مرداد ۱۴۰۲'
  }, {
    id: 2,
    name: 'سارا احمدی',
    email: 'sara@example.com',
    phone: '09123456788',
    role: 'coach',
    status: 'active',
    joinDate: '۱۰ مرداد ۱۴۰۲'
  }, {
    id: 3,
    name: 'محمد رضایی',
    email: 'mohammad@example.com',
    phone: '09123456787',
    role: 'client',
    status: 'pending',
    joinDate: '۸ مرداد ۱۴۰۲'
  }, {
    id: 4,
    name: 'نیلوفر کریمی',
    email: 'niloofar@example.com',
    phone: '09123456786',
    role: 'client',
    status: 'active',
    joinDate: '۶ مرداد ۱۴۰۲'
  }];
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="relative flex-1">
          <input type="text" placeholder="جستجوی کاربر..." className="w-full py-2 px-4 pl-10 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-5 w-5" />
        </div>
        <div className="flex space-x-2 space-x-reverse">
          <Button variant={filterRole === 'all' ? 'primary' : 'outline'} onClick={() => setFilterRole('all')} size="sm">
            همه
          </Button>
          <Button variant={filterRole === 'client' ? 'primary' : 'outline'} onClick={() => setFilterRole('client')} size="sm">
            کاربران
          </Button>
          <Button variant={filterRole === 'coach' ? 'primary' : 'outline'} onClick={() => setFilterRole('coach')} size="sm">
            مربیان
          </Button>
          <Button variant="primary" size="sm">
            <UserPlus className="h-4 w-4 ml-1" />
            افزودن کاربر
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-secondary-200 dark:divide-secondary-700">
          <thead>
            <tr>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                کاربر
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                ایمیل
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                تلفن
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                نقش
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                تاریخ عضویت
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
            {filteredUsers.map(user => <tr key={user.id}>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-400">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="mr-3">
                      <div className="text-sm font-medium text-secondary-900 dark:text-white">
                        {user.name}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-secondary-900 dark:text-white">
                    <Mail className="h-4 w-4 ml-1 text-secondary-400" />
                    {user.email}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-secondary-900 dark:text-white">
                    <Phone className="h-4 w-4 ml-1 text-secondary-400" />
                    {user.phone}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                  <span className={`px-2 py-1 rounded-full text-xs ${user.role === 'coach' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                    {user.role === 'client' ? 'کاربر' : 'مربی'}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-secondary-500 dark:text-secondary-400">
                  {user.joinDate}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                    {user.status === 'active' ? 'فعال' : 'در انتظار'}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm">
                  <div className="flex space-x-2 space-x-reverse">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
};
export default AdminUsers;