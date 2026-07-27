import { create } from "zustand";

export const useUIStore = create((set) => ({
  activeModal: null, // null | "auth" | "cart" | "checkout" | "orders" | "product"
  selectedProduct: null,
  hoveredProduct: null,
  isLocked: false,
  toast: null,

  openModal(name, payload = null) {
    set({ activeModal: name, selectedProduct: payload });
  },
  closeModal() {
    set({ activeModal: null, selectedProduct: null });
  },
  setHoveredProduct(product) {
    set({ hoveredProduct: product });
  },
  setLocked(locked) {
    set({ isLocked: locked });
  },
  showToast(message, tone = "ok") {
    const id = Date.now();
    set({ toast: { id, message, tone } });
    setTimeout(() => {
      set((state) => (state.toast?.id === id ? { toast: null } : {}));
    }, 2600);
  },
}));
