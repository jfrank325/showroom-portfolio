"use client";

import { Environment as DreiEnvironment } from "@react-three/drei";

export function Environment() {
  return <DreiEnvironment preset="sunset" intensity={0.4} />;
}

