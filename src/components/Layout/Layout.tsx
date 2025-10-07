import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { useLanguage } from '../../contexts/LanguageContext';
import { Outlet } from 'react-router-dom';
interface LayoutProps {
  children?: React.ReactNode;
}
const Layout: React.FC<LayoutProps> = ({
  children
}) => {
  const {
    language
  } = useLanguage();
  return <div className={`min-h-screen flex flex-col ${language === 'fa' ? 'rtl' : 'ltr'}`}>
      <Header />
      <main className="flex-grow">{children || <Outlet />}</main>
      <Footer />
    </div>;
};
export default Layout;