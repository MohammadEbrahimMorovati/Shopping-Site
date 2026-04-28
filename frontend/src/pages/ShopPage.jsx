// client/src/pages/ShopPage.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { getProducts } from "../lib/productsApi";
import { useLocation } from "react-router-dom";

const ShopPage = () => {
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async (q = "") => {
    try {
      setLoading(true);
      setError("");

      const { products } = await getProducts({ search: q });
      setProducts(products);
    } catch (err) {
      setError("خطا در دریافت محصولات");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ وقتی از Header یا جاهای دیگه با state.q وارد /shop می‌شی
  useEffect(() => {
    const q = location.state?.q ?? "";
    setSearch(q);
    load(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state?.q]);

  // ✅ سرچ از داخل خود Shop (وقتی همینجا هستی و Header submit می‌کنه)
  const handleSearch = (q) => {
    const cleaned = (q || "").trim();
    setSearch(cleaned);
    load(cleaned);
  };

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header onSearch={handleSearch} />

      <main className="px-4 md:px-10 py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">همه محصولات</h1>

        {error && (
          <div className="mb-4 bg-red-50 text-red-700 border border-red-200 rounded-2xl p-3 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-sm text-gray-600">در حال بارگذاری...</p>
        ) : products.length === 0 ? (
          <p className="text-sm text-gray-600">محصولی یافت نشد.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ShopPage;
