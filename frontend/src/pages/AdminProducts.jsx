import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  createProduct,
  deleteProductById,
  getProducts,
  uploadProductImage,
  updateProductById,
} from "../lib/productsApi";

const emptyForm = {
  title: "",
  brand: "",
  category: "shoes",
  price: "",
  discountPercent: "",
  countInStock: "",
  imageUrl: "",
  description: "",
};

const formatMoney = (value) => Number(value || 0).toLocaleString("fa-IR");

const buildPayload = (form) => {
  const price = Number(form.price);
  const discountPercent = Number(form.discountPercent || 0);
  const normalizedDiscount = Math.min(Math.max(discountPercent, 0), 90);
  const oldPrice =
    normalizedDiscount > 0
      ? Math.round(price / (1 - normalizedDiscount / 100))
      : undefined;

  return {
    title: form.title.trim(),
    brand: form.brand.trim(),
    category: form.category,
    price,
    oldPrice,
    countInStock: Number(form.countInStock),
    imageUrl: form.imageUrl.trim(),
    description: form.description.trim(),
  };
};

const getDiscountPercent = (product) => {
  if (typeof product.discountPercent === "number") return product.discountPercent;
  if (!product.oldPrice || product.oldPrice <= product.price) return 0;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
};

const AdminProducts = () => {
  const { isAdmin } = useAuth();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const discountPreview = useMemo(() => {
    const price = Number(form.price);
    const discountPercent = Number(form.discountPercent || 0);
    if (!price || !discountPercent) return null;
    const oldPrice = Math.round(price / (1 - Math.min(Math.max(discountPercent, 0), 90) / 100));
    return { oldPrice, finalPrice: price };
  }, [form.price, form.discountPercent]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const loadProducts = async (pageNumber = 1) => {
    try {
      setLoading(true);
      setError(null);
      const { products: list, page: p, pages: ps } = await getProducts({
        page: pageNumber,
        limit: 8,
      });
      setProducts(list);
      setPage(p);
      setPages(ps);
    } catch (err) {
      setError("خطا در دریافت محصولات");
    } finally {
      setLoading(false);
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const startEdit = (product) => {
    setSuccessMessage("");
    setEditingId(product._id);
    setForm({
      title: product.title || "",
      brand: product.brand || "",
      category: product.category || "shoes",
      price: String(product.price ?? ""),
      discountPercent: String(getDiscountPercent(product) || ""),
      countInStock: String(product.countInStock ?? 0),
      imageUrl: product.imageUrl || "",
      description: product.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitProduct = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage("");

    if (!form.title.trim() || !form.brand.trim() || !form.imageUrl.trim()) {
      setError("عنوان، برند و عکس محصول الزامی هستند.");
      return;
    }

    if (Number(form.price) < 0 || Number(form.countInStock) < 0) {
      setError("قیمت و موجودی باید صفر یا بیشتر باشند.");
      return;
    }

    try {
      setSaving(true);
      const payload = buildPayload(form);

      if (editingId) {
        await updateProductById(editingId, payload);
        setSuccessMessage("محصول با موفقیت ویرایش شد.");
      } else {
        await createProduct(payload);
        setSuccessMessage("محصول جدید با موفقیت اضافه شد.");
      }

      resetForm();
      await loadProducts(editingId ? page : 1);
    } catch (err) {
      setError(err?.message || "ذخیره محصول ناموفق بود");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      setError(null);
      const { imageUrl } = await uploadProductImage(file);
      setForm((prev) => ({ ...prev, imageUrl }));
      setSuccessMessage("عکس با موفقیت آپلود شد.");
    } catch (err) {
      setError(err?.message || "آپلود عکس ناموفق بود");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("آیا از حذف این محصول مطمئن هستید؟")) return;

    try {
      await deleteProductById(id);
      setSuccessMessage("محصول حذف شد.");
      loadProducts(page);
    } catch (err) {
      setError(err?.message || "حذف محصول ناموفق بود");
    }
  };

  useEffect(() => {
    if (isAdmin) loadProducts();
  }, [isAdmin]);

  if (!isAdmin) {
    return <p className="text-red-500">دسترسی غیرمجاز</p>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <h1 className="text-xl font-bold">مدیریت محصولات</h1>
        {editingId ? (
          <button
            onClick={resetForm}
            className="px-4 py-2 rounded-full text-sm border border-gray-300"
          >
            لغو ویرایش
          </button>
        ) : null}
      </div>

      <form
        onSubmit={submitProduct}
        className="mb-8 bg-gray-50 border rounded-[28px] p-5 space-y-4"
      >
        <h2 className="font-semibold text-lg">
          {editingId ? "ویرایش محصول" : "افزودن محصول جدید"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <label className="text-sm">
            <span className="block mb-1">نام محصول</span>
            <input
              name="title"
              value={form.title}
              onChange={onChange}
              className="w-full rounded-2xl border px-4 py-3 bg-white"
              placeholder="مثلا کتانی نایک مدل Air"
            />
          </label>

          <label className="text-sm">
            <span className="block mb-1">برند</span>
            <input
              name="brand"
              value={form.brand}
              onChange={onChange}
              className="w-full rounded-2xl border px-4 py-3 bg-white"
              placeholder="Nike"
            />
          </label>

          <label className="text-sm">
            <span className="block mb-1">دسته‌بندی</span>
            <select
              name="category"
              value={form.category}
              onChange={onChange}
              className="w-full rounded-2xl border px-4 py-3 bg-white"
            >
              <option value="shoes">کفش</option>
              <option value="clothing">لباس</option>
              <option value="accessories">اکسسوری</option>
            </select>
          </label>

          <label className="text-sm">
            <span className="block mb-1">موجودی</span>
            <input
              name="countInStock"
              type="number"
              min="0"
              value={form.countInStock}
              onChange={onChange}
              className="w-full rounded-2xl border px-4 py-3 bg-white"
              placeholder="10"
            />
          </label>

          <label className="text-sm">
            <span className="block mb-1">قیمت نهایی</span>
            <input
              name="price"
              type="number"
              min="0"
              value={form.price}
              onChange={onChange}
              className="w-full rounded-2xl border px-4 py-3 bg-white"
              placeholder="2500000"
            />
          </label>

          <label className="text-sm">
            <span className="block mb-1">تخفیف درصدی</span>
            <input
              name="discountPercent"
              type="number"
              min="0"
              max="90"
              value={form.discountPercent}
              onChange={onChange}
              className="w-full rounded-2xl border px-4 py-3 bg-white"
              placeholder="مثلا 20"
            />
          </label>
        </div>

        <label className="text-sm block">
          <span className="block mb-1">آدرس عکس</span>
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={onChange}
            className="w-full rounded-2xl border px-4 py-3 bg-white"
            placeholder="https://... یا /images/shoe1.jpg"
          />
        </label>

        <label className="text-sm block">
          <span className="block mb-1">یا عکس را از کامپیوتر انتخاب کن</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="block w-full rounded-2xl border px-4 py-3 bg-white"
            disabled={uploadingImage}
          />
          <span className="mt-1 block text-xs text-gray-500">
            {uploadingImage
              ? "در حال آپلود عکس..."
              : "فرمت‌های تصویری تا 5 مگابایت پشتیبانی می‌شوند."}
          </span>
        </label>

        {form.imageUrl ? (
          <div className="rounded-3xl border bg-white p-3 inline-block">
            <img
              src={form.imageUrl}
              alt="preview"
              className="w-28 h-28 object-cover rounded-2xl"
            />
          </div>
        ) : null}

        <label className="text-sm block">
          <span className="block mb-1">توضیحات</span>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            rows="4"
            className="w-full rounded-2xl border px-4 py-3 bg-white"
            placeholder="توضیح کوتاه محصول..."
          />
        </label>

        {discountPreview ? (
          <div className="text-xs text-gray-600 bg-white border rounded-2xl p-3">
            قیمت قبل از تخفیف: {formatMoney(discountPreview.oldPrice)} تومان
            <br />
            قیمت بعد از تخفیف: {formatMoney(discountPreview.finalPrice)} تومان
          </div>
        ) : null}

        {error && <p className="text-sm text-red-500">{error}</p>}
        {successMessage && <p className="text-sm text-emerald-600">{successMessage}</p>}

        <button
          type="submit"
          disabled={saving || uploadingImage}
          className="px-5 py-3 rounded-full bg-black text-white text-sm font-semibold disabled:opacity-60"
        >
          {saving
            ? "در حال ذخیره..."
            : editingId
            ? "ذخیره تغییرات"
            : "افزودن محصول"}
        </button>
      </form>

      {loading && <p>در حال بارگذاری...</p>}

      {!loading && products.length === 0 && (
        <p className="text-gray-500 text-sm">هنوز هیچ محصولی ثبت نشده.</p>
      )}

      <div className="space-y-4">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white rounded-2xl shadow border p-4 flex justify-between items-center gap-4 flex-wrap"
          >
            <div className="flex items-center gap-4">
              <img
                src={p.imageUrl}
                alt={p.title}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h2 className="font-semibold text-sm">{p.title}</h2>
                <p className="text-xs text-gray-500">
                  {formatMoney(p.price)} تومان
                  {p.oldPrice > p.price ? (
                    <span className="mr-2 text-emerald-600">
                      ({getDiscountPercent(p)}% تخفیف)
                    </span>
                  ) : null}
                </p>
                {p.oldPrice > p.price ? (
                  <p className="text-xs text-gray-400 line-through">
                    قبل از تخفیف: {formatMoney(p.oldPrice)} تومان
                  </p>
                ) : null}
                <p className="text-xs text-gray-400">
                  موجودی: {p.countInStock}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                className="px-3 py-1 text-xs rounded-lg bg-blue-500 text-white"
                onClick={() => startEdit(p)}
              >
                ویرایش
              </button>
              <button
                className="px-3 py-1 text-xs rounded-lg bg-red-500 text-white"
                onClick={() => deleteProduct(p._id)}
              >
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex gap-2 mt-6">
          {[...Array(pages).keys()].map((x) => (
            <button
              key={x + 1}
              onClick={() => loadProducts(x + 1)}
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

export default AdminProducts;