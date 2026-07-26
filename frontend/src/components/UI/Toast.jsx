import { useUIStore } from "../../store/useUIStore.js";

export default function Toast() {
  const toast = useUIStore((s) => s.toast);
  if (!toast) return null;

  const tone =
    toast.tone === "error"
      ? "bg-red-600/90"
      : toast.tone === "info"
      ? "bg-panel-2/95 border border-white/10"
      : "bg-emerald-600/90";

  return (
    <div
      className={`animate-toast pointer-events-none absolute left-1/2 top-4 z-50 rounded-full px-4 py-2 text-sm font-medium text-white shadow-xl ${tone}`}
    >
      {toast.message}
    </div>
  );
}
