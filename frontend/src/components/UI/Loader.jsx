export default function Loader({ label = "در حال ساخت فروشگاه…" }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-ink">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-brass/30 border-t-brass" />
      <p className="text-sm text-mist">{label}</p>
    </div>
  );
}
