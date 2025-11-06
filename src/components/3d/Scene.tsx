"use client";

import { Suspense } from "react";
import { RigidBody } from "@react-three/rapier";
import { Environment } from "./Environment";
import { Avatar } from "./Avatar";
import { ProjectDisplay } from "./ProjectDisplay";
import { projects } from "@/lib/projects";
import * as THREE from "three";

// Abstract minimalist art panel component
function ArtPanel({ position, rotation = [0, 0, 0], insideOffset = -0.15, artSeed = 0 }: { 
  position: [number, number, number]; 
  rotation?: [number, number, number];
  insideOffset?: number;
  artSeed?: number; // Different seed for different art pieces
}) {
  // Deterministic art based on seed
  const seededRandom = (index: number) => {
    const x = Math.sin(artSeed * 1000 + index) * 10000;
    return x - Math.floor(x);
  };

  // Art style based on seed - different minimalist patterns
  const artType = Math.floor(artSeed) % 4;
  
  // Calculate canvas position to always be well in front of the wall surface
  // For positive insideOffset (front/left walls), ensure canvas is clearly in front
  // For negative insideOffset (back/right walls), canvas should also be in front
  const canvasZOffset = insideOffset + 0.12; // Always position canvas well in front of frame
  
  return (
    <group position={position} rotation={rotation}>
      {/* Art frame - brown minimalist frame - always visible with emissive */}
      <mesh position={[0, 0, insideOffset]}>
        <boxGeometry args={[6, 8, 0.15]} />
        <meshStandardMaterial 
          color="#5a4a3a" 
          roughness={0.6} 
          side={THREE.DoubleSide}
          emissive="#4a3a2a"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* White background - solid box to ensure it covers wall completely */}
      <mesh position={[0, 0, canvasZOffset]}>
        <boxGeometry args={[5.5, 7.5, 0.05]} />
        <meshStandardMaterial 
          color="#ffffff" 
          side={THREE.DoubleSide}
          emissive="#ffffff"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Art canvas - white background plane on top for clean rendering */}
      <mesh position={[0, 0, canvasZOffset + 0.025]}>
        <planeGeometry args={[5.5, 7.5]} />
        <meshStandardMaterial 
          color="#ffffff" 
          side={THREE.DoubleSide}
          emissive="#ffffff"
          emissiveIntensity={0.5}
        />
      </mesh>
      
      {/* Frame border - ensure frame is always visible */}
      <mesh position={[0, 0, insideOffset + 0.01]}>
        <boxGeometry args={[6.1, 8.1, 0.02]} />
        <meshStandardMaterial 
          color="#5a4a3a" 
          roughness={0.6} 
          side={THREE.DoubleSide}
          emissive="#4a3a2a"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Abstract minimalist art - different patterns based on artType */}
      {artType === 0 && (
        // Geometric circles and lines
        <group position={[0, 0, canvasZOffset + 0.03]}>
          {/* Large circle */}
          <mesh position={[-1.5, 1, 0]}>
            <ringGeometry args={[0.9, 1.2, 32]} />
            <meshStandardMaterial color="#2c3e50" side={THREE.DoubleSide} />
          </mesh>
          {/* Small circle */}
          <mesh position={[1.5, -1, 0]}>
            <ringGeometry args={[0.6, 0.8, 32]} />
            <meshStandardMaterial color="#34495e" side={THREE.DoubleSide} />
          </mesh>
          {/* Horizontal line */}
          <mesh position={[0, -2, 0]} rotation={[0, 0, 0]}>
            <boxGeometry args={[3, 0.1, 0.01]} />
            <meshStandardMaterial color="#2c3e50" side={THREE.DoubleSide} />
          </mesh>
          {/* Vertical line */}
          <mesh position={[2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[2, 0.1, 0.01]} />
            <meshStandardMaterial color="#34495e" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
      
      {artType === 1 && (
        // Minimalist grid pattern
        <group position={[0, 0, canvasZOffset + 0.03]}>
          {/* Horizontal lines */}
          {[-2, -1, 0, 1, 2].map((y, i) => (
            <mesh key={`h-${i}`} position={[0, y, 0]} rotation={[0, 0, 0]}>
              <boxGeometry args={[4, 0.08, 0.01]} />
              <meshStandardMaterial color={i % 2 === 0 ? "#2c3e50" : "#7f8c8d"} side={THREE.DoubleSide} />
            </mesh>
          ))}
          {/* Vertical lines */}
          {[-2, -1, 0, 1, 2].map((x, i) => (
            <mesh key={`v-${i}`} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[3.5, 0.08, 0.01]} />
              <meshStandardMaterial color={i % 2 === 0 ? "#2c3e50" : "#7f8c8d"} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>
      )}
      
      {artType === 2 && (
        // Abstract shapes - triangles and rectangles
        <group position={[0, 0, canvasZOffset + 0.03]}>
          {/* Large triangle */}
          <mesh position={[-1.5, 1.5, 0]} rotation={[0, 0, Math.PI / 4]}>
            <coneGeometry args={[1, 0.05, 3]} />
            <meshStandardMaterial color="#2c3e50" side={THREE.DoubleSide} />
          </mesh>
          {/* Rectangle */}
          <mesh position={[1.5, -1, 0]} rotation={[0, 0, Math.PI / 6]}>
            <boxGeometry args={[1.5, 1, 0.01]} />
            <meshStandardMaterial color="#34495e" side={THREE.DoubleSide} />
          </mesh>
          {/* Small circle */}
          <mesh position={[0, -2.5, 0]}>
            <ringGeometry args={[0.3, 0.5, 32]} />
            <meshStandardMaterial color="#7f8c8d" side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
      
      {artType === 3 && (
        // Minimalist lines and curves
        <group position={[0, 0, canvasZOffset + 0.03]}>
          {/* Curved line segments */}
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (i / 5) * Math.PI * 0.8 - Math.PI * 0.4;
            const radius = 1.5 + i * 0.3;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * radius * 0.5, Math.sin(angle) * radius * 0.5, 0]}
                rotation={[0, 0, angle]}
              >
                <boxGeometry args={[radius * 0.6, 0.1, 0.01]} />
                <meshStandardMaterial color={i % 2 === 0 ? "#2c3e50" : "#34495e"} side={THREE.DoubleSide} />
              </mesh>
            );
          })}
          {/* Central dot */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial color="#2c3e50" />
          </mesh>
        </group>
      )}
    </group>
  );
}

