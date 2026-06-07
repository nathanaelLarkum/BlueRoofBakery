"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { Leaf, Clock, Box, Handshake } from "lucide-react";

const REASONS = [
  {
    Icon: Leaf,
    title: "Real Ingredients",
    body: "Stoneground flours, local eggs, unsalted butter, sea salt. You can read every label because every ingredient is something you'd keep at home.",
  },
  {
    Icon: Clock,
    title: "Time-Honoured Process",
    body: "Our sourdough ferments for a minimum of 18 hours. Croissants take two full days. We don't speed things up because slow baking is better baking.",
  },
  {
    Icon: Box,
    title: "Radical Transparency",
    body: "Every product on our selection page shows a cost breakdown — production, packaging, operating. You deserve to know where your money goes.",
  },
  {
    Icon: Handshake,
    title: "Sold on Trust",
    body: "We sell from open stands, not locked cabinets. We price fairly and explain every ingredient. If something isn't right, we want to know.",
  },
];

export default function WhySection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="why-heading"
      style={{ backgroundColor: "var(--bg)" }}
      className="py-20 px-4"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={reduce ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            id="why-heading"
            className="font-heading text-4xl sm:text-5xl font-semibold mb-4"
            style={{ color: "var(--primary)" }}
          >
            Why Blue Roof?
          </h2>
          <p className="font-body text-base max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
            There are a lot of bakeries. Here's what makes ours a little different.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {REASONS.map(({ Icon, title, body }, i) => (
            <motion.article
              key={title}
              initial={reduce ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="rounded-2xl p-7 transition-all duration-200 hover:shadow-md"
              style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
            >
              <div
                className="w-12 h-12 rounded-lg p-3 mb-4 flex items-center justify-center"
                style={{ backgroundColor: "var(--bg)" }}
              >
                <Icon size={24} style={{ color: "var(--primary)" }} />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2" style={{ color: "var(--fg)" }}>
                {title}
              </h3>
              <p className="font-body text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}