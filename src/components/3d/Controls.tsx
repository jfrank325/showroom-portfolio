"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

interface ControlsContextType {
  lockPointer: () => void;
  unlockPointer: () => void;
  isLocked: boolean;
}

const ControlsContext = createContext<ControlsContextType | null>(null);

export function ControlsProvider({ children }: { children: React.ReactNode }) {
  const { camera } = useThree();
  const [isLocked, setIsLocked] = useState(false);
  const euler = new THREE.Euler(0, 0, 0, "YXZ");
  const PI_2 = Math.PI / 2;

  const lockPointer = useCallback(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;

    canvas.requestPointerLock();
  }, []);

  const unlockPointer = useCallback(() => {
    document.exitPointerLock();
  }, []);

  useEffect(() => {
    const handlePointerLockChange = () => {
      setIsLocked(document.pointerLockElement !== null);
    };

    const handlePointerLockError = () => {
      console.error("Pointer lock failed");
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isLocked) return;

      const movementX = event.movementX || 0;
      const movementY = event.movementY || 0;

      euler.setFromQuaternion(camera.quaternion);
      euler.y -= movementX * 0.002;
      euler.x -= movementY * 0.002;
      euler.x = Math.max(-PI_2, Math.min(PI_2, euler.x));
      camera.quaternion.setFromEuler(euler);
    };

    document.addEventListener("pointerlockchange", handlePointerLockChange);
    document.addEventListener("pointerlockerror", handlePointerLockError);
    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("pointerlockchange", handlePointerLockChange);
      document.removeEventListener("pointerlockerror", handlePointerLockError);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [camera, isLocked]);

  return (
    <ControlsContext.Provider value={{ lockPointer, unlockPointer, isLocked }}>
      {children}
    </ControlsContext.Provider>
  );
}

export function useControls() {
  const context = useContext(ControlsContext);
  if (!context) {
    throw new Error("useControls must be used within ControlsProvider");
  }
  return context;
}

