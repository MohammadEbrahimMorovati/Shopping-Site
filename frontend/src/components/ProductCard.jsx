import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";

const formatMoney = (n) => Number(n || 0).toFixed(2);

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const stockCount = useMemo(() => {
    if (typeof product.countInStock === "number") return product.countInStock;
    return product.inStock ? 99 : 0; // fallback برای مدل ساده
  }, [product]);

  const outOfStock = stockCount <= 0;

  const discountPercent = useMemo(() => {
    if (
      typeof product.discountPercent === "number" &&
      product.discountPercent > 0
    ) {
      return product.discountPercent;
    }
    if (product.oldPrice && product.oldPrice > product.price) {
      return Math.round(
        ((product.oldPrice - product.price) / product.oldPrice) * 100
      );
    }
    return 0;
  }, [product]);

  const handleAdd = () => {
    if (outOfStock) return;

    // اگر CartContext جدید داری که qty می‌گیرد، می‌توانی addToCart(product, 1)
    addToCart(product);

    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className="bg-white rounded-[32px] shadow-md p-4 flex flex-col hover:shadow-2xl"
    >
      <motion.div
        onClick={() => navigate(`/product/${product._id}`)}
        className="cursor-pointer"
        whileTap={{ scale: 0.98 }}
      >
        <motion.div
          className="relative w-full aspect-[4/4] rounded-[26px] overflow-hidden bg-[#f5f5ff] mb-4"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <motion.img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />

          {/* Badge تخفیف */}
          {discountPercent > 0 && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2,
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="absolute top-3 left-3 text-xs font-bold bg-black text-white px-2 py-1 rounded-full z-10"
            >
              -{discountPercent}%
            </motion.div>
          )}

          {/* Out of stock overlay */}
          {outOfStock && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center"
            >
              <span className="text-white text-xs font-semibold bg-black/60 px-3 py-2 rounded-full">
                ناموجود
              </span>
            </motion.div>
          )}
        </motion.div>

        <h3 className="font-semibold text-sm md:text-base">{product.title}</h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-bold text-sm md:text-base flex items-center gap-1">
            <span>{formatMoney(product.price)}</span>
            <span className="text-[11px] text-gray-500">تومان</span>
          </span>

          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-xs text-gray-400 line-through flex items-center gap-1">
              <span>{formatMoney(product.oldPrice)}</span>
              <span className="text-[10px]">تومان</span>
            </span>
          )}
        </div>

        {/* Stock کوچک */}
        {typeof product.countInStock === "number" && (
          <div className="mt-1 text-[11px] text-gray-500">
            موجودی: {product.countInStock} عدد
          </div>
        )}
      </motion.div>

      <motion.button
        onClick={handleAdd}
        disabled={outOfStock}
        whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0,0,0,0.2)" }}
        whileTap={{ scale: 0.95 }}
        animate={
          added ? { scale: [1, 1.1, 1], backgroundColor: "#10b981" } : {}
        }
        transition={{ duration: 0.3 }}
        className="mt-4 bg-black text-white text-xs md:text-sm rounded-full py-2 px-4 flex items-center justify-center gap-2 disabled:opacity-60 relative overflow-hidden"
      >
        <motion.span
          animate={added ? { rotate: [0, 360] } : {}}
          transition={{ duration: 0.5 }}
        >
          {added
            ? "افزوده شد ✅"
            : outOfStock
            ? "ناموجود"
            : "افزودن به سبد خرید"}
        </motion.span>
        <motion.span
          animate={added ? { x: [0, 5, 0], y: [0, -5, 0] } : {}}
          transition={{ duration: 0.5, repeat: added ? 1 : 0 }}
        >
          🛒
        </motion.span>
        {added && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-white rounded-full"
          />
        )}
      </motion.button>
    </motion.div>
  );
};

export default ProductCard;
