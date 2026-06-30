import axios from "axios";
import { authStore } from "../auth/authStore";
import authApi from "./authApi";

const api = axios.create({
  baseURL: `/api`,
  withCredentials: true,
});

// Add a request interceptor to include the token in the headers if it exists
api.interceptors.request.use((config) => {
  const token = authStore.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Already retried once? Don't loop forever.
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const { data } = await authApi.post("/refresh");

      authStore.setToken(data.accessToken);

      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      authStore.clear();

      return Promise.reject(refreshError);
    }
  },
);

export default api;
