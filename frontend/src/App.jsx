import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import StorePage from "./pages/StorePage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import { useAuthStore } from "./store/useAuthStore.js";

export default function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Routes>
      <Route path="/" element={<StorePage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
}
