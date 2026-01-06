import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Maps mouse position to a slight movement range
  const moveX = useTransform(x, [0, window.innerWidth], [-20, 20]);
  const moveY = useTransform(y, [0, window.innerHeight], [-20, 20]);

  return (
    <section
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      className="relative min-h-screen flex flex-col justify-center px-10 z-10"
    >
      <h1 className="text-[12vw] font-black leading-none uppercase tracking-tighter text-black">
        The <br /> Editorial
      </h1>

      <motion.div
        style={{ x: moveX, y: moveY }}
        className="absolute right-20 top-1/4 w-1/3 z-20 pointer-events-none"
      >
        <img
          src="/002.png"
          alt="Featured"
          className="w-full h-auto drop-shadow-2xl"
        />
      </motion.div>

      <h1 className="text-[12vw] font-black leading-none uppercase tracking-tighter text-black self-end">
        Canvas
      </h1>
    </section>
  );
}
