import { useEffect, useState } from "react";
import api from "../lib/api.js";

// همه‌ی محصولات رو (با صفحه‌بندی داخلی بک‌اند) پشت سر هم می‌گیره
// چون صحنه‌ی سه‌بعدی نیاز داره کل کاتالوگ رو برای چیدمان قفسه‌ها داشته باشه.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAll() {
      setStatus("loading");
      try {
        let page = 1;
        let all = [];
        let pages = 1;

        do {
          const { data } = await api.get("/products", {
            params: { page, limit: 50 },
          });
          all = all.concat(data.products || []);
          pages = data.pages || 1;
          page += 1;
        } while (page <= pages && page <= 20);

        if (!cancelled) {
          setProducts(all);
          setStatus("ready");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "خطا در دریافت محصولات");
          setStatus("error");
        }
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, []);

  return { products, status, error };
}
