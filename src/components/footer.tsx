import { Mail, Phone, MapPin, AtSign, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

const Instagram = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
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
          </div>
        </div>

      {/* Footer Links Grid */}
      <div className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
            
            {/* Brand info */}
            <div className="col-span-2 md:col-span-2">
              {/* Logo */}
              <Link
                href="/"
                className="group relative isolate mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 ease-out hover:scale-[1.04] md:h-12 md:w-12"
                aria-label="Myna home"
              >
                {/* Outer soft ambient glow */}
                <span className="absolute inset-[-44%] -z-10 rounded-full bg-[radial-gradient(circle,_rgba(249,182,21,0.22)_0%,_rgba(251,199,69,0.10)_40%,_transparent_72%)] opacity-80 blur-2xl mix-blend-screen transition-opacity duration-500 ease-out group-hover:opacity-100 md:inset-[-50%]" />
                {/* Inner concentrated glow for depth */}
                <span className="absolute inset-[-18%] -z-10 rounded-full bg-[radial-gradient(circle,_rgba(249,182,21,0.18)_0%,_rgba(251,191,36,0.06)_60%,_transparent_100%)] opacity-90 blur-lg mix-blend-screen transition-opacity duration-500 ease-out group-hover:opacity-100 md:inset-[-22%]" />
                <Image
                  src="/myna-logo.png"
                  alt="Myna Logo"
                  fill
                  sizes="(max-width: 768px) 2.5rem, 3rem"
                  className="relative object-contain object-center brightness-[1.25] contrast-[1.15] saturate-[1.08] drop-shadow-[0_0_6px_rgba(249,182,21,0.15)] transition-[filter] duration-500 ease-out group-hover:brightness-[1.32] group-hover:drop-shadow-[0_0_10px_rgba(249,182,21,0.22)]"
                />
              </Link>
              
              <p className="text-sm font-light text-zinc-400 mb-6 max-w-xs leading-relaxed">
                A full-service media production studio crafting stories that move.
              </p>
              
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, href: "https://instagram.com/mynaads_" },
                  { Icon: AtSign, href: "https://threads.net/@mynaads_" }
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
            <a href="tel:+919526800845" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <Phone size={14} className="text-amber-400" /> +91 95268 00845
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