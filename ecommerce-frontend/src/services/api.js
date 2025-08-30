import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Set auth token if available
const setAuthToken = token => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Auth API calls
export const registerUser = async userData => {
  const response = await axios.post(`${API_URL}/auth/register, userData`);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    setAuthToken(response.data.token);
  }
  return response.data;
};

export const loginUser = async userData => {
  const response = await axios.post(`${API_URL}/auth/login, userData`);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    setAuthToken(response.data.token);
  }
  return response.data;
};

// Product API calls
export const getProducts = async () => {
  const response = await axios.get(`${API_URL}/products`);
  return response.data;
};

export const getProduct = async id => {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
};

// Cart API calls
export const addToCart = async (productId, quantity) => {
  const response = await axios.post(`${API_URL}/cart`, {
    productId,
    quantity
  });
  return response.data;
};

export const getCart = async () => {
  const response = await axios.get(`${API_URL}/cart`);
  return response.data;
};