import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DonorListPage from './pages/DonorListPage.jsx';
import DonorFormPage from './pages/DonorFormPage.jsx';
import DonorDetailPage from './pages/DonorDetailPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './hooks/useAuth.js';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/donors" replace />} />
          <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/donors" element={<DonorListPage />} />
            <Route path="/donors/new" element={<DonorFormPage />} />
            <Route path="/donors/:id" element={<DonorDetailPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Route>
          <Route path="*" element={<h3>Not Found</h3>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DonorListPage from './pages/DonorListPage.jsx';
import DonorFormPage from './pages/DonorFormPage.jsx';
import DonorDetailPage from './pages/DonorDetailPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './hooks/useAuth.js';

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/donors" replace />} />
          <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/donors" element={<DonorListPage />} />
            <Route path="/donors/new" element={<DonorFormPage />} />
            <Route path="/donors/:id" element={<DonorDetailPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Route>
          <Route path="*" element={<h3>Not Found</h3>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}