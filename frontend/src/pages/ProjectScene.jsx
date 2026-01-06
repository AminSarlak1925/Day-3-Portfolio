import { Canvas, useLoader, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function SceneContent({ url }) {
  const texture = useLoader(THREE.TextureLoader, url);
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();

    // Idle Movement (constant) [cite: 567]
    const idleRotationX = Math.sin(time * 0.5) * 0.05;
    const idleRotationY = Math.cos(time * 0.5) * 0.05;

    // Hover Movement (mouse follow) [cite: 456, 457]
    const mouseX = state.mouse.x * 0.2;
    const mouseY = state.mouse.y * 0.2;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      hovered ? mouseY : idleRotationX,
      0.05
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      hovered ? mouseX : idleRotationY,
      0.05
    );
  });

  return (
    <Float
      speed={hovered ? 2 : 0.8}
      rotationIntensity={0.2}
      floatIntensity={0.5}
    >
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <planeGeometry args={[4, 5.5]} />
        <MeshDistortMaterial
          map={texture}
          speed={hovered ? 3 : 1.5}
          distort={hovered ? 0.2 : 0.05}
          /* This logic handles the color: gray when not hovered, color when hovered */
          grayscale={hovered ? 0 : 1}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
}

export default function ProjectScene({ url }) {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 35 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <SceneContent url={url} />
      </Canvas>
    </div>
  );
}
