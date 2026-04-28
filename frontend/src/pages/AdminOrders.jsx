import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

const AdminOrders = () => {
  const { isAdmin } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState(null);

  const loadOrders = async (pageNumber = 1) => {
    try {
      setLoading(true);
      const { data } = await api.get(`/orders?page=${pageNumber}&limit=8`);
      setOrders(data.orders);
      setPage(data.page);
      setPages(data.pages);
    } catch {
      setError("خطا در دریافت سفارش‌ها");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      await api.put(`/orders/${id}/status`, { status });
      await loadOrders(page);
    } catch {
      alert("خطا در تغییر وضعیت سفارش");
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    if (isAdmin) loadOrders();
  }, [isAdmin]);

  if (!isAdmin) {
    return <p className="text-red-500">دسترسی غیرمجاز</p>;
  }

  if (loading) return <p>در حال بارگذاری سفارش‌ها...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">مدیریت سفارش‌ها</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-sm">هیچ سفارشی ثبت نشده.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl border shadow p-4"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold text-sm">
                  سفارش #{order._id.slice(-6)}
                </h2>
                <span className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="text-sm">
                کاربر: <span className="font-medium">{order.user?.email}</span>
              </p>

              <div className="mt-2">
                <h3 className="font-semibold text-sm mb-1">اقلام:</h3>
                <ul className="text-sm list-disc ml-4">
                  {order.orderItems.map((item, i) => (
                    <li key={i}>
                      {item.name} — تعداد {item.quantity} — {item.price} تومان
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 flex justify-between items-center">
                <span className="font-bold text-sm">
                  مبلغ نهایی: {order.totalPrice} تومان
                </span>

                <select
                  value={order.status}
                  disabled={updatingId === order._id}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="border rounded-xl px-3 py-1 text-sm"
                >
                  <option value="pending">در انتظار</option>
                  <option value="paid">پرداخت‌شده</option>
                  <option value="shipped">ارسال‌شده</option>
                  <option value="cancelled">لغوشده</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex gap-2 mt-6">
          {[...Array(pages).keys()].map((x) => (
            <button
              key={x + 1}
              onClick={() => loadOrders(x + 1)}
              className={`px-3 py-1 rounded ${
                page === x + 1 ? "bg-black text-white" : "bg-gray-200"
              }`}
            >
              {x + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
