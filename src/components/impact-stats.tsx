"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const stats = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 150, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years of Excellence" },
  { value: 50, suffix: "+", label: "Awards & Features" },
];

function CountUpNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setCount(value);
      return;
    }
    
    const el = ref.current;
    if (!el) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const start = performance.now();
          
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            
            if (progress < 1) requestAnimationFrame(animate);
          };
          
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, hasAnimated, reducedMotion]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function ImpactStats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  // Smooth fade out as it scrolls up
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={containerRef} 
      className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden" 
      aria-label="Impact Statistics"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        
        {/* Header */}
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
            Our Impact
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Numbers That Speak
          </h2>
        </motion.div>

        {/* Seamless Bento Hairline Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl"
        >
          {/* 
            The bg-white/10 combined with gap-px creates a perfect 1px hairline divider 
            between all grid elements automatically, whether it's 2x2 (mobile) or 4x1 (desktop). 
          */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="group flex flex-col items-center justify-center bg-zinc-950/90 p-8 md:p-12 text-center transition-colors duration-500 hover:bg-white/[0.02]"
              >
                <div className="mb-3 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent transition-transform duration-500 group-hover:scale-105 group-hover:from-amber-400 group-hover:to-orange-500">
                  <CountUpNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}