"use client";

import { motion } from "framer-motion";
import { MonitorSpeaker, Lightbulb, Wifi, Camera } from "lucide-react";

const features = [
  { icon: MonitorSpeaker, label: "Professional Audio Setup", desc: "Broadcast-quality microphones and mixing console" },
  { icon: Lightbulb, label: "Studio Lighting", desc: "Professional 3-point lighting with color control" },
  { icon: Camera, label: "Multi-Camera Rig", desc: "4K multi-angle capture for dynamic content" },
  { icon: Wifi, label: "Live Streaming", desc: "Built-in streaming to all major platforms" },
];

export function StudioShowcase() {
  return (
    <section id="studio" className="relative bg-[#030303] py-24 md:py-32 overflow-hidden" aria-label="Studio Showcase">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Studio Visual */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/[0.06] bg-gradient-to-br from-amber-950/40 via-[#0a0a0a] to-[#030303]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-20 w-20 mx-auto mb-4 rounded-2xl bg-amber-500/10 flex items-center justify-center">
                    <Camera size={36} className="text-amber-400" />
                  </div>
                  <p className="text-white/30 text-sm">Studio Tour Coming Soon</p>
                </div>
              </div>
              {/* Decorative corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-400/30 rounded-tl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-400/30 rounded-br-lg" />
            </div>
          </motion.div>

          {/* Right - Features */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">Our Studio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">State-of-the-Art Facility</h2>
            <p className="text-white/40 mb-8 leading-relaxed">Our studio is equipped with everything you need for professional-grade content creation. Book a session and experience the difference.</p>

            <div className="space-y-4">
              {features.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{feat.label}</h4>
                      <p className="text-xs text-white/40 mt-0.5">{feat.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
