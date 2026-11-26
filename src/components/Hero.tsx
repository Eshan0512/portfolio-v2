"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  ChevronDown,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100svh-72px)]
                 max-w-7xl items-center px-6 py-20"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-2">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start gap-6"
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-accent">
            HELLO, I&apos;M
          </p>

          <h1 className="text-5xl font-bold tracking-tight
                         text-foreground sm:text-6xl lg:text-7xl">
            Eshan Raikar.
          </h1>

          <h2 className="max-w-xl text-2xl font-medium
                         leading-relaxed text-muted sm:text-3xl">
            I build, analyze and troubleshoot software.
          </h2>

          <p className="max-w-lg text-base leading-relaxed text-muted">
            Computer Science graduate with a passion for
            software development, IT systems, automation
            and solving complex technical problems.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4">

            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg
                         bg-blue-600 px-5 py-3 font-medium
                         text-white transition-colors
                         hover:bg-blue-700"
            >
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 rounded-lg
                         border border-border bg-surface
                         px-5 py-3 font-medium text-foreground
                         transition-colors hover:text-accent"
            >
              Résumé
              <Download size={18} />
            </a>

          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">

            <a
              href="https://github.com/Eshan0512"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <FaGithub size={23} />
            </a>

            <a
              href="https://www.linkedin.com/in/eraikar05/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <FaLinkedin size={23} />
            </a>

          </div>
        </motion.div>

        {/* Profile photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Background glow */}
            <div className="absolute -inset-6 rounded-full
                            bg-accent/10 blur-3xl" />

            {/* Photograph */}
            <div className="relative h-64 w-64 overflow-hidden
                            rounded-full border-2 border-accent/30
                            sm:h-80 sm:w-80 lg:h-96 lg:w-96">

              <Image
                src="/images/profile-pic.png"
                alt="Portrait of Eshan Raikar"
                fill
                loading="eager"
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                className="object-cover scale-110 -translate-x-4 translate-y-4.5"
              />

            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2
                   hidden -translate-x-1/2 text-muted
                   hover:text-accent lg:block"
      >
        <ChevronDown size={26} />
      </a>

    </section>
  );
}