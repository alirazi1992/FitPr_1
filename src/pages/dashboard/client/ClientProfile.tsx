import React, { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import Button from '../../../components/UI/Button';
import { User, Mail, Phone, Calendar, MapPin, Camera, Save, X } from 'lucide-react';
const ClientProfile: React.FC = () => {
  const {
    user
  } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '09123456789',
    birthdate: '1370/01/01',
    address: 'تهران، خیابان ولیعصر',
    bio: 'علاقه‌مند به ورزش و سبک زندگی سالم',
    height: '175',
    weight: '78',
    gender: 'male',
    goals: ['weight-loss', 'muscle-gain'],
    experience: 'intermediate'
  });
  const [isEditing, setIsEditing] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      checked
    } = e.target;
    setFormData(prev => {
      if (checked) {
        return {
          ...prev,
          goals: [...prev.goals, name]
        };
      } else {
        return {
          ...prev,
          goals: prev.goals.filter(goal => goal !== name)
        };
      }
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would update the user profile via an API
    setIsEditing(false);
  };
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm overflow-hidden">
      {/* Profile Header */}
      <div className="bg-primary-600 dark:bg-primary-900 h-32 relative">
        <div className="absolute -bottom-12 right-8">
          <div className="relative">
            <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-white dark:border-secondary-800 bg-white dark:bg-secondary-800">
              {user?.avatar ? <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" /> : <div className="h-full w-full flex items-center justify-center bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-300 text-2xl font-bold">
                  {user?.name?.charAt(0)}
                </div>}
            </div>
            {isEditing && <button className="absolute bottom-0 right-0 bg-primary-600 dark:bg-primary-500 text-white p-1.5 rounded-full">
                <Camera className="h-4 w-4" />
              </button>}
          </div>
        </div>
      </div>
      <div className="pt-16 px-8 pb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
              {user?.name}
            </h1>
            <p className="text-secondary-600 dark:text-secondary-400">کاربر</p>
          </div>
          {!isEditing ? <Button variant="primary" onClick={() => setIsEditing(true)}>
              ویرایش پروفایل
            </Button> : <div className="flex space-x-2 space-x-reverse">
              <Button variant="primary" onClick={handleSubmit}>
                <Save className="ml-2 h-4 w-4" />
                ذخیره تغییرات
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X className="ml-2 h-4 w-4" />
                انصراف
              </Button>
            </div>}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {/* Personal Information */}
            <div className="md:col-span-2 mb-2">
              <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
                اطلاعات شخصی
              </h2>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                نام و نام خانوادگی
              </label>
              {isEditing ? <div className="relative">
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="block w-full pr-10 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" />
                </div> : <div className="flex items-center">
                  <User className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                  <span className="text-secondary-900 dark:text-white">
                    {formData.name}
                  </span>
                </div>}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                ایمیل
              </label>
              {isEditing ? <div className="relative">
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="block w-full pr-10 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" />
                </div> : <div className="flex items-center">
                  <Mail className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                  <span className="text-secondary-900 dark:text-white">
                    {formData.email}
                  </span>
                </div>}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                شماره تماس
              </label>
              {isEditing ? <div className="relative">
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="block w-full pr-10 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" />
                </div> : <div className="flex items-center">
                  <Phone className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                  <span className="text-secondary-900 dark:text-white">
                    {formData.phone}
                  </span>
                </div>}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                تاریخ تولد
              </label>
              {isEditing ? <div className="relative">
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <input type="text" name="birthdate" value={formData.birthdate} onChange={handleChange} className="block w-full pr-10 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" placeholder="1370/01/01" />
                </div> : <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2" />
                  <span className="text-secondary-900 dark:text-white">
                    {formData.birthdate}
                  </span>
                </div>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                آدرس
              </label>
              {isEditing ? <div className="relative">
                  <div className="absolute right-3 top-3 text-secondary-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <textarea name="address" value={formData.address} onChange={handleChange} rows={2} className="block w-full pr-10 py-2 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" />
                </div> : <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-secondary-500 dark:text-secondary-400 ml-2 mt-0.5" />
                  <span className="text-secondary-900 dark:text-white">
                    {formData.address}
                  </span>
                </div>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                درباره من
              </label>
              {isEditing ? <textarea name="bio" value={formData.bio} onChange={handleChange} rows={3} className="block w-full py-2 px-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" /> : <p className="text-secondary-900 dark:text-white">
                  {formData.bio}
                </p>}
            </div>
            {/* Fitness Information */}
            <div className="md:col-span-2 mt-4 mb-2">
              <h2 className="text-lg font-semibold text-secondary-900 dark:text-white border-t border-secondary-200 dark:border-secondary-700 pt-4">
                اطلاعات تناسب اندام
              </h2>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                قد (سانتی‌متر)
              </label>
              {isEditing ? <input type="number" name="height" value={formData.height} onChange={handleChange} className="block w-full py-2 px-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" /> : <span className="text-secondary-900 dark:text-white">
                  {formData.height} سانتی‌متر
                </span>}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                وزن (کیلوگرم)
              </label>
              {isEditing ? <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="block w-full py-2 px-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white" /> : <span className="text-secondary-900 dark:text-white">
                  {formData.weight} کیلوگرم
                </span>}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                جنسیت
              </label>
              {isEditing ? <select name="gender" value={formData.gender} onChange={handleChange} className="block w-full py-2 px-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white">
                  <option value="male">مرد</option>
                  <option value="female">زن</option>
                  <option value="other">سایر</option>
                </select> : <span className="text-secondary-900 dark:text-white">
                  {formData.gender === 'male' ? 'مرد' : formData.gender === 'female' ? 'زن' : 'سایر'}
                </span>}
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                سطح تجربه
              </label>
              {isEditing ? <select name="experience" value={formData.experience} onChange={handleChange} className="block w-full py-2 px-3 border border-secondary-300 dark:border-secondary-700 rounded-lg bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white">
                  <option value="beginner">مبتدی</option>
                  <option value="intermediate">متوسط</option>
                  <option value="advanced">پیشرفته</option>
                </select> : <span className="text-secondary-900 dark:text-white">
                  {formData.experience === 'beginner' ? 'مبتدی' : formData.experience === 'intermediate' ? 'متوسط' : 'پیشرفته'}
                </span>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                اهداف تناسب اندام
              </label>
              {isEditing ? <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center">
                    <input type="checkbox" id="weight-loss" name="weight-loss" checked={formData.goals.includes('weight-loss')} onChange={handleCheckboxChange} className="ml-2" />
                    <label htmlFor="weight-loss" className="text-secondary-900 dark:text-white">
                      کاهش وزن
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="muscle-gain" name="muscle-gain" checked={formData.goals.includes('muscle-gain')} onChange={handleCheckboxChange} className="ml-2" />
                    <label htmlFor="muscle-gain" className="text-secondary-900 dark:text-white">
                      افزایش حجم عضلات
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="fitness" name="fitness" checked={formData.goals.includes('fitness')} onChange={handleCheckboxChange} className="ml-2" />
                    <label htmlFor="fitness" className="text-secondary-900 dark:text-white">
                      تناسب اندام
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" id="strength" name="strength" checked={formData.goals.includes('strength')} onChange={handleCheckboxChange} className="ml-2" />
                    <label htmlFor="strength" className="text-secondary-900 dark:text-white">
                      افزایش قدرت
                    </label>
                  </div>
                </div> : <div className="flex flex-wrap gap-2">
                  {formData.goals.includes('weight-loss') && <span className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded text-sm">
                      کاهش وزن
                    </span>}
                  {formData.goals.includes('muscle-gain') && <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded text-sm">
                      افزایش حجم عضلات
                    </span>}
                  {formData.goals.includes('fitness') && <span className="bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 px-2 py-1 rounded text-sm">
                      تناسب اندام
                    </span>}
                  {formData.goals.includes('strength') && <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 px-2 py-1 rounded text-sm">
                      افزایش قدرت
                    </span>}
                </div>}
            </div>
          </div>
        </form>
      </div>
    </div>;
};
export default ClientProfile;