"use client";

import { motion } from "framer-motion";
import { Camera, Aperture, Film, Sparkles } from "lucide-react";

const btsItems = [
  { icon: Camera, label: "On Set", color: "from-amber-500/30 to-orange-600/20" },
  { icon: Aperture, label: "Lens Work", color: "from-violet-500/30 to-purple-600/20" },
  { icon: Film, label: "In Studio", color: "from-rose-500/30 to-red-600/20" },
  { icon: Sparkles, label: "Post Production", color: "from-emerald-500/30 to-teal-600/20" },
];

export function BTSReel() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32 overflow-hidden" aria-label="Behind The Scenes">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">Behind The Scenes</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Our Creative Process</h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto">A glimpse into how we bring your vision to life — from concept to final delivery.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {btsItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02] cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
                  <div className="h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon size={28} className="text-white/80" />
                  </div>
                  <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">{item.label}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
