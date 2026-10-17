"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const allProjects = [
  {
    id: "project-have-clothing",
    number: "01",
    title: "HAVE Clothing Brand",
    subtitle: "Minimalist E-Commerce Web Platform & Storefront",
    category: "Full Stack Development",
    year: "2024",
    description:
      "A modern, minimalist clothing brand e-commerce web platform developed by me. Features a clean architectural UI, smooth product exploration, responsive design, and frictionless cart flow.",
    imageId: "project-have-clothing",
    link: "https://have-clothing.vercel.app/",
    tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce", "UI/UX"],
  },
  {
    id: "project-lms",
    number: "02",
    title: "LMS Student Learning",
    subtitle: "Comprehensive Education & Course Management System",
    category: "Full Stack Development",
    year: "2024",
    description:
      "A comprehensive Learning Management System built for students. Features course management, progress tracking dashboard, and interactive student learning modules.",
    imageId: "project-lms",
    link: "https://students-learning-web.vercel.app/",
    tags: ["React", "Next.js", "Dashboard", "State Management", "Tailwind"],
  },
  {
    id: "project-v1gamingcafe",
    number: "03",
    title: "V1gamingcafe",
    subtitle: "Flagship Digital Experience for Premier Gaming Lounge",
    category: "Web Development",
    year: "2024",
    description:
      "A premium, fully responsive website designed and developed for V1gamingcafe. Features interactive sections highlighting high-end gaming setups, consoles, tournaments, and membership perks.",
    imageId: "project-v1gamingcafe",
    link: "https://v1gamingcafe.com/",
    tags: ["Web Design", "Responsive", "Branding", "High Performance"],
  },
  {
    id: "project-shopease-redesign",
    number: "04",
    title: "Shopease Mobile App & UI",
    subtitle: "Cross-Platform E-Commerce Mobile App & UX",
    category: "Mobile App Development",
    year: "2024",
    description:
      "A cross-platform mobile shopping experience engineered with Flutter & Android Studio, accompanied by an extensive Figma UI/UX overhaul. Features intuitive navigation, fluid 60fps animations, reactive state management, and frictionless checkout flow.",
    imageId: "project-shopease-redesign",
    link: null,
    tags: ["Flutter", "Android Studio", "Dart", "UI/UX", "Mobile App"],
  },
  {
    id: "project-coral-spiral",
    number: "05",
    title: "Coral Spiral Abstract",
    subtitle: "3D Organic Form & Contemporary Visual Identity",
    category: "Branding",
    year: "2023",
    description:
      "A visually striking 3D abstract artwork featuring an organic spiral form with delicate lighting, designed for contemporary brand visual identity and editorial usage.",
    imageId: "project-coral-spiral",
    link: null,
    tags: ["3D Art", "Branding", "Creative Direction", "Visual Identity"],
  },
  {
    id: "project-black-prisms",
    number: "06",
    title: "Black Geometric Prisms",
    subtitle: "Dark Minimalist Geometric Visual Exploration",
    category: "Branding",
    year: "2023",
    description:
      "A dark, sophisticated geometric artwork exploring sharp light reflection and angular black prisms, tailored for technology brands requiring a cutting-edge aesthetic.",
    imageId: "project-black-prisms",
    link: null,
    tags: ["Visual Identity", "Minimalism", "Graphic Design"],
  },
];

const categories = [
  "All",
  "Full Stack Development",
  "Mobile App Development",
  "Web Development",
  "UI / UX Design",
  "Branding",
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-28 pb-20">
      {/* Header Section (Nakula Works Style) */}
      <section className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-2.5 h-2.5 bg-primary inline-block" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-muted-foreground">
              [ PORTFOLIO ARCHIVE ]
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-6">
            <h1 className="font-anton text-6xl sm:text-7xl md:text-9xl uppercase tracking-tight text-white leading-[0.9]">
              OUR <span className="text-primary">WORKS</span>
            </h1>
            <span className="font-mono text-base md:text-xl text-white/50 tracking-widest uppercase">
              ( 0{filteredProjects.length} )
            </span>
          </div>

          <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-3xl">
            A comprehensive collection of client web platforms, interactive applications, 
            and design systems engineered with meticulous craft and modern technologies.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-10 pb-6 border-b border-white/10">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? allProjects.length
                : allProjects.filter((p) => p.category === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border flex items-center gap-2",
                  isSelected
                    ? "bg-primary text-black border-primary shadow-lg shadow-primary/20 scale-105"
                    : "bg-white/5 text-white/70 border-white/10 hover:border-primary/50 hover:text-white"
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full font-mono",
                    isSelected ? "bg-black/20 text-black" : "bg-white/10 text-white/50"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2-Column Responsive Works Grid (Nakula Style) */}
      <section className="container mx-auto px-6 md:px-12 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const image = PlaceHolderImages.find((p) => p.id === project.imageId);

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group flex flex-col justify-between"
                >
                  {/* Image Card Container */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 group-hover:border-primary/50 transition-all duration-500 shadow-xl mb-6">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />

                    {/* Top Left: Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-black/80 backdrop-blur-md text-white border border-white/15 font-mono text-xs uppercase px-3 py-1">
                        {project.category}
                      </Badge>
                    </div>

                    {/* Top Right: Launch / Arrow Button */}
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/80 backdrop-blur-md border border-white/20 group-hover:bg-primary group-hover:text-black flex items-center justify-center text-white transition-all duration-300 shadow-xl group-hover:scale-110 cursor-pointer"
                        aria-label={`Open ${project.title}`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    ) : (
                      <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40">
                        <span className="text-xs font-mono">0{index + 1}</span>
                      </div>
                    )}

                    {/* Bottom Project Number & Year */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
                      <span className="font-anton text-2xl text-white/90 uppercase tracking-wider drop-shadow-md">
                        {project.number}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-widest text-primary bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-primary/30">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Text Details Underneath Image */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="font-anton text-3xl sm:text-4xl uppercase tracking-tight text-white group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="font-mono text-xs text-primary uppercase tracking-wider">
                      {project.subtitle}
                    </p>

                    <p className="text-white/70 text-sm sm:text-base leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono text-white/50 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Live Link Button */}
                    {project.link && (
                      <div className="pt-2">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-primary font-mono text-xs font-bold uppercase tracking-wider hover:underline"
                        >
                          Launch Live Website
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* LET'S WORK TOGETHER Bottom Banner (Exact Nakula Style) */}
      <section className="container mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-white/10 via-black to-black border border-primary/30 p-8 sm:p-14 md:p-20 text-center shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              Start A Project Together
            </div>

            <h2 className="font-anton text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight text-white leading-[0.9]">
              LET&apos;S WORK <span className="text-primary">TOGETHER</span>
            </h2>

            <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto font-light leading-relaxed">
              Have a visionary project in mind or looking for a skilled UI/UX designer, full-stack web developer, or Flutter app engineer? 
              Let&apos;s build something extraordinary.
            </p>

            <div className="pt-2">
              <a
                href="mailto:jayavignesh2605@gmail.com"
                className="font-anton text-2xl sm:text-4xl text-primary hover:underline transition-colors block mb-8"
              >
                jayavignesh2605@gmail.com
              </a>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-primary text-black font-anton uppercase tracking-wider text-base hover:bg-primary/90 transition-transform hover:scale-105 cursor-pointer shadow-xl shadow-primary/20"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
