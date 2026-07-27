import { useState } from "react";
import ModalShell from "./ModalShell.jsx";
import api from "../../lib/api.js";
import { useCartStore } from "../../store/useCartStore.js";
import { useUIStore } from "../../store/useUIStore.js";

const FREE_SHIPPING_THRESHOLD = 2_000_000;
const SHIPPING_FEE = 150_000;

export default function CheckoutModal() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);
  const closeModal = useUIStore((s) => s.closeModal);
  const showToast = useUIStore((s) => s.showToast);

  const [form, setForm] = useState({
    address: "",
    city: "",
    postalCode: "",
    country: "ایران",
    paymentMethod: "cash_on_delivery",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const itemsPrice = items.reduce((sum, i) => sum + i.quantity * i.price, 0);
  const shippingPrice = itemsPrice === 0 || itemsPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const taxPrice = 0;
  const totalPrice = round2(itemsPrice + shippingPrice + taxPrice);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.post("/orders", {
        orderItems: items.map((i) => ({ product: i.productId, quantity: i.quantity })),
        shippingAddress: {
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
          country: form.country,
        },
        paymentMethod: form.paymentMethod,
        itemsPrice: round2(itemsPrice),
        taxPrice: round2(taxPrice),
        shippingPrice: round2(shippingPrice),
        totalPrice,
      });
      clearCart();
      showToast("سفارشت با موفقیت ثبت شد 🎉", "ok");
      closeModal();
    } catch (err) {
      setError(err.response?.data?.message || "ثبت سفارش با خطا مواجه شد");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ModalShell onClose={closeModal} maxWidth="max-w-md">
      <div className="p-6">
        <h2 className="mb-4 text-lg font-bold text-brass-2">تکمیل سفارش</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            required
            placeholder="آدرس کامل"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
          />
          <div className="flex gap-3">
            <input
              required
              placeholder="شهر"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-1/2 rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
            />
            <input
              required
              placeholder="کد پستی"
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              className="w-1/2 rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
            />
          </div>
          <input
            required
            placeholder="کشور"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
          />

          <select
            value={form.paymentMethod}
            onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
            className="w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-2.5 text-sm text-paper outline-none focus:border-brass"
          >
            <option value="cash_on_delivery">پرداخت در محل</option>
            <option value="online">پرداخت آنلاین</option>
          </select>

          <div className="space-y-1 rounded-lg bg-panel-2 px-4 py-3 text-sm">
            <Row label="جمع اقلام" value={itemsPrice} />
            <Row label="هزینه‌ی ارسال" value={shippingPrice} />
            <div className="my-1 h-px bg-white/10" />
            <Row label="مبلغ نهایی" value={totalPrice} bold />
          </div>

          {error && <p className="text-xs text-red-300">{error}</p>}

          <button
            type="submit"
            disabled={loading || items.length === 0}
            className="w-full rounded-full bg-brass py-2.5 text-sm font-semibold text-ink transition hover:bg-brass-2 disabled:opacity-50"
          >
            {loading ? "در حال ثبت…" : "ثبت نهایی سفارش"}
          </button>
        </form>
      </div>
    </ModalShell>
  );
}

function Row({ label, value, bold }) {
  return (
    <div className={`flex justify-between ${bold ? "font-bold text-brass-2" : "text-mist"}`}>
      <span>{label}</span>
      <span>{value.toLocaleString("fa-IR")} تومان</span>
    </div>
  );
}

function round2(n) {
  return Number(Number(n || 0).toFixed(2));
}
