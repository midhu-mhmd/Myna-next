"use client";

import { motion } from "framer-motion";
import { Mic, Video, Headphones, MonitorPlay } from "lucide-react";

export function SpotlightSection() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32 overflow-hidden" aria-label="Podcast & Video Spotlight">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">Spotlight</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Audio & Visual Excellence</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Podcast Card */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="group relative rounded-3xl border border-white/[0.06] bg-gradient-to-br from-violet-950/30 to-purple-950/10 p-8 md:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-[100px] group-hover:bg-violet-500/15 transition-all duration-700" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-violet-500/15 flex items-center justify-center"><Mic size={24} className="text-violet-400" /></div>
                <div className="h-12 w-12 rounded-xl bg-violet-500/10 flex items-center justify-center"><Headphones size={24} className="text-violet-300" /></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Podcast Production</h3>
              <p className="text-white/40 mb-6 leading-relaxed">From recording to post-production, our fully-equipped studio delivers broadcast-quality audio. Multi-camera setups, professional lighting, and live streaming capabilities.</p>
              <ul className="space-y-2">
                {["Multi-Camera Recording", "Professional Editing", "Studio Rental", "Live Streaming"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/50">
                    <span className="h-1 w-1 rounded-full bg-violet-400 flex-shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Video Card */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="group relative rounded-3xl border border-white/[0.06] bg-gradient-to-br from-rose-950/30 to-red-950/10 p-8 md:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[100px] group-hover:bg-rose-500/15 transition-all duration-700" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-rose-500/15 flex items-center justify-center"><Video size={24} className="text-rose-400" /></div>
                <div className="h-12 w-12 rounded-xl bg-rose-500/10 flex items-center justify-center"><MonitorPlay size={24} className="text-rose-300" /></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Video Production</h3>
              <p className="text-white/40 mb-6 leading-relaxed">Cinematic storytelling through expert video editing, motion graphics, and color grading. From corporate films to viral short-form content.</p>
              <ul className="space-y-2">
                {["Motion Graphics", "Color Grading (DI)", "Corporate Films", "Short-Form Content"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/50">
                    <span className="h-1 w-1 rounded-full bg-rose-400 flex-shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
