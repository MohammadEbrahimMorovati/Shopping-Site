// client/src/components/HeroSection.jsx
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const HeroSection = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/shop");
  };

  const HERO_BG =
    "/image/nat.jpg";
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="px-4 md:px-10 mt-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="rounded-[40px] min-h-[520px] shadow-[0_25px_80px_rgba(0,0,0,0.18)] px-6 md:px-12 py-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/55 to-black/15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.14),transparent_26%)]" />
        <div className="absolute left-[-10%] top-[-18%] h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[15%] h-72 w-72 rounded-full bg-black/30 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 relative z-10 text-white max-w-2xl"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.4,
            }}
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="inline-flex items-center gap-2 bg-white/12 backdrop-blur-xl border border-white/15 text-white px-3 py-1.5 rounded-full text-xs font-semibold mb-5 shadow"
          >
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="rounded-full bg-red-500 px-2 py-0.5"
            >
              -50%
            </motion.span>
            <span>کالکشن جدید با ارسال سریع</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              خرید آنلاین
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              از مورو شاپ
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.8,
              }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="inline-block bg-white text-black px-4 py-1.5 rounded-2xl mt-4 border border-white/10 shadow-lg"
            >
              استایل مدرن
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-6 text-sm md:text-base text-white/85 max-w-xl leading-7"
          >
            انتخابی از کفش، هودی و آیتم‌های روزمره با ظاهر مینیمال، کیفیت بالا
            و تخفیف‌های واقعی برای خریدی سریع و مطمئن.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl px-4 py-3 min-w-[140px]">
              <div className="text-2xl font-extrabold">+120</div>
              <div className="text-xs text-white/75 mt-1">محصول ترند</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl px-4 py-3 min-w-[140px]">
              <div className="text-2xl font-extrabold">48H</div>
              <div className="text-xs text-white/75 mt-1">ارسال سریع</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl px-4 py-3 min-w-[140px]">
              <div className="text-2xl font-extrabold">4.9</div>
              <div className="text-xs text-white/75 mt-1">رضایت کاربران</div>
            </div>
          </motion.div>

          <motion.button
            onClick={handleClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              y: -2,
            }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 inline-flex items-center gap-2 bg-white text-black px-7 py-3 rounded-full text-sm font-semibold shadow-[0_12px_35px_rgba(255,255,255,0.18)] hover:bg-white/90"
          >
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              مشاهده محصولات
            </motion.span>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            >
              »»
            </motion.span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden md:flex flex-1 items-center justify-center relative z-10"
        >
          <div className="w-full max-w-md space-y-4">
            <div className="mr-auto w-[72%] rounded-[28px] border border-white/20 bg-white/12 backdrop-blur-2xl shadow-[0_20px_70px_rgba(0,0,0,0.35)] p-5">
              <div className="text-xs text-white/70 mb-2">ترند هفته</div>
              <div className="text-2xl font-extrabold text-white">
                استایل‌های مینیمال برای هر روز
              </div>
              <div className="mt-3 text-sm text-white/75 leading-6">
                ترکیبی از طراحی مدرن، کیفیت بالا و موجودی محدود.
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-white/80">
                <span>شروع از 990,000 تومان</span>
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-1 text-emerald-200">
                  موجود
                </span>
              </div>
            </div>

            <div className="ml-auto w-[58%] rounded-[24px] border border-white/20 bg-black/20 backdrop-blur-xl p-4 shadow-[0_15px_50px_rgba(0,0,0,0.25)]">
              <div className="text-xs text-white/65">پیشنهاد اختصاصی</div>
              <div className="mt-2 text-lg font-bold text-white">ارسال رایگان</div>
              <div className="mt-1 text-xs text-white/70">
                برای سفارش‌های منتخب این هفته
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;
