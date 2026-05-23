import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`,
});

// Add a request interceptor to include the token in the headers if it exists
// api.interceptors.request.use((config) => {
//   const user = localStorage.getItem('user');
//   if (user) {
//     const { token } = JSON.parse(user);
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//   }
//   return config;
// });

export default api;
