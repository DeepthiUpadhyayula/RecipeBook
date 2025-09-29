import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api/';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach token automatically to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers['Authorization'] = `Token ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);
