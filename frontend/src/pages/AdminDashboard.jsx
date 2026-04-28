import { Routes, Route, Navigate } from "react-router-dom";
import Header from "../components/Header";
import AdminSidebar from "../components/AdminSidebar";
import AdminProducts from "./AdminProducts";
import AdminOrders from "./AdminOrders";
import AdminUsers from "./AdminUsers";
import { useAuth } from "../context/AuthContext";

const AdminHome = () => (
  <div className="text-sm text-gray-600">به پنل مدیریت خوش آمدید.</div>
);

const AdminDashboard = () => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        در حال بارگذاری پنل مدیریت...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header />

      <main className="px-4 md:px-10 py-8 flex gap-6">
        <AdminSidebar />

        <div className="flex-1 bg-white rounded-[32px] shadow-md p-6">
          <Routes>
            <Route index element={<AdminHome />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
