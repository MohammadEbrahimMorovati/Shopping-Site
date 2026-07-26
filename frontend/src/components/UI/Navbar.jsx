import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore.js";
import { useCartStore } from "../../store/useCartStore.js";
import { useUIStore } from "../../store/useUIStore.js";

export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const openModal = useUIStore((s) => s.openModal);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4">
      <div className="pointer-events-auto flex items-center gap-2">
        <span className="text-lg font-bold tracking-wide text-brass-2">فروشگاه سه‌بعدی</span>
      </div>

      <div className="pointer-events-auto flex items-center gap-2">
        {user?.role === "admin" && (
          <Link
            to="/admin"
            className="rounded-full border border-brass/40 px-3 py-1.5 text-xs text-brass-2 transition hover:bg-brass/10"
          >
            پنل مدیریت
          </Link>
        )}

        <button
          onClick={() => openModal("orders")}
          className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-paper/90 transition hover:bg-white/10"
        >
          سفارش‌های من
        </button>

        <button
          onClick={() => openModal("cart")}
          className="relative rounded-full border border-white/10 bg-panel/80 px-3 py-1.5 text-xs text-paper transition hover:bg-white/10"
        >
          سبد خرید
          {cartCount > 0 && (
            <span className="absolute -left-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ember text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>

        {user ? (
          <button
            onClick={logout}
            className="rounded-full bg-brass px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-brass-2"
          >
            خروج ({user.name})
          </button>
        ) : (
          <button
            onClick={() => openModal("auth")}
            className="rounded-full bg-brass px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-brass-2"
          >
            ورود / ثبت‌نام
          </button>
        )}
      </div>
    </div>
  );
}
