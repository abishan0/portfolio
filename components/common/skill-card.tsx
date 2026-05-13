"use client";

import { motion } from "framer-motion";

interface Props {
  category: string;
  technologies: string[];
  delay?: number;
}

export default function SkillCard({
  category,
  technologies,
  delay = 0,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.8,
        delay,
      }}
      whileHover={{
        y: -10,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <h3 className="mb-8 text-2xl font-bold">{category}</h3>

        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-gray-300 transition duration-300 hover:border-cyan-400 hover:text-cyan-300"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
