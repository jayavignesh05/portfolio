
"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { motion, useAnimation } from "framer-motion";
import BlurText from "./blur-text";
import { TechText } from "./tech-text";

export function HeroSection() {
  const [isMounted, setIsMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMounted(true);
          controls.start("visible");
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [controls]);

  return (
    <section id="home" ref={ref} className="container mx-auto px-4 min-h-screen flex items-center justify-center">
      <motion.div
        className="w-full text-left sm:text-center"
        initial="hidden"
        animate={controls}
        variants={{
          visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
          hidden: { opacity: 0, y: 20 },
        }}
      >
        <motion.p
          className="text-lg text-muted-foreground"
          variants={{
            visible: { opacity: 1, transition: { delay: 0.1 } },
            hidden: { opacity: 0 },
          }}
        >
          Dedicated to top-notch design & engineering, <br className="sm:hidden" /> I am a
        </motion.p>
        
        <h1 className="sr-only">Designer &amp; Developer</h1>
        <div className="w-full h-[140px] sm:h-[180px] md:h-[220px] lg:h-[260px] relative my-2 sm:my-4">
          <TechText
            text="DESIGNER & DEVELOPER"
            fontFamily="Inter, sans-serif"
            fontWeight={900}
            fontSize={170}
            letterSpacing={-0.03}
            color="#ffffff"
            accentColor="#b4f82a"
            accentWords={["DEVELOPER"]}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            clickKick
            draggable
            bounce={0.4}
            sweep
            speed={1}
            guides={false}
          />
        </div>

        {/* Dual Specialty Badges: Design vs Development */}
        <motion.div
          className="mt-6 flex flex-wrap items-center justify-start sm:justify-center gap-3 max-w-3xl mx-auto"
          variants={{
            visible: { opacity: 1, y: 0, transition: { delay: 0.9 } },
            hidden: { opacity: 0, y: 10 },
          }}
        >
          {/* Design Category */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/[0.08] transition-all">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-anton uppercase tracking-wider text-xs sm:text-sm text-white">DESIGN</span>
            <span className="text-white/30 text-xs">/</span>
            <span className="font-mono text-xs text-white/70">UI/UX · Wireframing · Figma</span>
          </div>

          {/* Development Category */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/[0.08] transition-all">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-anton uppercase tracking-wider text-xs sm:text-sm text-white">DEVELOPMENT</span>
            <span className="text-white/30 text-xs">/</span>
            <span className="font-mono text-xs text-white/70">Full Websites · Flutter Android Apps</span>
          </div>
        </motion.div>
        <motion.p
          className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto"
          variants={{
            visible: { opacity: 1, transition: { delay: 1.2 } },
            hidden: { opacity: 0 },
          }}
        >
          Designing intuitive interfaces, engineering full-stack websites, and developing high-performance Android mobile apps with Flutter.
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-start sm:justify-center gap-4"
          variants={{
            visible: { opacity: 1, y: 0, transition: { delay: 1.4 } },
            hidden: { opacity: 0, y: 10 },
          }}
        >
          <Link
            href="/projects"
            className="px-8 py-3.5 rounded-full bg-primary text-black font-anton uppercase tracking-wider text-base hover:bg-primary/90 transition-transform hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3.5 rounded-full bg-white/5 border border-white/15 text-white font-mono text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            Get In Touch
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
