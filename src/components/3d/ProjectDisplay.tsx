"use client";

import React, { useState, Suspense, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Image, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface ProjectDisplayProps {
  position: [number, number, number];
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  mobileImg?: string;
  onSelect: () => void;
}

export function ProjectDisplay({
  position,
  title,
  description,
  technologies,
  imageUrl,
  mobileImg,
  onSelect,
}: ProjectDisplayProps) {
  const [hovered, setHovered] = useState(false);
  const screenRef = useRef<THREE.Group>(null);
  const mobileRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  // Make screens always face the camera (billboard effect)
  useFrame(() => {
    if (screenRef.current) {
      screenRef.current.lookAt(camera.position);
    }
    if (mobileRef.current && mobileImg) {
      mobileRef.current.lookAt(camera.position);
    }
  });

  return (
    <group position={position}>
      {/* Museum Spotlight - Minimal lighting from above */}
      <spotLight
        position={[0, 6, 0]}
        angle={0.3}
        penumbra={0.5}
        intensity={hovered ? 1.2 : 0.8}
        castShadow={false}
      />

      {/* Podium */}
      <mesh position={[0, 0.8, 0]} receiveShadow={false}>
        <cylinderGeometry args={[2.5, 2.0, 1.6, 32]} />
        <meshStandardMaterial
          color="#e8e8e8"
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Screens Group - Desktop and Mobile almost touching, centered */}
      <group ref={screenRef} position={[0, 3.5, 0]}>
        {/* Desktop Screen - Left side, almost touching mobile */}
        <group position={[-0.5, 0, 0]}>
          {/* Screen Frame */}
          <mesh
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={onSelect}
          >
            <boxGeometry args={[4, 3, 0.1]} />
            <meshStandardMaterial
              color="#1a1a1a"
              roughness={0.2}
              metalness={0.3}
            />
          </mesh>

          {/* Image Display */}
          <Suspense fallback={
            <mesh position={[0, 0, 0.06]}>
              <planeGeometry args={[3.8, 2.8]} />
              <meshStandardMaterial color="#f0f0f0" />
            </mesh>
          }>
            <Image
              url={imageUrl}
              position={[0, 0, 0.06]}
              scale={[3.8, 2.8]}
              transparent
              side={THREE.DoubleSide}
            />
          </Suspense>
        </group>

        {/* Mobile Phone - Realistic model, right side, almost touching desktop */}
        {mobileImg && (
          <PhoneModel
            ref={mobileRef}
            position={[2, 0, 0]}
            imageUrl={mobileImg}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={onSelect}
          />
        )}
      </group>
    </group>
  );
}

// Realistic Mobile Phone Model
const PhoneModel = React.forwardRef<
  THREE.Group,
  {
    position: [number, number, number];
    imageUrl: string;
    onPointerOver: () => void;
    onPointerOut: () => void;
    onClick: () => void;
  }
>(({ position, imageUrl, onPointerOver, onPointerOut, onClick }, ref) => {
  return (
    <group ref={ref} position={position}>
      {/* Phone Body - Rounded box for realistic appearance */}
      <RoundedBox
        args={[0.75, 1.5, 0.1]}
        radius={0.02}
        smoothness={4}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
        onClick={onClick}
      >
        <meshStandardMaterial
          color="#1a1a1a"
          roughness={0.3}
          metalness={0.7}
        />
      </RoundedBox>

      {/* Screen Bezel - Inner rounded frame */}
      <RoundedBox
        args={[0.68, 1.43, 0.02]}
        radius={0.015}
        smoothness={4}
        position={[0, 0, 0.06]}
      >
        <meshStandardMaterial color="#000000" />
      </RoundedBox>

      {/* Notch (modern phone feature) */}
      <mesh position={[0, 0.65, 0.07]}>
        <boxGeometry args={[0.15, 0.05, 0.01]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Mobile Image Display */}
      <Suspense fallback={
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[0.66, 1.4]} />
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>
      }>
        <Image
          url={imageUrl}
          position={[0, 0, 0.08]}
          scale={[0.66, 1.4]}
          transparent
          side={THREE.DoubleSide}
        />
      </Suspense>

      {/* Side buttons (volume/power) */}
      <mesh position={[0.38, 0.3, 0]}>
        <boxGeometry args={[0.02, 0.15, 0.05]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[0.38, -0.3, 0]}>
        <boxGeometry args={[0.02, 0.15, 0.05]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Bottom speaker grille */}
      <mesh position={[0, -0.72, 0.06]}>
        <boxGeometry args={[0.3, 0.02, 0.01]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>
    </group>
  );
});

PhoneModel.displayName = "PhoneModel";

