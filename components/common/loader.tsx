"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isLoading: boolean;
}

export default function Loader({ isLoading }: Props) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="h-20 w-20 rounded-full border border-cyan-400 border-t-transparent"
            />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
              }}
              className="text-2xl font-bold tracking-[0.3em] uppercase gradient-text"
            >
              Abishan
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
