import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../utils/hooks';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login, user, loading: authLoading } = useAuth();

  /*
   * If a user is already logged in,
   * don't show the login page again.
   */
  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    if (user.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    } else if (user.role === 'store_owner') {
      navigate('/owner/dashboard', { replace: true });
    } else {
      navigate('/stores', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login({
        email,
        password
      });

      const { token, user } = response.data;

      login(user, token);

      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (user.role === 'store_owner') {
        navigate('/owner/dashboard', { replace: true });
      } else {
        navigate('/stores', { replace: true });
      }

    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Login failed. Please check your email and password.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md card">

        {/* Header */}
        <div className="mb-8">

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            Store Rating System
          </h1>

          <p className="text-center text-gray-600">
            Sign in to your account
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="error-box mb-4">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >

          {/* Email */}
          <div>

            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
            />

          </div>

          {/* Password */}
          <div>

            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>

            <input
              type="password"
              id="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full btn-primary font-medium"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

        </form>

        {/* Signup + Demo Credentials */}
        <div className="mt-6 pt-6 border-t border-gray-200">

          <p className="text-center text-sm text-gray-600 mb-4">

            Don't have an account?{' '}

            <Link
              to="/signup"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Sign up
            </Link>

          </p>

          <div className="bg-gray-50 rounded-lg p-4 text-xs text-gray-600">

            <p className="font-semibold mb-3 text-gray-800">
              Demo Accounts
            </p>

            <p className="mb-2">
              <span className="font-medium">
                Admin:
              </span>{' '}
              saniya.mane@example.com / Saniya@Admin123
            </p>

            <p className="mb-2">
              <span className="font-medium">
                Store Owner:
              </span>{' '}
              rahul.patil@example.com / Rahul@Store123
            </p>

            <p>
              <span className="font-medium">
                Normal User:
              </span>{' '}
              aarav.sharma@example.com / Aarav@User123
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;