"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { MagneticButton } from "./magnetic-button";
import { useMobile } from "@/hooks/use-mobile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const Hero3DScene = dynamic(
  () => import("./hero-3d-scene").then((mod) => mod.Hero3DScene),
  { ssr: false }
);

const headlineWords = ["We", "Create", "Stories", "That", "Move"];

function KineticTypography() {
  const reducedMotion = useReducedMotion();
  return (
    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter leading-[0.9]">
      {headlineWords.map((word, wi) => (
        <span key={wi} className="inline-block mr-[0.25em]">
          {word.split("").map((char, ci) => (
            <motion.span
              key={`${wi}-${ci}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : wi * 0.12 + ci * 0.03, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
          {wi === 1 && <br className="hidden sm:block" />}
          {wi === 3 && <br className="hidden sm:block" />}
        </span>
      ))}
    </h1>
  );
}

function MobileFallback() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-amber-500/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/3 -right-20 w-64 h-64 bg-orange-500/15 rounded-full blur-[100px] animate-pulse [animation-delay:1s]" />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-violet-500/10 rounded-full blur-[80px] animate-pulse [animation-delay:2s]" />
    </div>
  );
}

export function HeroSection() {
  const isMobile = useMobile();
  const reducedMotion = useReducedMotion();
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    if (!isMobile && !reducedMotion) {
      const cores = navigator.hardwareConcurrency || 2;
      if (cores >= 4) setShowScene(true);
    }
  }, [isMobile, reducedMotion]);

  return (
    <section id="hero" className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[#030303]" aria-label="Hero">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#030303] to-[#0a0705]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIi8+PC9zdmc+')]" />

      {showScene ? <Hero3DScene /> : <MobileFallback />}

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
          Media Production Studio
        </motion.div>

        <div className="text-white mb-6"><KineticTypography /></div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.6 }} className="mx-auto mb-10 max-w-xl text-lg text-white/50 md:text-xl">
          Photography · Podcast · Video · Design
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.6 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton href="#case-studies" className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-8 py-3.5 text-base font-semibold hover:from-amber-300 hover:to-orange-400 shadow-lg shadow-amber-500/20">
            <Play size={16} className="fill-current" />
            View Our Work
          </MagneticButton>
          <MagneticButton href="#contact" className="border border-white/15 text-white px-8 py-3.5 text-base hover:bg-white/5">
            Get In Touch
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.8 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={16} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
