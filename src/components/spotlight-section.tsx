import { Video, MonitorPlay, Palette, PenTool, ArrowUpRight } from "lucide-react";

export function SpotlightSection() {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32 overflow-hidden" aria-label="Podcast & Video Spotlight">
      {/* Subtle Grid Overlay matching previous sections */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        {/* Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          {/* Glassmorphic Pill Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Spotlight
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Audio & Visual Excellence
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Video Card (First) */}
          <div className="group relative h-full rounded-[2rem] border border-white/10 bg-white/2 p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-rose-500/30 hover:bg-white/4 hover:shadow-[0_20px_80px_-20px_rgba(244,63,94,0.15)] overflow-hidden">
            {/* Dynamic ambient glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[100px] transition-all duration-700 group-hover:bg-rose-500/20 group-hover:scale-110 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-rose-500/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Video size={24} className="text-rose-400" />
                </div>
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-rose-500/5 flex items-center justify-center transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <MonitorPlay size={24} className="text-rose-300" />
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold tracking-tight text-white mb-4">Video Production</h3>
              <p className="text-zinc-400 font-light mb-8 leading-relaxed">
                Cinematic storytelling through expert video editing, motion graphics, and color grading. From corporate films to viral short-form content.
              </p>
              
              <ul className="space-y-3 mb-10 flex-1">
                {["Motion Graphics", "Color Grading (DI)", "Corporate Films", "Short-Form Content"].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-light text-zinc-400">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-400 shrink-0 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-rose-400 transition-all duration-300">
                View Portfolio
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </div>

          {/* Graphic Design Card (Second) */}
          <div className="group relative h-full rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-white/[0.04] hover:shadow-[0_20px_80px_-20px_rgba(16,185,129,0.15)] overflow-hidden">
            {/* Dynamic ambient glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] transition-all duration-700 group-hover:bg-emerald-500/20 group-hover:scale-110 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-emerald-500/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Palette size={24} className="text-emerald-400" />
                </div>
                <div className="h-14 w-14 rounded-2xl border border-white/5 bg-emerald-500/5 flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <PenTool size={24} className="text-emerald-300" />
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold tracking-tight text-white mb-4">Graphic Design</h3>
              <p className="text-zinc-400 font-light mb-8 leading-relaxed">
                Visual identity that stands out. We create striking designs that capture your brand's essence and communicate your message effectively across all mediums.
              </p>
              
              <ul className="space-y-3 mb-10 flex-1">
                {["Branding & Visual Identity", "Social Media Creatives", "Print Design", "Publicity Design"].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-light text-zinc-400">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-all duration-300">
                View Portfolio
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}