// Wall panel component for texture - details on inside facing surface
function WallPanel({ position, width, height, rotation = [0, 0, 0], insideOffset = -0.11 }: { 
  position: [number, number, number]; 
  width: number; 
  height: number; 
  rotation?: [number, number, number];
  insideOffset?: number; // Negative for back/front walls, positive for left/right walls
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Main wall panel - double sided */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[width, height, 0.2]} />
        <meshStandardMaterial 
          color="#f0f0f0" 
          roughness={0.8}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Wainscoting - lower panel detail (on inside) */}
      <mesh position={[0, -height/2 + 1.5, insideOffset]}>
        <boxGeometry args={[width, 3, 0.05]} />
        <meshStandardMaterial color="#e8e8e8" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      {/* Top molding (on inside) */}
      <mesh position={[0, height/2 - 0.1, insideOffset]}>
        <boxGeometry args={[width, 0.2, 0.08]} />
        <meshStandardMaterial color="#d0d0d0" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Baseboard (on inside) */}
      <mesh position={[0, -height/2 + 0.1, insideOffset]}>
        <boxGeometry args={[width, 0.2, 0.08]} />
        <meshStandardMaterial color="#d0d0d0" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Vertical panel divisions for texture (on inside) */}
      {Array.from({ length: Math.floor(width / 4) - 1 }).map((_, i) => {
        const x = (i + 1) * 4 - width / 2;
        return (
          <mesh key={i} position={[x, 0, insideOffset]}>
            <boxGeometry args={[0.05, height * 0.8, 0.03]} />
            <meshStandardMaterial color="#e5e5e5" roughness={0.7} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
}

// Plant in pot component - much taller with much larger leaves
function PlantInPot({ position }: { position: [number, number, number] }) {
  // Deterministic "random" values based on position for consistency
  const seed = position[0] * 1000 + position[2] * 100;
  const seededRandom = (index: number) => {
    const x = Math.sin(seed + index) * 10000;
    return x - Math.floor(x);
  };

  return (
    <group position={position}>
      {/* Pot - no rim/handle */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.5, 0.45, 0.7, 16]} />
        <meshStandardMaterial color="#8b7355" roughness={0.7} />
      </mesh>
      
      {/* Plant stem/trunk - much taller */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.4, 8]} />
        <meshStandardMaterial color="#4a5d2a" />
      </mesh>
      
      {/* Main leaves - much larger and positioned higher */}
      {Array.from({ length: 10 }).map((_, i) => {
        const angle = (i / 10) * Math.PI * 2;
        const radius = 0.6 + seededRandom(i) * 0.4;
        const height = 1.8 + seededRandom(i + 10) * 0.6; // Range: 1.8-2.4 (well above sight line)
        const leafSize = 0.6 + seededRandom(i + 20) * 0.3; // Much larger leaves: 0.6-0.9
        
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius,
            ]}
            rotation={[
              seededRandom(i + 30) * 0.5,
              angle,
              seededRandom(i + 40) * 0.3,
            ]}
          >
            <coneGeometry args={[leafSize, leafSize * 1.5, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#2d5016" : "#3a6b1f"}
              roughness={0.8}
            />
          </mesh>
        );
      })}
      
      {/* Secondary large leaves for fullness */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const radius = 0.4 + seededRandom(i + 50) * 0.3;
        const height = 1.6 + seededRandom(i + 60) * 0.5; // Range: 1.6-2.1
        const leafSize = 0.4 + seededRandom(i + 70) * 0.2; // Large leaves: 0.4-0.6
        
        return (
          <mesh
            key={`medium-${i}`}
            position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius,
            ]}
            rotation={[
              seededRandom(i + 80) * 0.4,
              angle,
              seededRandom(i + 90) * 0.2,
            ]}
          >
            <coneGeometry args={[leafSize, leafSize * 1.3, 6]} />
            <meshStandardMaterial
              color="#2d5016"
              roughness={0.8}
            />
          </mesh>
        );
      })}
      
      {/* Additional smaller leaves for fullness at lower levels */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const radius = 0.3 + seededRandom(i + 100) * 0.25;
        const height = 1.4 + seededRandom(i + 110) * 0.3; // Range: 1.4-1.7
        const leafSize = 0.3 + seededRandom(i + 120) * 0.15; // Medium leaves: 0.3-0.45
        
        return (
          <mesh
            key={`small-${i}`}
            position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius,
            ]}
            rotation={[
              seededRandom(i + 130) * 0.4,
              angle,
              seededRandom(i + 140) * 0.2,
            ]}
          >
            <coneGeometry args={[leafSize, leafSize * 1.3, 5]} />
            <meshStandardMaterial
              color="#3a6b1f"
              roughness={0.8}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Wood Floor component with individual boards
