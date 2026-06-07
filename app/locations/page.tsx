"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Info } from "lucide-react";
import { LOCATIONS } from "@/lib/data";

function MapPlaceholder({ name }: { name: string }) {
  return (
    <div
      aria-label={`Map placeholder for ${name}`}
      className="rounded-xl overflow-hidden aspect-video flex items-center justify-center"
      style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
    >
      <div className="text-center">
        <MapPin size={28} style={{ color: "var(--muted)" }} className="mx-auto mb-2" aria-hidden="true" />
        <p className="font-body text-sm" style={{ color: "var(--muted)" }}>
          Map coming soon
        </p>
      </div>
    </div>
  );
}

export default function LocationsPage() {
  return (
    <div style={{ backgroundColor: "var(--bg)" }}>
      <div
        style={{ backgroundColor: "var(--bg2)", borderBottom: "1px solid var(--border)" }}
        className="px-4 pt-12 pb-8"
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-5xl sm:text-6xl font-semibold mb-3" style={{ color: "var(--primary)" }}>
            Find Our Stands
          </h1>
          <p className="font-body text-base max-w-lg" style={{ color: "var(--muted)" }}>
            We set up at two locations every weekend. No pre-orders at the stand — just turn up and pick what you like.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
        {LOCATIONS.map((loc, i) => (
          <motion.article
            key={loc.id}
            aria-labelledby={`loc-${loc.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--border)", backgroundColor: "var(--bg)" }}
          >
            <MapPlaceholder name={loc.name} />
            <div className="p-7">
              <div className="mb-4">
                <span
                  className="font-body text-xs px-2.5 py-0.5 rounded-full mb-2 inline-block"
                  style={{ backgroundColor: "var(--accent)", color: "#000" }}
                >
                  {loc.name}
                </span>
                <h2
                  id={`loc-${loc.id}`}
                  className="font-heading text-3xl font-semibold mt-2"
                  style={{ color: "var(--primary)" }}
                >
                  {loc.subtitle}
                </h2>
              </div>

              <p className="font-body text-sm leading-relaxed mb-5" style={{ color: "var(--muted)" }}>
                {loc.description}
              </p>

              <ul className="space-y-3" role="list">
                <li className="flex gap-3 items-start">
                  <MapPin size={16} className="shrink-0 mt-0.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <span className="font-body text-sm" style={{ color: "var(--fg)" }}>
                    {loc.address}
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <Clock size={16} className="shrink-0 mt-0.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <span className="font-body text-sm" style={{ color: "var(--fg)" }}>
                    {loc.hours}
                  </span>
                </li>
              </ul>
            </div>
          </motion.article>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl p-6 flex gap-4"
          style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
          role="note"
          aria-label="Important note about the stands"
        >
          <Info size={18} className="shrink-0 mt-0.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <div>
            <p className="font-heading text-lg font-semibold mb-1" style={{ color: "var(--fg)" }}>
              A note about our stands
            </p>
            <p className="font-body text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Everything sells on a first-come, first-served basis. We typically sell out by 11am. If you'd like to guarantee a specific item, please <a href="/contact" className="font-body text-sm leading-relaxed" style={{ color: "var(--accent)" }}>contact us</a> in advance to discuss a reserved order.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
