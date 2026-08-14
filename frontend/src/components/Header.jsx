import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/hooks';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/login');
  };

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  if (!user) {
    return null;
  }

  const roleLabel =
    user.role === 'admin'
      ? 'Admin'
      : user.role === 'store_owner'
      ? 'Store Owner'
      : 'User';

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">
        
        {/* Main Header */}
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link
            to="/"
            onClick={handleNavigation}
            className="text-xl sm:text-2xl font-bold whitespace-nowrap"
          >
            Store Rating
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {user.role === 'admin' && (
              <>
                <Link
                  to="/admin/dashboard"
                  className="hover:text-blue-200 transition"
                >
                  Dashboard
                </Link>

                <Link
                  to="/admin/users"
                  className="hover:text-blue-200 transition"
                >
                  Users
                </Link>

                <Link
                  to="/admin/stores"
                  className="hover:text-blue-200 transition"
                >
                  Stores
                </Link>
              </>
            )}

            {user.role === 'user' && (
              <Link
                to="/stores"
                className="hover:text-blue-200 transition"
              >
                Stores
              </Link>
            )}

            {user.role === 'store_owner' && (
              <Link
                to="/owner/dashboard"
                className="hover:text-blue-200 transition"
              >
                Dashboard
              </Link>
            )}

            <Link
              to="/change-password"
              className="hover:text-blue-200 transition"
            >
              Change Password
            </Link>
          </nav>

          {/* Desktop User Info */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-sm whitespace-nowrap">
              {user.name}
              <span className="ml-2 px-2 py-1 bg-blue-700 rounded text-xs">
                {roleLabel}
              </span>
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded hover:bg-blue-700 transition focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              /* X icon */
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {menuOpen && (
          <div className="md:hidden mt-3 border-t border-blue-400 pt-3 pb-2">
            
            {/* User Information */}
            <div className="px-3 py-3 mb-2 bg-blue-700 rounded-lg">
              <p className="text-sm font-medium">
                {user.name}
              </p>

              <span className="inline-block mt-1 px-2 py-1 bg-blue-800 rounded text-xs">
                {roleLabel}
              </span>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col space-y-1">
              
              {user.role === 'admin' && (
                <>
                  <Link
                    to="/admin/dashboard"
                    onClick={handleNavigation}
                    className="px-3 py-3 rounded hover:bg-blue-700 transition"
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/admin/users"
                    onClick={handleNavigation}
                    className="px-3 py-3 rounded hover:bg-blue-700 transition"
                  >
                    Users
                  </Link>

                  <Link
                    to="/admin/stores"
                    onClick={handleNavigation}
                    className="px-3 py-3 rounded hover:bg-blue-700 transition"
                  >
                    Stores
                  </Link>
                </>
              )}

              {user.role === 'user' && (
                <Link
                  to="/stores"
                  onClick={handleNavigation}
                  className="px-3 py-3 rounded hover:bg-blue-700 transition"
                >
                  Stores
                </Link>
              )}

              {user.role === 'store_owner' && (
                <Link
                  to="/owner/dashboard"
                  onClick={handleNavigation}
                  className="px-3 py-3 rounded hover:bg-blue-700 transition"
                >
                  Dashboard
                </Link>
              )}

              <Link
                to="/change-password"
                onClick={handleNavigation}
                className="px-3 py-3 rounded hover:bg-blue-700 transition"
              >
                Change Password
              </Link>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-3 mt-2 bg-red-600 hover:bg-red-700 rounded transition"
              >
                Logout
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;