import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

const statusBadge = (status) => {
  const base = "text-xs font-semibold px-3 py-1 rounded-full";
  if (status === "paid") return `${base} bg-emerald-100 text-emerald-700`;
  if (status === "shipped") return `${base} bg-blue-100 text-blue-700`;
  if (status === "cancelled") return `${base} bg-red-100 text-red-700`;
  return `${base} bg-gray-100 text-gray-700`; // pending
};

const statusLabel = (status) => {
  if (status === "paid") return "پرداخت‌شده";
  if (status === "shipped") return "ارسال‌شده";
  if (status === "cancelled") return "لغوشده";
  return "در انتظار";
};

const formatMoney = (n) => Number(n || 0).toFixed(2);

const formatDate = (date) => {
  if (!date) return "نامشخص";
  return new Date(date).toLocaleString("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);
  const navigate = useNavigate();

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/orders/my");
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.response?.data?.message || "خطا در دریافت سفارش‌ها");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header />

      <main className="px-4 md:px-10 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">سفارش‌های من</h1>
          <button
            onClick={loadOrders}
            className="text-xs font-semibold underline"
          >
            بروزرسانی
          </button>
        </div>

        {error && (
          <div className="mb-4 bg-red-50 text-red-700 border border-red-200 rounded-2xl p-3 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-sm text-gray-600">در حال بارگذاری...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm text-gray-600 mb-4">
              هنوز سفارشی ثبت نکرده‌اید.
            </p>
            <button
              onClick={() => navigate("/shop")}
              className="text-sm font-semibold underline text-emerald-600"
            >
              شروع خرید
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-[24px] shadow-md border p-5 hover:shadow-lg transition-shadow"
              >
                {/* Header */}
                <div className="flex justify-between items-center gap-3 mb-4">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="font-bold text-base">
                      سفارش #{order._id.slice(-6).toUpperCase()}
                    </h2>
                    <span className={statusBadge(order.status || "pending")}>
                      {statusLabel(order.status || "pending")}
                    </span>
                  </div>

                  <span className="text-xs text-gray-500">
                    {formatDate(order.createdAt)}
                  </span>
                </div>

                {/* Order Items */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold mb-3 text-gray-700">
                    اقلام سفارش
                  </h3>
                  <div className="space-y-2">
                    {order.orderItems?.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                      >
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                        )}
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-gray-500">
                            تعداد: {item.quantity} × {formatMoney(item.price)} تومان
                          </p>
                        </div>
                        <p className="text-sm font-semibold">
                          {formatMoney(item.price * item.quantity)} تومان
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expandable Details */}
                {expandedOrder === order._id ? (
                  <div className="border-t pt-4 mt-4 space-y-3">
                    {/* Shipping Address */}
                    {order.shippingAddress && (
                      <div>
                        <h4 className="text-xs font-semibold text-gray-600 mb-1">
                          آدرس ارسال
                        </h4>
                        <p className="text-sm text-gray-700">
                          {order.shippingAddress.address}
                          <br />
                          {order.shippingAddress.city},{" "}
                          {order.shippingAddress.postalCode}
                          <br />
                          {order.shippingAddress.country}
                        </p>
                      </div>
                    )}

                    {/* Payment Method */}
                    {order.paymentMethod && (
                      <div>
                        <h4 className="text-xs font-semibold text-gray-600 mb-1">
                          روش پرداخت
                        </h4>
                        <p className="text-sm text-gray-700 capitalize">
                          {order.paymentMethod}
                        </p>
                      </div>
                    )}

                    {/* Payment Status */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-600 mb-1">
                        وضعیت پرداخت
                      </h4>
                      <p className="text-sm text-gray-700">
                        {order.isPaid ? (
                          <span className="text-emerald-600">
                            پرداخت‌شده در {formatDate(order.paidAt)}
                          </span>
                        ) : (
                          <span className="text-orange-600">پرداخت نشده</span>
                        )}
                      </p>
                    </div>

                    {/* Delivery Status */}
                    <div>
                      <h4 className="text-xs font-semibold text-gray-600 mb-1">
                        وضعیت تحویل
                      </h4>
                      <p className="text-sm text-gray-700">
                        {order.isDelivered ? (
                          <span className="text-emerald-600">
                            تحویل‌شده در {formatDate(order.deliveredAt)}
                          </span>
                        ) : (
                          <span className="text-gray-600">تحویل نشده</span>
                        )}
                      </p>
                    </div>
                  </div>
                ) : null}

                {/* Footer */}
                <div className="mt-4 pt-4 border-t flex justify-between items-center flex-wrap gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="text-xs text-gray-500">
                      جمع اقلام: {formatMoney(order.itemsPrice || 0)} تومان
                    </div>
                    {order.taxPrice > 0 && (
                      <div className="text-xs text-gray-500">
                        مالیات: {formatMoney(order.taxPrice)} تومان
                      </div>
                    )}
                    {order.shippingPrice > 0 && (
                      <div className="text-xs text-gray-500">
                        ارسال: {formatMoney(order.shippingPrice)} تومان
                      </div>
                    )}
                    <div className="text-base font-bold text-black">
                      مبلغ نهایی: {formatMoney(order.totalPrice || 0)} تومان
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setExpandedOrder(
                          expandedOrder === order._id ? null : order._id
                        )
                      }
                      className="text-xs font-semibold underline text-gray-600 hover:text-black"
                    >
                      {expandedOrder === order._id
                        ? "بستن جزئیات"
                        : "مشاهده جزئیات"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MyOrdersPage;
