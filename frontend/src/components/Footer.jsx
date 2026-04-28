const Footer = () => {
  return (
    <footer className="mt-16 px-4 md:px-10 pb-10 pt-8 bg-transparent">
      <div className="rounded-[32px] bg-white shadow-md px-6 md:px-12 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-lg font-bold tracking-[0.25em]">Moro</span>
          </div>
          <p className="text-xs text-gray-500 max-w-xs">
            مورو شاپ؛ تجربه خرید آنلاین لباس باکیفیت و مینیمال برای همه سلیقه‌ها.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">شرکت</h4>
          <ul className="space-y-1 text-xs text-gray-500">
            <li>درباره ما</li>
            <li>فروشگاه‌های ما</li>
            <li>فرصت‌های شغلی</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">منابع</h4>
          <ul className="space-y-1 text-xs text-gray-500">
            <li>بلاگ</li>
            <li>سؤالات متداول</li>
            <li>راهنمای سایز</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">پشتیبانی</h4>
          <ul className="space-y-1 text-xs text-gray-500">
            <li>مرکز پشتیبانی</li>
            <li>تماس با ما</li>
            <li>پیگیری سفارش</li>
          </ul>
        </div>
      </div>
      <p className="mt-4 text-[11px] text-gray-400 text-center">
        © {new Date().getFullYear()} مورو. کلیه حقوق این وب‌سایت محفوظ است.
      </p>
    </footer>
  );
};

export default Footer;
