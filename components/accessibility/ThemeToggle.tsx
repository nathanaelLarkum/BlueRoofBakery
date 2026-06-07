"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Contrast } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const THEMES = [
  { value: "light", label: "Light mode", icon: Sun },
  { value: "dark", label: "Dark mode", icon: Moon },
  { value: "high-contrast", label: "High contrast mode", icon: Contrast },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="w-9 h-9" aria-hidden="true" />;
  }

  const next = () => {
    const idx = THEMES.findIndex((t) => t.value === theme);
    const nextTheme = THEMES[(idx + 1) % THEMES.length].value;
    setTheme(nextTheme);
  };

  const current = THEMES.find((t) => t.value === theme) ?? THEMES[0];
  const Icon = current.icon;

  return (
    <button
      onClick={next}
      aria-label={`Switch theme. Current: ${current.label}`}
      title={current.label}
      className="p-2 rounded-md transition-colors duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
      style={{ color: "var(--fg)" }}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
