"use client";

import { motion } from "framer-motion";

import Scene3D from "@/components/3d/scene";
import MagneticButton from "@/components/common/magnetic-button";
import { Link } from "react-scroll";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32"
    >
      {/* Section Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.25),transparent_50%)]" />

      {/* Secondary Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Main Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-sm uppercase tracking-[0.4em] text-cyan-400"
          >
            Full Stack Developer | Cybersecurity Enthusiast
          </motion.p>

          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            className="text-5xl font-black leading-tight md:text-8xl"
          >
            Abishan <br />
            <span className="gradient-text">Mainali</span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.6,
            }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400"
          >
            I design and develop scalable full-stack applications and explore
            cybersecurity concepts to build secure, high-performance, and
            futuristic digital experiences with advanced UI interactions.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.9,
            }}
            className="mt-10 flex flex-wrap gap-5"
          >
            <Link to="skills" smooth duration={800} offset={-100}>
              <MagneticButton className="rounded-full bg-cyan-400 px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]">
                Explore Skills
              </MagneticButton>
            </Link>

            <Link to="contact" smooth duration={800} offset={-100}>
              <MagneticButton className="glass rounded-full px-8 py-4 transition-all duration-300 hover:border-cyan-400">
                Contact Me
              </MagneticButton>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT 3D */}
        <div className="relative h-[600px] w-full lg:h-[700px]">
          <Scene3D />
        </div>
      </div>
    </section>
  );
}
