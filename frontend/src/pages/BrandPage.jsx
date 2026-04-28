import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../lib/productsApi";

// اطلاعات برندها
const brandInfo = {
  nike: {
    name: "Nike",
    description:
      "نایک یکی از بزرگ‌ترین برندهای جهانی در کفش و پوشاک ورزشی است و با شعار «Just Do It» الهام‌بخش ورزشکاران در سراسر دنیاست.",
    history:
      "نایک در سال ۱۹۶۴ توسط بیل باورمن و فیل نایت تأسیس شد و فعالیت خود را با نام Blue Ribbon Sports آغاز کرد. نوآوری‌هایی مانند زیره وافل و فناوری Air نقش مهمی در رشد این برند داشت. امروز نایک از شناخته‌شده‌ترین برندهای ورزشی جهان است.",
    founded: "1964",
    founder: "Bill Bowerman & Phil Knight",
    headquarters: "Beaverton, Oregon, USA",
  },
  adidas: {
    name: "Adidas",
    description:
      "آدیداس با شعار «Impossible is Nothing» محصولات ورزشی و لایف‌استایل را با تمرکز بر نوآوری برای ورزشکاران و علاقه‌مندان مد تولید می‌کند.",
    history:
      "آدیداس در سال ۱۹۴۹ توسط آدولف داسلر تأسیس شد و بیش از ۷۰ سال در خط مقدم نوآوری‌های ورزشی بوده است. این برند با لوگوی سه‌خط شناخته می‌شود و حامی بسیاری از ورزشکاران و رویدادهای بزرگ ورزشی بوده است.",
    founded: "1949",
    founder: "Adolf Dassler",
    headquarters: "Herzogenaurach, Germany",
  },
  puma: {
    name: "Puma",
    description:
      "پوما با شعار «Forever Faster» ترکیبی از عملکرد و استایل را در محصولات ورزشی و روزمره ارائه می‌دهد.",
    history:
      "پوما در سال ۱۹۴۸ توسط رودولف داسلر تأسیس شد و به یکی از بازیگران مهم صنعت ورزش تبدیل شد. طراحی‌های نوآورانه و همکاری با ورزشکاران مطرح از ویژگی‌های شناخته‌شده این برند است.",
    founded: "1948",
    founder: "Rudolf Dassler",
    headquarters: "Herzogenaurach, Germany",
  },
  "red bull": {
    name: "Red Bull",
    description:
      "ردبول یک برند جهانی نوشیدنی انرژی‌زا است که با شعار «Gives You Wings» در حوزه ورزش‌های هیجانی و رویدادهای بزرگ فعالیت گسترده دارد.",
    history:
      "ردبول در سال ۱۹۸۷ تأسیس شد و به نمادی از سبک زندگی پرانرژی و ورزش‌های هیجانی تبدیل شده است. حمایت از تیم‌های فرمول ۱ و ورزشکاران حرفه‌ای نقش مهمی در هویت برند آن داشته است.",
    founded: "1987",
    founder: "Dietrich Mateschitz",
    headquarters: "Fuschl am See, Austria",
  },
  "d&g": {
    name: "Dolce & Gabbana",
    description:
      "Dolce & Gabbana یک خانه مد لوکس ایتالیایی است که با طراحی‌های جسورانه و زیبایی‌شناسی مدیترانه‌ای شناخته می‌شود.",
    history:
      "این برند در سال ۱۹۸۵ توسط دومنیکو دولچه و استفانو گابانا تأسیس شد و به یکی از نام‌های معتبر دنیای مد تبدیل شد. طراحی‌های پرجزئیات و لوکس، امضای اصلی D&G است.",
    founded: "1985",
    founder: "Domenico Dolce & Stefano Gabbana",
    headquarters: "Milan, Italy",
  },
  "new balance": {
    name: "New Balance",
    description:
      "نیو بالانس روی راحتی و عملکرد در هر قدم تمرکز دارد و کفش‌های ورزشی و روزمره باکیفیت تولید می‌کند.",
    history:
      "نیو بالانس در سال ۱۹۰۶ فعالیت خود را با تولید پشتیبان قوس کف پا آغاز کرد و به‌مرور به یکی از تولیدکنندگان بزرگ کفش ورزشی تبدیل شد. کیفیت ساخت و تنوع سایزبندی از ویژگی‌های شاخص این برند است.",
    founded: "1906",
    founder: "William J. Riley",
    headquarters: "Boston, Massachusetts, USA",
  },
  "calvin klein": {
    name: "Calvin Klein",
    description:
      "کالوین کلاین یک برند لوکس مینیمال است که با خطوط ساده و زیبایی‌شناسی مدرن شناخته می‌شود.",
    history:
      "این برند در سال ۱۹۶۸ توسط کالوین کلاین تأسیس شد و به یکی از نمادهای مد آمریکایی تبدیل شد. طراحی‌های مینیمال و کمپین‌های تبلیغاتی شناخته‌شده، نقش مهمی در محبوبیت آن داشته‌اند.",
    founded: "1968",
    founder: "Calvin Klein",
    headquarters: "New York, USA",
  },
  columbia: {
    name: "Columbia",
    description:
      "کلمبیا با شعار «Tested Tough» پوشاک و تجهیزات فضای باز را برای علاقه‌مندان ماجراجویی تولید می‌کند.",
    history:
      "کلمبیا در سال ۱۹۳۸ تأسیس شد و دهه‌هاست که در حوزه پوشاک و تجهیزات Outdoor فعالیت دارد. فناوری‌هایی مانند Omni-Heat و Omni-Tech به افزایش راحتی و عملکرد محصولات این برند کمک کرده‌اند.",
    founded: "1938",
    founder: "Gert Boyle",
    headquarters: "Portland, Oregon, USA",
  },
  simple: {
    name: "SIMPLE",
    description:
      "آیتم‌های ضروری مینیمال با حس پریمیوم؛ طراحی‌شده برای ساده‌کردن کمد لباس شما.",
    history:
      "SIMPLE یک برند مینیمال است که روی تولید آیتم‌های ضروری و باکیفیت تمرکز دارد. ما به طراحی ماندگار، رویکردهای پایدار و متریال باکیفیت باور داریم.",
    founded: "2020",
    founder: "SIMPLE Team",
    headquarters: "New York, USA",
  },
};

