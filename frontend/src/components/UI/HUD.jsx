import { useUIStore } from "../../store/useUIStore.js";

export default function HUD() {
  const isLocked = useUIStore((s) => s.isLocked);
  const hoveredProduct = useUIStore((s) => s.hoveredProduct);
  const activeModal = useUIStore((s) => s.activeModal);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* نشونه‌گیر وسط صفحه */}
      {isLocked && (
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 shadow" />
      )}

      {/* راهنمای تعامل با محصول */}
      {isLocked && hoveredProduct && (
        <div className="absolute left-1/2 top-[58%] -translate-x-1/2 rounded-lg bg-panel/90 px-4 py-2 text-center shadow-lg backdrop-blur animate-fade-in">
          <p className="text-sm font-medium text-paper">{hoveredProduct.title}</p>
          <p className="text-xs text-brass">برای مشاهده کلیک کن</p>
        </div>
      )}

      {/* راهنمای حرکت */}
      {isLocked && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-1.5 text-xs text-mist backdrop-blur">
          حرکت با W A S D — نگاه با ماوس — دویدن با Shift — خروج با Esc
        </div>
      )}

      {/* درخواست شروع */}
      {!isLocked && !activeModal && (
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/60 text-center">
          <div className="rounded-2xl bg-panel/90 px-8 py-6 shadow-2xl">
            <p className="mb-1 text-lg font-semibold text-brass-2">برای ورود به فروشگاه کلیک کن</p>
            <p className="text-sm text-mist">
              با W A S D حرکت کن، با ماوس نگاه کن و روی محصولات کلیک کن تا ببینیشون
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
