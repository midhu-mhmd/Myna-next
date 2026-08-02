"use client";

import { motion } from "framer-motion";
import { ArrowDown, Play, ArrowRight } from "lucide-react";
import { MagneticButton } from "./magnetic-button";

export function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-[70vh] md:min-h-dvh items-center justify-center overflow-hidden bg-zinc-950 text-white" aria-label="Hero">
      {/* Ambient Glowing Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-120 h-120 sm:w-160 sm:h-160 bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-100 h-100 sm:w-140 sm:h-140 bg-orange-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center pt-20">
        
        {/* Modern Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-300 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
          </span>
          Media Production Studio
        </motion.div>

        {/* Clean, Massive Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
        >
          We Create Stories <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
            That Move
          </span>
        </motion.h1>

        {/* Minimal Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-10 max-w-2xl text-lg font-light text-zinc-400 sm:text-xl md:text-2xl tracking-wide"
        >
          Photography · Podcast · Video · Design
        </motion.p>

        {/* CTAs removed per request */}
      </div>

      {/* Scroll indicator removed */}
    </section>
  );
}