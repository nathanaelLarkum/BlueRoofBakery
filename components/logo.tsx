"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

export default function Logo({ className = "" }: { className?: string }) {
  const { resolvedTheme } = useTheme();

  const isDark =
    resolvedTheme === "dark" || resolvedTheme === "high-contrast";

  return (
    <div className={`flex items-center ${className}`}>
      <div className="hidden sm:block">
        <Image
          src={isDark ? "/logos/brbfull-dark.png" : "/logos/brbfull-light.png"}
          alt="Blue Roof Bakery logo"
          width={160}
          height={40}
          priority
        />
      </div>

      <div className="block sm:hidden">
        <Image
          src={isDark ? "/logos/brb-dark.png" : "/logos/brb-light.png"}
          alt="Blue Roof Bakery logo"
          width={40}
          height={40}
          priority
        />
      </div>
    </div>
  );
}