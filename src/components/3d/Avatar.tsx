"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { useControls } from "./Controls";
import * as THREE from "three";

const MOVE_SPEED = 5;
const DAMPING = 0.9;

export function Avatar() {
  const rigidBodyRef = useRef<any>(null);
  const { camera } = useThree();
  const { isLocked } = useControls();
  const [keys, setKeys] = useState<Record<string, boolean>>({});

  // Initialize camera position at entrance (facing forward to see all projects)
  useEffect(() => {
    camera.position.set(0, 1.6, -12);
  }, [camera]);

  // Keyboard event handlers - Arrow keys instead of WASD
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Map arrow keys to movement directions
      if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        setKeys((prev) => ({ ...prev, [e.key]: true }));
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        setKeys((prev) => ({ ...prev, [e.key]: false }));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame(() => {
    if (!rigidBodyRef.current || !isLocked) return;

    const velocity = rigidBodyRef.current.linvel();
    const frontVector = new THREE.Vector3(0, 0, -1);
    const sideVector = new THREE.Vector3(1, 0, 0);

    // Get camera direction
    frontVector.applyQuaternion(camera.quaternion);
    sideVector.applyQuaternion(camera.quaternion);

    // Remove vertical component
    frontVector.y = 0;
    sideVector.y = 0;
    frontVector.normalize();
    sideVector.normalize();

    // Movement input - Arrow keys
    const moveVector = new THREE.Vector3();

    if (keys["ArrowUp"]) {
      moveVector.add(frontVector);
    }
    if (keys["ArrowDown"]) {
      moveVector.sub(frontVector);
    }
    if (keys["ArrowLeft"]) {
      moveVector.sub(sideVector);
    }
    if (keys["ArrowRight"]) {
      moveVector.add(sideVector);
    }

    // Apply movement
    if (moveVector.length() > 0) {
      moveVector.normalize();
      moveVector.multiplyScalar(MOVE_SPEED);
      velocity.x = moveVector.x;
      velocity.z = moveVector.z;
    } else {
      // Apply damping
      velocity.x *= DAMPING;
      velocity.z *= DAMPING;
    }

    // Update rigid body velocity
    rigidBodyRef.current.setLinvel(velocity, true);

    // Update camera position to follow avatar
    const translation = rigidBodyRef.current.translation();
    camera.position.set(translation.x, translation.y + 1.6, translation.z);
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      type="dynamic"
      colliders="hull"
      position={[0, 1, -12]}
      enabledRotations={[false, false, false]}
      linearDamping={0.5}
      angularDamping={0.5}
    >
      <mesh visible={false}>
        <capsuleGeometry args={[0.5, 1.6]} />
      </mesh>
    </RigidBody>
  );
}

