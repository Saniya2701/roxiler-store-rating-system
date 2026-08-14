import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/*
 * Attach JWT token to every request.
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/*
 * Handle expired/invalid authentication.
 */
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;

    if (status === 401 || status === 403) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      /*
       * Use React/Vercel-friendly route.
       * vercel.json handles the SPA rewrite.
       */
      if (window.location.pathname !== '/login') {
        window.location.replace('/login');
      }
    }

    return Promise.reject(error);
  }
);


/* =========================
   AUTH API
========================= */

export const authAPI = {

  register: (data) =>
    api.post('/auth/register', data),

  login: (data) =>
    api.post('/auth/login', data),

  changePassword: (data) =>
    api.post('/auth/change-password', data)

};


/* =========================
   ADMIN API
========================= */

export const adminAPI = {

  getDashboard: () =>
    api.get('/admin/dashboard'),

  getUsers: (params) =>
    api.get('/admin/users', { params }),

  getUserById: (id) =>
    api.get(`/admin/users/${id}`),

  createUser: (data) =>
    api.post('/admin/users', data),

  getStores: (params) =>
    api.get('/admin/stores', { params }),

  createStore: (data) =>
    api.post('/admin/stores', data)

};


/* =========================
   STORE API
========================= */

export const storeAPI = {

  getAllStores: (params) =>
    api.get('/stores', { params }),

  getStoreById: (id) =>
    api.get(`/stores/${id}`),

  submitRating: (storeId, data) =>
    api.post(`/stores/${storeId}/ratings`, data),

  updateRating: (storeId, data) =>
    api.put(`/stores/${storeId}/ratings`, data)

};


/* =========================
   OWNER API
========================= */

export const ownerAPI = {

  getDashboard: () =>
    api.get('/owner/dashboard'),

  getRatings: () =>
    api.get('/owner/ratings')

};


export default api;