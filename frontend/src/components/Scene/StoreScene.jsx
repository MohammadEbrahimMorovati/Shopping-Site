import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import StoreEnvironment from "./StoreEnvironment.jsx";
import ShelfRow from "./ShelfRow.jsx";
import ProductDisplay from "./ProductDisplay.jsx";
import Signage from "./Signage.jsx";
import Player from "./Player.jsx";
import { InteractionProvider } from "./InteractionContext.jsx";
import { AISLES, buildStoreLayout } from "../../utils/storeLayout.js";
import { buildColliders } from "../../utils/collision.js";

const AISLE_COLORS = {
  shoes: "#7a5a3a",
  clothing: "#4a5a7a",
  accessories: "#5a7a5f",
};

export default function StoreScene({ products }) {
  const { placedProducts, shelfUnitsByAisle } = useMemo(
    () => buildStoreLayout(products),
    [products]
  );
  const colliders = useMemo(() => buildColliders(shelfUnitsByAisle), [shelfUnitsByAisle]);

  return (
    <Canvas shadows camera={{ fov: 70, near: 0.1, far: 100 }} dpr={[1, 1.6]}>
      <color attach="background" args={["#0a0810"]} />
      <fog attach="fog" args={["#0a0810", 12, 42]} />
      <InteractionProvider>
        <Suspense fallback={null}>
          <StoreEnvironment />
          <Signage />
          {AISLES.map((aisle) => (
            <ShelfRow
              key={aisle.category}
              shelves={shelfUnitsByAisle[aisle.category]}
              color={AISLE_COLORS[aisle.category]}
            />
          ))}
          {placedProducts.map((entry) => (
            <ProductDisplay key={entry.product._id} entry={entry} />
          ))}
        </Suspense>
        <Player colliders={colliders} />
      </InteractionProvider>
    </Canvas>
  );
}
