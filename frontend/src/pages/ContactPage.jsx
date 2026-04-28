import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    alert("پیام شما با موفقیت ثبت شد. به زودی با شما تماس می‌گیریم.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#f2f2ff] text-black">
      <Header />
      
      <main className="px-4 md:px-10 py-12 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">تماس با ما</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">راه‌های ارتباطی</h2>
            <div className="space-y-3 text-sm text-gray-600">
              <div>
                <p className="font-semibold text-black">ایمیل</p>
                <p>support@simple.com</p>
              </div>
              <div>
                <p className="font-semibold text-black">تلفن</p>
                <p>+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="font-semibold text-black">آدرس</p>
                <p>123 Fashion Street<br />New York, NY 10001</p>
              </div>
              <div>
                <p className="font-semibold text-black">ساعات پاسخ‌گویی</p>
                <p>
                  دوشنبه تا جمعه: ۹ تا ۱۸
                  <br />
                  شنبه: ۱۰ تا ۱۶
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">ارسال پیام</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="نام شما"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-black text-sm"
              />
              <input
                type="email"
                placeholder="ایمیل شما"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-black text-sm"
              />
              <textarea
                placeholder="متن پیام"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
                rows={5}
                className="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:outline-none focus:border-black text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full bg-black text-white rounded-full py-2 px-4 text-sm font-semibold hover:bg-gray-800 transition"
              >
                ارسال پیام
              </button>
            </form>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ContactPage;

