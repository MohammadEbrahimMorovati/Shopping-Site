import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const ASSET_ORIGIN = API_URL.replace(/\/api\/?$/, "");

// برخی محصولات ممکنه imageUrl نسبی (مثل "image.jpg") داشته باشن که از سیدر قدیمی مونده،
// این تابع همیشه یک آدرس قابل‌استفاده برمی‌گردونه یا null اگر واقعاً نامعتبر باشه.
export function resolveImageUrl(imageUrl) {
  if (!imageUrl) return null;
  if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
  if (imageUrl.startsWith("/uploads/")) return `${ASSET_ORIGIN}${imageUrl}`;
  if (imageUrl.startsWith("uploads/")) return `${ASSET_ORIGIN}/${imageUrl}`;
  return null;
}

export default api;
