"use client";

import Link from "next/link";
import { ProfileCard } from "@/components/custom/profile-card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AnimatedStat } from "@/components/custom/animated-stat";
import { TechStack } from "@/components/custom/tech-stack";
import { ArrowRight, CheckCircle2, Sparkles, Layers, Code, Palette } from "lucide-react";
import { motion } from "framer-motion";

const designSkills = [
  "UI/UX Design",
  "Wireframing & Prototyping",
  "Figma",
  "Design Systems",
  "User Research",
  "Interaction Design",
];

const devSkills = [
  "Full-Stack Web Development",
  "React & Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Flutter & Dart",
  "Android Studio",
  "REST APIs & Backend",
  "Responsive Design",
];

const stats = [
  {
    value: 15,
    suffix: "+",
    label: "UI Designs",
  },
  {
    value: 500,
    suffix: "+",
    label: "Hours of Coding",
  },
  {
    value: 99,
    suffix: "+",
    label: "Cups of Coffee",
  },
];

const pillars = [
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    number: "01",
    title: "Intuitive UI/UX",
    description:
      "Crafting visually stunning, accessible, and high-conversion interfaces & prototypes tailored in Figma.",
  },
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    number: "02",
    title: "Full-Stack Web",
    description:
      "Engineering high-performance, dynamic websites and scalable web applications using React, Next.js, and TypeScript.",
  },
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    number: "03",
    title: "Flutter & Mobile Apps",
    description:
      "Developing smooth, native-feel cross-platform Android & iOS mobile applications using Flutter & Android Studio.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20">
      {/* Page Header */}
      <section className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 bg-primary inline-block" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-muted-foreground">
              [ WHO I AM ]
            </span>
          </div>
          <h1 className="font-anton text-5xl sm:text-6xl md:text-8xl uppercase tracking-tight text-white mb-6">
            ABOUT <span className="text-primary">JAYAVIGNESH</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-3xl">
            A multi-disciplinary UI/UX designer, full-stack web developer, and Flutter mobile app engineer dedicated to creating intuitive, 
            engaging, and performant digital experiences across web and mobile platforms.
          </p>
        </motion.div>
      </section>

      {/* Main Profile & Story Grid */}
      <section className="container mx-auto px-6 md:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Profile Card */}
          <div className="lg:col-span-1">
            <ProfileCard />
          </div>

          {/* Right Column: Bio, Skills, and Philosophy */}
          <div className="lg:col-span-2 space-y-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-white">My Journey & Philosophy</h2>
              </div>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-6">
                I’m Jayavignesh, based in India. As a UI/UX Designer, Full-Stack Developer, and Flutter Mobile App Engineer, 
                I bridge creative aesthetic vision with end-to-end technical execution across web and mobile ecosystems.
              </p>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                With deep expertise in Figma, I design user journeys and high-fidelity prototypes. 
                I then bring these designs to life by engineering full-stack websites with React, Next.js, and TypeScript, 
                as well as building fluid, high-performance cross-platform Android mobile apps using Flutter and Android Studio. 
                My ultimate mission is to build digital products that are not just visually captivating, but also blazingly fast, 
                intuitive, and production-ready.
              </p>
            </div>

            <Separator className="border-white/10" />

            {/* Core Competencies: Design & Development Separated */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-2">Capabilities & Specializations</h3>

              {/* 1. Design Section */}
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-anton uppercase tracking-wider text-sm text-primary">01. DESIGN SPECIALIZATION</span>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {designSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-white/10 hover:bg-primary hover:text-black transition-colors text-white font-medium px-3.5 py-1.5 text-xs sm:text-sm rounded-lg border border-white/10"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* 2. Development Section */}
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-anton uppercase tracking-wider text-sm text-primary">02. DEVELOPMENT SPECIALIZATION</span>
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {devSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-white/10 hover:bg-primary hover:text-black transition-colors text-white font-medium px-3.5 py-1.5 text-xs sm:text-sm rounded-lg border border-white/10"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="border-white/10" />

            {/* Stats Counter */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Proven Milestones</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-black/40 p-6 rounded-xl border border-white/10 text-center hover:border-primary/50 transition-colors"
                  >
                    <AnimatedStat stat={stat} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section: What I Bring To The Table */}
      <section className="container mx-auto px-6 md:px-12 py-16">
        <div className="text-center mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">[ HOW I WORK ]</p>
          <h2 className="font-anton text-4xl sm:text-5xl uppercase tracking-tight text-white">
            WHAT I BRING TO THE TABLE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-primary/50 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <span className="font-mono text-sm text-muted-foreground">{pillar.number}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {pillar.title}
              </h3>
              <p className="text-white/70 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <TechStack />

      {/* Call to Action Banner */}
      <section className="container mx-auto px-6 md:px-12 py-16">
        <div className="bg-gradient-to-r from-primary/10 via-black to-primary/10 border border-primary/30 rounded-3xl p-8 sm:p-14 text-center">
          <h2 className="font-anton text-4xl sm:text-6xl uppercase tracking-tight text-white mb-4">
            LET&apos;S WORK <span className="text-primary">TOGETHER</span>
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8 font-light">
            Have a project in mind, need design consulting, or looking for a skilled developer?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-black font-bold uppercase tracking-wider hover:bg-primary/90 transition-transform hover:scale-105"
          >
            Get In Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
