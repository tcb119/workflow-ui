import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:8080/api",
  timeout: 5000,
});

http.interceptors.request.use(
  (config) => {
    if (!config.headers) {
      config.headers = {};
    }

    const isAuthLogin =
      config.url &&
      (config.url === "/auth/login" || config.url.endsWith("/auth/login"));

    if (!isAuthLogin) {
      const token = localStorage.getItem("accessToken");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error && error.response && error.response.status === 401) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    }

    return Promise.reject(error);
  }
);

export default http;