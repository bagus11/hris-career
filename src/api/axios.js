import axios from "axios";
import Swal from "sweetalert2";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// -----------------------------------
// 1. Auto-attach access token
// -----------------------------------
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Tampilkan loading jika showLoading = true
  if (config.showLoading) {
    Swal.showLoading();
  }

  return config;
});

// -----------------------------------
// 2. Handle 401 Unauthorized
// -----------------------------------
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response) => {
    if (response.config.showLoading) Swal.close();
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    // Tutup loading kalau ada
    if (originalRequest?.showLoading) Swal.close();

    // Jika token kadaluarsa
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");

        const res = await axios.post(`${import.meta.env.VITE_API_URL}/refresh`, {
          refresh_token: refreshToken,
        });

        const newToken = res.data.access_token;
        localStorage.setItem("access_token", newToken);

        api.defaults.headers.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);

        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        // Refresh token invalid → logout
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
