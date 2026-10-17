"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const routeNames: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT",
  "/projects": "WORKS",
  "/works": "WORKS",
  "/process": "PROCESS",
  "/contact": "CONTACT",
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [curtainPhase, setCurtainPhase] = useState<"hidden" | "entering" | "exiting">("hidden");
  const [targetLabel, setTargetLabel] = useState<string>("LOADING");

  const getLabel = useCallback((href: string) => {
    const cleanPath = href.split("?")[0].split("#")[0];
    return routeNames[cleanPath] || cleanPath.replace("/", "").toUpperCase() || "VISIOFOLIO";
  }, []);

  const triggerTransition = useCallback(
    (href: string) => {
      setTargetLabel(getLabel(href));
      setCurtainPhase("entering");

      // Curtain sweeps up to cover screen (400ms)
      setTimeout(() => {
        router.push(href);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        // Brief hold, then curtain sweeps off to top (500ms)
        setTimeout(() => {
          setCurtainPhase("exiting");

          setTimeout(() => {
            setCurtainPhase("hidden");
          }, 500);
        }, 120);
      }, 400);
    },
    [router, getLabel]
  );

  // Global click interceptor for internal links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      const targetAttr = target.getAttribute("target");

      if (
        href &&
        href.startsWith("/") &&
        !href.startsWith("//") &&
        targetAttr !== "_blank" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey &&
        !e.altKey
      ) {
        const currentClean = pathname.split("?")[0];
        const targetClean = href.split("?")[0];

        if (currentClean === targetClean) {
          return;
        }

        e.preventDefault();
        triggerTransition(href);
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [pathname, triggerTransition]);

  return (
    <>
      {/* Page Content */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {children}
      </motion.div>

      {/* Neon Green Screen Wipe Curtain with Bold Black JV (Nakula Framer Signature) */}
      <AnimatePresence>
        {curtainPhase !== "hidden" && (
          <motion.div
            key="neon-screen-curtain"
            initial={{ y: "100%" }}
            animate={curtainPhase === "entering" ? { y: "0%" } : { y: "-100%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: curtainPhase === "entering" ? 0.4 : 0.48,
              ease: [0.7, 0, 0.18, 1], // Exact Nakula Framer cubic bezier
            }}
            className="fixed inset-0 z-[100] bg-[#b4f82a] flex items-center justify-center pointer-events-auto shadow-2xl"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.05, opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: [0.7, 0, 0.18, 1] }}
              className="flex flex-col items-center gap-2 select-none"
            >
              <span className="font-anton text-7xl sm:text-9xl tracking-tight text-black leading-none">
                JV<span className="text-black">.</span>
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2.5 h-2.5 bg-black inline-block rounded-[1px]" />
                <span className="text-xs sm:text-sm font-mono font-black tracking-[0.35em] text-black uppercase">
                  {targetLabel}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
