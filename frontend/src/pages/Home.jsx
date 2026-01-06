import { motion } from "framer-motion";
import HomeScene from "./HomeScene";

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-white">
      {/* 3.js Background Layer */}
      <HomeScene />

      {/* UI Overlay Layer */}
      <div className="relative z-10 flex flex-col justify-between h-full p-12 pointer-events-none">
        <header className="flex justify-between items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="mix-blend-difference text-black"
          >
            <p className="text-sm font-bold uppercase tracking-widest">
              Digital Atelier
            </p>
            <p className="text-sm opacity-50">Est. 2026</p>
          </motion.div>
        </header>

        <div className="flex flex-col">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[15vw] font-black leading-[0.8] uppercase -ml-2"
          >
            Studio
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-4 bg-black w-1/2 origin-left my-4"
          />
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[15vw] font-black leading-[0.8] uppercase self-end"
          >
            Canvas
          </motion.h1>
        </div>

        <footer className="flex justify-between items-end">
          <div className="max-w-xs">
            <p className="text-xs uppercase font-bold leading-relaxed">
              Merging brutalist typography with fluid 3D environments to create
              unforgettable digital experiences.
            </p>
          </div>
          <div className="flex gap-8 pointer-events-auto">
            {["IG", "TW", "LI"].map((social) => (
              <a
                key={social}
                href="#"
                className="font-bold hover:line-through transition-all"
              >
                {social}
              </a>
            ))}
          </div>
        </footer>
      </div>

      {/* The Parallax "Cut-out" Element */}
      <motion.img
        src="/002.png"
        alt="Cutout"
        className="absolute bottom-[-10%] left-[10%] w-[30%] z-20 pointer-events-none filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]"
      />
    </div>
  );
}
