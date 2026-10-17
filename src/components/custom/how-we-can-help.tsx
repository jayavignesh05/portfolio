"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export const servicesData: ServiceItem[] = [
  {
    number: "01",
    title: "PLANNING",
    description:
      "We kick things off by diving deep into your vision. In this phase, we'll align on goals, define the scope, and create a strategic plan to ensure your project's success from the start.",
    image: "/assets/services/service-web.png",
    tags: [
      "Initial consultation and discovery session",
      "Goal setting and KPI definition",
      "User persona and journey mapping",
      "Competitive analysis and market research",
    ],
  },
  {
    number: "02",
    title: "DESIGN",
    description:
      "Next, I'll translate our strategy into a stunning and intuitive user interface. This is where creativity meets usability to craft an experience that captivates and converts.",
    image: "/assets/services/service-branding.jpg",
    tags: [
      "Wireframing and prototyping",
      "High-fidelity UI/UX design",
      "Brand identity integration",
      "Interactive design mockups",
    ],
  },
  {
    number: "03",
    title: "WEB & APP DEVELOPMENT",
    description:
      "With the designs approved, I engineer them into high-performance full-stack websites and fluid cross-platform mobile apps. Clean, scalable code built for production speed.",
    image: "/assets/services/service-motion.png",
    tags: [
      "Full-stack web development with React & Next.js",
      "Cross-platform mobile apps with Flutter & Android Studio",
      "RESTful API & state management architecture",
      "Responsive, mobile-first design & 60fps animations",
      "Performance optimization & clean architecture",
    ],
  },
  {
    number: "04",
    title: "DELIVERY & LAUNCH",
    description:
      "The final milestone where the vision goes live across web and mobile. Rigorous quality assurance, cloud deployment, store-readiness, full code handover, and post-launch support.",
    image: "/assets/services/service-social.jpg",
    tags: [
      "Web hosting setup & custom domain DNS configuration",
      "Google Play Store & Android app release readiness",
      "Multi-device, responsive, & cross-browser QA testing",
      "Full codebase repository and design asset handover",
      "Walkthrough session and dedicated post-launch support",
    ],
  },
];

// Exact Nakula Studio cubic-bezier transition curves & timings
const NAKULA_EASE = [0.68, 0.01, 0.31, 0.96] as const;

export function HowWeCanHelp() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const isTouchRef = useRef(false);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (idx: number) => {
    if (isTouchRef.current) return;
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setActiveIdx(idx);
  };

  const handleMouseLeave = () => {
    if (isTouchRef.current) return;
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setActiveIdx(null);
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const handleTouchStart = () => {
    isTouchRef.current = true;
  };

  const handleClick = (idx: number) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setActiveIdx(prev => (prev === idx ? null : idx));
    setTimeout(() => {
      isTouchRef.current = false;
    }, 400);
  };

  return (
    <section className="w-full py-16 sm:py-20 md:py-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 border-b border-white/10 pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 bg-primary inline-block" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-primary">
              [ MY WORKFLOW & METHODOLOGY ]
            </span>
          </div>
          <h2 className="font-anton text-5xl sm:text-6xl md:text-8xl lg:text-9xl uppercase tracking-tight text-white leading-[0.9]">
            HOW I CAN <span className="text-primary">HELP</span>
          </h2>
        </div>

        <div className="mt-6 md:mt-0 flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 w-fit">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-mono font-bold text-white/70 uppercase tracking-widest">
            (SERVICES)
          </span>
        </div>
      </div>

      {/* Nakula-Accurate Interactive Service Cards (Glide Hover + Fluid Motion) */}
      <div className="flex flex-col gap-3" onMouseLeave={handleMouseLeave}>
        {servicesData.map((item, idx) => {
          const isActive = activeIdx === idx;

          return (
            <motion.div
              key={idx}
              layout
              transition={{ duration: 0.6, ease: NAKULA_EASE }}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchStart}
              className={`group relative overflow-hidden transition-colors duration-500 rounded-2xl md:rounded-3xl ${
                isActive
                  ? "bg-[#161616] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
                  : "bg-transparent border border-white/5 hover:border-white/15 hover:bg-white/[0.02]"
              }`}
            >
              {/* Header Bar: Clickable & Keyboard accessible */}
              <button
                type="button"
                onClick={() => handleClick(idx)}
                onFocus={() => handleMouseEnter(idx)}
                className="w-full flex items-center justify-between p-6 sm:p-8 md:p-10 text-left cursor-pointer focus:outline-none"
                aria-expanded={isActive}
              >
                {/* Number & Title */}
                <div className="flex items-center gap-6 sm:gap-10 md:gap-14 flex-1 min-w-0 pr-4">
                  {/* Number */}
                  <div className="flex items-baseline font-anton text-3xl sm:text-4xl md:text-5xl tracking-tight shrink-0">
                    <span
                      className={`transition-colors duration-500 ${
                        isActive ? "text-white" : "text-white/35 group-hover:text-white/70"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="text-primary ml-0.5">.</span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-anton text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight truncate transition-all duration-500 ${
                      isActive
                        ? "text-white"
                        : "text-white/60 group-hover:text-white group-hover:translate-x-1"
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Right: Smoothly Morphing Plus / Minus Circle Indicator */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${
                    isActive
                      ? "bg-primary border-primary text-black scale-105 shadow-[0_0_20px_rgba(180,248,42,0.35)]"
                      : "border-white/15 text-white/50 group-hover:border-primary group-hover:text-primary group-hover:scale-105"
                  }`}
                >
                  <motion.div
                    animate={{ rotate: isActive ? 180 : 0 }}
                    transition={{ duration: 0.4, ease: NAKULA_EASE }}
                  >
                    {isActive ? (
                      <Minus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                    ) : (
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                    )}
                  </motion.div>
                </div>
              </button>

              {/* Smoothly Expanding Content Section */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.6, ease: NAKULA_EASE }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5, ease: NAKULA_EASE }}
                      className="px-6 sm:px-8 md:px-10 pb-8 sm:pb-12 pt-0"
                    >
                      {/* Divider inside expanded card */}
                      <div className="w-full h-px bg-white/10 mb-8 sm:mb-10" />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                        {/* Left: Image with smooth scale & rounded corners */}
                        <motion.div
                          initial={{ scale: 0.92, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.92, opacity: 0 }}
                          transition={{ duration: 0.55, ease: NAKULA_EASE }}
                          className="lg:col-span-5 relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl group/img"
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover/img:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                        </motion.div>

                        {/* Right: Overview Description, Deliverables Tags & CTA */}
                        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8">
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <span className="w-2 h-2 rounded-full bg-primary" />
                              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
                                Overview
                              </span>
                            </div>
                            <p className="text-white/80 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl">
                              {item.description}
                            </p>
                          </div>

                          {/* Capabilities / Tags */}
                          <div>
                            <p className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">
                              [ DELIVERABLES & CAPABILITIES ]
                            </p>
                            <div className="flex flex-wrap gap-2 sm:gap-2.5">
                              {item.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs text-white/85 font-mono tracking-wide hover:border-primary hover:text-primary transition-all duration-300"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Quick CTA Link */}
                          <div className="pt-2">
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-bold hover:underline"
                            >
                              Inquire About This Service
                              <ArrowUpRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
