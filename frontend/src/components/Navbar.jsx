// frontend/src/components/Navbar.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

// add comment

// 1. Defined Links - Ensure IDs match your sections in App.jsx
const menuItems = [
  { name: "Home", href: "#home", src: "/M1.png" },
  { name: "Projects", href: "#projects", src: "/p2.jpeg" },
  { name: "Studio", href: "#studio", src: "/M3.png" }, // This triggers the scroll to id="studio"
  { name: "Contact", href: "#footer", src: "/002.png" },
];

// --- Animation Variants ---
const menuVars = {
  initial: { scaleY: 0 },
  animate: {
    scaleY: 1,
    transition: { duration: 0.5, ease: [0.12, 0, 0.39, 0] },
  },
  exit: {
    scaleY: 0,
    transition: { delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const containerVars = {
  initial: { transition: { staggerChildren: 0.09, staggerDirection: -1 } },
  open: {
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.09,
      staggerDirection: 1,
    },
  },
};

const mobileLinkVars = {
  initial: {
    y: "30vh",
    transition: { duration: 0.5, ease: [0.37, 0, 0.63, 1] },
  },
  open: { y: 0, transition: { duration: 0.7, ease: [0, 0.55, 0.45, 1] } },
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLink, setSelectedLink] = useState({
    isActive: false,
    index: 0,
  });

  return (
    <>
      {/* 2. FIX: 'mix-blend-difference'
        This forces the button to be visible on ANY background (White on Black, Black on White).
      */}
      <div className="fixed top-10 right-10 z-[60] mix-blend-difference text-white">
        <MagneticButton>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col items-center justify-center gap-1.5 w-full h-full cursor-pointer group"
          >
            {/* Burger Lines transforming to X */}
            <span
              className={`w-8 h-[2px] bg-current transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
            />
            <span
              className={`w-8 h-[2px] bg-current transition-all duration-300 ${
                isOpen ? "-rotate-45" : ""
              }`}
            />
          </button>
        </MagneticButton>
      </div>

      {/* 3. The Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-[#0a0a0a] text-[#e0e0e0] z-50 origin-top flex flex-col justify-center items-center overflow-hidden"
          >
            {/* Background Decor (Marquee) */}
            <div className="absolute top-10 left-0 w-full overflow-hidden opacity-10 pointer-events-none">
              <h1 className="text-[20vw] font-black uppercase whitespace-nowrap animate-marquee">
                Navigation Menu Navigation Menu
              </h1>
            </div>

            <div className="flex w-full h-full max-w-[1400px] px-10 pt-20">
              {/* Left Column: Image Reveal (Desktop) */}
              <div className="hidden md:flex flex-1 items-center justify-center relative">
                <motion.div
                  variants={mobileLinkVars}
                  className="relative w-[300px] h-[400px] overflow-hidden rounded-lg"
                >
                  {menuItems.map((item, index) => {
                    const isActive =
                      selectedLink.isActive && selectedLink.index === index;
                    return (
                      <img
                        key={item.name}
                        src={item.src}
                        alt={item.name}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                          isActive
                            ? "opacity-100 scale-110 grayscale-0"
                            : "opacity-0 scale-100 grayscale"
                        }`}
                      />
                    );
                  })}
                </motion.div>
              </div>

              {/* Right Column: Navigation Links */}
              <div className="flex-1 flex flex-col justify-center gap-8">
                <motion.div
                  variants={containerVars}
                  initial="initial"
                  animate="open"
                  exit="initial"
                  className="flex flex-col gap-4"
                >
                  {menuItems.map((item, index) => (
                    <div key={index} className="overflow-hidden">
                      <motion.div variants={mobileLinkVars}>
                        <a
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          onMouseEnter={() =>
                            setSelectedLink({ isActive: true, index })
                          }
                          onMouseLeave={() =>
                            setSelectedLink({ isActive: false, index })
                          }
                          className="relative inline-flex items-center text-6xl md:text-8xl font-black uppercase tracking-tighter text-[#444] hover:text-white transition-colors duration-300 group"
                        >
                          {/* Small Index Number */}
                          <span className="text-sm font-serif italic text-gray-600 mr-6 group-hover:text-white transition-colors">
                            0{index + 1}
                          </span>
                          {item.name}
                        </a>
                      </motion.div>
                    </div>
                  ))}
                </motion.div>

                {/* Footer Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.8 } }}
                  className="flex gap-8 mt-12 text-xs uppercase tracking-widest text-gray-500"
                >
                  <span>Vaasa, Finland</span>
                  <span>Est. 2026</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
