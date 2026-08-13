import React, { useState } from 'react';
import { storeAPI } from '../services/api';

const RatingModal = ({ store, onClose, onSuccess }) => {
  const [rating, setRating] = useState(store.user_rating || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!rating) {
      setError('Please select a rating');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (store.user_rating) {
        await storeAPI.updateRating(store.id, { rating: parseInt(rating) });
      } else {
        await storeAPI.submitRating(store.id, { rating: parseInt(rating) });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit rating');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          {store.user_rating ? 'Update' : 'Submit'} Rating
        </h2>
        <p className="text-gray-600 mb-6">{store.name}</p>

        {error && <div className="error-box mb-4">{error}</div>}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">Rating</label>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map(r => (
              <button
                key={r}
                onClick={() => setRating(r)}
                className={`px-4 py-2 rounded font-semibold transition ${
                  rating === r
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 btn-primary"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RatingModal;
