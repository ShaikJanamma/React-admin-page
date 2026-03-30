import axios from 'axios';

// Using Fake Store API for realistic product data via Environment Variable Support
const API_URL = import.meta.env.VITE_API_URL || 'https://fakestoreapi.com';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  getProducts: async (signal) => {
    const response = await apiClient.get('/products', { signal });
    return response.data;
  },
  
  getProductById: async (id, signal) => {
    const response = await apiClient.get(`/products/${id}`, { signal });
    return response.data;
  },
  
  addProduct: async (productData) => {
    const response = await apiClient.post('/products', productData);
    return response.data;
  },
  
  updateProduct: async (id, productData) => {
    // Fake Store API supports PUT/PATCH methods
    const response = await apiClient.put(`/products/${id}`, productData);
    return response.data;
  },
  
  deleteProduct: async (id) => {
    const response = await apiClient.delete(`/products/${id}`);
    return response.data;
  }
};

export default apiService;
