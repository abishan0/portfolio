"use client";

import { motion } from "framer-motion";

export default function FloatingOrbs() {
  return (
    <>
      {/* Orb 1 — cyan left */}
      <motion.div
        animate={{ y: [0, -50, 0], x: [0, 30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="-left-30 fixed top-[10%] -left-30 h-75 w-75 rounded-full bg-cyan-500/15 blur-3xl"
      />

      {/* Orb 2 — purple right */}
      <motion.div
        animate={{ y: [0, 50, 0], x: [0, -30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="fixed -right-30 top-[40%] h-100 w-100 rounded-full bg-purple-500/15 blur-3xl"
      />

      {/* Orb 3 — bottom teal */}
      <motion.div
        animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="fixed -bottom-25 left-[30%] h-[62.5] w-[62.5] rounded-full bg-cyan-400/10 blur-3xl"
      />

      {/* Orb 4 — new: center subtle pink */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        className="fixed left-[50%] top-[60%] h-64 w-64 -translate-x-1/2 rounded-full bg-pink-500/8 blur-3xl"
      />
    </>
  );
}
