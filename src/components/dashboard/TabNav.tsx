import React from 'react';
import { Link, useLocation } from 'react-router-dom';
interface TabItem {
  name: string;
  path: string;
  icon?: React.ReactNode;
}
interface TabNavProps {
  tabs: TabItem[];
}
const TabNav: React.FC<TabNavProps> = ({
  tabs
}) => {
  const location = useLocation();
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  return <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm mb-6">
      <div className="border-b border-secondary-200 dark:border-secondary-700 overflow-x-auto">
        <div className="flex">
          {tabs.map((tab, index) => <Link key={index} to={tab.path} className={`px-6 py-4 text-sm font-medium whitespace-nowrap flex items-center ${isActive(tab.path) ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white'}`}>
              {tab.icon && <span className="ml-2">{tab.icon}</span>}
              {tab.name}
            </Link>)}
        </div>
      </div>
    </div>;
};
export default TabNav;