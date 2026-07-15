"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { BTSReel } from "@/components/bts-reel";
import { ImpactStats } from "@/components/impact-stats";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";
import { ArrowDown, Sparkles, Target, Users } from "lucide-react";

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

function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#030303] pt-24">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/3 w-[40vw] h-[40vw] bg-rose-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/3 w-[30vw] h-[30vw] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-rose-400 uppercase">
            Our Story
          </span>
          <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight text-white">
            The Minds Behind <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-600">
              The Magic
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60">
            We are a collective of visionaries, storytellers, and creators dedicated to crafting premium media experiences that leave a lasting impact.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="flex justify-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white/50">
              <ArrowDown className="animate-bounce" size={20} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const CORE_VALUES = [
  {
    title: "Relentless Innovation",
    description: "We don't just follow trends; we set them. Our team is constantly exploring new technologies and creative approaches to stay ahead of the curve.",
    icon: Sparkles,
    color: { bg: "from-rose-500/20 to-red-600/20", accent: "#F43F5E" }
  },
  {
    title: "Uncompromising Quality",
    description: "Every pixel, every frame, every sound wave is meticulously crafted. We believe that true excellence lies in the obsessive attention to detail.",
    icon: Target,
    color: { bg: "from-purple-500/20 to-violet-600/20", accent: "#8B5CF6" }
  },
  {
    title: "Collaborative Synergy",
    description: "Your vision is our blueprint. We work closely with our clients, building partnerships that transform ideas into powerful, resonant stories.",
    icon: Users,
    color: { bg: "from-blue-500/20 to-cyan-600/20", accent: "#3B82F6" }
  }
];

function CoreValues() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        
        <div className="mb-24 text-center">
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-white/50 uppercase">
            What Drives Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Our Core Values
          </h2>
        </div>

        <div className="space-y-32">
          {CORE_VALUES.map((value, index) => {
            const isEven = index % 2 === 0;
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className={`flex flex-col gap-12 md:gap-24 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } items-center`}
              >
                {/* Visual Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full md:w-1/2"
                >
                  <div className="relative aspect-square w-full max-w-md mx-auto">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${value.color.bg} opacity-20 rounded-3xl blur-3xl`}
                    />
                    <div className="relative h-full w-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm flex flex-col items-center justify-center p-12 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]">
                      <div 
                        className="h-24 w-24 rounded-2xl flex items-center justify-center mb-8 bg-white/[0.03] border border-white/10"
                      >
                         <Icon
                           size={48}
                           style={{ color: value.color.accent }}
                         />
                      </div>
                      <h3 className="text-3xl font-bold text-white text-center mb-4">
                        {value.title.split(' ')[0]}
                      </h3>
                      <p className="text-white/50 text-center font-medium uppercase tracking-widest text-sm">
                        {value.title.split(' ')[1]}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Text Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full md:w-1/2"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span 
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 font-bold text-lg"
                      style={{ color: value.color.accent }}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className="text-sm font-bold tracking-widest uppercase"
                      style={{ color: value.color.accent }}
                    >
                      Core Principle
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    {value.title}
                  </h3>
                  <p className="text-lg text-white/60 mb-10 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1">
        <AboutHero />
        <CoreValues />
        <BTSReel />
        <ImpactStats />
        <Testimonials />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}
