import Header from "../components/Header";
import Footer from "../components/Footer";

const FAQsPage = () => {
  const faqs = [
    {
      question: "شرایط مرجوعی شما چیست؟",
      answer:
        "امکان مرجوعی تا ۳۰ روز برای کالاهای استفاده‌نشده (با تگ) وجود دارد. کالا باید در شرایط اولیه باشد. برای ثبت درخواست مرجوعی با پشتیبانی تماس بگیرید.",
    },
    {
      question: "چطور سفارش خود را پیگیری کنم؟",
      answer:
        "پس از ارسال سفارش، کد پیگیری برای شما ارسال می‌شود. با این کد می‌توانید وضعیت سفارش را از طریق سایت پیگیری کنید.",
    },
    {
      question: "ارسال بین‌المللی دارید؟",
      answer:
        "بله، برای بسیاری از کشورها ارسال انجام می‌شود. هزینه و زمان ارسال بسته به مقصد متفاوت است.",
    },
    {
      question: "چه روش‌های پرداختی را می‌پذیرید؟",
      answer:
        "روش‌های پرداخت امن در دسترس است و همه تراکنش‌ها به صورت رمزنگاری‌شده انجام می‌شود.",
    },
    {
      question: "ارسال چقدر زمان می‌برد؟",
      answer:
        "زمان ارسال بسته به شهر و مقصد متفاوت است و معمولاً بین چند روز کاری تا یک هفته زمان می‌برد.",
    },
    {
      question: "می‌توانم سفارش را تغییر یا لغو کنم؟",
      answer:
        "تا مدت کوتاهی پس از ثبت سفارش امکان تغییر/لغو وجود دارد. پس از آن برای بررسی با پشتیبانی تماس بگیرید.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2f2ff] text-black">
      <Header />
      
      <main className="px-4 md:px-10 py-12 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">سؤالات متداول</h1>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-[32px] shadow-md p-6"
            >
              <h2 className="text-lg font-semibold mb-2">{faq.question}</h2>
              <p className="text-sm text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default FAQsPage;

