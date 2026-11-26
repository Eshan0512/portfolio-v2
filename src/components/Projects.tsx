"use client";

import { motion } from "motion/react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-border py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="mb-3 text-sm font-semibold
                        tracking-[0.2em] text-accent">
            04 / PROJECTS
          </p>

          <h2 className="text-4xl font-bold
                         tracking-tight text-foreground
                         sm:text-5xl">
            Selected projects.
          </h2>

          <p className="mt-4 max-w-2xl
                        leading-relaxed text-muted">
            A collection of personal projects demonstrating
            my interests in software development,
            IT support and emerging technologies.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}