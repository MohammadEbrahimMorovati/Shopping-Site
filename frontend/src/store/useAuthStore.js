import { create } from "zustand";
import api from "../lib/api.js";

export const useAuthStore = create((set, get) => ({
  user: null,
  status: "idle", // idle | loading | ready
  error: null,

  async checkAuth() {
    set({ status: "loading" });
    try {
      const { data } = await api.get("/auth/me");
      set({ user: data.user, status: "ready", error: null });
    } catch {
      set({ user: null, status: "ready" });
    }
  },

  async login(email, password) {
    set({ error: null });
    try {
      const { data } = await api.post("/auth/login", { email, password });
      set({ user: data.user });
      return { ok: true };
    } catch (err) {
      const message = err.response?.data?.message || "ورود ناموفق بود";
      set({ error: message });
      return { ok: false, message };
    }
  },

  async register(name, email, password) {
    set({ error: null });
    try {
      const { data } = await api.post("/auth/register", { name, email, password });
      set({ user: data.user });
      return { ok: true };
    } catch (err) {
      const message = err.response?.data?.message || "ثبت‌نام ناموفق بود";
      set({ error: message });
      return { ok: false, message };
    }
  },

  async logout() {
    try {
      await api.post("/auth/logout");
    } finally {
      set({ user: null });
    }
  },

  clearError() {
    set({ error: null });
  },

  isAdmin() {
    return get().user?.role === "admin";
  },
}));
