
"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const processSteps = [
  {
    number: "01",
    title: "PLANNING",
    description:
      "We kick things off by diving deep into your vision. In this phase, we'll align on goals, define the scope, and create a strategic plan to ensure your project's success from the start.",
    bullets: [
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
    bullets: [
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
    bullets: [
      "Full-stack web development with React & Next.js",
      "Mobile app development with Flutter & Android Studio",
      "Cross-platform Android & iOS applications",
      "RESTful API integration & performance optimization",
    ],
  },
];

export function ServicesSection() {
  return (
    <section id="process" className="w-full py-16 sm:py-20 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-primary inline-block" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-primary">
                [ WORKFLOW & METHODOLOGY ]
              </span>
            </div>
            <h2 className="font-anton text-5xl sm:text-6xl md:text-8xl lg:text-9xl uppercase tracking-tight text-white leading-[0.9]">
              DISCOVER <span className="text-primary">MY METHOD</span>
            </h2>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 w-fit">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono font-bold text-white/70 uppercase tracking-widest">
              (PROCESS)
            </span>
          </div>
        </div>

        {/* 3 Steps Grid Layout (Nakula Style Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {processSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group p-8 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-baseline font-anton text-3xl sm:text-4xl text-white/40 group-hover:text-white transition-colors">
                    {step.number}
                    <span className="text-primary ml-0.5">.</span>
                  </div>
                  <span className="text-xs font-mono text-white/30 uppercase tracking-widest group-hover:text-primary transition-colors">
                    PHASE {idx + 1}
                  </span>
                </div>

                <h3 className="font-anton text-3xl sm:text-4xl text-white uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/70 text-sm sm:text-base font-light leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">
                  [ KEY DELIVERABLES ]
                </p>
                <ul className="space-y-2.5">
                  {step.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Explore Full Methodology Link */}
        <div className="pt-4 flex justify-center sm:justify-start">
          <Link
            href="/process"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-white/15 bg-white/5 hover:border-primary text-white hover:text-primary font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105"
          >
            Explore Full Methodology & FAQ
            <ArrowRight className="w-4 h-4 text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
}
