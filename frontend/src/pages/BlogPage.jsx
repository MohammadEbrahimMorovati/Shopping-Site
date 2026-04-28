import Header from "../components/Header";
import Footer from "../components/Footer";

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "ساخت کمد لباس مینیمال",
      date: "۲۵ اسفند ۱۴۰۲",
      excerpt:
        "یاد بگیرید چطور با چند آیتم ضروری، یک کمد کپسیولی بسازید که برای موقعیت‌های مختلف جواب بدهد.",
    },
    {
      id: 2,
      title: "نکته‌هایی برای مد پایدار",
      date: "۲۰ اسفند ۱۴۰۲",
      excerpt:
        "راه‌های ساده‌ای را یاد بگیرید که انتخاب‌های پوشاک شما پایدارتر و دوستدار محیط زیست باشد.",
    },
    {
      id: 3,
      title: "پیش‌نمایش کالکشن بهار",
      date: "۱۵ اسفند ۱۴۰۲",
      excerpt:
        "یک نگاه اولیه به کالکشن جدید بهار با رنگ‌های تازه و طراحی‌های ماندگار داشته باشید.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f2f2ff] text-black">
      <Header />
      
      <main className="px-4 md:px-10 py-12 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">بلاگ</h1>
        
        <p className="text-sm md:text-base text-gray-600 mb-8">
          با جدیدترین مطالب دنیای مد، نکته‌های استایلینگ و داستان‌های برندها
          همراه باشید. اینجا یاد می‌گیرید چطور یک کمد مینیمال بسازید که با
          سلیقه شخصی‌تان هماهنگ باشد.
        </p>
        
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-[32px] shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-xs text-emerald-500 font-semibold mb-2">
                {post.date}
              </div>
              <h2 className="text-xl font-bold mb-3">{post.title}</h2>
              <p className="text-sm text-gray-600">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPage;

