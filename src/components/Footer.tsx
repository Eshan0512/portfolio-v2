"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl
                      flex-col items-center justify-between
                      gap-6 px-6 py-8
                      sm:flex-row">

        {/* Copyright and technology credits */}
        <div className="text-center sm:text-left">
          <p className="text-sm text-muted">
            © {currentYear} Eshan Raikar. All rights reserved.
          </p>

          <p className="mt-2 text-xs text-muted">
            Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        {/* Back to top button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="group flex items-center gap-2
                     rounded-lg border border-border
                     px-4 py-2.5 text-sm font-medium
                     text-muted transition-colors
                     hover:border-accent/50
                     hover:text-accent"
        >
          Back to top

          <ArrowUp
            size={16}
            className="transition-transform
                       group-hover:-translate-y-1"
          />
        </button>

      </div>
    </footer>
  );
}