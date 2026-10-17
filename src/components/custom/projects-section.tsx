"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const featuredProjects = [
  {
    id: "project-have-clothing",
    number: "01",
    tabTitle: "HAVE Clothing",
    title: "HAVE Clothing Brand",
    subtitle: "Personalized E-Commerce Brand Web Platform",
    category: "Full Stack Development",
    year: "2024",
    description:
      "A modern, minimalist clothing brand e-commerce website developed by me. Features a clean architectural UI, smooth product exploration, responsive design, and frictionless cart flow.",
    imageId: "project-have-clothing",
    link: "https://have-clothing.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce", "UI/UX"],
  },
  {
    id: "project-lms",
    number: "02",
    tabTitle: "LMS Learning",
    title: "LMS Student Learning",
    subtitle: "Comprehensive Education & Learning Platform",
    category: "Full Stack Development",
    year: "2024",
    description:
      "A comprehensive Learning Management System built for students. Features course management, real-time progress tracking dashboard, and interactive student learning modules.",
    imageId: "project-lms",
    link: "https://students-learning-web.vercel.app/",
    tags: ["React", "Next.js", "Dashboard", "State Management"],
  },
  {
    id: "project-v1gamingcafe",
    number: "03",
    tabTitle: "V1gamingcafe",
    title: "V1gamingcafe",
    subtitle: "Flagship Digital Experience for Gaming Lounge",
    category: "Web Development",
    year: "2024",
    description:
      "A premium, fully responsive website designed and developed for V1gamingcafe. Features interactive sections highlighting high-end gaming setups, consoles, tournaments, and membership perks.",
    imageId: "project-v1gamingcafe",
    link: "https://v1gamingcafe.com/",
    tags: ["Web Design", "Responsive", "Branding", "High Performance"],
  },
];