function WoodFloor({ position, width, length }: { position: [number, number, number]; width: number; length: number }) {
  const boardWidth = 0.3;
  const boardLength = length;
  const numBoards = Math.floor(width / boardWidth);
  
  // Wood colors with variation
  const woodColors = [
    "#3a2e1f", // Dark brown
    "#4a3a2a", // Medium brown
    "#5a4a3a", // Lighter brown
    "#3d2f20", // Darker variant
    "#453528", // Medium variant
  ];

  return (
    <group position={position}>
      {Array.from({ length: numBoards }).map((_, i) => {
        const x = (i - numBoards / 2) * boardWidth + boardWidth / 2;
        const color = woodColors[i % woodColors.length];
        // Add slight variation in height for realism
        const heightVariation = (Math.sin(i * 0.5) * 0.001);
        
        return (
          <mesh 
            key={i} 
            rotation={[-Math.PI / 2, 0, 0]} 
            position={[x, heightVariation, 0]}
          >
            <boxGeometry args={[boardWidth * 0.95, boardLength, 0.05]} />
            <meshStandardMaterial 
              color={color}
              roughness={0.7}
              metalness={0.05}
            />
          </mesh>
        );
      })}
    </group>
  );
}

interface SceneProps {
  onProjectSelect: (title: string, description: string, technologies: string[]) => void;
}

