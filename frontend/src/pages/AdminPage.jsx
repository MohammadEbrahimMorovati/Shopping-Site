import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { resolveImageUrl } from "../lib/api.js";
import { useAuthStore } from "../store/useAuthStore.js";

const EMPTY_FORM = {
  _id: null,
  title: "",
  description: "",
  price: "",
  oldPrice: "",
  brand: "",
  category: "shoes",
  countInStock: "",
  imageUrl: "",
};

export default function AdminPage() {
  const { user, status, checkAuth } = useAuthStore();
  const [tab, setTab] = useState("products");

  useEffect(() => {
    if (status === "idle") checkAuth();
  }, [status, checkAuth]);

  if (status !== "ready") {
    return <CenteredMessage>در حال بررسی هویت…</CenteredMessage>;
  }

  if (!user || user.role !== "admin") {
    return (
      <CenteredMessage>
        <p className="mb-3">دسترسی به این صفحه فقط برای مدیران فروشگاهه.</p>
        <Link to="/" className="rounded-full bg-brass px-4 py-2 text-sm font-semibold text-ink">
          بازگشت به فروشگاه
        </Link>
      </CenteredMessage>
    );
  }

  return (
    <div className="min-h-screen bg-ink px-6 py-8 text-paper">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-brass-2">پنل مدیریت فروشگاه</h1>
          <Link to="/" className="text-sm text-mist hover:text-paper">
            ← بازگشت به فروشگاه سه‌بعدی
          </Link>
        </div>

        <div className="mb-6 flex gap-2 rounded-full bg-panel p-1 w-fit">
          <TabButton active={tab === "products"} onClick={() => setTab("products")}>
            محصولات
          </TabButton>
          <TabButton active={tab === "orders"} onClick={() => setTab("orders")}>
            سفارش‌ها
          </TabButton>
        </div>

        {tab === "products" ? <ProductsPanel /> : <OrdersPanel />}
      </div>
    </div>
  );
}

