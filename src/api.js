import axios from 'axios';

const API = axios.create({
  baseURL: 'https://gestiont-ches.onrender.com',
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Le token est stocké en clair (non JSON). Pas besoin de JSON.parse.
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
