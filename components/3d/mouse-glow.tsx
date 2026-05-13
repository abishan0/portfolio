"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const x = useSpring(0, { damping: 25, stiffness: 100 });
  const y = useSpring(0, { damping: 25, stiffness: 100 });

  // ✅ useRef to avoid re-renders on every mouse move
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        x.set(e.clientX - 200);
        y.set(e.clientY - 200);
      });
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [x, y]);

  return (
    <>
      {/* Main glow */}
      <motion.div
        style={{ x, y }}
        className="pointer-events-none fixed z-0 h-100 w-100 rounded-full bg-cyan-500/10 blur-3xl"
      />
      {/* Smaller sharp inner glow */}
      <motion.div
        style={{
          x: useSpring(x, { damping: 15, stiffness: 200 }),
          y: useSpring(y, { damping: 15, stiffness: 200 }),
          translateX: 100,
          translateY: 100,
        }}
        className="pointer-events-none fixed z-0 h-20 w-20 rounded-full bg-cyan-400/20 blur-xl"
      />
    </>
  );
}
