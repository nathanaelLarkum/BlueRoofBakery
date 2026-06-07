"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { Eye, Keyboard, Contrast, Volume2 } from "lucide-react";

const FEATURES = [
  { icon: Eye, label: "Screen reader ready" },
  { icon: Keyboard, label: "Keyboard navigable" },
  { icon: Contrast, label: "High contrast mode" },
  { icon: Volume2, label: "Reduced motion" },
];

export default function AccessibilityTeaser() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="a11y-teaser-heading"
      style={{ backgroundColor: "var(--bg2)", borderTop: "1px solid var(--border)" }}
      className="py-20 px-4"
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            id="a11y-teaser-heading"
            className="font-heading text-4xl sm:text-5xl font-semibold mb-4"
            style={{ color: "var(--primary)" }}
          >
            Built for Everyone
          </h2>
          <p className="font-body text-base mb-10 max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
            We've designed this site to be accessible to all visitors — with full keyboard navigation, screen reader support, and adjustable themes.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {FEATURES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full font-body text-sm"
                style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)", color: "var(--fg)" }}
              >
                <Icon size={15} style={{ color: "var(--accent)" }} aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>

          <Link
            href="/accessibility"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-body font-semibold text-sm tracking-wide transition-all duration-200 min-h-[48px]"
            style={{ backgroundColor: "var(--primary)", color: "#fff" }}
          >
            View Accessibility Options
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
