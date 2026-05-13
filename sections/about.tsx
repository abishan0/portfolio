"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-32">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{
            opacity: 0,
            x: -80,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400">
            About
          </p>

          <h2 className="text-5xl font-black leading-tight md:text-7xl">
            Building immersive digital products with cinematic engineering.
          </h2>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{
            opacity: 0,
            x: 80,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
          className="space-y-8"
        >
          <div className="glass gradient-border rounded-3xl p-8">
            <h3 className="mb-4 text-2xl font-bold">Frontend Engineering</h3>

            <p className="leading-relaxed text-gray-400">
              I create high-performance interfaces with Next.js, React,
              TypeScript, Framer Motion, GSAP, and Three.js for immersive user
              experiences.
            </p>
          </div>

          <div className="glass gradient-border rounded-3xl p-8">
            <h3 className="mb-4 text-2xl font-bold">Backend Systems</h3>

            <p className="leading-relaxed text-gray-400">
              Scalable backend architectures using Node.js, Express, PostgreSQL,
              MongoDB, APIs, cloud services, and modern deployment pipelines.
            </p>
          </div>

          <div className="glass gradient-border rounded-3xl p-8">
            <h3 className="mb-4 text-2xl font-bold">UI Motion & Interaction</h3>

            <p className="leading-relaxed text-gray-400">
              Advanced interaction systems, cinematic transitions, parallax
              environments, shader effects, and futuristic motion experiences.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