// Project positions arranged artistically in a larger hall
// More creative, asymmetrical placement
const projectPositions: [number, number, number][] = [
  [-10, 0, -5],   // Left front, offset
  [8, 0, -3],     // Right front, offset
  [-6, 0, 8],     // Left back, offset
  [7, 0, 6],      // Right back, offset
];

export function Scene({ onProjectSelect }: SceneProps) {
  return (
    <>
      {/* Soft Natural Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={0.3} castShadow={false} />
      <directionalLight position={[-5, 8, -5]} intensity={0.2} castShadow={false} />

      {/* Environment */}
      <Suspense fallback={null}>
        <Environment />
      </Suspense>

      {/* Museum Hall Walls - Textured with art panels (visible from inside) */}
      {/* Back wall with texture - inside details at negative z */}
      <WallPanel position={[0, 9, 15]} width={40} height={18} insideOffset={-0.11} />
      
      {/* Front wall (entrance) with texture - inside details at positive z */}
      <WallPanel position={[0, 9, -15]} width={40} height={18} insideOffset={0.11} />
      {/* Front wall art panels - visible from inside */}
      <ArtPanel position={[-12, 8, -14.85]} insideOffset={0.15} artSeed={4} />
      <ArtPanel position={[12, 8, -14.85]} insideOffset={0.15} artSeed={5} />
      
      {/* Left wall with texture - inside details at positive x */}
      <WallPanel position={[-20, 9, 0]} width={30} height={18} rotation={[0, Math.PI / 2, 0]} insideOffset={0.11} />
      {/* Left wall art panels - visible from inside */}
      <ArtPanel position={[-19.85, 8, -8]} rotation={[0, Math.PI / 2, 0]} insideOffset={0.15} artSeed={6} />
      <ArtPanel position={[-19.85, 8, 8]} rotation={[0, Math.PI / 2, 0]} insideOffset={0.15} artSeed={7} />
      
      {/* Right wall with texture - inside details at negative x */}
      <WallPanel position={[20, 9, 0]} width={30} height={18} rotation={[0, Math.PI / 2, 0]} insideOffset={-0.11} />

      {/* Ceiling - Medium height (between original 11 and doubled 23, so ~17) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 17, 0]} receiveShadow={false}>
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Floor - Wood Boards */}
      <WoodFloor position={[0, -0.5, 0]} width={40} length={30} />

      {/* Floor - Collision (matches hall size) */}
      <RigidBody type="fixed" colliders="trimesh">
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} visible={false}>
          <planeGeometry args={[40, 30]} />
        </mesh>
      </RigidBody>

      {/* Walls - Collision (matching hall dimensions, keeps user in room) */}
      {/* Make collision boundaries slightly inside the walls to prevent clipping */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[0, 9, -14.9]} visible={false}>
          <boxGeometry args={[40, 18, 0.2]} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[0, 9, 14.9]} visible={false}>
          <boxGeometry args={[40, 18, 0.2]} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[-19.9, 9, 0]} visible={false}>
          <boxGeometry args={[0.2, 18, 30]} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[19.9, 9, 0]} visible={false}>
          <boxGeometry args={[0.2, 18, 30]} />
        </mesh>
      </RigidBody>

      {/* Plants in corners - realistic decorative plants */}
      <PlantInPot position={[-15, 0, -10]} />
      <PlantInPot position={[15, 0, -10]} />
      <PlantInPot position={[-15, 0, 10]} />
      <PlantInPot position={[15, 0, 10]} />

      {/* Project Displays - Arranged for entrance view */}
      {/* Positioned so user at entrance (z=-8) can see all projects */}
      {projects.map((project, index) => {
        const technologies = project.technologiesUsed.split(", ").map((tech) => tech.trim());
        const position = projectPositions[index] || [0, 0, 0];

        return (
          <ProjectDisplay
            key={project.label}
            position={position}
            title={project.label}
            description={project.description}
            technologies={technologies}
            imageUrl={project.image}
            mobileImg={project.mobileImg}
            onSelect={() => onProjectSelect(project.label, project.description, technologies)}
          />
        );
      })}

      {/* Avatar Controller */}
      <Suspense fallback={null}>
        <Avatar />
      </Suspense>
    </>
  );
}

