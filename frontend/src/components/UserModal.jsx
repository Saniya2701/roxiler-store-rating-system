import React from 'react';

const UserModal = ({ user, onClose }) => {
  const getRoleDisplay = (role) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'store_owner':
        return 'Store Owner';
      case 'user':
        return 'Normal User';
      default:
        return role;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">User Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-600 uppercase">Name</label>
            <p className="text-gray-900 font-medium">{user.name}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 uppercase">Email</label>
            <p className="text-gray-600">{user.email}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 uppercase">Address</label>
            <p className="text-gray-600">{user.address || 'Not provided'}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 uppercase">Role</label>
            <p>
              <span className={`px-3 py-1 rounded text-xs font-semibold ${
                user.role === 'admin' ? 'bg-red-100 text-red-800' :
                user.role === 'store_owner' ? 'bg-green-100 text-green-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                {getRoleDisplay(user.role)}
              </span>
            </p>
          </div>

          {user.store && (
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-gray-900 mb-3">Associated Store</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase">Store Name</label>
                  <p className="text-gray-900 font-medium">{user.store.name}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase">Average Rating</label>
                  <p className="text-gray-900 font-medium">{user.store.average_rating} / 5</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 uppercase">Total Ratings</label>
                  <p className="text-gray-900 font-medium">{user.store.total_ratings}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full btn-primary mt-6"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default UserModal;
