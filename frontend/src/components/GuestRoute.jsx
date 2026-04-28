import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center">در حال بارگذاری...</div>;
  if (user) return <Navigate to="/" replace />;
  return children;
};

export default GuestRoute;
