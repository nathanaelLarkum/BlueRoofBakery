"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Contrast, ZoomIn, MousePointer, Keyboard, Eye, Volume2 } from "lucide-react";

function ToggleRow({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
  id,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  id: string;
}) {
  return (
    <div
      className="flex items-start gap-4 p-5 rounded-xl"
      style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
    >
      <div
        className="rounded-lg p-2 shrink-0"
        style={{ backgroundColor: "var(--bg)", border: "1px solid var(--border)" }}
        aria-hidden="true"
      >
        <Icon size={18} style={{ color: "var(--accent)" }} />
      </div>
      <div className="flex-1">
        <label htmlFor={id} className="font-heading text-base font-semibold cursor-pointer" style={{ color: "var(--fg)" }}>
          {title}
        </label>
        <p className="font-body text-xs mt-0.5 leading-relaxed" style={{ color: "var(--muted)" }}>
          {description}
        </p>
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className="shrink-0 relative w-11 h-6 rounded-full transition-colors duration-200 min-w-[44px] min-h-[44px] flex items-center"
        style={{ backgroundColor: checked ? "var(--primary)" : "var(--border)" }}
      >
        <span
          className="absolute w-4 h-4 bg-white rounded-full shadow transition-transform duration-200"
          style={{ transform: checked ? "translateX(24px)" : "translateX(4px)" }}
          aria-hidden="true"
        />
        <span className="sr-only">{checked ? "On" : "Off"}</span>
      </button>
    </div>
  );
}

export default function AccessibilityPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setLargeText(document.documentElement.style.fontSize === "120%");
  }, []);

  const handleReducedMotion = (v: boolean) => {
    setReducedMotion(v);
    document.documentElement.setAttribute("data-reduced-motion", v ? "true" : "false");
  };

  const handleLargeText = (v: boolean) => {
    setLargeText(v);
    document.documentElement.style.fontSize = v ? "120%" : "";
  };

  const THEMES = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "high-contrast", label: "High Contrast", icon: Contrast },
  ];

  if (!mounted) return null;

  return (
    <div style={{ backgroundColor: "var(--bg)" }}>
      <div
        style={{ backgroundColor: "var(--bg2)", borderBottom: "1px solid var(--border)" }}
        className="px-4 pt-12 pb-8"
      >
        <div className="max-w-2xl mx-auto">
          <h1 className="font-heading text-5xl sm:text-6xl font-semibold mb-3" style={{ color: "var(--primary)" }}>
            Accessibility
          </h1>
          <p className="font-body text-base" style={{ color: "var(--muted)" }}>
            We've built this site to be as accessible as possible. Adjust your experience below.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-10">

        <section aria-labelledby="theme-heading">
          <h2 id="theme-heading" className="font-heading text-2xl font-semibold mb-4" style={{ color: "var(--fg)" }}>
            Theme
          </h2>
          <div className="grid grid-cols-3 gap-3" role="group" aria-label="Choose a theme">
            {THEMES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setTheme(value)}
                aria-pressed={theme === value}
                className="flex flex-col items-center gap-2 p-4 rounded-xl font-body text-sm font-medium transition-all duration-200 min-h-[80px]"
                style={
                  theme === value
                    ? { backgroundColor: "var(--primary)", color: "#fff", border: "2px solid var(--primary)" }
                    : { backgroundColor: "var(--bg2)", color: "var(--fg)", border: "2px solid var(--border)" }
                }
              >
                <Icon size={20} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="display-heading">
          <h2 id="display-heading" className="font-heading text-2xl font-semibold mb-4" style={{ color: "var(--fg)" }}>
            Display Options
          </h2>
          <div className="space-y-3">
            <ToggleRow
              id="reduced-motion"
              icon={Volume2}
              title="Reduce Motion"
              description="Disable animations and transitions for a calmer experience."
              checked={reducedMotion}
              onChange={handleReducedMotion}
            />
            <ToggleRow
              id="large-text"
              icon={ZoomIn}
              title="Larger Text"
              description="Increase the base font size across the site by 20%."
              checked={largeText}
              onChange={handleLargeText}
            />
          </div>
        </section>

        <section aria-labelledby="features-heading">
          <h2 id="features-heading" className="font-heading text-2xl font-semibold mb-4" style={{ color: "var(--fg)" }}>
            Built-In Features
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { icon: Keyboard, label: "Keyboard navigation", desc: "All interactive elements are reachable and operable via keyboard." },
              { icon: Eye, label: "Visible focus states", desc: "A clear gold outline appears on focused elements." },
              { icon: MousePointer, label: "Large tap targets", desc: "All buttons and links meet a minimum 44×44px target size." },
              { icon: Volume2, label: "Screen reader support", desc: "Semantic HTML, ARIA labels, and live regions throughout." },
            ].map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="p-4 rounded-xl"
                style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={15} style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <h3 className="font-heading text-base font-semibold" style={{ color: "var(--fg)" }}>{label}</h3>
                </div>
                <p className="font-body text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="wcag-heading">
          <h2 id="wcag-heading" className="font-heading text-2xl font-semibold mb-4" style={{ color: "var(--fg)" }}>
            Our Commitment
          </h2>
          <div className="font-body text-sm leading-relaxed space-y-3" style={{ color: "var(--muted)" }}>
            <p>
              We aim to conform to WCAG 2.1 Level AA across the entire site. This includes sufficient colour contrast in all themes, appropriate alternative text for images, descriptive link labels, and logical heading structure.
            </p>
            <p>
              If you encounter any barriers while using this site, please{" "}
              <a href="/contact" className="underline" style={{ color: "var(--primary)" }}>
                contact us
              </a>{" "}
              and we will do our best to help and to improve the site.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
