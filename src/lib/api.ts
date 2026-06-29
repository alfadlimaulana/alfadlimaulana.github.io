import axios from "axios";

const api = axios.create({
  baseURL: `/api`,
});

// Add a request interceptor to include the token in the headers if it exists
api.interceptors.request.use((config) => {
  try {
    const user = localStorage.getItem("user");

    if (user) {
      const { token } = JSON.parse(user);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  } catch (err) {
    console.error(err);
    return config;
  }
});

export default api;
