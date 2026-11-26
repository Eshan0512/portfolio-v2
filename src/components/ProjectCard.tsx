"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Clock,
  Languages,
  Maximize2,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const isUpcoming = project.status === "upcoming";

  const [isImageOpen, setIsImageOpen] = useState(false);

  // Handle Escape key and background scrolling
  useEffect(() => {
    if (!isImageOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsImageOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isImageOpen]);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          delay: index * 0.1,
        }}
        className={`group flex flex-col overflow-hidden
                    rounded-2xl border border-border
                    bg-surface transition-colors
                    hover:border-accent/50
                    ${
                      project.featured
                        ? "md:col-span-2"
                        : ""
                    }`}
      >

        {/* Project screenshot */}
        {project.image && (
          <button
            type="button"
            onClick={() => setIsImageOpen(true)}
            aria-label={`Enlarge ${project.title} screenshot`}
            className="group/image relative aspect-[2.1/1]
                       w-full cursor-zoom-in overflow-hidden
                       border-b border-border bg-background"
          >
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />

            {/* Expand icon */}
            <span
              className="absolute bottom-3 right-3
                         flex h-9 w-9 items-center
                         justify-center rounded-lg
                         bg-black/60 text-white
                         transition-colors
                         group-hover/image:bg-black/80"
            >
              <Maximize2 size={18} />
            </span>
          </button>
        )}

        {/* Project content */}
        <div className="flex flex-1 flex-col p-6 sm:p-8">

          {/* Upcoming project header */}
          {isUpcoming && (
            <div className="mb-6 flex items-center
                            justify-between">

              <div className="flex h-14 w-14 items-center
                              justify-center rounded-xl
                              bg-accent/10 text-accent">
                <Languages size={28} />
              </div>

              <span className="rounded-full border
                               border-amber-500/30
                               bg-amber-500/10 px-3 py-1.5
                               text-xs font-medium
                               text-amber-600
                               dark:text-amber-400">
                Upcoming
              </span>

            </div>
          )}

          {/* Project category */}
          <p className="mb-3 text-xs font-semibold
                        uppercase tracking-wider
                        text-accent">
            {project.category}
          </p>

          {/* Project title */}
          <h3 className="text-2xl font-bold
                         tracking-tight text-foreground">
            {project.title}
          </h3>

          {/* Project description */}
          <p className="mt-4 leading-relaxed text-muted">
            {project.description}
          </p>

          {/* Technology stack */}
          <div className="mb-6 mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-border
                           bg-background px-3 py-1.5
                           text-xs font-medium text-muted"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Project links and status */}
          <div className="mt-auto border-t
                          border-border pt-5">

            {isUpcoming ? (
              <div className="flex items-center
                              gap-2 text-sm text-muted">
                <Clock size={17} />
                Currently in development
              </div>
            ) : (
              <div className="flex flex-wrap gap-5">

                {/* GitHub link */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2
                               text-sm font-medium
                               text-muted transition-colors
                               hover:text-accent"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>
                )}

                {/* Live demo link */}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2
                               text-sm font-medium
                               text-muted transition-colors
                               hover:text-accent"
                  >
                    Live Demo
                    <ArrowUpRight size={17} />
                  </a>
                )}

              </div>
            )}

          </div>
        </div>
      </motion.article>

      {/* Fullscreen image lightbox */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isImageOpen && project.image && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setIsImageOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} screenshot`}
                className="fixed inset-0 z-[100]
                           flex items-center justify-center
                           bg-black/90 p-4 backdrop-blur-sm
                           sm:p-10"
              >

                {/* Close button */}
                <button
                  type="button"
                  autoFocus
                  onClick={() => setIsImageOpen(false)}
                  aria-label="Close screenshot"
                  className="absolute right-5 top-5
                             z-10 flex h-11 w-11
                             items-center justify-center
                             rounded-full bg-white/10
                             text-white transition-colors
                             hover:bg-white/20"
                >
                  <X size={24} />
                </button>

                {/* Enlarged screenshot */}
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="flex w-full max-w-7xl
                             flex-col items-center
                             justify-center"
                >

                  <div className="relative h-[75dvh] w-full">
                    <Image
                      src={project.image}
                      alt={`${project.title} enlarged screenshot`}
                      fill
                      unoptimized
                      sizes="100vw"
                      className="object-contain"
                      onClick={(event) =>
                        event.stopPropagation()
                      }
                    />
                  </div>

                  {/* Image caption */}
                  <p className="mt-4 text-center
                                text-sm text-white/70">
                    {project.title}
                  </p>

                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}