import { useRef, useState, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

// --- The "White 3D Puzzle" Component ---
function PuzzleStructure() {
  const groupRef = useRef();

  // Create a grid of positions for the cubes (3x3x3)
  const cubes = useMemo(() => {
    const temp = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (x === 0 && y === 0 && z === 0) continue; // Hollow center
          if (Math.random() > 0.8) continue; // Randomly remove blocks
          temp.push({ x, y, z });
        }
      }
    }
    return temp;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Rotate the entire puzzle cluster slowly
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
      groupRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    // SCALE ADDED HERE: scale={0.5} makes it half size
    // Position adjusted Y from -1.5 to -0.5 to keep it visually centered after shrinking
    <group ref={groupRef} position={[-1.5, -1, 0]} scale={0.5}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        {cubes.map((pos, i) => (
          <PuzzlePiece key={i} position={[pos.x, pos.y, pos.z]} index={i} />
        ))}
      </Float>
      {/* Adjusted shadow to match new size */}
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.5}
        scale={5}
        blur={2.5}
        far={4}
      />
    </group>
  );
}

// Individual animated cube
function PuzzlePiece({ position, index }) {
  const mesh = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Breathe animation
    const offset = Math.sin(t + index) * 0.1;
    mesh.current.position.set(
      position[0] * (1.2 + offset),
      position[1] * (1.2 + offset),
      position[2] * (1.2 + offset)
    );
  });

  return (
    <RoundedBox
      ref={mesh}
      args={[0.9, 0.9, 0.9]} // Geometry args stay relative to the group scale
      radius={0.05}
      smoothness={4}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
    >
      <meshStandardMaterial
        color={hovered ? "#ffffff" : "#e0e0e0"}
        roughness={0.15}
        metalness={0.1}
      />
    </RoundedBox>
  );
}

// --- Main Studio Component ---
export default function Studio() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section
      id="studio"
      ref={containerRef}
      className="relative min-h-screen bg-[#050505] text-[#e0e0e0] overflow-hidden"
    >
      {/* 1. Background 3D Scene */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Canvas camera={{ position: [0, 0, 8], fov: 35 }}>
          {/* Lighting setup */}
          <ambientLight intensity={0.5} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.15}
            penumbra={1}
            intensity={1}
            castShadow
          />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#444" />

          <Environment preset="city" />

          {/* THE PUZZLE OBJECT */}
          <PuzzleStructure />
        </Canvas>
      </div>

      {/* 2. Editorial Overlay Layout */}
      <div className="relative z-10 container mx-auto px-8 md:px-12 py-24 flex flex-col justify-between min-h-screen pointer-events-none">
        {/* Header */}
        <motion.div
          style={{ opacity }}
          className="w-full flex justify-between items-start border-b border-white/10 pb-6 pointer-events-auto"
        >
          <h2 className="text-[12vw] leading-[0.8] font-black uppercase tracking-tighter mix-blend-difference text-white">
            The <br /> Studio
          </h2>
          <div className="hidden md:block text-right pt-4">
            <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
              Chapter 03
            </p>
            <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
              Digital Alchemy
            </p>
          </div>
        </motion.div>

        {/* Content Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 items-end">
          {/* LEFT SIDE: Empty visually, filled by the 3D canvas behind */}
          <div className="hidden md:block h-64"></div>

          {/* RIGHT SIDE: Text Content */}
          <motion.div
            style={{ y }}
            className="pointer-events-auto backdrop-blur-sm bg-black/20 p-8 border-l border-white/10"
          >
            <h3 className="text-4xl font-bold uppercase mb-6">
              We craft{" "}
              <span className="italic font-serif text-gray-400">
                digital silence
              </span>{" "}
              in a noisy world.
            </h3>
            <p className="text-lg leading-relaxed text-gray-400 mb-8 max-w-md">
              Our studio is a convergence of brutalist architecture and fluid
              interactive design. We don't just build websites; we construct
              digital monuments that stand the test of time.
            </p>

            <button className="group flex items-center gap-4 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors">
              <span className="w-8 h-[1px] bg-gray-500 group-hover:bg-white transition-colors"></span>
              Read Manifesto
            </button>
          </motion.div>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-10 left-12 mix-blend-difference z-20">
        <span className="text-[10px] uppercase font-bold tracking-[0.5em]"></span>
      </div>
    </section>
  );
}
