
"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuLinks = useMemo(
    () => [
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
      { name: "Project", href: "/projects" },
      { name: "Process", href: "/process" },
      { name: "Contact", href: "/contact" },
    ],
    []
  );

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll and handle Escape key when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/projects") {
      return pathname.startsWith("/projects") || pathname.startsWith("/works");
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300">
        <div className="container mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2"
          >
            <span className="font-anton text-2xl tracking-wider text-white group-hover:text-primary transition-colors">
              JV<span className="text-primary">.</span>
            </span>
          </Link>

          {/* Right Hamburger Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/15 hover:border-primary/50 backdrop-blur-md transition-all duration-300 group shadow-lg cursor-pointer"
            aria-label="Open navigation menu"
          >
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/90 group-hover:text-primary transition-colors">
              MENU
            </span>
            <div className="flex flex-col gap-1 w-4">
              <span className="h-[2px] w-full bg-white transition-all group-hover:w-3 group-hover:bg-primary" />
              <span className="h-[2px] w-full bg-white transition-all group-hover:bg-primary" />
            </div>
          </button>
        </div>
      </header>

      {/* Slide-out Drawer Menu (Nakula Design Studio Inspired) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.aside
              key="menu-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md sm:max-w-lg bg-[#080808] border-l border-white/10 flex flex-col justify-between p-6 sm:p-10 md:p-12 overflow-y-auto shadow-2xl text-white"
              aria-label="Navigation drawer"
            >
              {/* Drawer Top: ■ MENU + Close button */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 bg-primary inline-block" />
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/90">
                    MENU
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-primary hover:text-primary flex items-center justify-center text-white/80 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col py-6 my-auto">
                {menuLinks.map((link) => {
                  const isActive = isLinkActive(link.href);
                  return (
                    <div
                      key={link.href}
                      className="border-b border-white/10 last:border-b-0 py-3 sm:py-4"
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "group flex items-center justify-between font-anton text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight transition-colors",
                          isActive
                            ? "text-primary"
                            : "text-white/90 hover:text-primary"
                        )}
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300">
                          {link.name}
                        </span>
                        <span
                          className={cn(
                            "w-3 h-3 bg-primary transition-all duration-300",
                            isActive
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
                          )}
                        />
                      </Link>
                    </div>
                  );
                })}
              </nav>

              {/* Drawer Footer: (EMAIL) & (SOCIALS) */}
              <div className="pt-6 space-y-6 border-t border-white/10">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-white/40 mb-1.5">
                    (EMAIL)
                  </p>
                  <a
                    href="mailto:jayavignesh2605@gmail.com"
                    className="text-lg sm:text-2xl font-bold text-primary hover:text-primary/80 transition-colors break-all"
                  >
                    jayavignesh2605@gmail.com
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-white/40 mb-3">
                    (SOCIALS)
                  </p>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-6">
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-medium text-white/80 hover:text-primary transition-colors flex items-center gap-1.5 group"
                    >
                      <span>X/Twitter</span>
                      <span className="text-white/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-medium text-white/80 hover:text-primary transition-colors flex items-center gap-1.5 group"
                    >
                      <span>LinkedIn</span>
                      <span className="text-white/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                    <a
                      href="https://www.instagram.com/_who.is.viki_?igsh=MWtlbmFodXp2bHIwMg=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-medium text-white/80 hover:text-primary transition-colors flex items-center gap-1.5 group"
                    >
                      <span>Instagram</span>
                      <span className="text-white/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                    <a
                      href="https://wa.me/qr/TLRMYJTX7LV7C1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-medium text-white/80 hover:text-primary transition-colors flex items-center gap-1.5 group"
                    >
                      <span>WhatsApp</span>
                      <span className="text-white/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
