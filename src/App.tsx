import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import GymDiscoveryPage from './pages/GymDiscoveryPage';
import GymDetailPage from './pages/GymDetailPage';
import GymSubmissionPage from './pages/GymSubmissionPage';
import GymLandingPage from './pages/GymLandingPage';
import CoachCatalogPage from './pages/CoachCatalogPage';
import CoachDetailPage from './pages/coach/CoachDetailPage';
import CoachLandingPage from './pages/coach/CoachLandingPage';
import PackagesPage from './pages/PackagesPage';
import ProgramsPage from './pages/ProgramsPage';
import SupplementsPage from './pages/SupplementsPage';
import FaqPage from './pages/static/FaqPage';
import ContactPage from './pages/static/ContactPage';
import PrivacyPage from './pages/static/PrivacyPage';
import TermsPage from './pages/static/TermsPage';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
// Client Dashboard
import ClientDashboardLayout from './pages/dashboard/client/ClientDashboardLayout';
import ClientOverview from './pages/dashboard/client/ClientOverview';
import ClientPrograms from './pages/dashboard/client/ClientPrograms';
import ClientSessions from './pages/dashboard/client/ClientSessions';
import ClientMessages from './pages/dashboard/client/ClientMessages';
import ClientOrders from './pages/dashboard/client/ClientOrders';
import ClientHealth from './pages/dashboard/client/ClientHealth';
import ClientProfile from './pages/dashboard/client/ClientProfile';
import ClientSettings from './pages/dashboard/client/ClientSettings';
// Coach Dashboard
import CoachDashboardLayout from './pages/dashboard/coach/CoachDashboardLayout';
import CoachOverview from './pages/dashboard/coach/CoachOverview';
import CoachClients from './pages/dashboard/coach/CoachClients';
import CoachPrograms from './pages/dashboard/coach/CoachPrograms';
import CoachCalendar from './pages/dashboard/coach/CoachCalendar';
import CoachMessages from './pages/dashboard/coach/CoachMessages';
import CoachEarnings from './pages/dashboard/coach/CoachEarnings';
import CoachProfile from './pages/dashboard/coach/CoachProfile';
import CoachSettings from './pages/dashboard/coach/CoachSettings';
// Admin Dashboard
import AdminDashboardLayout from './pages/dashboard/admin/AdminDashboardLayout';
import AdminOverview from './pages/dashboard/admin/AdminOverview';
import AdminUsers from './pages/dashboard/admin/AdminUsers';
import AdminCoaches from './pages/dashboard/admin/AdminCoaches';
import AdminOrders from './pages/dashboard/admin/AdminOrders';
import AdminReports from './pages/dashboard/admin/AdminReports';
import AdminContent from './pages/dashboard/admin/AdminContent';
import AdminSettings from './pages/dashboard/admin/AdminSettings';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import DashboardLayout from './components/dashboard/DashboardLayout';
export function App() {
  return <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Public routes with main layout */}
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/gyms" element={<GymDiscoveryPage />} />
                <Route path="/gyms/submit" element={<GymSubmissionPage />} />
                <Route path="/gyms/landing/:slug" element={<GymLandingPage />} />
                <Route path="/gyms/:id" element={<GymDetailPage />} />
                <Route path="/coaches" element={<CoachCatalogPage />} />
                <Route path="/coaches/:id" element={<CoachDetailPage />} />
                <Route path="/coaches/landing/:slug" element={<CoachLandingPage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/programs" element={<ProgramsPage />} />
                <Route path="/supplements" element={<SupplementsPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
              </Route>
              {/* Protected dashboard routes */}
              <Route element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>
                  {/* Client Dashboard */}
                  <Route path="/dashboard/client" element={<ClientDashboardLayout />}>
                    <Route index element={<ClientOverview />} />
                    <Route path="programs" element={<ClientPrograms />} />
                    <Route path="sessions" element={<ClientSessions />} />
                    <Route path="messages" element={<ClientMessages />} />
                    <Route path="orders" element={<ClientOrders />} />
                    <Route path="health" element={<ClientHealth />} />
                    <Route path="profile" element={<ClientProfile />} />
                    <Route path="settings" element={<ClientSettings />} />
                  </Route>
                  {/* Coach Dashboard */}
                  <Route path="/dashboard/coach" element={<CoachDashboardLayout />}>
                    <Route index element={<CoachOverview />} />
                    <Route path="clients" element={<CoachClients />} />
                    <Route path="programs" element={<CoachPrograms />} />
                    <Route path="calendar" element={<CoachCalendar />} />
                    <Route path="messages" element={<CoachMessages />} />
                    <Route path="earnings" element={<CoachEarnings />} />
                    <Route path="profile" element={<CoachProfile />} />
                    <Route path="settings" element={<CoachSettings />} />
                  </Route>
                  {/* Admin Dashboard */}
                  <Route path="/dashboard/admin" element={<AdminDashboardLayout />}>
                    <Route index element={<AdminOverview />} />
                    <Route path="users" element={<AdminUsers />} />
                    <Route path="coaches" element={<AdminCoaches />} />
                    <Route path="orders" element={<AdminOrders />} />
                    <Route path="reports" element={<AdminReports />} />
                    <Route path="content" element={<AdminContent />} />
                    <Route path="settings" element={<AdminSettings />} />
                  </Route>
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>;
}
