import React, { useState, useEffect } from 'react';
import { storeAPI } from '../services/api';
import RatingModal from '../components/RatingModal';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);

  useEffect(() => {
    fetchStores();
  }, [sortBy, sortOrder]);

  const fetchStores = async () => {
    try {
      setLoading(true);

      const response = await storeAPI.getAllStores({
        search: search || undefined,
        sortBy,
        sortOrder
      });

      setStores(response.data.stores);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to load stores'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const handleRatingClick = (store) => {
    setSelectedStore(store);
    setShowRatingModal(true);
  };

  const handleRatingSuccess = () => {
    setShowRatingModal(false);
    setSelectedStore(null);

    setSuccess('Rating submitted successfully!');

    setTimeout(() => {
      setSuccess('');
    }, 3000);

    fetchStores();
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-600">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Stores
        </h1>

        <p className="text-gray-600 mt-2">
          Browse and rate stores
        </p>
      </div>

      {error && (
        <div className="error-box mb-6">
          {error}
        </div>
      )}

      {success && (
        <div className="success-message mb-6">
          {success}
        </div>
      )}

      <div className="card mb-6">
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search by Name
              </label>

              <input
                type="text"
                className="input-field"
                placeholder="Store name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full btn-primary"
              >
                Search
              </button>
            </div>

          </div>
        </form>
      </div>

      <div className="card table-container">
        {stores.length === 0 ? (
          <div className="empty-state">
            <h3>No stores found</h3>

            <p>
              Try different search criteria
            </p>
          </div>
        ) : (
          <table className="table">

            <thead>
              <tr>

                <th
                  onClick={() => toggleSort('name')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Store Name{' '}
                  {sortBy === 'name' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th>
                  Address
                </th>

                <th
                  onClick={() => toggleSort('average_rating')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Rating{' '}
                  {sortBy === 'average_rating' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th>
                  Your Rating
                </th>

                <th>
                  Action
                </th>

              </tr>
            </thead>

            <tbody>
              {stores.map((store) => (
                <tr key={store.id}>

                  <td className="font-medium">
                    {store.name}
                  </td>

                  <td className="text-sm text-gray-600">
                    {store.address || '-'}
                  </td>

                  <td>
                    <div className="flex items-center">

                      <span className="font-semibold text-lg text-yellow-600">
                        {store.average_rating}
                      </span>

                      <span className="text-gray-500 ml-1">
                        / 5
                      </span>

                    </div>
                  </td>

                  <td>
                    {store.user_rating ? (
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded font-semibold">
                        {store.user_rating}
                      </span>
                    ) : (
                      <span className="text-gray-500">
                        Not rated
                      </span>
                    )}
                  </td>

                  <td>
                    <button
                      onClick={() => handleRatingClick(store)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      {store.user_rating
                        ? 'Modify'
                        : 'Rate'}
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

      {showRatingModal && selectedStore && (
        <RatingModal
          store={selectedStore}
          onClose={() => {
            setShowRatingModal(false);
            setSelectedStore(null);
          }}
          onSuccess={handleRatingSuccess}
        />
      )}
    </div>
  );
};

export default UserStores;