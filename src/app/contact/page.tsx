"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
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

const EASE = [0.16, 1, 0.3, 1] as const;

// Reusable Glassmorphic Pill Badge (Matching the rest of the site)
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
      {label}
    </div>
  );
}

function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      alert("Web3Forms Access Key is missing. Please add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to your .env.local file.");
      return;
    }

    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", accessKey);
    formData.append("subject", "New Contact from Myna Website");
    formData.append("from_name", "Myna Website Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSuccess(true);
      } else {
        console.error("Web3Forms Error:", data);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-zinc-950 pb-24 pt-32">
      
      {/* Ambient Glowing Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="absolute right-[-10%] top-[10%] w-120 h-120 sm:w-160 sm:h-160 bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute left-[-10%] bottom-[10%] w-120 h-120 sm:w-160 sm:h-160 bg-orange-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8 pt-10">
        <div className="grid gap-16 md:grid-cols-2 lg:gap-24">
          
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex flex-col justify-center"
          >
            <SectionBadge label="Get In Touch" />
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
              Let's create <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">
                together.
              </span>
            </h1>
            
            <p className="mb-12 max-w-md text-lg font-light leading-relaxed text-zinc-400">
              Have a project in mind? We'd love to hear from you. Drop us
              a line and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="group flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/5 bg-white/2 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/10">
                  <Mail size={22} />
                </div>
                <div className="flex flex-col justify-center pt-1">
                  <h4 className="text-lg font-medium text-white mb-1">
                    Email Us
                  </h4>
                  <a
                    href="mailto:mynaadsandfilms@gmail.com"
                    className="font-light text-zinc-400 transition-colors hover:text-amber-400"
                  >
                    mynaadsandfilms@gmail.com
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/5 bg-white/2 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/10">
                  <Phone size={22} />
                </div>
                <div className="flex flex-col justify-center pt-1">
                  <h4 className="text-lg font-medium text-white mb-1">
                    Call Us
                  </h4>
                  <a
                    href="tel:+919526479579"
                    className="font-light text-zinc-400 transition-colors hover:text-amber-400"
                  >
                    +91 95264 79579
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/5 bg-white/2 text-amber-400 transition-colors duration-300 group-hover:bg-amber-400/10">
                  <MapPin size={22} />
                </div>
                <div className="flex flex-col justify-center pt-1">
                  <h4 className="text-lg font-medium text-white mb-1">
                    Visit Studio
                  </h4>
                  <p className="font-light leading-relaxed text-zinc-400">
                    Karthik Complex, Pattambi Road
                    <br />
                    Perumpilavu, Kerala
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/2 p-8 backdrop-blur-xl shadow-2xl md:p-10">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-400/10 text-amber-400">
                    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mb-3 text-3xl font-bold tracking-tight text-white">
                    Message Sent
                  </h3>
                  <p className="mb-8 font-light text-zinc-400">
                    We've received your request and will be in touch shortly.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-sm font-medium uppercase tracking-wider text-amber-400 transition-colors hover:text-amber-300"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        First Name
                      </label>
                      <input
                        id="firstName"
                        name="First Name"
                        required
                        type="text"
                        className="w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3.5 text-white outline-none transition-all placeholder:text-zinc-600 focus:border-amber-400/50 focus:bg-white/5"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="Last Name"
                        required
                        type="text"
                        className="w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3.5 text-white outline-none transition-all placeholder:text-zinc-600 focus:border-amber-400/50 focus:bg-white/5"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="Email"
                      required
                      type="email"
                      className="w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3.5 text-white outline-none transition-all placeholder:text-zinc-600 focus:border-amber-400/50 focus:bg-white/5"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="Service"
                      className="w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3.5 text-white outline-none transition-all focus:border-amber-400/50 focus:bg-white/5 appearance-none"
                    >
                      <option value="video" className="bg-zinc-900">Video Production</option>
                      <option value="design" className="bg-zinc-900">Graphic Design</option>
                      <option value="photography" className="bg-zinc-900">Photography</option>
                      <option value="podcast" className="bg-zinc-900">Podcast Services</option>
                      <option value="other" className="bg-zinc-900">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="Message"
                      required
                      rows={4}
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/3 px-4 py-3.5 text-white outline-none transition-all placeholder:text-zinc-600 focus:border-amber-400/50 focus:bg-white/5"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-linear-to-r from-amber-400 to-orange-500 py-4 font-semibold text-black transition-all hover:scale-[1.02] active:scale-95 disabled:pointer-events-none disabled:opacity-50 shadow-[0_0_20px_rgba(251,191,36,0.2)]"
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

      <main className="flex-1 bg-zinc-950">
        <ContactSection />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}