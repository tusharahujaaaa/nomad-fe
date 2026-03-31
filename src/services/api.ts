import axios from 'axios';

// Create an Axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optionally add interceptors here if needed in the future

// API Services
export const getDashboard = async () => {
  // Uncomment and implement once real endpoint is ready:
  // const response = await api.get('/dashboard');
  // return response.data;
  
  // Returning mock data for now
  return {
    safeToSpend: 1250,
    totalIncome: 5000,
    totalExpenses: 3000,
    savings: 750,
    allocation: {
      tax: 500,
      savings: 750,
      spendable: 3750,
    }
  };
};

export const getMonthlySummary = async () => {
  // Uncomment and implement once real endpoint is ready:
  // const response = await api.get('/monthly-summary');
  // return response.data;
  
  // Returning mock data for now
  return {
    months: ['Jan', 'Feb', 'Mar'],
    data: [1200, 1500, 1250]
  };
};

export default api;
