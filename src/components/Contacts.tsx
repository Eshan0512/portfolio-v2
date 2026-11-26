"use client";

import { motion } from "motion/react";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contactLinks = [
  {
    title: "Email",
    description: "Send me an email",
    icon: Mail,
    href: "mailto:eshan.raikar@gmail.com",
    external: false,
  },
  {
    title: "LinkedIn",
    description: "Connect with me",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/eraikar05/",
    external: true,
  },
  {
    title: "GitHub",
    description: "Explore my repositories",
    icon: FaGithub,
    href: "https://github.com/Eshan0512",
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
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
            05 / CONTACT
          </p>

          <h2 className="text-4xl font-bold
                         tracking-tight text-foreground
                         sm:text-5xl">
            Let&apos;s connect.
          </h2>

          <p className="mt-4 max-w-2xl
                        leading-relaxed text-muted">
            I&apos;m open to professional opportunities,
            collaborations and conversations about
            technology. Feel free to reach out through
            any of the platforms below.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid gap-6 sm:grid-cols-2
                        lg:grid-cols-3">

          {contactLinks.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.title}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={
                  contact.external
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex flex-col
                           rounded-2xl border border-border
                           bg-surface p-6 transition-colors
                           hover:border-accent/50
                           sm:p-8"
              >

                {/* Contact icon */}
                <div className="mb-6 flex h-12 w-12
                                items-center justify-center
                                rounded-xl bg-accent/10
                                text-accent">
                  <Icon size={24} />
                </div>

                {/* Contact title */}
                <h3 className="text-xl font-semibold
                               text-foreground">
                  {contact.title}
                </h3>

                {/* Contact description */}
                <p className="mt-2 text-sm text-muted">
                  {contact.description}
                </p>

                {/* Arrow */}
                <div className="mt-6 flex justify-end">
                  <ArrowUpRight
                    size={22}
                    className="text-accent transition-transform
                               group-hover:translate-x-1
                               group-hover:-translate-y-1"
                  />
                </div>

              </motion.a>
            );
          })}

        </div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex items-center
                     gap-2 text-sm text-muted"
        >
          <MapPin size={18} className="text-accent" />
          <span>Ontario, Canada</span>
        </motion.div>

      </div>
    </section>
  );
}
