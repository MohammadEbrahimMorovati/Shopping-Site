import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";
import { useUIStore } from "../../store/useUIStore.js";
import { useInteractionRegistry } from "./InteractionContext.jsx";
import { resolveCollisions } from "../../utils/collision.js";

const EYE_HEIGHT = 1.7;
const WALK_SPEED = 4.4;
const RUN_SPEED = 7.2;
const PLAYER_RADIUS = 0.45;
const MAX_INTERACT_DISTANCE = 4.5;
const START_POSITION = [0, EYE_HEIGHT, 20];

export default function Player({ colliders }) {
  const { camera } = useThree();
  const controlsRef = useRef(null);
  const keys = useRef({});
  const raycaster = useRef(new THREE.Raycaster());
  const forwardDir = useRef(new THREE.Vector3());
  const lastHoveredId = useRef(null);

  const registry = useInteractionRegistry();
  const activeModal = useUIStore((s) => s.activeModal);
  const setLocked = useUIStore((s) => s.setLocked);
  const setHoveredProduct = useUIStore((s) => s.setHoveredProduct);
  const openModal = useUIStore((s) => s.openModal);

  useEffect(() => {
    camera.position.set(...START_POSITION);
    camera.rotation.set(0, Math.PI, 0);
  }, [camera]);

  // کلیک روی صحنه: اگر مودالی باز نیست، حالت pointer-lock رو فعال کن
  useEffect(() => {
    const handleClick = (e) => {
      if (activeModal) return;
      // اگر کلیک روی یکی از پنل‌های UI (که pointer-events-auto دارن) بوده، بازم مشکلی نیست چون فقط لاک می‌کنیم
      if (!controlsRef.current?.isLocked) {
        controlsRef.current?.lock();
        return;
      }
      if (lastHoveredId.current) {
        openModal("product", lastHoveredId.current);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [activeModal, openModal]);

  // وقتی مودالی باز می‌شه، حتماً قفل ماوس رو آزاد کن
  useEffect(() => {
    if (activeModal && controlsRef.current?.isLocked) {
      controlsRef.current.unlock();
    }
  }, [activeModal]);

  useEffect(() => {
    const down = (e) => {
      keys.current[e.code] = true;
    };
    const up = (e) => {
      keys.current[e.code] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  const moveVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const k = keys.current;
    const isLocked = !!controlsRef.current?.isLocked;

    if (isLocked) {
      const speed = k.ShiftLeft || k.ShiftRight ? RUN_SPEED : WALK_SPEED;
      const angle = camera.rotation.y;
      const forwardX = -Math.sin(angle);
      const forwardZ = -Math.cos(angle);
      const rightX = Math.cos(angle);
      const rightZ = -Math.sin(angle);

      moveVec.set(0, 0, 0);
      const forwardInput = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0);
      const rightInput = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);

      if (forwardInput || rightInput) {
        moveVec.x = forwardX * forwardInput + rightX * rightInput;
        moveVec.z = forwardZ * forwardInput + rightZ * rightInput;
        moveVec.normalize().multiplyScalar(speed * delta);

        const [nx, nz] = resolveCollisions(
          camera.position.x + moveVec.x,
          camera.position.z + moveVec.z,
          PLAYER_RADIUS,
          colliders
        );
        camera.position.x = nx;
        camera.position.z = nz;
      }
    }
    camera.position.y = EYE_HEIGHT;

    // raycast از مرکز صفحه برای پیدا کردن محصولی که کاربر بهش نگاه می‌کنه
    if (registry) {
      camera.getWorldDirection(forwardDir.current);
      raycaster.current.set(camera.position, forwardDir.current);
      raycaster.current.far = MAX_INTERACT_DISTANCE;
      const objects = registry.getObjects();
      const hits = objects.length ? raycaster.current.intersectObjects(objects, true) : [];

      let found = null;
      if (hits.length) {
        let obj = hits[0].object;
        while (obj && !found) {
          found = registry.getProductFor(obj);
          obj = obj.parent;
        }
      }

      const foundId = found?._id ?? null;
      if (foundId !== lastHoveredId.current?._id) {
        lastHoveredId.current = found;
        setHoveredProduct(found);
      } else {
        lastHoveredId.current = found;
      }
    }
  });

  return (
    <PointerLockControls
      ref={controlsRef}
      onLock={() => setLocked(true)}
      onUnlock={() => setLocked(false)}
    />
  );
}
