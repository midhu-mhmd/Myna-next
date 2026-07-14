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
      className="group relative"
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-8 transition-all duration-500 hover:border-white/10 hover:bg-white/[0.04] h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Gradient glow on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

        <div className="relative z-10">
          {/* Icon */}
          <div
            className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300"
            style={{ backgroundColor: `${service.accent}15`, color: service.accent }}
          >
            <Icon size={24} />
          </div>

          {/* Title & tagline */}
          <h3 className="mb-2 text-xl font-semibold text-white">{service.title}</h3>
          <p className="mb-5 text-sm text-white/50">{service.tagline}</p>

          {/* Service items */}
          <ul className="mb-6 space-y-2">
            {service.items.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/40">
                <span className="h-1 w-1 rounded-full flex-shrink-0" style={{ backgroundColor: service.accent }} />
                {item}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex items-center gap-1 text-sm font-medium transition-colors duration-300" style={{ color: service.accent }}>
            Learn more
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ServicesGrid() {
  return (
    <section id="services" className="relative bg-[#030303] py-24 md:py-32" aria-label="Our Services">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Services Crafted for Impact</h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
