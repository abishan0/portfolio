"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 py-16">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6">
        {/* TOP */}
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <h2 className="text-4xl font-black tracking-[0.2em]">ABISHAN</h2>

            <p className="mt-4 max-w-md leading-relaxed text-gray-400">
              Full Stack Developer crafting cinematic, immersive, scalable, and
              futuristic digital experiences with modern web technologies.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-5">
            {/* GitHub */}
            <a
              href="https://github.com/abishan0"
              target="_blank"
              rel="noopener noreferrer"
              className="
                glass
                rounded-2xl
                border
                border-white/10
                p-4
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-400
                hover:shadow-[0_0_40px_rgba(34,211,238,0.3)]
              "
            >
              <FaGithub size={22} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/abishan-mainali-79b2ab273/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                glass
                rounded-2xl
                border
                border-white/10
                p-4
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-400
                hover:shadow-[0_0_40px_rgba(34,211,238,0.3)]
              "
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>© 2026 Abishan Mainali. All rights reserved.</p>

          {/* <p>
            Built with Next.js, TypeScript, GSAP, Framer Motion, and Three.js.
          </p> */}
        </div>
      </div>
    </footer>
  );
}
