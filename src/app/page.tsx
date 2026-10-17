
"use client";

import { HeroSection } from "@/components/custom/hero-section";
import { AboutSection } from "@/components/custom/about-section";
import { ProjectsSection } from "@/components/custom/projects-section";
import { TechStack } from "@/components/custom/tech-stack";
import { HowWeCanHelp } from "@/components/custom/how-we-can-help";
import { ZoomOnScrollImage } from "@/components/custom/zoom-on-scroll-image";
import { ContactSection } from "@/components/custom/contact-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechStack />
      <div className="container mx-auto px-6 md:px-12">
        <HowWeCanHelp />
      </div>
      <ZoomOnScrollImage src="/assets/hands.avif" alt="Let's work together hands" />
      <ContactSection />
    </>
  );
}
