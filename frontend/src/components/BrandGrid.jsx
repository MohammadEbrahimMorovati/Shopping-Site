// client/src/components/BrandGrid.jsx
import { useNavigate } from "react-router-dom";

const brands = [
  { name: "Nike", color: "#111827" },
  { name: "Adidas", color: "#111827" },
  { name: "Puma", color: "#222222" },
  { name: "Red Bull", color: "#b91c1c" },
  { name: "D&G", color: "#111827" },
  { name: "New Balance", color: "#1d4ed8" },
  { name: "Calvin Klein", color: "#111827" },
  { name: "Columbia", color: "#0369a1" },
];

const BrandGrid = () => {
  const navigate = useNavigate();

  const handleBrandClick = (brandName) => {
    navigate(`/brand/${encodeURIComponent(brandName)}`);
  };

  return (
    <section className="px-4 md:px-10 mt-14 mb-20">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-8">
        کالکشن جدید برندها
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {brands.map((b) => (
          <button
            key={b.name}
            onClick={() => handleBrandClick(b.name)}
            className="rounded-[24px] h-24 flex items-center justify-center text-white text-lg font-semibold shadow-lg cursor-pointer active:scale-[0.99] hover:opacity-95"
            style={{ backgroundColor: b.color }}
          >
            {b.name}
          </button>
        ))}
      </div>
    </section>
  );
};

export default BrandGrid;
