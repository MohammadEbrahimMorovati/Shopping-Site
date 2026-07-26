// نقشه‌ی فروشگاه: سه راهرو (کفش / پوشاک / اکسسوری)، هر راهرو دو ردیف قفسه‌ی رو‌به‌رو
// این ماژول فقط ریاضیات چیدمان رو تولید می‌کنه، هیچ رندری اینجا انجام نمی‌شه.

export const STORE_BOUNDS = { minX: -21, maxX: 21, minZ: -30, maxZ: 26 };

export const AISLES = [
  { category: "shoes", label: "کفش", x: -13 },
  { category: "clothing", label: "پوشاک", x: 0 },
  { category: "accessories", label: "اکسسوری", x: 13 },
];

const AISLE_Z_START = -22;
const AISLE_Z_END = 18;
const SHELF_SPACING = 4.2;
const SHELF_HALF_WIDTH = 1.9; // فاصله‌ی افقی هر ردیف قفسه از مرکز راهرو
const LEVELS = [0.55, 1.55, 2.55]; // ارتفاع قفسه‌ها از کف
const SLOTS_PER_SHELF = 2; // چند محصول در هر تراز از هر قفسه جا می‌گیرن

function shelfPositionsForAisle(aisleX) {
  const positions = [];
  for (let z = AISLE_Z_START; z <= AISLE_Z_END; z += SHELF_SPACING) {
    positions.push({ x: aisleX - SHELF_HALF_WIDTH, z, facing: 1 }); // رو به +x (داخل راهرو)
    positions.push({ x: aisleX + SHELF_HALF_WIDTH, z, facing: -1 }); // رو به -x
  }
  return positions;
}

// یک آرایه از "اسلات" برای هر راهرو می‌سازه: {x, z, facing, level}
function slotsForAisle(aisleX) {
  const shelves = shelfPositionsForAisle(aisleX);
  const slots = [];
  shelves.forEach((shelf, shelfIndex) => {
    LEVELS.forEach((level) => {
      for (let s = 0; s < SLOTS_PER_SHELF; s++) {
        slots.push({
          shelfIndex,
          x: shelf.x,
          z: shelf.z + (s - (SLOTS_PER_SHELF - 1) / 2) * 1.15,
          y: level,
          facing: shelf.facing,
        });
      }
    });
  });
  return slots;
}

// محصولات رو بر اساس category به راهروها تقسیم می‌کنه و به هر کدوم یک اسلات فیزیکی می‌ده
export function buildStoreLayout(products) {
  const byCategory = { shoes: [], clothing: [], accessories: [] };
  products.forEach((p) => {
    const cat = byCategory[p.category] ? p.category : "clothing";
    byCategory[cat].push(p);
  });

  const placedProducts = [];
  const shelfUnitsByAisle = {};

  AISLES.forEach((aisle) => {
    const slots = slotsForAisle(aisle.x);
    const list = byCategory[aisle.category];

    // تعداد قفسه‌های لازم برای همه‌ی محصولات این دسته
    const shelfPositions = shelfPositionsForAisle(aisle.x);
    shelfUnitsByAisle[aisle.category] = shelfPositions;

    list.forEach((product, idx) => {
      const slot = slots[idx % slots.length];
      // اگر محصولات بیشتر از اسلات‌ها باشن، محصولات اضافه رو کمی جابه‌جا می‌کنیم که روی هم نیفتن
      const stackOffset = Math.floor(idx / slots.length) * 0.02;
      placedProducts.push({
        product,
        aisle: aisle.category,
        position: [slot.x + stackOffset, slot.y, slot.z],
        facing: slot.facing,
      });
    });
  });

  return { placedProducts, shelfUnitsByAisle };
}
