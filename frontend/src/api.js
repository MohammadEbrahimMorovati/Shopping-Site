// client/src/api.js
import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL,
  withCredentials: true,
});

// Optional: اگر توکن/کوکی منقضی شد، خطا رو یکدست کنیم
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // اینجا فقط پیام خطا رو یکپارچه می‌کنیم
    const msg = err?.response?.data?.message || "درخواست ناموفق بود";
    err.message = msg;
    return Promise.reject(err);
  }
);
export default api;