"use client";

import { motion } from "motion/react";
import {
  Code2,
  Headset,
  ChartNoAxesCombined,
  Server,
  Database,
  BrainCircuit,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Software Development",
    icon: Code2,
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "C#",
      "HTML5",
      "CSS3",
      "React",
      "Next.js",
      "Tailwind CSS",
      "jQuery",
    ],
  },
  {
    title: "IT & Application Support",
    icon: Headset,
    skills: [
      "Hardware Troubleshooting",
      "Software Troubleshooting",
      "Application Support",
      "Connectivity Diagnostics",
      "ServiceNow",
      "Freshdesk",
      "Jira",
      "REST APIs",
      "JSON",
    ],
  },
  {
    title: "Data Analytics & Automation",
    icon: ChartNoAxesCombined,
    skills: [
      "Pandas",
      "Matplotlib",
      "OpenPyXL",
      "Microsoft Excel",
      "Power BI",
      "Power Automate",
      "PowerShell",
    ],
  },
  {
    title: "Operating Systems & Infrastructure",
    icon: Server,
    skills: [
      "Windows",
      "Linux",
      "macOS",
      "Windows Server",
      "Active Directory",
      "Microsoft 365",
      "SharePoint",
      "Exchange Online",
    ],
  },
  {
    title: "Databases & Cloud Technologies",
    icon: Database,
    skills: [
      "SQL",
      "PostgreSQL",
      "Supabase",
      "Microsoft Azure",
    ],
  },
  {
    title: "Artificial Intelligence & AI Integration",
    icon: BrainCircuit,
    learning: true,
    skills: [
      "Generative AI",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Conversational AI",
    ],
  },
  {
    title: "Development Tools & Platforms",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Node.js",
      "Vercel",
      "Netlify",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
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
            03 / TECHNICAL SKILLS
          </p>

          <h2 className="text-4xl font-bold
                         tracking-tight text-foreground
                         sm:text-5xl">
            My technical toolkit.
          </h2>

          <p className="mt-4 max-w-2xl
                        leading-relaxed text-muted">
            Technologies, tools and platforms I work
            with and continue to explore.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-6 md:grid-cols-2
                        lg:grid-cols-3">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                }}
                className={`group rounded-2xl border
                            border-border bg-surface p-6
                            transition-colors
                            hover:border-accent/50
                            ${
                              index === skillCategories.length - 1
                                ? "md:col-span-2 lg:col-span-3"
                                : ""
                            }`}
              >

                {/* Category icon */}
                <div className="mb-5 flex h-12 w-12
                                items-center justify-center
                                rounded-xl bg-accent/10
                                text-accent">
                  <Icon size={24} />
                </div>

                {/* Category title */}
                <h3 className="mb-4 text-lg font-semibold
                               text-foreground">
                  {category.title}
                </h3>

                {/* Learning status */}
                {category.learning && (
                  <p className="mb-4 text-sm
                                italic text-muted">
                    Currently exploring
                  </p>
                )}

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border
                                 border-border bg-background
                                 px-3 py-1.5 text-sm
                                 text-muted transition-colors
                                 hover:border-accent/50
                                 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}