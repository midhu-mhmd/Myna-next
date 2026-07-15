"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { ProcessSteps } from "@/components/process-steps";
import { Footer } from "@/components/footer";
import { ArrowDown } from "lucide-react";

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

function ServicesHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#030303] pt-24">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-violet-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">
            Our Expertise
          </span>
          <h1 className="mb-6 text-5xl md:text-7xl font-bold tracking-tight text-white">
            End-to-End <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">
              Creative Solutions
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60">
            From striking photography and professional podcast production to cinematic video and compelling graphic design, we bring your vision to life.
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

function DetailedServices() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="space-y-32">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                className={`flex flex-col gap-12 md:gap-24 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } items-center`}
              >
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full md:w-1/2"
                >
                  <div className="relative aspect-square w-full max-w-md mx-auto">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20 rounded-3xl blur-3xl`}
                    />
                    <div className="relative h-full w-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm flex flex-col items-center justify-center p-12 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04]">
                      <Icon
                        size={80}
                        style={{ color: service.accent }}
                        className="mb-8"
                      />
                      <h3 className="text-3xl font-bold text-white text-center mb-4">
                        {service.title}
                      </h3>
                      <p className="text-white/50 text-center">
                        {service.tagline}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full md:w-1/2"
                >
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Everything you need for{" "}
                    <span style={{ color: service.accent }}>
                      {service.title.toLowerCase()}
                    </span>
                  </h3>
                  <p className="text-lg text-white/60 mb-10 leading-relaxed">
                    Our {service.title.toLowerCase()} team is equipped with
                    state-of-the-art tools and years of industry experience to
                    deliver premium quality results that align with your brand's
                    vision. We handle everything from concept to final delivery.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
                          <div
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: service.accent }}
                          />
                        </div>
                        <span className="text-white/80 font-medium">{item}</span>
                      </div>
                    ))}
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

export default function ServicesPage() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1">
        <ServicesHero />
        <DetailedServices />
        <ProcessSteps />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}
