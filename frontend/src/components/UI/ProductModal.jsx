import { useState } from "react";
import ModalShell from "./ModalShell.jsx";
import { resolveImageUrl } from "../../lib/api.js";
import { useCartStore } from "../../store/useCartStore.js";
import { useUIStore } from "../../store/useUIStore.js";

const CATEGORY_LABEL = { shoes: "کفش", clothing: "پوشاک", accessories: "اکسسوری" };

export default function ProductModal({ product }) {
  const [qty, setQty] = useState(1);
  const closeModal = useUIStore((s) => s.closeModal);
  const showToast = useUIStore((s) => s.showToast);
  const addItem = useCartStore((s) => s.addItem);

  if (!product) return null;
  const image = resolveImageUrl(product.imageUrl);
  const inStock = (product.countInStock ?? 0) > 0;
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;

  function handleAdd() {
    addItem(product, qty);
    showToast(`«${product.title}» به سبد اضافه شد`, "ok");
    closeModal();
  }

  return (
    <ModalShell onClose={closeModal} maxWidth="max-w-lg">
      <div className="relative">
        <button
          onClick={closeModal}
          className="absolute left-3 top-3 z-10 rounded-full bg-black/40 px-2.5 py-1 text-sm text-white hover:bg-black/60"
        >
          ✕
        </button>

        <div className="flex h-56 items-center justify-center bg-panel-2">
          {image ? (
            <img src={image} alt={product.title} className="h-full w-full object-cover" />
          ) : (
            <div className="text-mist">بدون تصویر</div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-1 flex items-center gap-2 text-xs text-brass">
            <span>{CATEGORY_LABEL[product.category] || product.category}</span>
            <span className="text-mist">•</span>
            <span>{product.brand}</span>
          </div>

          <h2 className="mb-2 text-xl font-bold text-paper">{product.title}</h2>
          <p className="mb-4 text-sm leading-6 text-mist">{product.description}</p>

          <div className="mb-4 flex items-center gap-3">
            <span className="text-2xl font-extrabold text-brass-2">
              {formatPrice(product.price)} تومان
            </span>
            {hasDiscount && (
              <span className="text-sm text-mist line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>

          {!inStock ? (
            <div className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
              متأسفانه این محصول موجود نیست
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-white/10">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-paper hover:bg-white/10"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.countInStock, q + 1))}
                  className="px-3 py-1.5 text-paper hover:bg-white/10"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 rounded-full bg-brass py-2.5 text-sm font-semibold text-ink transition hover:bg-brass-2"
              >
                افزودن به سبد خرید
              </button>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

function formatPrice(n) {
  return Number(n || 0).toLocaleString("fa-IR");
}
