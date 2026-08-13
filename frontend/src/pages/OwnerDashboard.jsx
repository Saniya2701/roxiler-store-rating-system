import React, { useState, useEffect } from 'react';
import { ownerAPI } from '../services/api';

const OwnerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const dashboardResponse = await ownerAPI.getDashboard();
      setDashboard(dashboardResponse.data.store);

      const ratingsResponse = await ownerAPI.getRatings();
      setRatings(ratingsResponse.data.ratings);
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

  if (!dashboard) {
    return (
      <div className="card text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Store Found</h2>
        <p className="text-gray-600">You don't have an associated store yet. Please contact the admin.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{dashboard.name}</h1>
        <p className="text-gray-600 mt-2">Your store dashboard</p>
      </div>

      {error && <div className="error-box mb-6">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-white border-l-4 border-yellow-600">
          <p className="text-gray-600 text-sm font-medium mb-2">Average Rating</p>
          <p className="text-4xl font-bold text-yellow-600">{dashboard.average_rating}</p>
          <p className="text-gray-500 text-xs mt-2">out of 5</p>
        </div>

        <div className="card bg-white border-l-4 border-blue-600">
          <p className="text-gray-600 text-sm font-medium mb-2">Total Ratings</p>
          <p className="text-4xl font-bold text-blue-600">{dashboard.total_ratings}</p>
          <p className="text-gray-500 text-xs mt-2">reviews submitted</p>
        </div>

        <div className="card bg-white border-l-4 border-green-600">
          <p className="text-gray-600 text-sm font-medium mb-2">Store Address</p>
          <p className="text-gray-900 font-medium text-sm">{dashboard.address || 'Not provided'}</p>
        </div>
      </div>

      <div className="card">
        <div className="border-b border-gray-200 mb-6">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              Store Overview
            </button>
            <button
              onClick={() => setActiveTab('ratings')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'ratings'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              Ratings ({ratings.length})
            </button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Store Name</label>
              <p className="mt-1 text-gray-900 font-medium">{dashboard.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Store Email</label>
              <p className="mt-1 text-gray-600">{dashboard.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Store Address</label>
              <p className="mt-1 text-gray-600">{dashboard.address || 'Not provided'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Average Rating</label>
              <p className="mt-1 text-gray-900 font-medium">{dashboard.average_rating} / 5</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Total Ratings</label>
              <p className="mt-1 text-gray-900 font-medium">{dashboard.total_ratings}</p>
            </div>
          </div>
        )}

        {activeTab === 'ratings' && (
          <div className="table-container">
            {ratings.length === 0 ? (
              <div className="empty-state">
                <h3>No ratings yet</h3>
                <p>Users will start rating your store soon</p>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>User Name</th>
                    <th>User Email</th>
                    <th>Rating</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {ratings.map(rating => (
                    <tr key={rating.id}>
                      <td className="font-medium">{rating.user_name}</td>
                      <td className="text-gray-600">{rating.user_email}</td>
                      <td>
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded font-semibold text-sm">
                          {rating.rating} / 5
                        </span>
                      </td>
                      <td className="text-sm text-gray-600">
                        {new Date(rating.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
