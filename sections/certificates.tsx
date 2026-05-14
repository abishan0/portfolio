"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import { PhotoProvider, PhotoView } from "react-photo-view";

const certificates = [
  {
    title: "ISC2 Candidate",

    issuer: "ISC2",

    image: "/certificates/isc2-candidate.png",

    credentialId: "b5f7457a-1f1d-4e40-a379-9f6f89779bdc",

    verifyUrl:
      "https://www.credly.com/badges/b5f7457a-1f1d-4e40-a379-9f6f89779bdc/public_url",
  },

  {
    title: "Build a free website with WordPress",

    issuer: "Coursera",

    image: "/certificates/wordpress.jpg",

    credentialId: "H11O5P5PIN80",

    verifyUrl: "https://coursera.org/verify/H11O5P5PIN80",
  },

  //   {
  //     title: "Full Stack Engineering",

  //     issuer: "Udemy",

  //     image: "/certificates/fullstack.png",

  //     credentialId: "UDEMY-112233",

  //     verifyUrl: "https://udemy.com/certificate/example",
  //   },

  //   {
  //     title: "Three.js Journey",

  //     issuer: "Three.js Academy",

  //     image: "/certificates/threejs.png",

  //     credentialId: "THREE-778899",

  //     verifyUrl: "https://example.com/verify",
  //   },
];

export default function CertificatesSection() {
  return (
    <section id="certificates" className="relative z-10 overflow-hidden py-32">
      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-20">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400">
            Certificates
          </p>

          <h2 className="text-5xl font-black leading-tight md:text-7xl">
            Verified Achievements
          </h2>

          <p className="mt-6 max-w-2xl text-lg text-gray-400">
            Professional certifications and verified technical learning journey.
          </p>
        </div>

        {/* GRID */}
        <PhotoProvider>
          <div className="grid gap-8 md:grid-cols-2">
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.title}
                initial={{
                  opacity: 0,
                  y: 60,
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
                  delay: index * 0.1,
                }}
                className="
                    group
                    glass
                    relative
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    p-4
                    transition-all
                    duration-500
                    hover:-translate-y-3
                    hover:border-cyan-400
                    hover:shadow-[0_0_40px_rgba(34,211,238,0.2)]
                  "
              >
                {/* Glow */}
                <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

                <PhotoView src={certificate.image}>
                  <div className="cursor-pointer">
                    <div className="overflow-hidden rounded-2xl">
                      <Image
                        src={certificate.image}
                        alt={certificate.title}
                        width={1200}
                        height={800}
                        className="
                            h-full
                            w-full
                            rounded-2xl
                            object-cover
                            transition-transform
                            duration-700
                            group-hover:scale-105
                          "
                      />
                    </div>

                    <div className="relative z-10 pt-6">
                      <h3 className="text-2xl font-black">
                        {certificate.title}
                      </h3>

                      <div className="mt-4 space-y-3">
                        <p className="text-gray-400">
                          Issued by{" "}
                          <span className="font-semibold text-white">
                            {certificate.issuer}
                          </span>
                        </p>

                        <p className="text-sm text-gray-500">
                          Credential ID: {certificate.credentialId}
                        </p>

                        <a
                          href={certificate.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
      inline-flex
      items-center
      rounded-full
      border
      border-cyan-400/20
      bg-cyan-400/10
      px-5
      py-2
      text-sm
      font-semibold
      text-cyan-300
      transition-all
      duration-300
      hover:border-cyan-400
      hover:bg-cyan-400/20
      hover:text-white
    "
                        >
                          View Certificate
                        </a>
                      </div>
                    </div>
                  </div>
                </PhotoView>
              </motion.div>
            ))}
          </div>
        </PhotoProvider>
      </div>
    </section>
  );
}
