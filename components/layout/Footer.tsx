import Link from "next/link";
import { MapPin, Clock } from "lucide-react";

import Logo from "@/components/logo";

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{ borderTop: "1px solid var(--border)", backgroundColor: "var(--bg2)" }}
      className="mt-auto"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <Link
          href="/"
          aria-label="Blue Roof Bakery — home"
          className="flex items-center shrink-0"
        >
          <Logo />
        </Link>
          <p className="font-body text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            Fresh village baking. Sold on trust.
          </p>
          <p className="font-body text-sm mt-4" style={{ color: "var(--muted)" }}>
            Made with care by Bruna.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-lg font-semibold mb-4" style={{ color: "var(--fg)" }}>
            Find Us
          </h3>
          <ul className="space-y-3 font-body text-sm" style={{ color: "var(--muted)" }}>
            <li className="flex gap-2">
              <MapPin size={16} className="shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
              <span>Outside the Barracks — Sat &amp; Sun, 8am–12pm</span>
            </li>
            <li className="flex gap-2">
              <MapPin size={16} className="shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
              <span>Outside the Fox & Goose — Sat &amp; Sun, 8am–12pm</span>
            </li>
            <li className="flex gap-2">
              <Clock size={16} className="shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
              <span>We sell out early. Come before noon!</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-lg font-semibold mb-4" style={{ color: "var(--fg)" }}>
            Links
          </h3>
          <ul className="space-y-2 font-body text-sm" role="list">
            {[
              { href: "/our-selection", label: "Our Selection" },
              { href: "/about", label: "About" },
              { href: "/locations", label: "Locations" },
              { href: "/accessibility", label: "Accessibility" },
              { href: "/contact", label: "Contact" },
              { href: "/food-safety", label: "Food Safety" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors duration-200 hover:underline"
                  style={{ color: "var(--muted)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        style={{ borderTop: "1px solid var(--border)" }}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-2"
      >
        <p className="font-body text-xs" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} Blue Roof Bakery. All rights reserved.
        </p>
        <p className="font-body text-xs" style={{ color: "var(--muted)" }}>
          Home made in a small village.
        </p>
      </div>
    </footer>
  );
}
