import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = ({ onSearch }) => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [value, setValue] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartCount = useMemo(
    () => items.reduce((s, it) => s + it.quantity, 0),
    [items]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = value.trim();

    // اگر تو Shop هستیم، همونجا سرچ کن
    if (location.pathname === "/shop") {
      if (onSearch) onSearch(q);
      return;
    }

    // اگر Shop نیستیم، برو Shop و query رو پاس بده
    navigate("/shop", { state: { q } });
  };

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full py-4 px-4 md:px-10 relative"
    >
      {/* Mobile topbar (logo left, icons right) */}
      <div className="md:hidden flex items-center justify-between gap-3">
        {/* Logo (mobile) */}
        <motion.div
          className="flex items-center gap-2 cursor-pointer shrink-0"
          onClick={() => navigate("/")}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-400"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="text-lg font-bold tracking-[0.2em]">MoroShop</span>
        </motion.div>

        {/* Icons (mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigate("/cart")}
            className="relative w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-lg"
            aria-label="سبد خرید"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-black text-white rounded-full px-1 min-w-[18px] h-[18px] flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="w-10 h-10 rounded-full bg-emerald-400 text-white flex items-center justify-center text-lg"
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden md:flex items-center justify-between gap-4">
        {/* Desktop nav (right) */}
        <div className="flex items-center gap-6 text-sm font-medium shrink-0">
        <button
          onClick={() => navigate("/about")}
          className="hover:text-gray-700"
        >
          درباره ما
        </button>
        <button
          onClick={() => navigate("/blog")}
          className="hover:text-gray-700"
        >
          بلاگ
        </button>
        <button
          onClick={() => navigate("/faqs")}
          className="hover:text-gray-700"
        >
          سؤالات متداول
        </button>
        <button
          onClick={() => navigate("/contact")}
          className="hover:text-gray-700"
        >
          تماس با ما
        </button>

        <motion.button
          onClick={() => navigate("/cart")}
          className="relative p-2 rounded-full bg-white shadow"
          whileHover={{ scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <motion.span
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            🛒
          </motion.span>
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                className="absolute -top-1 -right-1 text-[10px] bg-black text-white rounded-full px-1 min-w-[18px] flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {user ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-700">{user.name}</span>
            <button
              onClick={() => navigate("/my-orders")}
              className="text-xs font-semibold underline hover:text-gray-700"
            >
              سفارش‌های من
            </button>
            {user.role === "admin" && (
              <button
                onClick={() => navigate("/admin")}
                className="text-xs font-semibold underline"
              >
                مدیریت
              </button>
            )}
            <button
              onClick={handleLogout}
              className="text-xs text-gray-600 hover:text-black"
            >
              خروج
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="text-xs font-semibold underline"
          >
            ورود
          </button>
        )}
        </div>

        {/* Search (desktop) */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 max-w-xl mx-4 items-center bg-white rounded-full shadow-sm px-4 py-2 min-w-0 flex"
        >
          <input
            className="flex-1 outline-none text-sm min-w-0"
            placeholder="جستجو در فروشگاه..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button
            type="submit"
            className="ml-3 px-3 py-1 rounded-full bg-emerald-400 text-xs font-semibold shrink-0"
          >
            جستجو
          </button>
        </form>

        {/* Logo (desktop left) */}
        <motion.div
          className="flex items-center gap-2 cursor-pointer shrink-0"
          onClick={() => navigate("/")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-emerald-400"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.8, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.span
            className="text-xl font-bold tracking-[0.25em]"
            whileHover={{ letterSpacing: "0.3em" }}
            transition={{ duration: 0.2 }}
          >
            MoroShop
          </motion.span>
        </motion.div>
      </div>

      {/* Mobile dropdown */}
      <div className="md:hidden">
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-16 left-4 right-4 bg-white rounded-2xl shadow border p-4 z-50"
            >
          <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
            <input
              className="flex-1 border rounded-full px-3 py-2 text-sm outline-none focus:border-black"
              placeholder="جستجو..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button className="px-4 py-2 rounded-full bg-emerald-400 text-xs font-semibold">
              جستجو
            </button>
          </form>

          <div className="flex flex-col gap-2 text-sm">
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/about");
              }}
              className="text-right"
            >
              درباره ما
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/blog");
              }}
              className="text-right"
            >
              بلاگ
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/faqs");
              }}
              className="text-right"
            >
              سؤالات متداول
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/contact");
              }}
              className="text-right"
            >
              تماس با ما
            </button>

            <div className="h-px bg-gray-100 my-2" />

            {user ? (
              <>
                <div className="text-xs text-gray-600">سلام، {user.name}</div>
                <button
                  className="text-right underline text-sm"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate("/my-orders");
                  }}
                >
                  سفارش‌های من
                </button>
                {user.role === "admin" && (
                  <button
                    className="text-right underline text-sm"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate("/admin");
                    }}
                  >
                    پنل ادمین
                  </button>
                )}
                <button
                  className="text-right text-red-600"
                  onClick={handleLogout}
                >
                  خروج
                </button>
              </>
            ) : (
              <button
                className="text-right underline"
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/login");
                }}
              >
                ورود
              </button>
            )}
          </div>
        </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
