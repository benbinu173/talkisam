import axios from "axios";
import { getToken, getType, logout } from "../auth";

// the basic url for the url
const api = axios.create({
  baseURL: "http://localhost:5000/api",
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
