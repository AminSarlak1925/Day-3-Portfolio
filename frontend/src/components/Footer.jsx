import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Plane, useTexture } from "@react-three/drei";
import { useRef } from "react";
import MagneticButton from "./MagneticButton";
import * as THREE from "three";

function Terrain() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Move the terrain to simulate flying over it
    if (meshRef.current) {
      meshRef.current.position.z = (t * 0.2) % 2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[20, 20, 40, 40]} />
      {/* Wireframe material for the 'Digital Blueprint' look */}
      <meshBasicMaterial color="#333" wireframe transparent opacity={0.3} />
    </mesh>
  );
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative h-screen w-full bg-black text-white overflow-hidden flex flex-col"
    >
      {/* 1. 3D Background Layer */}
      <div className="absolute inset-0 z-0 opacity-50">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 1, 5]} fov={75} />
          <fog attach="fog" args={["black", 2, 10]} />
          <Terrain />
        </Canvas>
      </div>

      {/* 2. Main Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-12 md:p-24 pointer-events-none">
        {/* Top: Call to Action */}
        <div className="pointer-events-auto">
          <h2 className="text-[12vw] leading-none font-black uppercase tracking-tighter mix-blend-exclusion hover:italic transition-all duration-500 cursor-default">
            Let's <br /> Talk
          </h2>
        </div>

        {/* Middle: Grid of Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pointer-events-auto items-end">
          <div>
            <p className="text-gray-500 uppercase tracking-widest text-xs mb-6">
              Socials
            </p>
            <div className="flex flex-wrap gap-4">
              <MagneticButton href="#">Instagram</MagneticButton>
              <MagneticButton href="#">LinkedIn</MagneticButton>
              <MagneticButton href="#">Twitter</MagneticButton>
            </div>
          </div>

          <div className="text-right">
            <p className="text-gray-500 uppercase tracking-widest text-xs mb-2">
              Inquiries
            </p>
            <a
              href="mailto:hello@studio.com"
              className="text-2xl md:text-4xl font-bold hover:text-gray-400 transition-colors"
            >
              aicoding@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom: Info Bar */}
        <div className="flex justify-between items-end border-t border-white/10 pt-6 mt-12">
          <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-500">
            &copy; 2026 Digital Atelier
          </div>
          <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gray-500">
            Vaasa, Finland{" "}
            <span className="animate-pulse text-green-500">●</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
