import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "cart_items";
const MONGO_ID_REGEX = /^[a-f\d]{24}$/i;

const isValidProduct = (product) => {
  if (!product || typeof product !== "object") return false;
  if (!MONGO_ID_REGEX.test(String(product._id || ""))) return false;
  if (typeof product.price !== "number" || product.price < 0) return false;
  if (typeof product.countInStock !== "number" || product.countInStock < 0) {
    return false;
  }

  return typeof product.title === "string" && typeof product.imageUrl === "string";
};

const sanitizeCartItems = (value) => {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (item) =>
        item &&
        typeof item === "object" &&
        isValidProduct(item.product) &&
        Number.isFinite(Number(item.quantity))
    )
    .map((item) => ({
      product: item.product,
      quantity: Math.min(
        Math.max(Math.floor(Number(item.quantity)), 1),
        item.product.countInStock
      ),
    }))
    .filter((item) => item.quantity > 0);
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? sanitizeCartItems(JSON.parse(stored)) : [];
    } catch {
      return [];
    }
  });

  // Persist a cleaned cart so stale mock items disappear automatically.
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (product, qty = 1) => {
    if (!isValidProduct(product)) return;

    setItems((prev) => {
      const existing = prev.find((it) => it.product._id === product._id);

      if (existing) {
        const newQty = existing.quantity + qty;
        if (newQty > product.countInStock) return prev;

        return prev.map((it) =>
          it.product._id === product._id ? { ...it, quantity: newQty } : it
        );
      }

      if (qty > product.countInStock) return prev;

      return [...prev, { product, quantity: qty }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.product._id === productId
            ? {
                ...it,
                quantity: Math.min(
                  Math.max(quantity, 1),
                  it.product.countInStock
                ),
              }
            : it
        )
        .filter((it) => it.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((it) => it.product._id !== productId));
  };

  const clearCart = () => setItems([]);

  // 🧮 Prices
  const itemsPrice = useMemo(
    () => items.reduce((sum, it) => sum + it.product.price * it.quantity, 0),
    [items]
  );

  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Number((itemsPrice * 0.09).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  // 🧾 Ready for Order API
  const orderItems = items.map((it) => ({
    product: it.product._id,
    quantity: it.quantity,
  }));

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
        orderItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart باید داخل CartProvider استفاده شود");
  }
  return context;
};
