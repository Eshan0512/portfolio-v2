"use client";

import { motion } from "motion/react";
import { GraduationCap, Languages } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "Trent University",
    location: "Peterborough, Canada",
    year: "2023",
  },
  {
    degree: "Advanced Diploma in Mechanical Engineering",
    institution: "Agnel Polytechnic",
    location: "Goa, India",
    year: "2013",
  },
];

export default function About() {
  return (
    <section
      id="about"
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
            01 / ABOUT ME
          </p>

          <h2 className="text-4xl font-bold
                         tracking-tight text-foreground
                         sm:text-5xl">
            A little about myself.
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Professional introduction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-base
                       leading-relaxed text-muted"
          >
            <p>
              I&apos;m a Computer Science graduate with a
              multidisciplinary background in software
              development, IT systems, operations and
              mechanical engineering.
            </p>

            <p>
              My interests lie in building practical
              applications, troubleshooting technical
              problems and leveraging technology to
              improve everyday processes.
            </p>

            <p>
              I&apos;m continuously expanding my knowledge
              through hands-on projects and exploring
              new technologies, with a particular
              interest in application development,
              automation and IT infrastructure.
            </p>

            {/* Languages */}
            <div className="flex items-center gap-3 pt-4">
              <Languages
                size={24}
                className="text-accent"
              />

              <span className="font-medium text-foreground">
                English · French · Hindi
              </span>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="mb-5 text-xl font-semibold
                           text-foreground">
              Education
            </h3>

            {education.map((item) => (
              <div
                key={item.degree}
                className="rounded-xl border border-border
                           bg-surface p-6 transition-colors
                           hover:border-accent/50"
              >
                <GraduationCap
                  size={30}
                  className="mb-4 text-accent"
                />

                <h4 className="text-lg font-semibold
                               text-foreground">
                  {item.degree}
                </h4>

                <p className="mt-2 text-muted">
                  {item.institution}
                </p>

                <p className="mt-1 text-sm text-muted">
                  {item.location} · {item.year}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}