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

function AboutMYNA() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-rose-400 uppercase">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
            About MYNA
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 md:p-12">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-rose-500/10 rounded-full blur-[100px]" />
            <div className="relative">
              <p className="text-lg md:text-xl text-white/70 leading-relaxed space-y-6">
                <span className="text-white/90 font-medium">
                  For over 15 years, MYNA has been transforming ideas into compelling visual experiences.
                </span>{" "}
                Built on creativity, craftsmanship, and strategic thinking, we have partnered with brands, businesses, institutions, and public campaigns to tell stories that create lasting impact.
              </p>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed">
                At MYNA, we believe every frame has a purpose, every design has a voice, and every story deserves to be told with authenticity. From concept development to final delivery, we combine artistic vision with technical excellence to create meaningful content.
              </p>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed">
                Our expertise spans film editing, advertising, branding, graphic design, digital content creation, podcast production, and complete post-production solutions. Over the years, we have successfully delivered projects across the corporate, government, political, and entertainment sectors, earning the trust of clients through quality, innovation, and commitment.
              </p>
              <p className="text-lg md:text-xl text-white/90 font-medium leading-relaxed">
                As we begin a new chapter in Perumbilavu, MYNA continues its mission of crafting stories that inspire, brands that connect, and experiences that endure.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SumeshBharathi() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-purple-400 uppercase">
            Our Founder
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
            Sumesh Bharathi
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img
                src="/SUMESH BHARATHI.jpeg"
                alt="Sumesh Bharathi"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 md:p-12">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-purple-500/10 rounded-full blur-[100px]" />
              <div className="relative text-lg md:text-xl text-white/70 leading-relaxed space-y-6">
                <p>
                  <span className="text-white/90 font-medium">
                    A designer with over 25 years of experience in the fields of design and branding,
                  </span>{" "}
                  he has consistently pushed creative boundaries with a distinctive vision and an unconventional artistic mind. His work has garnered national attention for its originality and innovative approach. As one of the founders of Myna, he has been instrumental in shaping its creative identity and philosophy.
                </p>
                <p>
                  For more than two decades, he has been the creative force behind the branding and campaign designs of numerous candidates who went on to win seats in the Kerala Legislative Assembly, leaving a lasting impact on Kerala's electoral landscape.
                </p>
                <p>
                  In 2023, he was awarded the prestigious Kerala State Film Development Corporation (KSFDC) Fellowship, valued at ₹1.5 crore, for a feature film project. Building on his remarkable journey as a designer and visual storyteller, he is now preparing to make his directorial debut.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SunilPulikkottil() {
  return (
    <section className="relative bg-[#030303] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-blue-400 uppercase">
            Co-Founder
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
            Sunil Pulikkottil
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 md:p-12">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-blue-500/10 rounded-full blur-[100px]" />
              <div className="relative text-lg md:text-xl text-white/70 leading-relaxed space-y-6">
                <p>
                  <span className="text-white/90 font-medium">
                    An editor whose craft is defined by rhythm, emotion, and visual storytelling,
                  </span>{" "}
                  he has built an impressive body of work spanning music videos, documentaries, political campaign films, and commercial advertising. With an instinctive understanding of screen language, he transforms ideas into compelling cinematic experiences that leave a lasting impact.
                </p>
                <p>
                  His award-winning works stand as a testament to his pursuit of creative excellence, earning recognition on prestigious platforms. As the Co-Founder of MYNA, he plays a pivotal role in shaping the studio's creative vision, constantly pushing boundaries and redefining the art of visual communication.
                </p>
                <p>
                  Widely recognized for his mastery in campaign filmmaking and advertising, he seamlessly blends strategy with storytelling, creating films that inspire, influence, and resonate long after the screen fades to black.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10">
              <img
                src="/SUNIL PULIKKOTTIL.jpeg"
                alt="Sunil Pulikkottil"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>
        </div>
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
        <AboutMYNA />
        <SumeshBharathi />
        <SunilPulikkottil />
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
