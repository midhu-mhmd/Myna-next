export function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-[70vh] md:min-h-dvh items-center justify-center overflow-hidden bg-zinc-950 text-white" aria-label="Hero">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/myna%20web.mp4"
          type="video/mp4"
        />
      </video>
      {/* Subtle overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/40" />



      {/* Scroll indicator removed */}
    </section>
  );
}