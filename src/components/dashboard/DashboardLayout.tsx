import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';
const DashboardLayout: React.FC = () => {
  const {
    user
  } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  if (!user) {
    return <Navigate to="/login" />;
  }
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return <div className="min-h-screen bg-secondary-100 dark:bg-secondary-900 flex">
      {/* Sidebar for larger screens */}
      <div className={`fixed inset-y-0 right-0 z-50 w-64 bg-white dark:bg-secondary-800 shadow-md transform transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && <div className="fixed inset-0 bg-secondary-900/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)}></div>}
      {/* Main content */}
      <div className="flex-1 md:mr-64">
        {/* Mobile header with menu button */}
        <div className="md:hidden bg-white dark:bg-secondary-800 p-4 shadow-sm flex justify-between items-center">
          <h1 className="text-xl font-bold text-secondary-900 dark:text-white">
            داشبورد
          </h1>
          <button onClick={toggleSidebar} className="p-2 rounded-md text-secondary-500 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-700">
            <Menu className="h-6 w-6" />
          </button>
        </div>
        {/* Dashboard content */}
        <div className="p-4 md:p-6">
          <Outlet />
        </div>
      </div>
    </div>;
};
export default DashboardLayout;