import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

const getMovies = async (params = {}) => {
  const response = await axios.get(`${API_URL}/api/movies`, { params });
  return response.data;
};

const getMovie = async (id) => {
  const response = await axios.get(`${API_URL}/api/movies/${id}`);
  return response.data;
};

const addToWatchlist = async (id) => {
  const response = await axios.post(`${API_URL}/api/movies/${id}/watchlist`, {}, getAuthHeaders());
  return response.data;
};

const removeFromWatchlist = async (id) => {
  const response = await axios.delete(`${API_URL}/api/movies/${id}/watchlist`, getAuthHeaders());
  return response.data;
};

const movieService = {
  getMovies,
  getMovie,
  addToWatchlist,
  removeFromWatchlist
};

export default movieService;