const BrandPage = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const brandName = decodeURIComponent(name || "").toLowerCase();
  const brand = brandInfo[brandName] || {
    name: brandName.charAt(0).toUpperCase() + brandName.slice(1),
    description: "مجموعه‌ای از محصولات این برند را در فروشگاه ما مشاهده کنید.",
    history: "برندی معتبر با تمرکز بر کیفیت و نوآوری.",
    founded: "نامشخص",
    founder: "نامشخص",
    headquarters: "نامشخص",
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const { products: list } = await getProducts({
          brand: brand.name,
          limit: 50,
        });
        setProducts(list);
      } catch (err) {
        setError("خطا در دریافت محصولات");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [brand.name]);

  return (
    <div className="min-h-screen bg-[#f2f2ff] text-black">
      <Header />

      <main className="px-4 md:px-10 py-8">
        {/* Brand Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-xs text-gray-600 hover:text-black mb-4 inline-flex items-center gap-1"
          >
            ← بازگشت
          </button>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{brand.name}</h1>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl">
            {brand.description}
          </p>
        </div>

        {/* Brand Info Section */}
        <div className="bg-white rounded-[32px] shadow-md p-6 md:p-8 mb-8">
          <h2 className="text-xl font-bold mb-4">درباره {brand.name}</h2>
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <h3 className="font-semibold text-black mb-2">تاریخچه</h3>
              <p>{brand.history}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <h4 className="font-semibold text-black mb-1">سال تأسیس</h4>
                <p>{brand.founded}</p>
              </div>
              <div>
                <h4 className="font-semibold text-black mb-1">بنیان‌گذار</h4>
                <p>{brand.founder}</p>
              </div>
              <div>
                <h4 className="font-semibold text-black mb-1">دفتر مرکزی</h4>
                <p>{brand.headquarters}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              محصولات {brand.name} ({products.length})
            </h2>
          </div>

          {error && (
            <div className="mb-4 bg-red-50 text-red-700 border border-red-200 rounded-2xl p-3 text-sm">
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-sm text-gray-600">در حال بارگذاری محصولات...</p>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-gray-600 mb-4">
                محصولی برای {brand.name} پیدا نشد.
              </p>
              <button
                onClick={() => navigate("/shop")}
                className="text-sm font-semibold underline text-emerald-600"
              >
                مشاهده همه محصولات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BrandPage;

