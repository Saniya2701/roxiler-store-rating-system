import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/hooks';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            Store Rating
          </Link>

          <nav className="hidden md:flex space-x-6">
            {user.role === 'admin' && (
              <>
                <Link to="/admin/dashboard" className="hover:text-blue-200 transition">
                  Dashboard
                </Link>
                <Link to="/admin/users" className="hover:text-blue-200 transition">
                  Users
                </Link>
                <Link to="/admin/stores" className="hover:text-blue-200 transition">
                  Stores
                </Link>
              </>
            )}

            {user.role === 'user' && (
              <>
                <Link to="/stores" className="hover:text-blue-200 transition">
                  Stores
                </Link>
              </>
            )}

            {user.role === 'store_owner' && (
              <>
                <Link to="/owner/dashboard" className="hover:text-blue-200 transition">
                  Dashboard
                </Link>
              </>
            )}

            <Link to="/change-password" className="hover:text-blue-200 transition">
              Change Password
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <span className="text-sm">
              {user.name}
              <span className="ml-2 px-2 py-1 bg-blue-700 rounded text-xs">
                {user.role === 'admin' ? 'Admin' : user.role === 'store_owner' ? 'Store Owner' : 'User'}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
