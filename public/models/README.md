# 3D Models Directory

Place your optimized `.glb` model files here.

## Requirements

- Models must be in **`.glb` format**
- Models should be optimized with **Draco** or **Meshopt**
- Target under **3 MB total** for the entire environment
- Prefer baked lighting from Blender

## Expected Files

- `room.glb` - The main showroom environment
- `avatar.glb` - Optional avatar model (currently using capsule collider)

## Usage

Models can be loaded in components using:

```tsx
import { useGLTF } from "@react-three/drei";

const { scene } = useGLTF("/models/room.glb");
```

