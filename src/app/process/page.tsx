"use client";

import { useState } from "react";
import Link from "next/link";
import { HowWeCanHelp } from "@/components/custom/how-we-can-help";
import { ArrowRight, Zap, Clock, MessageSquare, ShieldCheck, Plus, Minus, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const benefits = [
  {
    icon: <Zap className="w-7 h-7 text-primary" />,
    title: "Fast Turnarounds",
    description:
      "Agile weekly sprints ensure rapid progress without sacrificing quality, keeping you informed at every step.",
  },
  {
    icon: <MessageSquare className="w-7 h-7 text-primary" />,
    title: "Direct Collaboration",
    description:
      "No middlemen or account managers. You collaborate directly with me via WhatsApp, Slack, or video calls.",
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-primary" />,
    title: "Guaranteed Craftsmanship",
    description:
      "Clean, maintainable, responsive code paired with pixel-perfect UI tailored to exceed modern industry standards.",
  },
  {
    icon: <Clock className="w-7 h-7 text-primary" />,
    title: "On-Time Delivery",
    description:
      "Clear deliverables and realistic timelines established in the planning phase to ensure zero surprises.",
  },
];

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most website or mobile app projects take between 1 to 4 weeks depending on scope, feature complexity, and platform targets.",
  },
  {
    q: "What do I need to prepare before we kick off?",
    a: "A brief description of your goals, any reference websites or apps you like, and your brand assets (logos, copy, images) if available.",
  },
  {
    q: "Do you handle both web and mobile app development?",
    a: "Yes! That is my core superpower. I design full UI/UX in Figma and engineer high-performance Next.js full-stack websites as well as cross-platform Android mobile applications using Flutter & Android Studio.",
  },
  {
    q: "Will my website and mobile app be performant and responsive?",
    a: "Absolutely. Websites are crafted mobile-first, SEO-ready, and fast. Mobile apps are built with Flutter for native 60fps/120fps smoothness, responsive layouts, and clean API integration.",
  },
];

export default function ProcessPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen pt-28 pb-20">
      {/* 1. Header */}
      <section className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 bg-primary inline-block" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-primary">
              [ THE METHODOLOGY ]
            </span>
          </div>
          <h1 className="font-anton text-6xl sm:text-7xl md:text-9xl uppercase tracking-tight text-white mb-6 leading-[0.9]">
            MY <span className="text-primary">PROCESS</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed max-w-3xl">
            A comprehensive overview of our creative services and the battle-tested 4-phase workflow 
            engineered to transform abstract ideas into high-converting digital products.
          </p>
        </motion.div>
      </section>

      {/* 2. HOW WE CAN HELP (Exact Nakula Layout, Animations & Pictures) */}
      <section className="container mx-auto px-6 md:px-12">
        <HowWeCanHelp />
      </section>

      {/* 4. Why This Approach Works (Advantages) */}
      <section className="container mx-auto px-6 md:px-12 py-16">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">[ ADVANTAGES ]</p>
          <h2 className="font-anton text-4xl sm:text-6xl uppercase tracking-tight text-white">
            WHY THIS APPROACH WORKS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-white/[0.02] border border-white/10 rounded-2xl p-7 hover:border-primary/50 hover:bg-white/[0.04] transition-all flex flex-col justify-between"
            >
              <div className="mb-6 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                {b.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{b.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="container mx-auto px-6 md:px-12 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">[ CLARITY ]</p>
            <h2 className="font-anton text-4xl sm:text-6xl uppercase tracking-tight text-white">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isFaqOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    isFaqOpen
                      ? "border-primary/50 bg-white/[0.03]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isFaqOpen}
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      {faq.q}
                    </h3>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isFaqOpen ? "border-primary text-primary" : "border-white/20 text-white/50"
                    }`}>
                      {isFaqOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isFaqOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 text-white/70 text-sm sm:text-base leading-relaxed pl-11">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Exact Nakula Style Bottom CTA */}
      <section className="container mx-auto px-6 md:px-12 py-16">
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
              Have a project in mind or looking for a talented UI/UX designer, full-stack web developer, or Flutter mobile app engineer? 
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
                className="inline-flex items-center gap-3 px-9 py-4 rounded-full bg-primary text-black font-anton uppercase tracking-wider text-base hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-primary/20 cursor-pointer"
              >
                Get In Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

