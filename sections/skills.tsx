"use client";

import { motion } from "framer-motion";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Three.js",
  "GSAP",
  "Framer Motion",
  "Node.js",
  "MongoDB",
  "PostgreSQL",
  "TailwindCSS",
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 overflow-hidden py-32">
      {/* Section Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Top Blur */}
      <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Bottom Blur */}
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10">
        {/* Heading */}
        <div className="mb-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400">
            Skills
          </p>

          <h2 className="text-5xl font-black md:text-7xl">Tech Arsenal</h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Modern technologies and tools used to build immersive digital
            experiences.
          </p>
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden py-10">
          {/* Fade Left */}
          <div className="absolute left-0 top-0 z-10 h-full w-40 bg-gradient-to-r from-[#050816] to-transparent" />

          {/* Fade Right */}
          <div className="absolute right-0 top-0 z-10 h-full w-40 bg-gradient-to-l from-[#050816] to-transparent" />

          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
            className="flex w-max gap-6 whitespace-nowrap"
          >
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={index}
                className="
                    glass
                    gradient-border
                    rounded-3xl
                    border
                    border-white/10
                    px-10
                    py-6
                    text-2xl
                    font-bold
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:border-cyan-400
                    hover:shadow-[0_0_40px_rgba(34,211,238,0.2)]
                  "
              >
                {skill}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
