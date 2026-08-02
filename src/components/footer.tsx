"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, AtSign, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

const Instagram = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const Youtube = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
);
const Linkedin = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export function Footer() {
  return (
    <footer id="contact" className="relative bg-zinc-950 border-t border-white/10 overflow-hidden" aria-label="Footer">
      
      {/* Subtle Background Glow matching site theme */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

      {/* CTA Banner */}
      <div className="relative z-10 py-24 md:py-32 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
              Let's Collaborate
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
              Ready to Create <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">
                Something Amazing?
              </span>
            </h2>
            
            <p className="text-zinc-400 mb-10 max-w-md mx-auto font-light text-lg">
              Let&apos;s discuss your next project and bring your vision to life.
            </p>

            <a 
              href="mailto:mynaadsandfilms@gmail.com" 
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-amber-400 to-orange-500 text-black px-8 py-4 text-base font-semibold transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_30px_rgba(251,191,36,0.3)]"
            >
              <Mail size={18} />
              mynaadsandfilms@gmail.com
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer Links Grid */}
      <div className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
            
            {/* Brand info */}
            <div className="col-span-2 md:col-span-2">
              {/* Logo with high-contrast drop-shadow for dark mode */}
              <Link href="/" className="relative block h-10 w-36 md:w-44 mb-6 group">
                <Image
                  src="/myna-logo.png"
                  alt="Myna Logo"
                  fill
                  sizes="(min-width: 768px) 11rem, 9rem"
                  className="object-contain object-left drop-shadow-[0_0_12px_rgba(255,255,255,0.7)] brightness-125 contrast-125"
                />
              </Link>
              
              <p className="text-sm font-light text-zinc-400 mb-6 max-w-xs leading-relaxed">
                A full-service media production studio crafting stories that move.
              </p>
              
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, href: "https://instagram.com/mynaads_" },
                  { Icon: AtSign, href: "https://threads.net/@mynaads_" },
                  { Icon: Youtube, href: "#" },
                  { Icon: Linkedin, href: "#" }
                ].map(({ Icon, href }, i) => (
                  <a 
                    key={i} 
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="h-10 w-10 rounded-xl border border-white/10 bg-white/2 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-400/30 hover:bg-white/5 transition-all"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Dynamic Services columns */}
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="col-span-1">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">{service.title}</h4>
                <ul className="space-y-2.5">
                  {service.items.slice(0, 4).map((item) => (
                    <li key={item}>
                      <a href="/services" className="text-sm font-light text-zinc-400 hover:text-amber-400 transition-colors flex items-center gap-1 group">
                        <span>{item}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-8 border-t border-white/10 text-xs text-zinc-400 font-light">
            <a href="tel:+919526479579" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <Phone size={14} className="text-amber-400" /> +91 95264 79579
            </a>
            <a href="mailto:mynaadsandfilms@gmail.com" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <Mail size={14} className="text-amber-400" /> mynaadsandfilms@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-amber-400 shrink-0" /> Karthik Complex, Pattambi Road, Perumpilavu
            </span>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
            <span>&copy; {new Date().getFullYear()} Myna Organisation. All rights reserved.</span>
            <span>Crafted with passion for stories that move.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}