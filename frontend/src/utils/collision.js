import { STORE_BOUNDS } from "./storeLayout.js";

const SHELF_HALF_X = 0.45; // نصف ضخامت قفسه
const SHELF_HALF_Z = 0.95; // نصف عمق ردیف قفسه

export function buildColliders(shelfUnitsByAisle) {
  const boxes = [];
  Object.values(shelfUnitsByAisle).forEach((shelves) => {
    shelves.forEach((shelf) => {
      boxes.push({ x: shelf.x, z: shelf.z, hx: SHELF_HALF_X, hz: SHELF_HALF_Z });
    });
  });
  return boxes;
}

// برخورد دایره (بازیکن) با جعبه‌های محوری - بازیکن رو به بیرون هل می‌ده
export function resolveCollisions(x, z, radius, boxes) {
  let px = x;
  let pz = z;

  for (const box of boxes) {
    const closestX = Math.max(box.x - box.hx, Math.min(px, box.x + box.hx));
    const closestZ = Math.max(box.z - box.hz, Math.min(pz, box.z + box.hz));
    const dx = px - closestX;
    const dz = pz - closestZ;
    const distSq = dx * dx + dz * dz;

    if (distSq < radius * radius) {
      const dist = Math.sqrt(distSq) || 0.0001;
      const push = radius - dist;
      px += (dx / dist) * push;
      pz += (dz / dist) * push;
    }
  }

  const margin = radius + 0.3;
  px = Math.max(STORE_BOUNDS.minX + margin, Math.min(STORE_BOUNDS.maxX - margin, px));
  pz = Math.max(STORE_BOUNDS.minZ + margin, Math.min(STORE_BOUNDS.maxZ - margin, pz));

  return [px, pz];
}
