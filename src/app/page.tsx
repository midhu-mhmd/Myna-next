"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Sparkles, Target, Users } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { ServicesGrid } from "@/components/services-grid";
import { ImpactStats } from "@/components/impact-stats";
import { SpotlightSection } from "@/components/spotlight-section";
import { Testimonials } from "@/components/testimonials";
import { ProcessSteps } from "@/components/process-steps";
import { Footer } from "@/components/footer";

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

function BrandPromise() {
  const benefits = [
    {
      icon: Sparkles,
      title: "Cinematic Storytelling",
      description:
        "We use premium production, narrative direction, and authentic visuals to make every brand feel cinematic.",
    },
    {
      icon: Target,
      title: "Strategic Execution",
      description:
        "Every project is built with audience, platform, and campaign goals at the center of our creative process.",
    },
    {
      icon: Users,
      title: "Partnership Focused",
      description:
        "We collaborate closely with your team so the final work is both deeply rooted in your identity and ready to perform.",
    },
  ];

  return (
    <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
      {/* Subtle background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Brand Identity
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            A studio that moves ideas forward with clarity and craft.
          </h2>
          <p className="mx-auto mt-5 text-base leading-relaxed text-zinc-400 md:text-lg font-light">
            We deliver photography, podcast, video, and design built around authentic storytelling, strategic thinking, and premium execution.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/30 hover:bg-white/[0.04] hover:-translate-y-1 shadow-2xl"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-amber-400 border border-white/10 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={24} />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white tracking-tight">
                  {benefit.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed font-light text-sm sm:text-base">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1 bg-zinc-950">
        <HeroSection />
        <BrandPromise />
        <ServicesGrid />
        <SpotlightSection />
        <ImpactStats />
        <Testimonials />
        <ProcessSteps />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}