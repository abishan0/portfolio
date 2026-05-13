"use client";

import { useRef } from "react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useGSAP } from "@gsap/react";

import ProjectCard from "@/components/common/project-card";

import { projects } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const container = useRef<HTMLDivElement>(null);

  const slider = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!slider.current) return;

    const sections = gsap.utils.toArray<HTMLElement>(".panel");

    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),

      ease: "none",

      scrollTrigger: {
        trigger: container.current,

        pin: true,

        scrub: 1,

        snap: 1 / (sections.length - 1),

        anticipatePin: 1,

        end: () => "+=" + slider.current!.offsetWidth,
      },
    });
  });

  return (
    <div id="projects" className="relative z-10 overflow-hidden bg-[#050816]">
      {/* Section Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Left Glow */}
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Right Glow */}
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-purple-500/10 blur-3xl" />

      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-16">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400">
          Projects
        </p>

        <h2 className="max-w-5xl text-4xl font-black leading-tight md:text-7xl">
          Cinematic project experiences built with performance, scalability, and
          immersive UI.
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          High-performance modern applications engineered with immersive
          interaction systems and cinematic frontend experiences.
        </p>
      </div>

      {/* Horizontal Scroll */}
      <section ref={container} className="relative h-screen overflow-hidden">
        <div className="h-full overflow-hidden">
          <div ref={slider} className="flex h-full items-center gap-10 px-20">
            {projects.map((project) => (
              <div
                key={project.title}
                className="
                  panel
                  flex
                  w-[85vw]
                  flex-shrink-0
                  items-center
                  justify-center
                  md:w-[70vw]
                  lg:w-[60vw]
                "
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  stack={project.stack}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
