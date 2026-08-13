import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import CreateStoreModal from '../components/CreateStoreModal';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [sortBy, sortOrder]);

  const fetchStores = async () => {
    try {
      setLoading(true);

      const response = await adminAPI.getStores({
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

  const handleStoreCreated = () => {
    setShowModal(false);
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
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Stores Management
          </h1>

          <p className="text-gray-600 mt-2">
            View and manage all stores
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary"
        >
          Add Store
        </button>
      </div>

      {error && (
        <div className="error-box mb-6">
          {error}
        </div>
      )}

      <div className="card mb-6">
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>

              <input
                type="text"
                className="input-field"
                placeholder="Search by store name, email, or address"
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
            <p>Try adjusting your search or create a new store.</p>
          </div>
        ) : (
          <table className="table">

            <thead>
              <tr>

                <th
                  onClick={() => toggleSort('name')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Name{' '}
                  {sortBy === 'name' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th
                  onClick={() => toggleSort('address')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Address{' '}
                  {sortBy === 'address' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th
                  onClick={() => toggleSort('average_rating')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Rating{' '}
                  {sortBy === 'average_rating' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th>Total Ratings</th>

                <th>Owner</th>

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

                  <td className="text-gray-600">
                    {store.total_ratings}
                  </td>

                  <td className="text-sm text-gray-600">
                    {store.owner_name}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

      {showModal && (
        <CreateStoreModal
          onClose={() => setShowModal(false)}
          onSuccess={handleStoreCreated}
        />
      )}
    </div>
  );
};

export default AdminStores;