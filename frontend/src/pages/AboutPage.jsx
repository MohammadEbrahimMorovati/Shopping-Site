import Header from "../components/Header";
import Footer from "../components/Footer";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#f2f2ff] text-black">
      <Header />
      
      <main className="px-4 md:px-10 py-12 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">درباره ما</h1>
        
        <div className="space-y-6 text-sm md:text-base text-gray-700">
          <p>
            SIMPLE یک برند پوشاک مینیمال است که روی تولید آیتم‌های ضروری و
            باکیفیت تمرکز دارد تا کمد لباس شما ساده‌تر و کاربردی‌تر شود. ما به
            طراحی ماندگار، رویکردهای پایدار و متریال پریمیوم باور داریم.
          </p>
          
          <div>
            <h2 className="text-xl font-bold mb-3 mt-8">ماموریت ما</h2>
            <p>
              ماموریت ما ارائه آیتم‌های ضروریِ منتخب است که در طول زمان ارزش خود
              را حفظ کنند. ما کیفیت را به کمیت ترجیح می‌دهیم تا هر آیتمِ کمد شما
              هدفمند باشد و حس خوبی منتقل کند.
            </p>
          </div>
          
          <div>
            <h2 className="text-xl font-bold mb-3 mt-8">پایداری</h2>
            <p>
              ما به مد پایدار متعهد هستیم؛ از انتخاب متریال دوستدار محیط زیست تا
              کاهش ضایعات در فرآیند تولید. تلاش می‌کنیم اثرات زیست‌محیطی را کم
              کنیم و در عین حال کیفیت عالی ارائه دهیم.
            </p>
          </div>
          
          <div>
            <h2 className="text-xl font-bold mb-3 mt-8">اولویت با کیفیت</h2>
            <p>
              هر محصول با توجه به جزئیات طراحی شده و از متریال باکیفیت ساخته
              می‌شود. باور داریم سرمایه‌گذاری روی کیفیت یعنی ضایعات کمتر و رضایت
              بیشتر.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutPage;

