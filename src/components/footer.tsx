"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, AtSign } from "lucide-react";

const Instagram = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const Youtube = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
);
const Linkedin = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
import { SERVICES } from "@/lib/constants";
import Image from "next/image";

export function Footer() {
  return (
    <footer id="contact" className="relative bg-[#030303] border-t border-white/[0.06]" aria-label="Footer">
      {/* CTA Banner */}
      <div className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Ready to Create<br />Something Amazing?
            </h2>
            <p className="text-white/40 mb-8 max-w-md mx-auto">Let&apos;s discuss your next project and bring your vision to life.</p>
            <a href="mailto:mynaadsandfilms@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black px-8 py-3.5 text-base font-semibold hover:from-amber-300 hover:to-orange-400 transition-all shadow-lg shadow-amber-500/20 min-h-[44px]">
              <Mail size={18} />
              mynaadsandfilms@gmail.com
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="border-t border-white/[0.06] py-12">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <a href="#" className="relative z-10 block h-10 w-32 md:w-40 mb-4 group">
                <Image
                  src="/myna-logo.png"
                  alt="Myna Logo"
                  fill
                  className="object-contain object-left"
                />
              </a>
              <p className="text-sm text-white/40 mb-4 max-w-[200px]">A full-service media production studio crafting stories that move.</p>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, href: "https://instagram.com/mynaads_" },
                  { Icon: AtSign, href: "https://threads.net/@mynaads_" },
                  { Icon: Youtube, href: "#" },
                  { Icon: Linkedin, href: "#" }
                ].map(({ Icon, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-amber-400 hover:border-amber-400/30 transition-colors min-h-[44px] min-w-[44px]">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Services columns */}
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id}>
                <h4 className="text-sm font-semibold text-white mb-3">{service.title}</h4>
                <ul className="space-y-2">
                  {service.items.slice(0, 4).map((item) => (
                    <li key={item}><a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 py-6 border-t border-white/[0.04] text-xs text-white/30">
            <span className="flex items-center gap-1.5"><Phone size={12} /> +91 95264 79579</span>
            <span className="flex items-center gap-1.5"><Mail size={12} /> mynaadsandfilms@gmail.com</span>
            <span className="flex items-center gap-1.5"><MapPin size={12} /> Kerala, India</span>
          </div>

          {/* Copyright */}
          <div className="pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/20">
            <span>&copy; {new Date().getFullYear()} Myna Organisation. All rights reserved.</span>
            <span>Crafted with passion for stories that move.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
