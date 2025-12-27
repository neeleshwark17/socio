import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = __DEV__ 
  ? 'http://localhost:8000' 
  : 'https://api.socio.app'; // Replace with production URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (email: string, password: string) =>
    api.post('/auth/register', { email, password }),
  
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  getMe: () => api.get('/auth/me'),
};

// Topics API
export const topicsAPI = {
  getAvailable: () => api.get<string[]>('/topics'),
  
  getUserTopics: () => api.get('/topics/user'),
  
  selectTopics: (topics: string[]) =>
    api.post('/topics/select', { topics }),
};

// Posts API
export const postsAPI = {
  generate: (platform: string, topic?: string) =>
    api.post('/posts/generate', { platform, topic }),
  
  create: (data: { content: string; platforms: string[]; scheduledFor?: string }) =>
    api.post('/posts', data),
  
  getScheduled: () => api.get('/posts/scheduled'),
  
  getHistory: (statusFilter?: string) =>
    api.get('/posts/history', { params: { status_filter: statusFilter } }),
  
  getPost: (id: string) => api.get(`/posts/${id}`),
  
  updatePost: (id: string, data: any) => api.put(`/posts/${id}`, data),
  
  publishPost: (id: string) => api.post(`/posts/${id}/publish`),
  
  deletePost: (id: string) => api.delete(`/posts/${id}`),
};

// Schedule API
export const scheduleAPI = {
  create: (data: any) => api.post('/schedule', data),
  
  get: () => api.get('/schedule'),
  
  update: (data: any) => api.put('/schedule', data),
  
  delete: () => api.delete('/schedule'),
};

export default api;
