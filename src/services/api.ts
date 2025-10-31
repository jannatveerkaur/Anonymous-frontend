/// <reference types="vite/client" />
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with interceptors
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // In this static/demo app redirect to the local login page
      window.location.href = '/login.html';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },
  getMe: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// Feedback API
export const feedbackAPI = {
  submitFeedback: async (feedbackData: any) => {
    const response = await apiClient.post('/feedback/submit', feedbackData);
    return response.data;
  },
  getAllFeedbacks: async () => {
    const response = await apiClient.get('/feedback/all');
    return response.data;
  },
  getAnalytics: async () => {
    const response = await apiClient.get('/feedback/analytics');
    return response.data;
  },
  createResponse: async (responseData: any) => {
    const response = await apiClient.post('/feedback/response', responseData);
    return response.data;
  },
  getNotices: async () => {
    const response = await apiClient.get('/feedback/notices');
    return response.data;
  },
};

// Legacy exports for backward compatibility
export const submitFeedback = feedbackAPI.submitFeedback;
export const fetchFeedback = feedbackAPI.getAllFeedbacks;
export const fetchFeedbackAnalytics = feedbackAPI.getAnalytics;
export const adminLogin = authAPI.login;

// Export axios instance for lower-level requests (used by some hooks)
export const api = apiClient;