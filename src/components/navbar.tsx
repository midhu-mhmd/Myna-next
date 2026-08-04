"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { MagneticButton } from "./magnetic-button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 transition-all duration-300"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 sm:px-6 py-2 sm:py-3 transition-all duration-300 ${
            scrolled
              ? "bg-zinc-950/80 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/50"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group relative isolate inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 ease-out hover:scale-[1.04] sm:h-12 sm:w-12"
            aria-label="Myna home"
          >
            {/* Outer soft ambient glow */}
            <span className="absolute inset-[-44%] -z-10 rounded-full bg-[radial-gradient(circle,_rgba(249,182,21,0.22)_0%,_rgba(251,199,69,0.10)_40%,_transparent_72%)] opacity-80 blur-2xl mix-blend-screen transition-opacity duration-500 ease-out group-hover:opacity-100 sm:inset-[-50%]" />
            {/* Inner concentrated glow for depth */}
            <span className="absolute inset-[-18%] -z-10 rounded-full bg-[radial-gradient(circle,_rgba(249,182,21,0.18)_0%,_rgba(251,191,36,0.06)_60%,_transparent_100%)] opacity-90 blur-lg mix-blend-screen transition-opacity duration-500 ease-out group-hover:opacity-100 sm:inset-[-22%]" />
            <Image
              src="/myna-logo.png"
              alt="Myna Logo"
              fill
              sizes="(max-width: 640px) 2.5rem, 3rem"
              className="relative object-contain object-center brightness-[1.25] contrast-[1.15] saturate-[1.08] drop-shadow-[0_0_6px_rgba(249,182,21,0.15)] transition-[filter] duration-500 ease-out group-hover:brightness-[1.32] group-hover:drop-shadow-[0_0_10px_rgba(249,182,21,0.22)]"
              preload
            />
          </Link>

          {/* Desktop Navigation Pill */}
          <nav
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/3 px-3 py-1.5 backdrop-blur-md"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 text-xs uppercase tracking-wider font-medium text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <MagneticButton
              href="/contact"
              className="relative group overflow-hidden rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition-all hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:scale-[1.02] active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Get In Touch
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative z-10 p-3 text-white hover:text-amber-400 transition-colors focus:outline-none"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Modern Glassmorphic Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-xl flex flex-col justify-between p-8 md:hidden"
          >
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="pt-20 flex flex-col gap-6">
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-semibold">
                Navigation
              </span>
              <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="text-4xl font-light tracking-tight text-zinc-200 hover:text-amber-400 transition-colors flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={24} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-amber-400" />
                  </motion.a>
                ))}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.05 + 0.1 }}
              className="flex flex-col gap-4 pt-8 border-t border-white/10 relative z-10"
            >
              <a
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center bg-linear-to-r from-amber-400 to-orange-500 text-black py-4 rounded-full font-semibold text-sm uppercase tracking-wider transition-transform active:scale-95 shadow-lg shadow-amber-500/20"
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}