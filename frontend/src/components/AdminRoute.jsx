import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="p-8 text-center">در حال بارگذاری...</div>;
  }

  // اگر لاگین نیست → login با مسیر برگشت
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // اگر لاگین هست ولی ادمین نیست → صفحه اصلی (یا Unauthorized)
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
