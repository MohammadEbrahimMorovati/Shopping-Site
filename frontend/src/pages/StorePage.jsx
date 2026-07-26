import { useProducts } from "../hooks/useProducts.js";
import { useUIStore } from "../store/useUIStore.js";
import StoreScene from "../components/Scene/StoreScene.jsx";
import Navbar from "../components/UI/Navbar.jsx";
import HUD from "../components/UI/HUD.jsx";
import Loader from "../components/UI/Loader.jsx";
import Toast from "../components/UI/Toast.jsx";
import ProductModal from "../components/UI/ProductModal.jsx";
import CartDrawer from "../components/UI/CartDrawer.jsx";
import AuthModal from "../components/UI/AuthModal.jsx";
import CheckoutModal from "../components/UI/CheckoutModal.jsx";
import OrdersModal from "../components/UI/OrdersModal.jsx";

export default function StorePage() {
  const { products, status, error } = useProducts();
  const activeModal = useUIStore((s) => s.activeModal);
  const selectedProduct = useUIStore((s) => s.selectedProduct);

  return (
    <div className="relative h-screen w-screen">
      {status === "loading" && <Loader />}

      {status === "error" && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-2 bg-ink px-6 text-center">
          <p className="text-red-300">{error}</p>
          <p className="text-sm text-mist">
            مطمئن شو بک‌اند روی آدرس تنظیم‌شده در VITE_API_URL در حال اجراست.
          </p>
        </div>
      )}

      {status === "ready" && <StoreScene products={products} />}

      <Navbar />
      <HUD />
      <Toast />

      {activeModal === "product" && <ProductModal product={selectedProduct} />}
      {activeModal === "cart" && <CartDrawer />}
      {activeModal === "auth" && <AuthModal />}
      {activeModal === "checkout" && <CheckoutModal />}
      {activeModal === "orders" && <OrdersModal />}
    </div>
  );
}
