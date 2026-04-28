import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { getProductById } from "../lib/productsApi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const formatMoney = (n) => Number(n || 0).toFixed(2);

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        const p = await getProductById(id);
        setProduct(p);
        setQty(1);
      } catch (err) {
        setError(err?.message || "خطا در دریافت محصول");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const stockCount = useMemo(() => {
    // سازگار با هر دو مدل:
    // - مدل ساده: inStock boolean
    // - مدل حرفه‌ای: countInStock number
    if (!product) return 0;
    if (typeof product.countInStock === "number") return product.countInStock;
    return product.inStock ? 99 : 0;
  }, [product]);

  const canAdd = stockCount > 0;

  const handleAddToCart = () => {
    if (!product) return;

    // اگر CartContext جدید داری که qty می‌گیرد:
    // addToCart(product, qty)
    // اگر قدیمیه:
    // addToCart(product) و بعد updateQuantity...
    if (addToCart.length >= 2) {
      addToCart(product, qty);
    } else {
      // fallback برای نسخه قدیمی CartContext
      for (let i = 0; i < qty; i++) addToCart(product);
    }

    // انتخاب UX: یا پیام بده یا ببر به cart
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f2f2ff]">
        <Header />
        <div className="px-4 md:px-10 py-10 text-sm text-gray-600">
          در حال بارگذاری محصول...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f2f2ff]">
        <Header />
        <div className="px-4 md:px-10 py-10">
          <div className="bg-white rounded-2xl shadow border p-4 text-sm text-red-600">
            {error}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f2f2ff]">
        <Header />
        <div className="px-4 md:px-10 py-10 text-sm text-gray-600">
          محصول مورد نظر یافت نشد.
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header />

      <main className="px-4 md:px-10 py-10 flex flex-col md:flex-row gap-10">
        <div className="flex-1">
          <div className="rounded-[40px] bg-white shadow-lg overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">{product.title}</h1>
          <p className="mt-3 text-sm text-gray-600">{product.description}</p>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-2xl font-extrabold flex items-center gap-1">
              <span>{formatMoney(product.price)}</span>
              <span className="text-sm font-normal text-gray-500">تومان</span>
            </span>

            {product.oldPrice ? (
              <span className="text-sm text-gray-400 line-through flex items-center gap-1">
                <span>{formatMoney(product.oldPrice)}</span>
                <span className="text-[11px]">تومان</span>
              </span>
            ) : null}

            {product.discountPercent ? (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                -{product.discountPercent}%
              </span>
            ) : null}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-gray-600">تعداد</span>
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border rounded-xl px-3 py-2 text-sm bg-white"
              disabled={!canAdd}
            >
              {Array.from({
                length: Math.max(Math.min(stockCount, 10), 1),
              }).map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            <span className="text-xs text-gray-500">
              {canAdd ? `موجودی: ${stockCount} عدد` : "ناموجود"}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!canAdd}
            className="mt-8 bg-black text-white rounded-full py-3 px-6 text-sm font-semibold disabled:opacity-60"
          >
            {canAdd ? "افزودن به سبد خرید" : "ناموجود"}
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
