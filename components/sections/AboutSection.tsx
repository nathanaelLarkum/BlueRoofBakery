"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="about-heading"
      style={{ backgroundColor: "var(--bg2)", borderTop: "1px solid var(--border)" }}
      className="py-20 px-4"
    >
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={reduce ? {} : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            id="about-heading"
            className="font-heading text-4xl sm:text-5xl font-semibold mb-5"
            style={{ color: "var(--primary)" }}
          >
            About Blue Roof Bakery
          </h2>
          <p className="font-body text-base leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
            Blue Roof Bakery started as a quiet Sunday ritual — a single sourdough loaf baked for the family,
            then shared with neighbours, then sold from the doorstep. What began as a love of the process
            has grown into something small but real.
          </p>
          <p className="font-body text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Every item is made from scratch in a small village kitchen. No industrial equipment, no preservatives,
            no compromises. Just flour, time, and a genuine care for what ends up on your table.
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? {} : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-2 gap-4"
          aria-hidden="true"
        >
          {[
            { emoji: "🌾", label: "Stoneground flour" },
            { emoji: "🕐", label: "Long fermentation" },
            { emoji: "🏡", label: "Village kitchen" },
            { emoji: "❤️", label: "Made with care" },
          ].map(({ emoji, label }) => (
            <div
              key={label}
              className="rounded-xl p-5 flex flex-col items-center text-center gap-2"
              style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
            >
              <span className="text-3xl">{emoji}</span>
              <span className="font-body text-xs font-medium" style={{ color: "var(--muted)" }}>
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
