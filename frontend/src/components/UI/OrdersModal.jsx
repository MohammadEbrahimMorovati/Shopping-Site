import { useEffect, useState } from "react";
import ModalShell from "./ModalShell.jsx";
import api from "../../lib/api.js";
import { useUIStore } from "../../store/useUIStore.js";
import { useAuthStore } from "../../store/useAuthStore.js";

const STATUS_LABEL = {
  pending: "در انتظار",
  paid: "پرداخت‌شده",
  shipped: "ارسال‌شده",
  cancelled: "لغوشده",
};

const STATUS_COLOR = {
  pending: "text-amber-300",
  paid: "text-sky-300",
  shipped: "text-emerald-300",
  cancelled: "text-red-300",
};

export default function OrdersModal() {
  const closeModal = useUIStore((s) => s.closeModal);
  const openModal = useUIStore((s) => s.openModal);
  const user = useAuthStore((s) => s.user);
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!user) {
      setStatus("guest");
      return;
    }
    api
      .get("/orders/my")
      .then(({ data }) => {
        setOrders(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [user]);

  return (
    <ModalShell onClose={closeModal} side>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="text-lg font-bold text-brass-2">سفارش‌های من</h2>
          <button onClick={closeModal} className="text-mist hover:text-paper">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4">
          {status === "guest" && (
            <div className="mt-10 text-center">
              <p className="mb-3 text-sm text-mist">برای دیدن سفارش‌هات باید وارد بشی</p>
              <button
                onClick={() => openModal("auth")}
                className="rounded-full bg-brass px-4 py-2 text-sm font-semibold text-ink"
              >
                ورود / ثبت‌نام
              </button>
            </div>
          )}
          {status === "loading" && <p className="mt-10 text-center text-sm text-mist">در حال بارگذاری…</p>}
          {status === "error" && <p className="mt-10 text-center text-sm text-red-300">خطا در دریافت سفارش‌ها</p>}
          {status === "ready" && orders.length === 0 && (
            <p className="mt-10 text-center text-sm text-mist">هنوز سفارشی ثبت نکردی</p>
          )}

          {status === "ready" && (
            <ul className="space-y-3">
              {orders.map((order) => (
                <li key={order._id} className="rounded-lg border border-white/10 bg-panel-2 p-3">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-mist">
                      {new Date(order.createdAt).toLocaleDateString("fa-IR")}
                    </span>
                    <span className={`font-semibold ${STATUS_COLOR[order.status]}`}>
                      {STATUS_LABEL[order.status] || order.status}
                    </span>
                  </div>
                  <ul className="mb-2 space-y-1">
                    {order.orderItems.map((item, i) => (
                      <li key={i} className="flex justify-between text-xs text-paper/90">
                        <span className="truncate">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="text-mist">
                          {(item.price * item.quantity).toLocaleString("fa-IR")}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between border-t border-white/10 pt-2 text-sm font-bold text-brass-2">
                    <span>مبلغ کل</span>
                    <span>{order.totalPrice.toLocaleString("fa-IR")} تومان</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
