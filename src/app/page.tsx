"use client";

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Scene } from "@/components/3d/Scene";
import { ControlsProvider, useControls } from "@/components/3d/Controls";
import { Overlay } from "@/components/ui/Overlay";

function CanvasContent() {
  const { lockPointer, isLocked } = useControls();

  useEffect(() => {
    const handleClick = () => {
      if (!isLocked) {
        lockPointer();
      }
    };

    const canvas = document.querySelector("canvas");
    if (canvas) {
      canvas.addEventListener("click", handleClick);
      return () => canvas.removeEventListener("click", handleClick);
    }
  }, [lockPointer, isLocked]);

  return null;
}

export default function Home() {
  const [activeProject, setActiveProject] = useState<{
    title: string;
    description: string;
    technologies: string[];
  } | null>(null);

  return (
    <div className="fixed inset-0 h-screen w-screen">
      <Canvas
        dpr={[1, 1.5]}
        shadows={false}
        camera={{ position: [0, 1.6, -12], fov: 75 }}
        gl={{ antialias: true }}
      >
        <ControlsProvider>
          <CanvasContent />
          <Physics gravity={[0, -9.81, 0]}>
            <Suspense
              fallback={
                <mesh>
                  <boxGeometry args={[1, 1, 1]} />
                  <meshStandardMaterial color="orange" />
                </mesh>
              }
            >
              <Scene
                onProjectSelect={(title, description, technologies) =>
                  setActiveProject({ title, description, technologies })
                }
              />
            </Suspense>
          </Physics>
        </ControlsProvider>
      </Canvas>

      <Overlay activeProject={activeProject} onClose={() => setActiveProject(null)} />

      {/* Instructions overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-lg border border-white/20 bg-black/40 px-6 py-3 text-center text-sm text-white backdrop-blur-sm">
        <p>Click to start • Arrow keys to move • Mouse to look around</p>
      </div>
    </div>
  );
}
