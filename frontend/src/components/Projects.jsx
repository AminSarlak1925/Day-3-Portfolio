import { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";
import ProjectScene from "./ProjectScene";

const projectData = [
  { id: 1, title: "Modernist Arch", img: "/p1.jpeg" },
  { id: 2, title: "Glass & Steel", img: "/p2.jpeg" },
  { id: 3, title: "Monochrome", img: "/p3.jpeg" },
];

export default function Projects() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  // Moves the cards horizontally as you scroll down the 300vh section
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#fcfcfc]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-12">
        {/* Editorial Header */}
        <div className="absolute top-20 left-12 z-20">
          <h2 className="text-[10vw] font-black leading-none uppercase tracking-tighter">
            Selected <br /> <span className="text-outline">Works</span>
          </h2>
        </div>

        {/* The Horizontal Moving Strip */}
        <motion.div style={{ x }} className="flex gap-20 pl-[40vw]">
          {projectData.map((project) => (
            <div
              key={project.id}
              className="group relative h-[60vh] w-[30vw] flex-shrink-0"
            >
              <div className="h-full w-full grayscale group-hover:grayscale-0 transition-all duration-700">
                {/* Passes the image path to the 3D Scene */}
                <ProjectScene url={project.img} />
              </div>
              <div className="mt-4">
                <span className="text-xl italic font-serif">0{project.id}</span>
                <h3 className="text-4xl font-bold uppercase">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
