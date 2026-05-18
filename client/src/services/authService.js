import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const login = async (userData) => {
  const response = await axios.post(`${API_URL}/api/auth/login`, userData);
  return response.data;
};

const register = async (userData) => {
  const response = await axios.post(`${API_URL}/api/auth/register`, userData);
  return response.data;
};

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

const getProfile = async () => {
  const response = await axios.get(`${API_URL}/api/auth/profile`, getAuthHeaders());
  return response.data;
};

const updatePlan = async (plan) => {
  const response = await axios.put(`${API_URL}/api/auth/plan`, { plan }, getAuthHeaders());
  return response.data;
};

const updateProfile = async (userData) => {
  const response = await axios.put(`${API_URL}/api/auth/profile`, userData, getAuthHeaders());
  return response.data;
};

const authService = {
  login,
  register,
  getProfile,
  updatePlan,
  updateProfile,
};

export default authService;
