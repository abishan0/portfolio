"use client";

import { motion } from "framer-motion";

interface Props {
  year: string;
  title: string;
  description: string;
}

export default function TimelineCard({ year, title, description }: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 80,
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
      }}
      className="relative pl-12"
    >
      {/* LINE */}
      <div className="absolute left-3 top-0 h-full w-[2px] bg-white/10" />

      {/* DOT */}
      <div className="absolute left-0 top-2 h-6 w-6 rounded-full bg-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.8)]" />

      <div className="glass gradient-border rounded-3xl p-8">
        <p className="mb-2 text-sm uppercase tracking-[0.3em] text-cyan-400">
          {year}
        </p>

        <h3 className="mb-4 text-2xl font-bold">{title}</h3>

        <p className="leading-relaxed text-gray-400">{description}</p>
      </div>
    </motion.div>
  );
}
