import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';

import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';
import ChangePassword from './pages/ChangePassword';

function App() {
  return (
    <Router>
      <AuthProvider>

        <Header />

        <main className="min-h-screen bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 py-8">

            <Routes>

              {/* Public Routes */}
              <Route
                path="/login"
                element={<Login />}
              />

              <Route
                path="/signup"
                element={<Signup />}
              />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/stores"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminStores />
                  </ProtectedRoute>
                }
              />

              {/* Normal User */}
              <Route
                path="/stores"
                element={
                  <ProtectedRoute allowedRoles={['user']}>
                    <UserStores />
                  </ProtectedRoute>
                }
              />

              {/* Store Owner */}
              <Route
                path="/owner/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['store_owner']}>
                    <OwnerDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Common Protected Route */}
              <Route
                path="/change-password"
                element={
                  <ProtectedRoute>
                    <ChangePassword />
                  </ProtectedRoute>
                }
              />

              {/* Root */}
              <Route
                path="/"
                element={<Navigate to="/login" replace />}
              />

              {/* Unknown Routes */}
              <Route
                path="*"
                element={<Navigate to="/login" replace />}
              />

            </Routes>

          </div>
        </main>

      </AuthProvider>
    </Router>
  );
}

export default App;