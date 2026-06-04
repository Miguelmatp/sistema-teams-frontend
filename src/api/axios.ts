import axios from "axios";

const api = axios.create({
  baseURL: "https://comerciald16.sg-host.com/sistema-teams/public/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true, // <- esto es obligatorio para Sanctum
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;