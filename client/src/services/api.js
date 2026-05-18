import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: API_URL,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (username, email, password) =>
    apiClient.post("/api/auth/register", { username, email, password }),
  login: (email, password) =>
    apiClient.post("/api/auth/login", { email, password }),
  logout: () => apiClient.post("/api/auth/logout"),
};

export default apiClient;
