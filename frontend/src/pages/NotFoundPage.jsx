import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f2f2ff]">
      <Header />
      <main className="px-4 md:px-10 py-16 text-center">
        <h1 className="text-3xl font-bold mb-3">404</h1>
        <p className="text-sm text-gray-600 mb-6">این صفحه پیدا نشد.</p>
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white rounded-full px-6 py-2 text-sm font-semibold"
        >
          بازگشت به صفحه اصلی
        </button>
      </main>
      <Footer />
    </div>
  );
};

export default NotFoundPage;
