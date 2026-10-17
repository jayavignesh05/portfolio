"use client";

import React, { useState, useMemo } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFigma,
  SiFramer,
  SiCanva,
  SiFlutter,
  SiAndroid,
  SiDart,
} from "react-icons/si";
import { cn } from "@/lib/utils";

export interface ToolItem {
  number: string;
  name: string;
  category: "DESIGN" | "DEVELOPMENT";
  subcategory: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const techTools: ToolItem[] = [
  // ==========================================
  // 1. DESIGN TOOLS
  // ==========================================
  {
    number: "01",
    name: "FIGMA",
    category: "DESIGN",
    subcategory: "UI/UX & Prototyping",
    icon: SiFigma,
  },
  {
    number: "02",
    name: "FRAMER",
    category: "DESIGN",
    subcategory: "Interactive Web Design",
    icon: SiFramer,
  },
  {
    number: "03",
    name: "CANVA",
    category: "DESIGN",
    subcategory: "Brand & Visual Identity",
    icon: SiCanva,
  },

  // ==========================================
  // 2. DEVELOPMENT TOOLS (Web & Mobile Apps)
  // ==========================================
  {
    number: "04",
    name: "REACT",
    category: "DEVELOPMENT",
    subcategory: "Modern Web Front-End",
    icon: SiReact,
  },
  {
    number: "05",
    name: "NEXT.JS",
    category: "DEVELOPMENT",
    subcategory: "Full-Stack Web Framework",
    icon: SiNextdotjs,
  },
  {
    number: "06",
    name: "TYPESCRIPT",
    category: "DEVELOPMENT",
    subcategory: "Type-Safe Architecture",
    icon: SiTypescript,
  },
  {
    number: "07",
    name: "TAILWIND CSS",
    category: "DEVELOPMENT",
    subcategory: "Responsive UI Styling",
    icon: SiTailwindcss,
  },
  {
    number: "08",
    name: "FLUTTER",
    category: "DEVELOPMENT",
    subcategory: "Cross-Platform Mobile Apps",
    icon: SiFlutter,
  },
  {
    number: "09",
    name: "ANDROID STUDIO",
    category: "DEVELOPMENT",
    subcategory: "Native Android & Tooling",
    icon: SiAndroid,
  },
  {
    number: "10",
    name: "DART",
    category: "DEVELOPMENT",
    subcategory: "App Logic & State Handling",
    icon: SiDart,
  },
];

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<"ALL" | "DESIGN" | "DEVELOPMENT">("ALL");

  // Filter tools based on active tab
  const displayTools = useMemo(() => {
    const filtered =
      activeCategory === "ALL"
        ? techTools
        : techTools.filter((t) => t.category === activeCategory);

    // Ensure loop width is always full for smooth infinite scrolling
    if (filtered.length <= 4) {
      return [...filtered, ...filtered, ...filtered, ...filtered];
    }
    return [...filtered, ...filtered];
  }, [activeCategory]);

  const designCount = techTools.filter((t) => t.category === "DESIGN").length;
  const devCount = techTools.filter((t) => t.category === "DEVELOPMENT").length;

