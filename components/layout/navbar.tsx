"use client";

import { motion } from "framer-motion";

import { Link } from "react-scroll";

const navItems = ["About", "Skills", "Certificates", "Contact"];

export default function Navbar() {
  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      className="fixed left-0 top-0 z-40 w-full"
    >
      <div
        className="
          mx-auto
          mt-6
          flex
          w-[95%]
          max-w-7xl
          items-center
          justify-between
          rounded-full
          border
          border-white/10
          bg-white/5
          px-6
          py-4
          backdrop-blur-xl
        "
      >
        {/* LOGO */}
        <Link
          to="hero"
          smooth
          duration={800}
          offset={-100}
          className="group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            {/* Logo Box */}
            <div
              className="
                relative
                flex
                h-11
                w-11
                items-center
                justify-center
                overflow-hidden
                rounded-xl
                border
                border-cyan-400/20
                bg-gradient-to-br
                from-cyan-400/20
                via-cyan-500/10
                to-purple-500/20
                backdrop-blur-xl
                transition-all
                duration-500
                group-hover:scale-110
                group-hover:rotate-6
                group-hover:border-cyan-400
                group-hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]
              "
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-cyan-400/10 blur-xl" />

              {/* Text */}
              <span
                className="
                  relative
                  z-10
                  text-lg
                  font-black
                  text-white
                "
              >
                AM
              </span>
            </div>
          </div>
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth
              duration={800}
              offset={-100}
              className="
                cursor-pointer
                text-sm
                text-gray-300
                transition-all
                duration-300
                hover:text-cyan-400
              "
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          to="contact"
          smooth
          duration={800}
          offset={-100}
          className="
            relative
            overflow-hidden
            rounded-full
            bg-cyan-400
            px-5
            py-2
            text-sm
            font-semibold
            text-black
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]
          "
        >
          <span className="relative z-10">Hire Me</span>

          <span
            className="
              absolute
              inset-0
              -translate-x-full
              bg-white/30
              transition-transform
              duration-500
              hover:translate-x-0
            "
          />
        </Link>
      </div>
    </motion.header>
  );
}
