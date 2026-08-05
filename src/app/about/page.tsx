"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Target, Users } from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/footer";

const Navbar = dynamic(() => import("@/components/navbar").then((mod) => mod.Navbar), { ssr: false });
const CursorBlob = dynamic(() => import("@/components/cursor-blob").then((mod) => mod.CursorBlob), { ssr: false });
const MobileCTA = dynamic(() => import("@/components/mobile-cta").then((mod) => mod.MobileCTA), { ssr: false });
const SmoothScrollProvider = dynamic(() => import("@/components/smooth-scroll-provider").then((mod) => mod.SmoothScrollProvider), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;

// Reusable Glassmorphic Pill Badge (Matching the Homepage)
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      {label}
    </div>
  );
}

function AboutHero() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-zinc-950 pt-24">
      {/* Ambient Glowing Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-120 h-120 sm:w-160 sm:h-160 bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-100 h-100 sm:w-140 sm:h-140 bg-orange-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center md:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
          <SectionBadge label="Our Story" />
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            The minds behind <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">
              the magic.
            </span>
          </h1>
          <p className="mx-auto mb-12 max-w-xl text-lg font-light leading-relaxed text-zinc-400 md:text-xl">
            A collective of visionaries, storytellers, and craftspeople building media experiences that leave a lasting impact.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="h-12 w-px bg-linear-to-b from-amber-500/50 to-transparent" />
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <ArrowDown size={16} className="text-amber-500/50" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutMYNA() {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 text-center"
        >
          <SectionBadge label="Our Journey" />
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            About MYNA
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-[80px_1fr] md:gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="hidden md:block"
          >
            <div className="sticky top-32 flex flex-col items-center gap-4">
              <span className="h-32 w-px bg-gradient-to-b from-amber-500 to-transparent" />
              <span className="h-1.5 w-1.5 rotate-45 border border-amber-500/50 bg-amber-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="max-w-2xl space-y-8 text-lg font-light leading-relaxed text-zinc-400 md:text-xl"
          >
            <p className="text-2xl font-medium leading-relaxed text-white md:text-3xl tracking-tight">
              For over 15 years, MYNA has been transforming ideas into compelling visual experiences.
            </p>
            <p>
              Built on creativity, craftsmanship, and strategic thinking, we have partnered with brands, businesses, institutions, and public campaigns to tell stories that create lasting impact.
            </p>
            <p>
              At MYNA, we believe every frame has a purpose, every design has a voice, and every story deserves to be told with authenticity. From concept development to final delivery, we combine artistic vision with technical excellence to create meaningful content.
            </p>
            <p>
              Our expertise spans film editing, advertising, branding, graphic design, digital content creation, podcast production, and complete post-production solutions.
            </p>
            <p className="pt-8 font-medium text-zinc-300 border-t border-white/10">
              As we begin a new chapter in Perumbilavu, MYNA continues its mission of crafting stories that inspire, brands that connect, and experiences that endure.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FounderPortrait({ src, alt }: { src: string; alt: string }) {
  const [isTapped, setIsTapped] = useState(false);

  return (
    <div 
      className="group relative aspect-4/5 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm cursor-pointer"
      onClick={() => setIsTapped(!isTapped)}
    >
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover transition-all duration-700 ease-out sm:group-hover:scale-105 sm:group-hover:grayscale-0 ${isTapped ? "grayscale-0 scale-105" : "grayscale-50"}`}
      />
      <div className={`pointer-events-none absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-transparent transition-opacity duration-700 sm:group-hover:opacity-40 ${isTapped ? "opacity-40" : "opacity-60"}`} />
    </div>
  );
}

function SumeshBharathi() {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7, ease: EASE }}>
            <FounderPortrait src="/SUMESH BHARATHI.jpeg" alt="Sumesh Bharathi" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7, delay: 0.15, ease: EASE }}>
            <SectionBadge label="Founder & Visionary" />
            <h2 className="mb-8 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              Sumesh Bharathi
            </h2>
            <div className="space-y-6 pl-6 text-lg font-light leading-relaxed text-zinc-400 md:text-xl border-l border-white/10">
              <p>
                <span className="font-medium text-zinc-200">
                  A designer with over 25 years of experience in design and branding,
                </span>{" "}
                he has consistently pushed creative boundaries with a distinctive vision and an unconventional artistic mind.
              </p>
              <p>
                For more than two decades, he has been the creative force behind the branding and campaign designs of numerous candidates who went on to win seats in the Kerala Legislative Assembly, leaving a lasting impact on Kerala's electoral landscape.
              </p>
              <p>
                In 2023, he was awarded the prestigious Kerala State Film Development Corporation (KSFDC) Fellowship, valued at ₹1.5 crore, for a feature film project.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SunilPulikkottil() {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7, ease: EASE }} className="order-2 lg:order-1">
            <SectionBadge label="Co-Founder & Editor" />
            <h2 className="mb-8 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              Sunil Pulikkottil
            </h2>
            <div className="space-y-6 pl-6 text-lg font-light leading-relaxed text-zinc-400 md:text-xl border-l border-white/10">
              <p>
                <span className="font-medium text-zinc-200">
                  An editor whose craft is defined by rhythm, emotion, and visual storytelling,
                </span>{" "}
                he has built an impressive body of work spanning music videos, documentaries, political campaign films, and commercial advertising.
              </p>
              <p>
                His award-winning works stand as a testament to his pursuit of creative excellence, earning recognition on prestigious platforms. As the Co-Founder of MYNA, he plays a pivotal role in shaping the studio's creative vision.
              </p>
              <p>
                Widely recognized for his mastery in campaign filmmaking and advertising, he seamlessly blends strategy with storytelling, creating films that inspire, influence, and resonate.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7, delay: 0.15, ease: EASE }} className="order-1 lg:order-2">
            <FounderPortrait src="/SUNIL PULIKKOTTIL.jpeg" alt="Sunil Pulikkottil" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const CORE_VALUES = [
  {
    numeral: "01",
    title: "Relentless Innovation",
    description: "We don't just follow trends; we set them. Our team is constantly exploring new technologies and creative approaches to stay ahead of the curve.",
    icon: Sparkles,
  },
  {
    numeral: "02",
    title: "Uncompromising Quality",
    description: "Every pixel, every frame, every sound wave is meticulously crafted. We believe that true excellence lies in the obsessive attention to detail.",
    icon: Target,
  },
  {
    numeral: "03",
    title: "Collaborative Synergy",
    description: "Your vision is our blueprint. We work closely with our clients, building partnerships that transform ideas into powerful, resonant stories.",
    icon: Users,
  },
];

function CoreValues() {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32 pb-40">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 text-center"
        >
          <SectionBadge label="What Drives Us" />
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Our Core Values
          </h2>
        </motion.div>

        <div className="mt-12 rounded-[2rem] border border-white/10 bg-white/2 backdrop-blur-sm overflow-hidden">
          {CORE_VALUES.map((value, index) => {
            const Icon = value.icon;
            const isLast = index === CORE_VALUES.length - 1;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
                className="group grid grid-cols-1 items-center gap-6 px-8 py-10 md:grid-cols-[100px_1fr_auto] md:gap-10 transition-colors duration-500 hover:bg-white/4"
                style={isLast ? undefined : { borderBottom: `1px solid rgba(255,255,255,0.05)` }}
              >
                <span className="text-6xl font-black text-white/5 transition-colors duration-500 group-hover:text-amber-500/20 md:text-7xl">
                  {value.numeral}
                </span>
                <div>
                  <h3 className="mb-3 text-2xl font-bold tracking-tight text-white md:text-3xl">
                    {value.title}
                  </h3>
                  <p className="max-w-2xl font-light leading-relaxed text-zinc-400">
                    {value.description}
                  </p>
                </div>
                <div className="hidden md:flex h-16 w-16 items-center justify-center rounded-2xl border border-white/5 bg-white/5 transition-all duration-500 group-hover:border-amber-500/30 group-hover:bg-amber-500/10">
                  <Icon size={28} className="text-zinc-500 transition-all duration-500 group-hover:text-amber-400 group-hover:scale-110" />
                </div>
              </motion.div>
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

      <main className="flex-1 bg-zinc-950">
        <AboutHero />
        <AboutMYNA />
        <SumeshBharathi />
        <SunilPulikkottil />
        <CoreValues />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}