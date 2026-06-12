import axios from 'axios';

const api = axios.create({
  // Uses the live URL if deployed, otherwise falls back to localhost
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', 
});

export default api;
