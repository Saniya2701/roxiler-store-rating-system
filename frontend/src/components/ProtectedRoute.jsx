import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../utils/hooks';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">
          Loading...
        </div>
      </div>
    );
  }

  /*
   * User is not logged in.
   */
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  /*
   * User is logged in but doesn't have permission.
   */
  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    if (user.role === 'admin') {
      return (
        <Navigate
          to="/admin/dashboard"
          replace
        />
      );
    }

    if (user.role === 'store_owner') {
      return (
        <Navigate
          to="/owner/dashboard"
          replace
        />
      );
    }

    return (
      <Navigate
        to="/stores"
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;