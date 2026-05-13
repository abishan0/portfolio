"use client";

import TimelineCard from "@/components/common/timeline-card";

const timeline = [
  {
    year: "2023",
    title: "Frontend Development Journey",
    description:
      "Started mastering React, TypeScript, responsive design, and modern frontend architecture.",
  },

  {
    year: "2024",
    title: "Full Stack Engineering",
    description:
      "Built scalable applications with Node.js, MongoDB, PostgreSQL, and cloud deployment systems.",
  },

  {
    year: "2025",
    title: "Cinematic UI Systems",
    description:
      "Focused on immersive interaction systems using GSAP, Framer Motion, Three.js, and advanced motion design.",
  },
];

export default function ExperienceSection() {
  return (
    <section className="relative z-10 overflow-hidden py-32">
      {/* Section Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Top Glow */}
      <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Bottom Glow */}
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Heading */}
        <div className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400">
            Experience
          </p>

          <h2 className="text-5xl font-black leading-tight md:text-7xl">
            Experience Timeline
          </h2>

          <p className="mt-6 max-w-2xl text-lg text-gray-400">
            The evolution of my full stack engineering, cinematic frontend
            development, and immersive interaction systems journey.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-16">
          {timeline.map((item) => (
            <TimelineCard
              key={item.year}
              year={item.year}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
