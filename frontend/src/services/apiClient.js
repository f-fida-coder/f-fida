import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

apiClient.interceptors.response.use((response) => {
  return response;
}, (error) => {
  if (error.response && error.response.status === 401) {
    // If token expires or is invalid, clean up local storage
    localStorage.removeItem('adminToken');
    // If not already on login page, redirect logic goes here if needed.
    if (window.location.pathname !== '/admin/login') {
      window.location.href = '/admin/login';
    }
  }
  return Promise.reject(error);
});

export default apiClient;
