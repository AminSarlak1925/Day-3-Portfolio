import { Canvas, useFrame } from "@react-three/fiber";
import {
  Text,
  Float,
  MeshDistortMaterial,
  PerspectiveCamera,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingText({ text, position, color = "black" }) {
  const textRef = useRef();

  // Make the text subtly follow the mouse
  useFrame(({ mouse }) => {
    textRef.current.position.x = THREE.MathUtils.lerp(
      textRef.current.position.x,
      mouse.x * 2,
      0.1
    );
    textRef.current.rotation.y = THREE.MathUtils.lerp(
      textRef.current.rotation.y,
      mouse.x * 0.5,
      0.1
    );
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Text
        ref={textRef}
        position={position}
        fontSize={0.8}
        color={color}
        // font="/fonts/ArchivoBlack-Regular.ttf" // Ensure you have a bold font file in public/fonts
        anchorX="center"
        anchorY="middle"
      >
        {text}
      </Text>
    </Float>
  );
}

export default function HomeScene() {
  return (
    <div className="absolute inset-0 z-0 h-screen w-full bg-[#f0f0f0]">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />

        {/* Floating Background Element (The 002.png as a 3D Plane) */}
        {/* <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[2, 0, -2]}>
            <planeGeometry args={[4, 4]} />
            <MeshDistortMaterial speed={2} distort={0.3} color="#e0e0e0" />
          </mesh>
        </Float> */}

        {/* 3D Typography */}
        <FloatingText text="DESIGN" position={[-2, 1, 0]} />
        <FloatingText text="BEYOND" position={[1, -1, 1]} />
        <FloatingText text="LIMITS" position={[-0.5, -2, -1]} />
      </Canvas>
    </div>
  );
}
