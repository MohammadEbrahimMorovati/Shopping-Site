import { STORE_BOUNDS } from "../../utils/storeLayout.js";

const WIDTH = STORE_BOUNDS.maxX - STORE_BOUNDS.minX;
const DEPTH = STORE_BOUNDS.maxZ - STORE_BOUNDS.minZ;
const CENTER_X = (STORE_BOUNDS.maxX + STORE_BOUNDS.minX) / 2;
const CENTER_Z = (STORE_BOUNDS.maxZ + STORE_BOUNDS.minZ) / 2;
const WALL_HEIGHT = 6.5;

export default function StoreEnvironment() {
  return (
    <group>
      {/* نور محیط + نور اصلی سقفی */}
      <hemisphereLight args={["#fff3da", "#2a2416", 0.65]} />
      <ambientLight intensity={0.25} />

      {Array.from({ length: 5 }).map((_, i) => {
        const z = STORE_BOUNDS.minZ + ((i + 0.5) * DEPTH) / 5;
        return (
          <pointLight
            key={i}
            position={[CENTER_X, WALL_HEIGHT - 0.4, z]}
            intensity={22}
            distance={20}
            color="#ffe6b0"
            decay={2}
          />
        );
      })}

      {/* کف */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[CENTER_X, 0, CENTER_Z]} receiveShadow>
        <planeGeometry args={[WIDTH, DEPTH]} />
        <meshStandardMaterial color="#231f2b" roughness={0.55} metalness={0.15} />
      </mesh>

      {/* راهروی مرکزی روشن‌تر برای حس مسیر */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[CENTER_X, 0.01, CENTER_Z]}>
        <planeGeometry args={[WIDTH - 4, 1.6]} />
        <meshStandardMaterial color="#3a3245" roughness={0.6} />
      </mesh>

      {/* سقف */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[CENTER_X, WALL_HEIGHT, CENTER_Z]}>
        <planeGeometry args={[WIDTH, DEPTH]} />
        <meshStandardMaterial color="#0c0a12" roughness={1} />
      </mesh>

      {/* دیوارها */}
      <Wall position={[CENTER_X, WALL_HEIGHT / 2, STORE_BOUNDS.minZ]} size={[WIDTH, WALL_HEIGHT]} />
      <Wall
        position={[CENTER_X, WALL_HEIGHT / 2, STORE_BOUNDS.maxZ]}
        size={[WIDTH, WALL_HEIGHT]}
        rotationY={Math.PI}
      />
      <Wall
        position={[STORE_BOUNDS.minX, WALL_HEIGHT / 2, CENTER_Z]}
        size={[DEPTH, WALL_HEIGHT]}
        rotationY={Math.PI / 2}
      />
      <Wall
        position={[STORE_BOUNDS.maxX, WALL_HEIGHT / 2, CENTER_Z]}
        size={[DEPTH, WALL_HEIGHT]}
        rotationY={-Math.PI / 2}
      />
    </group>
  );
}

function Wall({ position, size, rotationY = 0 }) {
  return (
    <mesh position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#181420" roughness={0.9} side={2} />
    </mesh>
  );
}
