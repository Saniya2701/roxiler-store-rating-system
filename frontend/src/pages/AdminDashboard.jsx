import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboard();
      setDashboard(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><p className="text-lg text-gray-600">Loading...</p></div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of the system</p>
      </div>

      {error && <div className="error-box mb-6">{error}</div>}

      {dashboard && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-white border-l-4 border-blue-600">
            <p className="text-gray-600 text-sm font-medium mb-2">Total Users</p>
            <p className="text-4xl font-bold text-gray-900">{dashboard.totalUsers}</p>
          </div>

          <div className="card bg-white border-l-4 border-green-600">
            <p className="text-gray-600 text-sm font-medium mb-2">Total Stores</p>
            <p className="text-4xl font-bold text-gray-900">{dashboard.totalStores}</p>
          </div>

          <div className="card bg-white border-l-4 border-purple-600">
            <p className="text-gray-600 text-sm font-medium mb-2">Total Ratings</p>
            <p className="text-4xl font-bold text-gray-900">{dashboard.totalRatings}</p>
          </div>
        </div>
      )}

      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-blue-900 mb-4">Quick Actions</h2>
        <p className="text-blue-800 mb-4">Manage users and stores using the navigation menu:</p>
        <ul className="list-disc list-inside space-y-2 text-blue-800">
          <li>View and search all users</li>
          <li>Add new users (admin or normal user)</li>
          <li>View and search all stores</li>
          <li>Add new stores</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;
