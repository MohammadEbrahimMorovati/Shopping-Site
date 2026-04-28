import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

const formatMoney = (n) => Number(n || 0).toFixed(2);
const isValidOrderItem = (item) =>
  /^[a-f\d]{24}$/i.test(String(item?.product || "")) &&
  Number.isInteger(item?.quantity) &&
  item.quantity > 0;

const CartPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    items,
    updateQuantity,
    removeFromCart, // اگر در CartContext اضافه‌اش کردی
    clearCart,
    itemsPrice, // اگر CartContext جدید رو داری
    shippingPrice,
    taxPrice,
    totalPrice,
    orderItems,
  } = useCart();

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCheckout = async () => {
    if (!items.length || checkoutLoading) return;

    if (!user) {
      navigate("/login");
      return;
    }

    if (!orderItems.length || orderItems.some((item) => !isValidOrderItem(item))) {
      setError("بعضی از آیتم‌های سبد خرید معتبر نیستند. سبد خرید را تازه‌سازی کنید.");
      return;
    }

    try {
      setCheckoutLoading(true);
      setError(null);

      // ✅ امن: فقط product + quantity
      // این payload با orderRoutes حرفه‌ای (محاسبه قیمت از DB) سازگار است
      const payload = {
        orderItems,
        // اگر بعداً CheckoutPage ساختی، اینا رو از فرم می‌گیری:
        shippingAddress: {
          address: "آدرس نمونه",
          city: "تهران",
          postalCode: "0000000000",
          country: "ایران",
        },
        paymentMethod: "پرداخت در محل", // یا "آنلاین"
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      };

      await api.post("/orders", payload);

      clearCart();
      alert("✅ سفارش با موفقیت ثبت شد!");
      navigate("/my-orders");
    } catch (err) {
      setError(err?.response?.data?.message || "خطا در ثبت سفارش");
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header />

      <main className="px-4 md:px-10 py-8">
        <h1 className="text-2xl font-bold mb-6">سبد خرید شما</h1>

        {error && (
          <div className="mb-4 bg-red-50 text-red-700 border border-red-200 rounded-2xl p-3 text-sm">
            {error}
          </div>
        )}

        {items.length === 0 ? (
          <p className="text-sm text-gray-600">سبد خرید خالی است.</p>
        ) : (
          <div className="grid md:grid-cols-[2fr_1fr] gap-8">
            {/* Items */}
            <div className="space-y-4">
              {items.map((it) => (
                <div
                  key={it.product._id}
                  className="bg-white rounded-[24px] shadow p-4 flex items-center gap-4"
                >
                  <div className="w-20 h-20 rounded-3xl overflow-hidden bg-[#f5f5ff]">
                    <img
                      src={it.product.imageUrl}
                      alt={it.product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">
                      {it.product.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      هر عدد: {formatMoney(it.product.price)} تومان
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(it.product._id, it.quantity - 1)
                        }
                        className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center"
                        disabled={checkoutLoading}
                      >
                        -
                      </button>

                      <span className="w-8 text-center text-sm">
                        {it.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(it.product._id, it.quantity + 1)
                        }
                        className="w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center"
                        disabled={checkoutLoading}
                      >
                        +
                      </button>

                      {/* اگر removeFromCart داری */}
                      {removeFromCart && (
                        <button
                          onClick={() => removeFromCart(it.product._id)}
                          className="ml-2 text-xs text-red-600"
                          disabled={checkoutLoading}
                        >
                          حذف
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="text-sm font-semibold">
                    {formatMoney(it.product.price * it.quantity)} تومان
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-[24px] shadow p-6 h-fit">
              <h2 className="text-lg font-semibold mb-4">خلاصه سفارش</h2>

              <div className="flex justify-between text-sm mb-2">
                <span>جمع اقلام</span>
                <span>{formatMoney(itemsPrice)} تومان</span>
              </div>

              <div className="flex justify-between text-sm mb-2">
                <span>مالیات</span>
                <span>{formatMoney(taxPrice)} تومان</span>
              </div>

              <div className="flex justify-between text-sm mb-4 text-gray-500">
                <span>هزینه ارسال</span>
                <span>{formatMoney(shippingPrice)} تومان</span>
              </div>

              <div className="flex justify-between text-base font-bold mb-6">
                <span>مبلغ نهایی</span>
                <span>{formatMoney(totalPrice)} تومان</span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={checkoutLoading || items.length === 0}
                className="w-full bg-black text-white rounded-full py-3 text-sm font-semibold disabled:opacity-60"
              >
                {checkoutLoading ? "در حال پردازش..." : "ثبت سفارش"}
              </button>

              {!user && (
                <p className="mt-3 text-xs text-gray-500">
                  برای ثبت سفارش باید وارد شوید.
                </p>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CartPage;
