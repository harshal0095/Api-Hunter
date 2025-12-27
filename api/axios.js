
import axios from 'axios';

// Ensure json-server is running: npx json-server --watch db.json --port 3001
const API_BASE_URL = 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000, 
});

export const studentService = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/students');
      return response.data;
    } catch (error) {
      console.error('Fetch All Error:', error.message);
      throw error;
    }
  },
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/students/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Fetch One Error (ID: ${id}):`, error.message);
      throw error;
    }
  },
  create: async (student) => {
    try {
      const response = await apiClient.post('/students', student);
      return response.data;
    } catch (error) {
      console.error('Create Error:', error.message);
      throw error;
    }
  },
  update: async (id, student) => {
    try {
      const response = await apiClient.put(`/students/${id}`, student);
      return response.data;
    } catch (error) {
      console.error(`Update Error (ID: ${id}):`, error.message);
      throw error;
    }
  },
  delete: async (id) => {
    try {
      await apiClient.delete(`/students/${id}`);
    } catch (error) {
      console.error(`Delete Error (ID: ${id}):`, error.message);
      throw error;
    }
  },
};

export default apiClient;
