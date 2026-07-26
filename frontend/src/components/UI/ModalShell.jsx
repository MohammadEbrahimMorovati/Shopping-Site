export default function ModalShell({ onClose, children, maxWidth = "max-w-md", side = false }) {
  return (
    <div
      className="pointer-events-auto fixed inset-0 z-40 flex items-stretch justify-end bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      style={side ? {} : { alignItems: "center", justifyContent: "center" }}
    >
      <div
        className={`h-full ${side ? "w-full sm:w-[420px]" : `w-full ${maxWidth} h-fit max-h-[88vh] my-auto mx-4 rounded-2xl`} overflow-y-auto scrollbar-thin bg-panel shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
