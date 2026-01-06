import { useRef } from "react";
import { motion, useTransform, useScroll, useSpring } from "framer-motion";
import ProjectScene from "./ProjectScene";

const projectData = [
  { id: 1, title: "Modernist Arch", img: "/p1.jpeg" }, // [cite: 274]
  { id: 2, title: "Glass & Steel", img: "/p2.jpeg" }, // [cite: 275]
  { id: 3, title: "Monochrome", img: "/p3.jpeg" }, // [cite: 276]
];

export default function Projects() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section
      ref={targetRef}
      id="projects"
      className="relative h-[300vh] bg-[#fcfcfc]"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-12">
        {/* Header without citation text */}
        <div className="absolute top-20 left-12 z-20">
          <h2 className="text-[5vw] font-black leading-none uppercase tracking-tighter">
            Selected <br /> Works {/* [cite: 527, 528] */}
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-20 pl-[40vw]">
          {projectData.map((project) => (
            <div
              key={project.id}
              className="group relative h-[60vh] w-[30vw] flex-shrink-0"
            >
              <div className="h-full w-full transition-all duration-700">
                <ProjectScene url={project.img} />
              </div>
              <div className="mt-4">
                {/* Index and Title without citation text */}
                <span className="text-xl italic">0{project.id}</span>{" "}
                {/* [cite: 300] */}
                <h3 className="text-2xl font-bold uppercase">
                  {project.title}
                </h3>{" "}
                {/* [cite: 298] */}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Progress Bar */}
        <div className="absolute bottom-20 left-12 right-12 h-[2px] bg-gray-200">
          <motion.div
            style={{ scaleX }}
            className="h-full bg-black origin-left"
          />
        </div>
      </div>
    </section>
  );
}
