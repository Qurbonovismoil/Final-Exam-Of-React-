import axios from "axios";
import { store } from "../store";
import { logout } from "../store/authSlice";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    // Skip Authorization header for login and register
    const isAuthRequest = config.url?.includes("/Auth/login") || config.url?.includes("/Auth/register");
    
    if (!isAuthRequest) {
      const token = store.getState().auth.token || localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // If it's a 401 error and NOT a login request, clear the store and redirect
      const isLoginRequest = error.config.url?.includes("/Auth/login");
      
      if (!isLoginRequest) {
        store.dispatch(logout());
        // Force redirect to login if not already there
        if (window.location.pathname !== "/auth/login") {
          window.location.href = "/auth/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
