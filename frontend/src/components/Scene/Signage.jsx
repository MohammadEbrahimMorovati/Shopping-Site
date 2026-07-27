import { Text } from "@react-three/drei";
import { AISLES, STORE_BOUNDS } from "../../utils/storeLayout.js";

export default function Signage() {
  return (
    <group>
      {AISLES.map((aisle) => (
        <group key={aisle.category}>
          <mesh position={[aisle.x, 4.4, STORE_BOUNDS.minZ + 1.05]}>
            <planeGeometry args={[3.2, 1.1]} />
            <meshStandardMaterial color="#1b1622" roughness={0.7} />
          </mesh>
          <Text
            position={[aisle.x, 4.4, STORE_BOUNDS.minZ + 1.15]}
            fontSize={0.9}
            color="#e6c877"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.02}
          >
            {aisle.label}
          </Text>
        </group>
      ))}

      <Text
        position={[0, 5.6, STORE_BOUNDS.maxZ - 1]}
        rotation={[0, Math.PI, 0]}
        fontSize={1.4}
        color="#e6c877"
        anchorX="center"
        anchorY="middle"
      >
        فروشگاه سه‌بعدی
      </Text>
    </group>
  );
}
