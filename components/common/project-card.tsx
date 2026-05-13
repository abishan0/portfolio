"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  description: string;
  stack: string[];
}

export default function ProjectCard({ title, description, stack }: Props) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative flex h-[70vh] max-h-[600px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="mb-6 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
          Featured Project
        </div>
        <h3 className="max-w-md text-3xl font-black leading-tight">{title}</h3>
        <p className="mt-6 max-w-md leading-relaxed text-gray-400">
          {description}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-3">
        {stack.map((item) => (
          <div
            key={item}
            className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-gray-300"
          >
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
