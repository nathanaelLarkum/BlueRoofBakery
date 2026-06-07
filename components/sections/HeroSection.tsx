"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

function FloatingWheat({ x, delay, scale }: { x: string; delay: number; scale: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="absolute pointer-events-none select-none text-2xl"
      style={{ left: x, bottom: "10%" }}
      animate={reduce ? {} : {
        y: [0, -18, 0],
        rotate: [-5, 5, -5],
        opacity: [0.18, 0.32, 0.18],
      }}
      transition={{ repeat: Infinity, duration: 5 + delay, ease: "easeInOut", delay }}
    >
      🌾
    </motion.div>
  );
}

function SteamParticle({ x, delay }: { x: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="absolute pointer-events-none select-none"
      style={{ left: x, bottom: "40%", fontSize: "1.1rem", opacity: 0 }}
      animate={reduce ? {} : {
        y: [0, -40],
        opacity: [0, 0.25, 0],
        scale: [0.8, 1.3, 0.8],
      }}
      transition={{ repeat: Infinity, duration: 3.5, ease: "easeOut", delay }}
    >
      ·
    </motion.div>
  );
}

export default function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-col items-center justify-center text-center px-4 py-24 sm:py-36 overflow-hidden min-h-[80vh]"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <FloatingWheat x="8%" delay={0} scale={1} />
        <FloatingWheat x="18%" delay={1.5} scale={0.8} />
        <FloatingWheat x="75%" delay={0.8} scale={0.9} />
        <FloatingWheat x="88%" delay={2.2} scale={1.1} />
        <SteamParticle x="46%" delay={0} />
        <SteamParticle x="50%" delay={1.2} />
        <SteamParticle x="54%" delay={2.4} />
      </div>

      <motion.div
        className="relative z-10 max-w-2xl mx-auto"
        initial={reduce ? {} : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          aria-hidden="true"
          className="text-5xl sm:text-6xl mb-6"
          animate={reduce ? {} : { rotate: [0, 3, -3, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
          🍞
        </motion.div>

        <h1
          id="hero-heading"
          className="font-heading text-5xl sm:text-6xl md:text-7xl font-semibold leading-tight mb-4"
          style={{ color: "var(--primary)" }}
        >
          Blue Roof Bakery
        </h1>

        <p
          className="font-highlight text-xl sm:text-2xl italic mb-3"
          style={{ color: "var(--accent)" }}
        >
          Fresh village baking. Sold on trust.
        </p>

        <p
          className="font-body text-base sm:text-lg leading-relaxed max-w-md mx-auto mb-10"
          style={{ color: "var(--muted)" }}
        >
          Handmade each morning in a small village kitchen — no shortcuts, no additives, just honest baking.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/our-selection"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-body font-semibold text-sm tracking-wide transition-all duration-200 min-w-[160px] min-h-[48px]"
            style={{ backgroundColor: "var(--primary)", color: "#fff" }}
            aria-label="Browse our selection of baked goods"
          >
            Our Selection
          </Link>
          <Link
            href="/locations"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-body font-semibold text-sm tracking-wide transition-all duration-200 min-w-[160px] min-h-[48px]"
            style={{ border: "2px solid var(--primary)", color: "var(--primary)" }}
            aria-label="Find our market stands"
          >
            Find Our Stands
          </Link>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={reduce ? {} : { y: [0, 6, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ChevronDown size={22} style={{ color: "var(--muted)" }} />
      </motion.div>
    </section>
  );
}