function ScrollCard({
  project,
  index,
  onRegisterRef,
}: {
  project: (typeof featuredProjects)[0];
  index: number;
  onRegisterRef: (el: HTMLDivElement | null) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center", "end start"],
  });

  // Nakula exact signature outer scale (0.75 -> 1.0 -> 0.88)
  const cardScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.75, 1, 0.9]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [0.35, 1, 1, 0.45]);

  // Nakula exact signature inner image parallax counter-zoom (1.4 -> 1.0 -> 1.15)
  const imageScale = useTransform(scrollYProgress, [0, 0.45, 1], [1.4, 1, 1.15]);

  const image = PlaceHolderImages.find((p) => p.id === project.imageId);

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        onRegisterRef(el);
      }}
      className="scroll-mt-36"
    >
      <motion.div
        style={{ scale: cardScale, opacity: cardOpacity }}
        className="group relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/10 hover:border-primary/50 transition-colors duration-500 shadow-2xl"
      >
        {image && (
          <motion.div style={{ scale: imageScale }} className="relative w-full h-full">
            <Image
              src={image.imageUrl}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </motion.div>
        )}

        {/* Ambient Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />

        {/* Top-Right Floating Launch Button */}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-5 right-5 w-12 h-12 rounded-full bg-black/80 backdrop-blur-md border border-white/20 group-hover:bg-primary group-hover:text-black flex items-center justify-center text-white transition-all duration-300 shadow-xl group-hover:scale-110 z-10 cursor-pointer"
            aria-label={`Open ${project.title}`}
          >
            <ArrowUpRight className="w-5 h-5" />
          </a>
        )}

        {/* Bottom Metadata Pill on Image */}
        <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end pointer-events-none">
          <span className="font-anton text-2xl text-white/90 uppercase tracking-wide drop-shadow-md">
            {project.number} / 03
          </span>
          <span className="text-xs font-mono uppercase tracking-widest text-primary bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-primary/30">
            {project.category}
          </span>
        </div>
      </motion.div>

      {/* Mobile visible project name & link */}
      <div className="mt-5 lg:hidden space-y-2">
        <div className="flex justify-between items-baseline">
          <h4 className="font-anton text-3xl uppercase text-white">{project.title}</h4>
          <span className="font-mono text-xs text-primary">{project.year}</span>
        </div>
        <p className="text-white/70 text-sm leading-relaxed">{project.subtitle}</p>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary font-mono text-xs font-bold uppercase tracking-wider pt-1"
          >
            Launch Project <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Robust viewport tracking of the active project during scroll
  useEffect(() => {
    const handleScroll = () => {
      const windowCenter = window.innerHeight * 0.5;
      let closestIdx = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height * 0.5;
        const distance = Math.abs(windowCenter - cardCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = index;
        }
      });

      setActiveIndex(closestIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToProject = (index: number) => {
    const el = cardRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const activeProject = featuredProjects[activeIndex];

  return (
    <section id="projects" className="py-20 md:py-32 w-full relative bg-transparent">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Title Header */}
        <div className="mb-14 md:mb-20">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-2.5 h-2.5 bg-primary inline-block" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-muted-foreground">
              [ PORTFOLIO HIGHLIGHTS ]
            </span>
          </div>
          <h2 className="font-anton text-6xl sm:text-7xl md:text-9xl uppercase tracking-tight text-white">
            LATEST <span className="text-primary">WORK</span>
          </h2>
        </div>

        {/* 2-Column Layout: Sticky Left Side + Scrolling Projects on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start relative">
          {/* Left Column: Sticky Information Panel (Exact Nakula Layout) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-36 space-y-6 pr-4">
            {/* Giant Number Indicator */}
            <motion.div
              key={`num-${activeProject.number}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-anton text-8xl md:text-9xl text-white/20 select-none leading-none -mb-2"
            >
              {activeProject.number}.
            </motion.div>

            {/* Project Switcher Tab List */}
            <div className="space-y-3.5 my-8">
              {featuredProjects.map((p, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={p.id}
                    onClick={() => scrollToProject(idx)}
                    className="flex items-center gap-3 text-left font-mono text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer group"
                  >
                    <span
                      className={cn(
                        "h-[2px] transition-all duration-300",
                        isActive
                          ? "w-8 bg-primary shadow-sm shadow-primary/50"
                          : "w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/40"
                      )}
                    />
                    <span
                      className={cn(
                        "transition-colors duration-300",
                        isActive ? "text-white font-bold" : "text-white/40 group-hover:text-white/80"
                      )}
                    >
                      {p.tabTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Project Details (Changes as you scroll) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeProject.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-4 pt-4 border-t border-white/10"
              >
                <div>
                  <h3 className="font-anton text-4xl sm:text-5xl uppercase tracking-tight text-white mb-2">
                    {activeProject.title}
                  </h3>
                  <p className="text-white/70 text-base leading-relaxed max-w-md">
                    {activeProject.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-white/50 bg-white/5 border border-white/10 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {activeProject.link && (
                  <div className="pt-2">
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-black font-anton uppercase tracking-wider text-sm hover:bg-primary/90 transition-transform hover:scale-105 cursor-pointer shadow-lg shadow-primary/20"
                    >
                      Launch Project
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Vertically Stacked Scrolling Cards with Parallax / Scale */}
          <div className="lg:col-span-7 space-y-28 sm:space-y-40 md:space-y-52 py-6">
            {featuredProjects.map((project, idx) => (
              <ScrollCard
                key={project.id}
                project={project}
                index={idx}
                onRegisterRef={(el) => {
                  cardRefs.current[idx] = el;
                }}
              />
            ))}
          </div>
        </div>

        {/* MORE PROJECTS Pill Button (Exact Nakula Layout from Screenshot) */}
        <div className="mt-24 md:mt-32 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-12 py-4 rounded-full bg-black/60 border border-white/20 hover:border-primary text-white font-mono text-xs uppercase tracking-[0.2em] hover:text-primary transition-all duration-300 shadow-xl cursor-pointer hover:scale-105"
          >
            MORE PROJECTS
          </Link>
        </div>
      </div>
    </section>
  );
}