function CenteredMessage({ children }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center text-paper">
      {children}
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
        active ? "bg-brass text-ink" : "text-mist hover:text-paper"
      }`}
    >
      {children}
    </button>
  );
}

function ProductsPanel() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function load() {
    setStatus("loading");
    try {
      const { data } = await api.get("/products", { params: { limit: 100 } });
      setProducts(data.products);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(product) {
    setForm({
      _id: product._id,
      title: product.title,
      description: product.description || "",
      price: product.price,
      oldPrice: product.oldPrice || "",
      brand: product.brand,
      category: product.category,
      countInStock: product.countInStock,
      imageUrl: product.imageUrl,
    });
    setFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setFile(null);
    setError(null);
  }

  async function handleDelete(id) {
    if (!confirm("این محصول حذف بشه؟")) return;
    try {
      await api.delete(`/products/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "حذف با خطا مواجه شد");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      let imageUrl = form.imageUrl;

      if (file) {
        const fd = new FormData();
        fd.append("image", file);
        const { data } = await api.post("/upload", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = data.imageUrl;
      }

      const payload = {
        title: form.title,
        description: form.description,
        price: form.price,
        oldPrice: form.oldPrice === "" ? undefined : form.oldPrice,
        brand: form.brand,
        category: form.category,
        countInStock: form.countInStock,
        imageUrl,
      };

      if (form._id) {
        await api.put(`/products/${form._id}`, payload);
      } else {
        await api.post("/products", payload);
      }

      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.message || "ذخیره‌سازی با خطا مواجه شد");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-[360px_1fr]">
      <form onSubmit={handleSubmit} className="h-fit space-y-3 rounded-xl bg-panel p-5">
        <h2 className="text-sm font-semibold text-brass-2">
          {form._id ? "ویرایش محصول" : "افزودن محصول جدید"}
        </h2>

        <input
          required
          placeholder="عنوان"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
        />
        <textarea
          placeholder="توضیحات"
          rows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
        />
        <div className="flex gap-2">
          <input
            required
            type="number"
            min="0"
            placeholder="قیمت"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-1/2 rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
          />
          <input
            type="number"
            min="0"
            placeholder="قیمت قبل تخفیف (اختیاری)"
            value={form.oldPrice}
            onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
            className="w-1/2 rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
          />
        </div>
        <div className="flex gap-2">
          <input
            required
            placeholder="برند"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            className="w-1/2 rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-1/2 rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
          >
            <option value="shoes">کفش</option>
            <option value="clothing">پوشاک</option>
            <option value="accessories">اکسسوری</option>
          </select>
        </div>
        <input
          required
          type="number"
          min="0"
          placeholder="موجودی"
          value={form.countInStock}
          onChange={(e) => setForm({ ...form, countInStock: e.target.value })}
          className="w-full rounded-lg border border-white/10 bg-panel-2 px-3 py-2 text-sm outline-none focus:border-brass"
        />

        <div>
          <label className="mb-1 block text-xs text-mist">تصویر محصول</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full text-xs text-mist file:mr-2 file:rounded-full file:border-0 file:bg-brass file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink"
          />
          {!file && form.imageUrl && (
            <p className="mt-1 truncate text-[11px] text-mist">فعلی: {form.imageUrl}</p>
          )}
        </div>

        {error && <p className="text-xs text-red-300">{error}</p>}

        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-full bg-brass py-2 text-sm font-semibold text-ink hover:bg-brass-2 disabled:opacity-50"
          >
            {saving ? "در حال ذخیره…" : form._id ? "ذخیره‌ی تغییرات" : "افزودن محصول"}
          </button>
          {form._id && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-mist hover:text-paper"
            >
              انصراف
            </button>
          )}
        </div>
      </form>

      <div className="rounded-xl bg-panel p-4">
        {status === "loading" && <p className="text-sm text-mist">در حال بارگذاری…</p>}
        {status === "error" && <p className="text-sm text-red-300">خطا در دریافت محصولات</p>}

        {status === "ready" && (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-right text-xs text-mist">
                <th className="pb-2">عکس</th>
                <th className="pb-2">عنوان</th>
                <th className="pb-2">دسته</th>
                <th className="pb-2">قیمت</th>
                <th className="pb-2">موجودی</th>
                <th className="pb-2"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const img = resolveImageUrl(p.imageUrl);
                return (
                  <tr key={p._id} className="border-b border-white/5">
                    <td className="py-2">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-panel-2">
                        {img && <img src={img} alt={p.title} className="h-full w-full object-cover" />}
                      </div>
                    </td>
                    <td className="max-w-[160px] truncate py-2">{p.title}</td>
                    <td className="py-2 text-mist">{p.category}</td>
                    <td className="py-2">{Number(p.price).toLocaleString("fa-IR")}</td>
                    <td className="py-2">{p.countInStock}</td>
                    <td className="py-2 text-left">
                      <button onClick={() => startEdit(p)} className="ml-3 text-xs text-brass hover:text-brass-2">
                        ویرایش
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="text-xs text-red-300 hover:text-red-200">
                        حذف
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const STATUS_OPTIONS = ["pending", "paid", "shipped", "cancelled"];
const STATUS_LABEL = { pending: "در انتظار", paid: "پرداخت‌شده", shipped: "ارسال‌شده", cancelled: "لغوشده" };

function OrdersPanel() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");

  async function load() {
    setStatus("loading");
    try {
      const { data } = await api.get("/orders", { params: { limit: 100 } });
      setOrders(data.orders);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, newStatus) {
    try {
      await api.put(`/orders/${id}/status`, { status: newStatus });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "به‌روزرسانی وضعیت با خطا مواجه شد");
    }
  }

  return (
    <div className="rounded-xl bg-panel p-4">
      {status === "loading" && <p className="text-sm text-mist">در حال بارگذاری…</p>}
      {status === "error" && <p className="text-sm text-red-300">خطا در دریافت سفارش‌ها</p>}

      {status === "ready" && (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-right text-xs text-mist">
              <th className="pb-2">مشتری</th>
              <th className="pb-2">اقلام</th>
              <th className="pb-2">مبلغ</th>
              <th className="pb-2">وضعیت</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-b border-white/5 align-top">
                <td className="py-2">
                  <p>{o.user?.name}</p>
                  <p className="text-xs text-mist">{o.user?.email}</p>
                </td>
                <td className="max-w-[220px] py-2 text-xs text-mist">
                  {o.orderItems.map((i) => `${i.name} ×${i.quantity}`).join("، ")}
                </td>
                <td className="py-2">{o.totalPrice.toLocaleString("fa-IR")}</td>
                <td className="py-2">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    className="rounded-lg border border-white/10 bg-panel-2 px-2 py-1 text-xs"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABEL[s]}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
