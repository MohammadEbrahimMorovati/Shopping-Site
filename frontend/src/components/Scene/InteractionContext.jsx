import { createContext, useContext, useRef } from "react";

// یک رجیستری ساده و mutable که ProductDisplay ها object3D خودشون رو توش ثبت می‌کنن
// تا Player بتونه هر فریم روی این لیست raycast بزنه (چون با pointer lock، ماوس دیگه حرکت نمی‌کنه).
const InteractionContext = createContext(null);

export function InteractionProvider({ children }) {
  const registryRef = useRef(new Map()); // object3D -> product

  const api = useRef({
    register(object3D, product) {
      registryRef.current.set(object3D, product);
    },
    unregister(object3D) {
      registryRef.current.delete(object3D);
    },
    getObjects() {
      return Array.from(registryRef.current.keys());
    },
    getProductFor(object3D) {
      return registryRef.current.get(object3D);
    },
  }).current;

  return <InteractionContext.Provider value={api}>{children}</InteractionContext.Provider>;
}

export function useInteractionRegistry() {
  return useContext(InteractionContext);
}
