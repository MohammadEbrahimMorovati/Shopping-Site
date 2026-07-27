const SHELF_WIDTH = 0.9; // عمق قفسه (در راستای z)
const SHELF_THICKNESS = 0.9; // ضخامت در راستای x
const SHELF_HEIGHT = 3.2;

export default function ShelfRow({ shelves, color }) {
  return (
    <group>
      {shelves.map((shelf, i) => (
        <ShelfUnit key={i} x={shelf.x} z={shelf.z} facing={shelf.facing} color={color} />
      ))}
    </group>
  );
}

function ShelfUnit({ x, z, facing, color }) {
  return (
    <group position={[x, 0, z]}>
      {/* بدنه‌ی قفسه */}
      <mesh position={[0, SHELF_HEIGHT / 2, 0]} castShadow>
        <boxGeometry args={[SHELF_THICKNESS, SHELF_HEIGHT, SHELF_WIDTH]} />
        <meshStandardMaterial color="#3a2f24" roughness={0.75} metalness={0.05} />
      </mesh>

      {/* تخته‌های قفسه در ۳ تراز */}
      {[0.55, 1.55, 2.55].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <boxGeometry args={[SHELF_THICKNESS + 0.06, 0.06, SHELF_WIDTH + 0.06]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
      ))}

      {/* پایه */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[SHELF_THICKNESS + 0.1, 0.06, SHELF_WIDTH + 0.1]} />
        <meshStandardMaterial color="#0f0d10" roughness={0.9} />
      </mesh>
    </group>
  );
}
