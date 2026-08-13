import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import UserModal from '../components/UserModal';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [showAddUser, setShowAddUser] = useState(false);
  const [addingUser, setAddingUser] = useState(false);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user'
  });

  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [role, sortBy, sortOrder]);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await adminAPI.getUsers({
        search: search || undefined,
        role: role || undefined,
        sortBy,
        sortOrder
      });

      setUsers(response.data.users);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to load users'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleViewUser = async (userId) => {
    try {
      const response = await adminAPI.getUserById(userId);
      setSelectedUser(response.data);
      setShowModal(true);
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to load user details'
      );
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewUser((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validateUserForm = () => {
    if (newUser.name.trim().length < 20) {
      return 'Name must be at least 20 characters long.';
    }

    if (newUser.name.trim().length > 60) {
      return 'Name must not exceed 60 characters.';
    }

    if (newUser.address.length > 400) {
      return 'Address must not exceed 400 characters.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newUser.email)) {
      return 'Please enter a valid email address.';
    }

    if (
      newUser.password.length < 8 ||
      newUser.password.length > 16
    ) {
      return 'Password must be between 8 and 16 characters.';
    }

    if (!/[A-Z]/.test(newUser.password)) {
      return 'Password must contain at least one uppercase letter.';
    }

    if (!/[!@#$%^&*(),.?":{}|<>_\-\\[\];'/+=`~]/.test(newUser.password)) {
      return 'Password must contain at least one special character.';
    }

    return '';
  };

  const handleAddUser = async (e) => {
    e.preventDefault();

    setFormError('');
    setSuccess('');

    const validationError = validateUserForm();

    if (validationError) {
      setFormError(validationError);
      return;
    }

    try {
      setAddingUser(true);

      await adminAPI.createUser({
        name: newUser.name.trim(),
        email: newUser.email.trim(),
        password: newUser.password,
        address: newUser.address.trim(),
        role: newUser.role
      });

      setSuccess('User created successfully.');

      setNewUser({
        name: '',
        email: '',
        password: '',
        address: '',
        role: 'user'
      });

      setShowAddUser(false);

      await fetchUsers();
    } catch (err) {
      setFormError(
        err.response?.data?.error || 'Failed to create user.'
      );
    } finally {
      setAddingUser(false);
    }
  };

  const handleCloseAddUser = () => {
    setShowAddUser(false);
    setFormError('');

    setNewUser({
      name: '',
      email: '',
      password: '',
      address: '',
      role: 'user'
    });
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
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Users Management
          </h1>

          <p className="text-gray-600 mt-2">
            View and manage system users
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddUser(true);
            setSuccess('');
            setFormError('');
          }}
          className="btn-primary"
        >
          Add User
        </button>
      </div>

      {error && (
        <div className="error-box mb-6">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 rounded p-4 mb-6">
          {success}
        </div>
      )}

      <div className="card mb-6">
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>

              <input
                type="text"
                className="input-field"
                placeholder="Search by name, email, or address"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>

              <select
                className="input-field"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="">All Roles</option>
                <option value="admin">Admin</option>
                <option value="user">Normal User</option>
                <option value="store_owner">Store Owner</option>
              </select>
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
        {users.length === 0 ? (
          <div className="empty-state">
            <h3>No users found</h3>
            <p>Try adjusting your filters</p>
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
                  onClick={() => toggleSort('email')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Email{' '}
                  {sortBy === 'email' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th
                  onClick={() => toggleSort('role')}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  Role{' '}
                  {sortBy === 'role' &&
                    (sortOrder === 'ASC' ? '↑' : '↓')}
                </th>

                <th>Action</th>

              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>

                  <td className="font-medium">
                    {user.name}
                  </td>

                  <td>
                    {user.email}
                  </td>

                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        user.role === 'admin'
                          ? 'bg-red-100 text-red-800'
                          : user.role === 'store_owner'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {user.role === 'admin'
                        ? 'Admin'
                        : user.role === 'store_owner'
                        ? 'Store Owner'
                        : 'User'}
                    </span>
                  </td>

                  <td>
                    <button
                      onClick={() => handleViewUser(user.id)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      View Details
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

      {showModal && selectedUser && (
        <UserModal
          user={selectedUser}
          onClose={handleCloseModal}
        />
      )}

      {showAddUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="p-6 border-b border-gray-200 flex justify-between items-center">

              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Add New User
                </h2>

                <p className="text-sm text-gray-600 mt-1">
                  Create an admin, normal user, or store owner account.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseAddUser}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleAddUser}
              className="p-6 space-y-4"
            >

              {formError && (
                <div className="error-box">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="input-field"
                  value={newUser.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  minLength={20}
                  maxLength={60}
                  required
                />

                <p className="text-xs text-gray-500 mt-1">
                  20-60 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  className="input-field"
                  value={newUser.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  className="input-field"
                  value={newUser.password}
                  onChange={handleInputChange}
                  placeholder="Enter password"
                  minLength={8}
                  maxLength={16}
                  required
                />

                <p className="text-xs text-gray-500 mt-1">
                  8-16 characters, at least one uppercase letter and one special character.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>

                <textarea
                  name="address"
                  className="input-field"
                  value={newUser.address}
                  onChange={handleInputChange}
                  placeholder="Enter address"
                  maxLength={400}
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>

                <select
                  name="role"
                  className="input-field"
                  value={newUser.role}
                  onChange={handleInputChange}
                  required
                >
                  <option value="user">Normal User</option>
                  <option value="admin">Admin</option>
                  <option value="store_owner">Store Owner</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4">

                <button
                  type="button"
                  onClick={handleCloseAddUser}
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                  disabled={addingUser}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={addingUser}
                >
                  {addingUser ? 'Creating...' : 'Create User'}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </div>
  );
};

export default AdminUsers;