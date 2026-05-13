"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBackground() {
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 3000], [0, -300]);
  const y2 = useTransform(scrollY, [0, 3000], [0, 300]);
  const y3 = useTransform(scrollY, [0, 3000], [0, -150]);
  const opacity1 = useTransform(scrollY, [0, 1000], [1, 0.3]);

  return (
    <>
      {/* Left blob */}
      <motion.div
        style={{ y: y1, opacity: opacity1 }}
        className="pointer-events-none fixed -left-50 top-[10%] h-125 w-125 rounded-full bg-cyan-500/10 blur-3xl"
      />

      {/* Right blob */}
      <motion.div
        style={{ y: y2 }}
        className="pointer-events-none fixed -right-50 top-[40%] h-150 w-150 rounded-full bg-purple-500/10 blur-3xl"
      />

      {/* Center mid-page accent */}
      <motion.div
        style={{ y: y3 }}
        className="pointer-events-none fixed left-[40%] top-[70%] h-96 w-96 rounded-full bg-indigo-500/8 blur-3xl"
      />
    </>
  );
}
