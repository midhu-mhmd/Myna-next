"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { ProcessSteps } from "@/components/process-steps";
import { Footer } from "@/components/footer";
import { ArrowDown, Sparkles, Target, Users, ArrowRight } from "lucide-react";

const Navbar = dynamic(
  () => import("@/components/navbar").then((mod) => mod.Navbar),
  { ssr: false }
);
const CursorBlob = dynamic(
  () => import("@/components/cursor-blob").then((mod) => mod.CursorBlob),
  { ssr: false }
);
const MobileCTA = dynamic(
  () => import("@/components/mobile-cta").then((mod) => mod.MobileCTA),
  { ssr: false }
);
const SmoothScrollProvider = dynamic(
  () =>
    import("@/components/smooth-scroll-provider").then(
      (mod) => mod.SmoothScrollProvider
    ),
  { ssr: false }
);

const EASE = [0.16, 1, 0.3, 1] as const;

// Reusable Glassmorphic Pill Badge
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
      {label}
    </div>
  );
}

function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 pt-32 pb-20 md:pt-40 md:pb-28 min-h-[90vh] flex items-center justify-center">
      {/* Ambient Glowing Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-140 h-140 bg-amber-500/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-140 h-140 bg-orange-600/10 rounded-full blur-[130px]" />
      </div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl justify-center px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionBadge label="Services" />
          
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
            Creative services that{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">
              move audiences.
            </span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg font-light leading-relaxed text-zinc-400 md:text-xl">
            From photography and podcast production to cinematic video and design, we create the full creative ecosystem for ambitious brands.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <a
              href="#services"
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white text-black px-8 py-3.5 text-base font-semibold transition-all hover:bg-zinc-200"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-base font-medium text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20"
            >
              Get In Touch
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

            <div className="mx-auto mt-16 grid max-w-xl grid-cols-3 gap-4 text-sm font-medium text-zinc-400">
            {["Photography", "Podcast", "Video"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/2 px-4 py-3 backdrop-blur-md">
                {item}
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-12 flex justify-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-zinc-400 backdrop-blur-md">
              <ArrowDown className="animate-bounce" size={18} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCards() {
  return (
    <section id="services" className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/2 p-8 md:p-10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/4 shadow-2xl flex flex-col h-full"
              >
                {/* Gradient glow on hover */}
                <div 
                  className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none`} 
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div 
                    className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/5 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${service.accent}15`, color: service.accent }}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="mb-8 font-light leading-relaxed text-zinc-400">
                    {service.tagline}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2 mt-auto">
                    {service.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/1.5 p-4 transition-colors group-hover:border-white/10"
                      >
                            <span
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full shadow-[0_0_8px_currentColor]"
                              style={{ backgroundColor: service.accent, color: service.accent }}
                            />
                        <span className="text-sm font-light text-zinc-300">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    {
      title: "Strategic Craft",
      description: "Every creative decision is made with audience, platform, and brand impact in mind.",
      icon: Sparkles,
    },
    {
      title: "Premium Production",
      description: "Our studio, editing, and delivery systems are built for cinematic quality and speed.",
      icon: Target,
    },
    {
      title: "Collaborative Process",
      description: "We partner closely with your team, keeping your vision central through every stage.",
      icon: Users,
    },
  ];

  return (
    <section className="relative bg-zinc-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl mx-auto text-center"
        >
          <SectionBadge label="Why Myna" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Services designed for clarity, confidence, and momentum.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-zinc-400 md:text-lg">
            We help brands move faster with polished content, focused strategy, and full-service execution.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
                className="group relative rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:bg-white/[0.04] shadow-2xl"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/5 bg-white/5 text-amber-400 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={24} />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white tracking-tight">{reason.title}</h3>
                <p className="font-light leading-relaxed text-zinc-400 text-sm sm:text-base">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1 bg-zinc-950">
        <ServicesHero />
        <ServiceCards />
        <WhyChooseUs />
        <ProcessSteps />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}