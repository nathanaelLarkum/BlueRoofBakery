"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/accessibility/ThemeToggle";

const NAV_LINKS = [
  { href: "/our-selection", label: "Our Selection" },
  { href: "/about", label: "About" },
  { href: "/locations", label: "Locations" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark" || resolvedTheme === "high-contrast";

  return (
    <header
      role="banner"
      style={{ borderBottom: "1px solid var(--border)", backgroundColor: "var(--bg)" }}
      className="sticky top-0 z-50"
    >
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 sm:h-20"
      >
        <Link
          href="/"
          aria-label="Blue Roof Bakery — home"
          className="flex items-center shrink-0"
          onClick={() => setOpen(false)}
        >
          <span
            className="font-heading text-xl sm:text-2xl font-semibold tracking-wide"
            style={{ color: "var(--primary)" }}
          >
            Blue Roof Bakery
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-body text-sm tracking-wide transition-colors duration-200",
                pathname === link.href
                  ? "font-semibold"
                  : "opacity-70 hover:opacity-100"
              )}
              style={{
                color: pathname === link.href ? "var(--accent)" : "var(--fg)",
              }}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md transition-colors"
            style={{ color: "var(--fg)" }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden absolute top-16 left-0 right-0 z-40 shadow-lg"
          style={{ backgroundColor: "var(--bg)", borderBottom: "1px solid var(--border)" }}
        >
          <ul className="flex flex-col px-6 py-4 gap-1" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "block py-3 font-body text-base tracking-wide border-b transition-colors",
                    pathname === link.href ? "font-semibold" : "opacity-75"
                  )}
                  style={{
                    borderColor: "var(--border)",
                    color: pathname === link.href ? "var(--accent)" : "var(--fg)",
                  }}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
