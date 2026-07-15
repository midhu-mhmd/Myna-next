"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { CASE_STUDIES } from "@/lib/constants";
import { SpotlightSection } from "@/components/spotlight-section";
import { Footer } from "@/components/footer";
import { ArrowDown, TrendingUp, Sparkles, Award } from "lucide-react";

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

function WorksHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#030303] pt-24">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[50vw] h-[50vw] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-emerald-400 uppercase">
            Portfolio
          </span>
          <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight text-white">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600">Masterpieces</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60">
            A curated selection of our finest work across photography, videography, podcasts, and design.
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

const icons = [TrendingUp, Sparkles, Award];
const colors = [
  { bg: "from-emerald-500/20 to-teal-600/20", accent: "#10B981" },
  { bg: "from-amber-500/20 to-orange-600/20", accent: "#F59E0B" },
  { bg: "from-violet-500/20 to-purple-600/20", accent: "#8B5CF6" },
];

function DetailedWorks() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="space-y-32">
          {CASE_STUDIES.map((study, index) => {
            const isEven = index % 2 === 0;
            const Icon = icons[index % icons.length];
            const color = colors[index % colors.length];

            return (
              <div
                key={study.title}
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
                      className={`absolute inset-0 bg-gradient-to-br ${color.bg} opacity-20 rounded-3xl blur-3xl`}
                    />
                    <div className="relative h-full w-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm flex flex-col items-center justify-center p-12 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]">
                      <Icon
                        size={80}
                        style={{ color: color.accent }}
                        className="mb-8"
                      />
                      <h3 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
                        {study.metric}
                      </h3>
                      <p className="text-white/50 text-center font-medium uppercase tracking-widest text-sm">
                        Impact Delivered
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
                  <span
                    className="mb-4 inline-block text-sm font-bold tracking-widest uppercase"
                    style={{ color: color.accent }}
                  >
                    {study.category}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    {study.title}
                  </h3>
                  <p className="text-lg text-white/60 mb-10 leading-relaxed">
                    {study.description}
                  </p>

                  <div className="flex items-center gap-4">
                    <button
                      className="flex items-center gap-2 text-sm font-semibold text-black px-6 py-3 rounded-full transition-transform hover:scale-105"
                      style={{ backgroundColor: color.accent }}
                    >
                      View Full Study
                      <ArrowDown size={16} className="-rotate-45" />
                    </button>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function WorksPage() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1">
        <WorksHero />
        <DetailedWorks />
        <SpotlightSection />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}
