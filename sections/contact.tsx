"use client";

import { motion } from "framer-motion";

import { Mail } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="relative z-10 overflow-hidden py-32">
      {/* Section Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      {/* Left Glow */}
      <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Right Glow */}
      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
        {/* LEFT */}
        <motion.div
          initial={{
            opacity: 0,
            x: -80,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400">
            Contact
          </p>

          <h2 className="text-5xl font-black leading-tight md:text-7xl">
            Let’s build something cinematic together.
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
            Open for freelance, collaborations, startups, creative development,
            and full stack engineering opportunities.
          </p>

          {/* Socials */}
          <div className="mt-10 flex gap-5">
            {/* GitHub */}
            <a
              href="https://github.com/abishan0"
              target="_blank"
              rel="noopener noreferrer"
              className="
                glass
                gradient-border
                rounded-2xl
                p-4
                transition-all
                duration-300
                hover:-translate-y-2
                hover:scale-110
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
                gradient-border
                rounded-2xl
                p-4
                transition-all
                duration-300
                hover:-translate-y-2
                hover:scale-110
                hover:border-cyan-400
                hover:shadow-[0_0_40px_rgba(34,211,238,0.3)]
              "
            >
              <FaLinkedin size={22} />
            </a>

            {/* Mail */}
            <a
              href="mailto:abishanmainali0003@gmail.com"
              className="
                glass
                gradient-border
                rounded-2xl
                p-4
                transition-all
                duration-300
                hover:-translate-y-2
                hover:scale-110
                hover:border-cyan-400
                hover:shadow-[0_0_40px_rgba(34,211,238,0.3)]
              "
            >
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.form
          initial={{
            opacity: 0,
            x: 80,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
          onSubmit={async (e) => {
            e.preventDefault();

            const form = e.currentTarget;

            const formData = new FormData(form);

            const data = {
              name: formData.get("name"),

              email: formData.get("email"),

              message: formData.get("message"),
            };

            const response = await fetch("/api/contact", {
              method: "POST",

              headers: {
                "Content-Type": "application/json",
              },

              body: JSON.stringify(data),
            });

            if (response.ok) {
              alert("Message sent successfully!");

              form.reset();
            } else {
              alert("Something went wrong.");
            }
          }}
          className="
            glass
            gradient-border
            rounded-3xl
            p-8
            backdrop-blur-2xl
          "
        >
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="mb-3 block text-sm uppercase tracking-[0.3em] text-cyan-400">
                Name
              </label>

              <input
                name="name"
                type="text"
                placeholder="Your name"
                required
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-4
                  outline-none
                  transition-all
                  duration-300
                  focus:border-cyan-400
                  focus:bg-white/10
                  focus:shadow-[0_0_30px_rgba(34,211,238,0.2)]
                "
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-3 block text-sm uppercase tracking-[0.3em] text-cyan-400">
                Email
              </label>

              <input
                name="email"
                type="email"
                placeholder="your@email.com"
                required
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-4
                  outline-none
                  transition-all
                  duration-300
                  focus:border-cyan-400
                  focus:bg-white/10
                  focus:shadow-[0_0_30px_rgba(34,211,238,0.2)]
                "
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-3 block text-sm uppercase tracking-[0.3em] text-cyan-400">
                Message
              </label>

              <textarea
                name="message"
                rows={6}
                placeholder="Tell me about your project..."
                required
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-6
                  py-4
                  outline-none
                  transition-all
                  duration-300
                  focus:border-cyan-400
                  focus:bg-white/10
                  focus:shadow-[0_0_30px_rgba(34,211,238,0.2)]
                "
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="
                w-full
                rounded-2xl
                bg-cyan-400
                px-8
                py-5
                font-bold
                text-black
                transition-all
                duration-300
                hover:scale-[1.02]
                hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]
              "
            >
              Send Message
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
