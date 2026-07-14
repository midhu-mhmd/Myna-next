"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CASE_STUDIES } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";

const gradients = [
  "from-amber-900/40 via-orange-900/20 to-transparent",
  "from-violet-900/40 via-purple-900/20 to-transparent",
  "from-rose-900/40 via-red-900/20 to-transparent",
];

export function CaseStudies() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  return (
    <section id="case-studies" ref={containerRef} className="relative bg-[#030303]" aria-label="Case Studies">
      {/* Section header */}
      <div className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 text-center">
            <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">Featured Work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Stories We&apos;ve Told</h2>
          </motion.div>

          <div className="space-y-8">
            {CASE_STUDIES.map((study, i) => (
              <CaseStudyCard key={study.title} study={study} index={i} gradient={gradients[i % gradients.length]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ study, index, gradient }: { study: typeof CASE_STUDIES[number]; index: number; gradient: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.02] min-h-[360px] md:min-h-[420px] flex items-end cursor-pointer"
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-t ${gradient}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Decorative shapes */}
      <div className="absolute top-8 right-8 w-32 h-32 rounded-full border border-white/5 group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute top-12 right-12 w-24 h-24 rounded-full border border-white/[0.03] group-hover:scale-125 transition-transform duration-700 delay-100" />

      {/* Content */}
      <div className="relative z-10 p-8 md:p-10 w-full">
        <span className="mb-3 inline-block text-xs font-medium tracking-widest text-amber-400/80 uppercase">{study.category}</span>
        <h3 className="mb-3 text-2xl md:text-3xl font-bold text-white group-hover:text-amber-50 transition-colors">{study.title}</h3>
        <p className="mb-4 max-w-lg text-sm text-white/50 leading-relaxed">{study.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-amber-400">{study.metric}</span>
          <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-amber-400 group-hover:border-amber-400 transition-all duration-300">
            <ArrowUpRight size={16} className="text-white/60 group-hover:text-black transition-colors" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
