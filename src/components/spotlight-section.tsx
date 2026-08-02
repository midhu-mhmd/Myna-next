"use client";

import { motion } from "framer-motion";
import { Mic, Video, Headphones, MonitorPlay, ArrowUpRight } from "lucide-react";

export function SpotlightSection() {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden" aria-label="Podcast & Video Spotlight">
      {/* Subtle Grid Overlay matching previous sections */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          {/* Glassmorphic Pill Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Spotlight
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Audio & Visual Excellence
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Podcast Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.6 }} 
            className="group relative h-full rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/[0.04] hover:shadow-[0_20px_80px_-20px_rgba(139,92,246,0.15)] overflow-hidden"
          >
            {/* Dynamic ambient glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-[100px] transition-all duration-700 group-hover:bg-violet-500/20 group-hover:scale-110 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-violet-500/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Mic size={24} className="text-violet-400" />
                </div>
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-violet-500/5 flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Headphones size={24} className="text-violet-300" />
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold tracking-tight text-white mb-4">Podcast Production</h3>
              <p className="text-zinc-400 font-light mb-8 leading-relaxed">
                From recording to post-production, our fully-equipped studio delivers broadcast-quality audio. Multi-camera setups, professional lighting, and live streaming capabilities.
              </p>
              
              <ul className="space-y-3 mb-10 flex-1">
                {["Multi-Camera Recording", "Professional Editing", "Studio Rental", "Live Streaming"].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-light text-zinc-400">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-400 flex-shrink-0 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 transition-all duration-300">
                Explore Studio
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </motion.div>

          {/* Video Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.6 }} 
            className="group relative h-full rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-rose-500/30 hover:bg-white/[0.04] hover:shadow-[0_20px_80px_-20px_rgba(244,63,94,0.15)] overflow-hidden"
          >
            {/* Dynamic ambient glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[100px] transition-all duration-700 group-hover:bg-rose-500/20 group-hover:scale-110 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-rose-500/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Video size={24} className="text-rose-400" />
                </div>
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-rose-500/5 flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <MonitorPlay size={24} className="text-rose-300" />
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold tracking-tight text-white mb-4">Video Production</h3>
              <p className="text-zinc-400 font-light mb-8 leading-relaxed">
                Cinematic storytelling through expert video editing, motion graphics, and color grading. From corporate films to viral short-form content.
              </p>
              
              <ul className="space-y-3 mb-10 flex-1">
                {["Motion Graphics", "Color Grading (DI)", "Corporate Films", "Short-Form Content"].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-light text-zinc-400">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-400 flex-shrink-0 shadow-[0_0_8px_rgba(251,113,133,0.8)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-rose-400 transition-all duration-300">
                View Portfolio
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}