  return (
    <section className="w-full py-20 sm:py-28 md:py-32 overflow-hidden">
      {/* Section Header */}
      <div className="container mx-auto px-6 text-center mb-10 sm:mb-12">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 bg-primary inline-block" />
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-primary">
            [ TOOLS & TECHNOLOGIES ]
          </span>
        </div>
        <h2 className="font-anton text-5xl sm:text-6xl md:text-8xl lg:text-9xl uppercase tracking-tight text-white leading-[0.9]">
          TOOLS <span className="text-primary">EXPERTISE</span>
        </h2>
        <p className="text-white/60 text-sm sm:text-base font-light max-w-xl mx-auto mt-4">
          Separated by Design & Development disciplines — everything used to craft intuitive UI/UX, full-stack websites, and Android mobile apps.
        </p>

        {/* Category Filter Tabs: ALL, DESIGN, DEVELOPMENT */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory("ALL")}
            className={cn(
              "px-5 py-2 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer border",
              activeCategory === "ALL"
                ? "bg-primary text-black border-primary shadow-[0_0_20px_rgba(180,248,42,0.35)]"
                : "bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white"
            )}
          >
            All Tools ({techTools.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory("DESIGN")}
            className={cn(
              "px-5 py-2 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer border flex items-center gap-2",
              activeCategory === "DESIGN"
                ? "bg-primary text-black border-primary shadow-[0_0_20px_rgba(180,248,42,0.35)]"
                : "bg-white/5 text-white/70 border-white/10 hover:border-primary/50 hover:text-white"
            )}
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            Design ({designCount})
          </button>

          <button
            type="button"
            onClick={() => setActiveCategory("DEVELOPMENT")}
            className={cn(
              "px-5 py-2 rounded-full font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer border flex items-center gap-2",
              activeCategory === "DEVELOPMENT"
                ? "bg-primary text-black border-primary shadow-[0_0_20px_rgba(180,248,42,0.35)]"
                : "bg-white/5 text-white/70 border-white/10 hover:border-primary/50 hover:text-white"
            )}
          >
            <span className="w-2 h-2 rounded-full bg-primary" />
            Development ({devCount})
          </button>
        </div>
      </div>

      {/* Infinite Running Marquee Track (Right to Left) */}
      <div className="relative w-full overflow-hidden py-4 select-none">
        {/* Left & Right Cinematic Gradient Fade Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 md:w-48 z-10 pointer-events-none bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 md:w-48 z-10 pointer-events-none bg-gradient-to-l from-background via-background/80 to-transparent" />

        {/* Marquee Track: Seamlessly moving Right to Left, Pauses on Hover */}
        <div
          key={activeCategory}
          className="flex w-max gap-6 sm:gap-8 animate-scroll-x hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing"
        >
          {displayTools.map((item, idx) => {
            const Icon = item.icon;

            return (
              <div
                key={`${item.name}-${idx}`}
                className="group relative w-[240px] sm:w-[270px] md:w-[280px] h-[260px] sm:h-[280px] md:h-[290px] shrink-0 bg-[#121212] hover:bg-[#181818] rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 hover:scale-[1.04] border border-white/10 hover:border-primary/50 hover:shadow-[0_0_35px_rgba(180,248,42,0.18)]"
              >
                {/* Top: Slash & Number + Category Badge */}
                <div className="flex items-center justify-between font-mono text-xs sm:text-sm font-semibold">
                  <div className="flex items-center gap-1.5">
                    <span className="text-white/30 group-hover:text-primary transition-colors duration-300">/</span>
                    <span className="text-white/40 group-hover:text-primary transition-colors duration-300">{item.number}</span>
                  </div>
                  <span
                    className={cn(
                      "text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border transition-colors",
                      item.category === "DESIGN"
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-white/15 bg-white/5 text-white/70 group-hover:border-primary/40 group-hover:text-primary"
                    )}
                  >
                    {item.category === "DESIGN" ? "DESIGN" : "DEV"}
                  </span>
                </div>

                {/* Center: Large Minimalist Icon matching UI with neon glow on hover */}
                <div className="flex items-center justify-center flex-1 py-4 sm:py-6">
                  <Icon className="w-16 h-16 sm:w-20 sm:h-20 text-white/90 group-hover:text-primary group-hover:scale-110 transition-all duration-500 ease-out group-hover:drop-shadow-[0_0_20px_rgba(180,248,42,0.45)]" />
                </div>

                {/* Bottom: Tool Name + Subcategory description */}
                <div className="pt-3.5 sm:pt-4 border-t border-white/10 group-hover:border-primary/30 transition-colors duration-300">
                  <span className="font-anton text-base sm:text-lg tracking-wider uppercase text-white group-hover:text-primary transition-colors duration-300 block truncate">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-white/50 block truncate mt-0.5">
                    {item.subcategory}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
