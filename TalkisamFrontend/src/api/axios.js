import axios from "axios";
import { getToken, getType, logout } from "../auth";

// Base URL for the API. In production set VITE_API_URL (e.g. the Render
// backend URL like https://talkisam-api.onrender.com/api). Falls back to the
// local backend for development.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});


api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && getToken()) {
      const type = getType();
      logout();
      window.location.href = type === "admin" ? "/admin/login" : "/staff/login";
    }
    return Promise.reject(err);
  }
);

export default api;
