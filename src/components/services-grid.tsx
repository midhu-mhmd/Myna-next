"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";

function ServiceCard({ service, index }: { service: typeof SERVICES[number]; index: number }) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full"
    >
      <div
        className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 md:p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-2xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Gradient glow on hover */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} 
        />

        <div className="relative z-10 flex flex-col h-full">
          {/* Icon */}
          <div
            className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/5 transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${service.accent}15`, color: service.accent }}
          >
            <Icon size={24} />
          </div>

          {/* Title & tagline */}
          <h3 className="mb-2 text-xl font-semibold tracking-tight text-white">{service.title}</h3>
          <p className="mb-6 text-sm font-light leading-relaxed text-zinc-400">{service.tagline}</p>

          {/* Service items */}
          <ul className="mb-8 flex-1 space-y-3">
            {service.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-light text-zinc-400">
                <span 
                  className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full" 
                  style={{ backgroundColor: service.accent }} 
                />
                {item}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div 
            className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-300" 
            style={{ color: service.accent }}
          >
            Learn more
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ServicesGrid() {
  return (
    <section id="services" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden" aria-label="Our Services">
      {/* Subtle Grid Overlay matching the Hero section */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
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
            What We Do
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Services Crafted for Impact
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}