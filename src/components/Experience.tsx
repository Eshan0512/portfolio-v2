"use client";

import { motion } from "motion/react";
import { BriefcaseBusiness, MapPin, CalendarDays } from "lucide-react";

const experiences = [
  {
    title: "Operations & Systems Support – Logistics",
    company: "Walmart Canada",
    location: "Peterborough, Ontario, Canada",
    period: "September 2019 – April 2026",
    responsibilities: [
      "Supported daily logistics, inventory management and freight processing operations.",
      "Troubleshot Zebra handheld devices, workstation access, printers and application-related issues.",
      "Assisted associates with technical and operational challenges to minimize workflow disruptions.",
      "Coordinated freight processing activities and supported team productivity.",
    ],
    skills: [
      "Technical Support",
      "Troubleshooting",
      "Logistics",
      "Operations",
      "Team Coordination",
    ],
  },
  {
    title: "Junior Engineer – Production & Process",
    company: "Astra Metals Systems Pvt. Ltd.",
    location: "Goa, India",
    period: "August 2014 – February 2017",
    responsibilities: [
      "Supported product development, manufacturing processes and prototype implementation.",
      "Collaborated with vendors and internal teams to meet technical and production requirements.",
      "Prepared technical documentation, process manuals and quality-related records.",
      "Contributed to continuous improvement initiatives and employee training.",
    ],
    skills: [
      "Mechanical Engineering",
      "Process Improvement",
      "Technical Documentation",
      "Vendor Coordination",
      "Quality Control",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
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
            02 / EXPERIENCE
          </p>

          <h2 className="text-4xl font-bold
                         tracking-tight text-foreground
                         sm:text-5xl">
            My professional journey.
          </h2>
        </motion.div>

        {/* Career timeline */}
        <div className="relative ml-3 space-y-8
                        border-l-2 border-border pl-8
                        sm:pl-12">

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="relative"
            >

              {/* Timeline marker */}
              <div
                className="absolute -left-[41px]
                           top-8 h-4 w-4 rounded-full
                           border-4 border-background
                           bg-accent ring-2 ring-accent
                           sm:-left-[57px]"
              />

              {/* Experience card */}
              <div className="rounded-2xl border
                              border-border bg-surface
                              p-6 transition-colors
                              hover:border-accent/50
                              sm:p-8">

                {/* Employment period */}
                <div className="mb-4 flex items-center
                                gap-2 text-sm
                                font-medium text-accent">
                  <CalendarDays size={16} />
                  {experience.period}
                </div>

                {/* Job title */}
                <h3 className="text-xl font-bold
                               text-foreground sm:text-2xl">
                  {experience.title}
                </h3>

                {/* Company */}
                <div className="mt-3 flex items-center
                                gap-2 text-muted">
                  <BriefcaseBusiness size={18} />
                  <span className="font-medium">
                    {experience.company}
                  </span>
                </div>

                {/* Location */}
                <div className="mt-2 flex items-center
                                gap-2 text-sm text-muted">
                  <MapPin size={16} />
                  {experience.location}
                </div>

                {/* Responsibilities */}
                <ul className="mt-6 list-disc space-y-3
                               border-t border-border
                               pl-5 pt-6 leading-relaxed
                               text-muted">

                  {experience.responsibilities.map(
                    (responsibility) => (
                      <li key={responsibility}>
                        {responsibility}
                      </li>
                    )
                  )}

                </ul>

                {/* Skills */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-accent/10
                                 px-3 py-1.5 text-xs
                                 font-medium text-accent"
                    >
                      {skill}
                    </span>
                  ))}

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}