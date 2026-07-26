import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [], // { productId, title, price, image, quantity, countInStock }

      addItem(product, quantity = 1) {
        const items = get().items;
        const existing = items.find((i) => i.productId === product._id);

        if (existing) {
          const nextQty = Math.min(
            existing.quantity + quantity,
            product.countInStock ?? 99
          );
          set({
            items: items.map((i) =>
              i.productId === product._id ? { ...i, quantity: nextQty } : i
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                productId: product._id,
                title: product.title,
                price: product.price,
                image: product.imageUrl,
                countInStock: product.countInStock ?? 99,
                quantity: Math.min(quantity, product.countInStock ?? 99),
              },
            ],
          });
        }
      },

      updateQuantity(productId, quantity) {
        set({
          items: get()
            .items.map((i) =>
              i.productId === productId
                ? { ...i, quantity: Math.max(1, Math.min(quantity, i.countInStock)) }
                : i
            ),
        });
      },

      removeItem(productId) {
        set({ items: get().items.filter((i) => i.productId !== productId) });
      },

      clear() {
        set({ items: [] });
      },

      totalItems() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },

      totalPrice() {
        return get().items.reduce((sum, i) => sum + i.quantity * i.price, 0);
      },
    }),
    { name: "shop3d-cart" }
  )
);
