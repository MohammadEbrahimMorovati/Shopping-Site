import { useState } from "react";
import ModalShell from "./ModalShell.jsx";
import { useAuthStore } from "../../store/useAuthStore.js";
import { useUIStore } from "../../store/useUIStore.js";

export default function AuthModal() {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);
  const closeModal = useUIStore((s) => s.closeModal);
  const showToast = useUIStore((s) => s.showToast);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    clearError();
    const result =
      tab === "login"
        ? await login(form.email, form.password)
        : await register(form.name, form.email, form.password);
    setLoading(false);

    if (result.ok) {
      showToast(tab === "login" ? "خوش اومدی!" : "ثبت‌نام با موفقیت انجام شد", "ok");
      closeModal();
    }
  }

  return (
    <ModalShell onClose={closeModal} maxWidth="max-w-sm">
      <div className="p-6">
        <div className="mb-5 flex rounded-full bg-panel-2 p-1">
          <button
            onClick={() => {
              setTab("login");
              clearError();
            }}
            className={`flex-1 rounded-full py-2 text-sm font-medium transition ${
              tab === "login" ? "bg-brass text-ink" : "text-mist"
            }`}
          >
            ورود
          </button>
          <button
            onClick={() => {
              setTab("register");
              clearError();
            }}
            className={`flex-1 rounded-full py-2 text-sm font-medium transition ${
              tab === "register" ? "bg-brass text-ink" : "text-mist"
            }`}
          >
            ثبت‌نام
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {tab === "register" && (
            <input
              required
              placeholder="نام"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
            />
          )}
          <input
            required
            type="email"
            placeholder="ایمیل"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
          />
          <input
            required
            type="password"
            minLength={6}
            placeholder="رمز عبور"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
          />

          {error && <p className="text-xs text-red-300">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-brass py-2.5 text-sm font-semibold text-ink transition hover:bg-brass-2 disabled:opacity-50"
          >
            {loading ? "در حال پردازش…" : tab === "login" ? "ورود" : "ساخت حساب"}
          </button>
        </form>
      </div>
    </ModalShell>
  );
}
