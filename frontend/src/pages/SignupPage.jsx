import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

const SignupPage = () => {
  const { register, authLoading, error: authError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirm) {
      return setError("تمام فیلدها الزامی هستند");
    }

    if (form.password.length < 6) {
      return setError("رمز عبور باید حداقل ۶ کاراکتر باشد");
    }

    if (form.password !== form.confirm) {
      return setError("رمز عبور و تکرار آن یکسان نیست");
    }

    try {
      await register(form.name, form.email, form.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "ثبت نام ناموفق بود");
    }
  };

  const finalError = error || authError;

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header />

      <main className="flex justify-center items-center px-4 py-10">
        <form
          onSubmit={submitHandler}
          className="bg-white rounded-[32px] shadow-md px-8 py-8 w-full max-w-md"
        >
          <h1 className="text-2xl font-bold mb-6">ساخت حساب کاربری</h1>

          {finalError && (
            <p className="mb-3 text-xs text-red-500 bg-red-50 rounded-lg px-3 py-2">
              {finalError}
            </p>
          )}

          <div className="mb-4">
            <label className="text-xs font-medium mb-1 block">نام</label>
            <input
              type="text"
              autoComplete="name"
              className="w-full border rounded-full px-3 py-2 text-sm outline-none focus:border-black"
              placeholder="نام شما"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>

          <div className="mb-4">
            <label className="text-xs font-medium mb-1 block">ایمیل</label>
            <input
              type="email"
              autoComplete="email"
              className="w-full border rounded-full px-3 py-2 text-sm outline-none focus:border-black"
              placeholder="example@email.com"
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
            />
          </div>

          <div className="mb-4">
            <label className="text-xs font-medium mb-1 block">رمز عبور</label>
            <input
              type="password"
              autoComplete="new-password"
              className="w-full border rounded-full px-3 py-2 text-sm outline-none focus:border-black"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({ ...f, password: e.target.value }))
              }
            />
          </div>

          <div className="mb-6">
            <label className="text-xs font-medium mb-1 block">
              تکرار رمز عبور
            </label>
            <input
              type="password"
              autoComplete="new-password"
              className="w-full border rounded-full px-3 py-2 text-sm outline-none focus:border-black"
              placeholder="••••••••"
              value={form.confirm}
              onChange={(e) =>
                setForm((f) => ({ ...f, confirm: e.target.value }))
              }
            />
          </div>

          <button
            disabled={authLoading}
            className="w-full bg-black text-white rounded-full py-2 text-sm font-semibold disabled:opacity-60"
          >
            {authLoading ? "در حال ساخت حساب..." : "ثبت‌نام"}
          </button>

          <p className="mt-4 text-xs text-gray-500">
            قبلاً ثبت‌نام کرده‌اید؟{" "}
            <span
              className="underline cursor-pointer"
              onClick={() => navigate("/login")}
            >
              ورود
            </span>
          </p>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default SignupPage;
