import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Authentication API
 */
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
  connectWallet: (data) => api.post('/auth/wallet/connect', data),
};

/**
 * Energy API
 */
export const energyAPI = {
  getEnergyDashboard: () => api.get('/energy/dashboard'),
  updateEnergy: (data) => api.post('/energy/update', data),
  getEnergyHistory: (days) => api.get(`/energy/history?days=${days}`),
  getBatteryStatus: () => api.get('/energy/battery'),
  chargeBattery: (data) => api.post('/energy/battery/charge', data),
  dischargeBattery: (data) => api.post('/energy/battery/discharge', data),
};

/**
 * Auction API
 */
export const auctionAPI = {
  createAuction: (data) => api.post('/auction/create', data),
  getActiveAuctions: () => api.get('/auction/active'),
  getAuctionDetail: (id) => api.get(`/auction/${id}`),
  placeBid: (id, data) => api.post(`/auction/${id}/bid`, data),
  closeAuction: (id) => api.post(`/auction/${id}/close`),
  cancelAuction: (id) => api.post(`/auction/${id}/cancel`),
};

/**
 * Transaction API
 */
export const transactionAPI = {
  getTransactions: (params) => api.get('/transaction', { params }),
  getTransactionDetail: (id) => api.get(`/transaction/${id}`),
  createTransaction: (data) => api.post('/transaction/create', data),
  completeTransaction: (id, data) => api.post(`/transaction/${id}/complete`, data),
  getStats: () => api.get('/transaction/stats'),
};

export default api;
