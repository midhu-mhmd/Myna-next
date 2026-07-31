"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { StudioShowcase } from "@/components/studio-showcase";
import { Footer } from "@/components/footer";
import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";

const Navbar = dynamic(
  () => import("@/components/navbar").then((mod) => mod.Navbar),
  { ssr: false }
);
const CursorBlob = dynamic(
  () => import("@/components/cursor-blob").then((mod) => mod.CursorBlob),
  { ssr: false }
);
const SmoothScrollProvider = dynamic(
  () =>
    import("@/components/smooth-scroll-provider").then(
      (mod) => mod.SmoothScrollProvider
    ),
  { ssr: false }
);

function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden bg-[#030303]">
      {/* Ambient background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-1/4 w-[40vw] h-[40vw] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[30vw] h-[30vw] bg-orange-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">
              Get In Touch
            </span>
            <h1 className="mb-6 text-5xl md:text-6xl font-bold tracking-tight text-white">
              Let's Create <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">
                Together
              </span>
            </h1>
            <p className="mb-12 text-lg text-white/60 max-w-md">
              Have a project in mind? We'd love to hear from you. Drop us a line and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/[0.03] border border-white/10 text-amber-400">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white">Email Us</h4>
                  <a href="mailto:mynaadsandfilms@gmail.com" className="text-white/60 hover:text-amber-400 transition-colors">mynaadsandfilms@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/[0.03] border border-white/10 text-amber-400">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white">Call Us</h4>
                  <a href="tel:+919526479579" className="text-white/60 hover:text-amber-400 transition-colors">+91 95264 79579</a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/[0.03] border border-white/10 text-amber-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white">Visit Studio</h4>
                  <p className="text-white/60 leading-relaxed">
                    123 Creative Avenue, Tech Park<br />
                    Bangalore, Karnataka 560001
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-md">
              {success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="h-20 w-20 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mb-6">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-white/60 mb-8">We've received your request and will be in touch shortly.</p>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="text-amber-400 hover:text-amber-300 font-medium"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium text-white/80">First Name</label>
                      <input 
                        id="firstName"
                        required
                        type="text" 
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-amber-400/50 focus:bg-white/10" 
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium text-white/80">Last Name</label>
                      <input 
                        id="lastName"
                        required
                        type="text" 
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-amber-400/50 focus:bg-white/10" 
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-white/80">Email Address</label>
                    <input 
                      id="email"
                      required
                      type="email" 
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-amber-400/50 focus:bg-white/10" 
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium text-white/80">Service Interested In</label>
                    <select 
                      id="service"
                      className="w-full rounded-xl border border-white/10 bg-[#111] px-4 py-3.5 text-white outline-none transition-colors focus:border-amber-400/50"
                    >
                      <option value="photography">Photography</option>
                      <option value="video">Video Production</option>
                      <option value="podcast">Podcast Services</option>
                      <option value="design">Graphic Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-white/80">Message</label>
                    <textarea 
                      id="message"
                      required
                      rows={4}
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder-white/30 outline-none transition-colors focus:border-amber-400/50 focus:bg-white/10" 
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 py-4 font-semibold text-black transition-all hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1">
        <ContactSection />
        <StudioShowcase />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
