import { PROCESS_STEPS } from "@/lib/constants";

export function ProcessSteps() {
  return (
    <section id="process" className="relative bg-[#030303] py-24 md:py-32 overflow-hidden" aria-label="Our Process">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium tracking-widest text-amber-400 uppercase">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Simple. Effective. Refined.</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

          {PROCESS_STEPS.map((step) => (
            <div key={step.step} className="relative text-center">
              {/* Step number */}
              <div className="relative z-10 mx-auto mb-5 h-14 w-14 rounded-2xl bg-linear-to-br from-amber-400/15 to-orange-500/10 border border-amber-400/20 flex items-center justify-center">
                <span className="text-lg font-bold text-amber-400">{step.step}</span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed max-w-62.5 mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
