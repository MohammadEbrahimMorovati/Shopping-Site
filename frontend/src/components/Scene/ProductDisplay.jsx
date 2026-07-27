import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useInteractionRegistry } from "./InteractionContext.jsx";
import { resolveImageUrl } from "../../lib/api.js";
import { useUIStore } from "../../store/useUIStore.js";

const CARD_WIDTH = 0.85;
const CARD_HEIGHT = 0.85;

export default function ProductDisplay({ entry }) {
  const { product, position, facing } = entry;
  const groupRef = useRef();
  const registry = useInteractionRegistry();
  const [texture, setTexture] = useState(null);
  const hoveredProduct = useUIStore((s) => s.hoveredProduct);
  const isHovered = hoveredProduct?._id === product._id;

  const imageUrl = useMemo(() => resolveImageUrl(product.imageUrl), [product.imageUrl]);

  useEffect(() => {
    if (!imageUrl) return undefined;
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    loader.load(
      imageUrl,
      (tex) => {
        if (cancelled) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        setTexture(tex);
      },
      undefined,
      () => {
        /* آدرس عکس نامعتبره، پلاسهولدر رنگی جایگزینش می‌شه */
      }
    );
    return () => {
      cancelled = true;
    };
  }, [imageUrl]);

  useEffect(() => {
    const object3D = groupRef.current;
    if (!object3D || !registry) return undefined;
    registry.register(object3D, product);
    return () => registry.unregister(object3D);
  }, [registry, product]);

  const rotationY = facing > 0 ? Math.PI / 2 : -Math.PI / 2;
  const outOfStock = (product.countInStock ?? 0) <= 0;

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      {/* پایه‌ی نمایش محصول - از سطح قفسه کمی جلوتره */}
      <mesh position={[0.05, 0, 0]}>
        <boxGeometry args={[0.08, CARD_HEIGHT, CARD_WIDTH]} />
        <meshStandardMaterial color="#0a0a0d" roughness={0.6} />
      </mesh>

      {/* عکس محصول */}
      <mesh position={[0.1, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[CARD_WIDTH * 0.92, CARD_HEIGHT * 0.92]} />
        {texture ? (
          <meshStandardMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color={outOfStock ? "#3a2a2a" : placeholderColor(product)} />
        )}
      </mesh>

      {/* هاله‌ی هایلایت وقتی زیر نشونه‌گیره */}
      {isHovered && !outOfStock && (
        <mesh position={[0.02, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <ringGeometry args={[CARD_WIDTH * 0.62, CARD_WIDTH * 0.7, 32]} />
          <meshBasicMaterial color="#e6c877" toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

function placeholderColor(product) {
  const palette = ["#8a6d5c", "#5c6b8a", "#6b8a5c", "#8a5c7f", "#8a835c"];
  const idx = Math.abs(hashCode(product.title || product._id)) % palette.length;
  return palette[idx];
}

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
