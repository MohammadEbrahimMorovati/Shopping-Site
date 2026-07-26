import ModalShell from "./ModalShell.jsx";
import { resolveImageUrl } from "../../lib/api.js";
import { useCartStore } from "../../store/useCartStore.js";
import { useUIStore } from "../../store/useUIStore.js";
import { useAuthStore } from "../../store/useAuthStore.js";

export default function CartDrawer() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const closeModal = useUIStore((s) => s.closeModal);
  const openModal = useUIStore((s) => s.openModal);
  const showToast = useUIStore((s) => s.showToast);
  const user = useAuthStore((s) => s.user);

  const total = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

  function handleCheckout() {
    if (items.length === 0) return;
    if (!user) {
      showToast("اول باید وارد حساب کاربری بشی", "info");
      openModal("auth");
      return;
    }
    openModal("checkout");
  }

  return (
    <ModalShell onClose={closeModal} side>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-lg font-bold text-brass-2">سبد خرید</h2>
          <button onClick={closeModal} className="text-mist hover:text-paper">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-mist">سبد خریدت خالیه. برو یه دوری تو فروشگاه بزن!</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const image = resolveImageUrl(item.image);
                return (
                  <li key={item.productId} className="flex gap-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-panel-2">
                      {image && <img src={image} alt={item.title} className="h-full w-full object-cover" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-paper">{item.title}</p>
                      <p className="text-xs text-brass">{formatPrice(item.price)} تومان</p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex items-center rounded-full border border-white/10">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="px-2 py-0.5 text-xs hover:bg-white/10"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-xs">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="px-2 py-0.5 text-xs hover:bg-white/10"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-xs text-red-300 hover:text-red-200"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-white/10 px-5 py-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-mist">جمع کل</span>
            <span className="font-bold text-brass-2">{formatPrice(total)} تومان</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={items.length === 0}
            className="w-full rounded-full bg-brass py-2.5 text-sm font-semibold text-ink transition hover:bg-brass-2 disabled:opacity-40"
          >
            ادامه‌ی خرید
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

function formatPrice(n) {
  return Number(n || 0).toLocaleString("fa-IR");
}
