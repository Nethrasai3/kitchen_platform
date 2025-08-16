import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

// Log requests
api.interceptors.request.use(
  (config) => {
    console.log("API Request:", {
      method: config.method.toUpperCase(),
      url: config.url,
      data: config.data,
      headers: config.headers.common,
    });
    return config;
  },
  (error) => {
    console.error("API Request Error:", error.message);
    return Promise.reject(error);
  }
);

// Log responses and handle errors
api.interceptors.response.use(
  (response) => {
    console.log("API Response:", {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error("API Response Error:", {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data || error.message,
    });
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    return Promise.reject(error);
  }
);

export function setAuth(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    console.log("Auth Token Set:", token);
  } else {
    delete api.defaults.headers.common["Authorization"];
    console.log("Auth Token Removed");
  }
}
