"use client";

import { motion } from "framer-motion";

// ✅ Outside component — runs once, never during render
const particles = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  size: ((i * 7 + 3) % 5) + 2, // deterministic, no Math.random
  left: (i * 13.7) % 100,
  duration: ((i * 3.1) % 10) + 12,
  delay: (i * 1.7) % 5,
  opacity: ((i * 0.13) % 0.4) + 0.2,
  color:
    i % 3 === 0
      ? "bg-cyan-400/40"
      : i % 3 === 1
        ? "bg-purple-400/30"
        : "bg-white/20",
}));

export default function Particles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, p.opacity, p.opacity, 0],
            x: [0, 15, -15, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
          style={{ left: `${p.left}%`, width: p.size, height: p.size }}
          className={`absolute rounded-full blur-[2px] ${p.color}`}
        />
      ))}
    </div>
  );
}
