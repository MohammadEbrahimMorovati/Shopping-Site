import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMe = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  const login = async (email, password) => {
    try {
      setAuthLoading(true);
      setError(null);

      const { data } = await api.post("/auth/login", { email, password });
      setUser(data.user);
    } catch (err) {
      setError(err.response?.data?.message || "ورود ناموفق بود");
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      setAuthLoading(true);
      setError(null);

      const { data } = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      setUser(data.user);
    } catch (err) {
      setError(err.response?.data?.message || "ثبت‌نام ناموفق بود");
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      authLoading,
      error,
      isAdmin: user?.role === "admin",
      login,
      register,
      logout,
    }),
    [user, loading, authLoading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth باید داخل AuthProvider استفاده شود");
  }
  return context;
};
