import axios from 'axios';
import { config as frontendConfig } from '../../config/config';

// Configure base URL from environment variables/
export const API_BASE_URL = `http://localhost:3000/api/`;

// Create an axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// // Apply enhanced interceptors
// import { applyInterceptors } from '../interceptors/api-interceptors';
// applyInterceptors(apiClient);

// Store ongoing requests
const controllers = new Map<string, AbortController>();

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem(frontendConfig.token);

    // Only add authorization header if token exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Cancel any previous request to the same endpoint
    if (config.url && controllers.has(config.url)) {
      controllers.get(config.url)?.abort();
      controllers.delete(config.url);
    }

    // Create a new AbortController and attach signal to request
    const controller = new AbortController();
    config.signal = controller.signal;
    if (config.url) controllers.set(config.url, controller);

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Remove completed requests from map
    if (response.config.url) {
      controllers.delete(response.config.url);
    }
    return response;
  },
  (error: any) => {
    // Handle unauthorized access
    if (error.response?.status === 401) {
      console.log(error);
      // localStorage.clear();
      // const redirectPath = encodeURIComponent(window.location.pathname);
      // window.location.href = `/auth-login?redirect=${redirectPath}`;
    }

    console.log(error, 'from interceptor');

    if (error.response?.data?.error) {
      const errorMessage = error?.response?.data?.error?.[0]?.message;

      return Promise.reject(errorMessage);
    }
    // If request was canceled, do not show error
    if (axios.isCancel(error as any)) {
      return Promise.resolve({ canceled: true });
    }

    // Format error message
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';

    return Promise.reject(errorMessage);
  }
);

// Optional: Add TypeScript interfaces
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}
