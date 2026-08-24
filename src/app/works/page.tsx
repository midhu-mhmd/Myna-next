import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { CursorBlob } from "@/components/cursor-blob";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Footer } from "@/components/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { getElectionWorks, getCommercialWorks, getBrandsWorks, type ClientWork } from "@/lib/works-data";
import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Works",
  description:
    "Explore the portfolio and creative projects of Myna Media Production Studio.",
};

// Reusable Glassmorphic Pill Badge (Matching the Homepage)
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      {label}
    </div>
  );
}

function WorkGrid({ clients }: { clients: ClientWork[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {clients.map((client, index) => (
        <Link
          key={client.slug}
          href={`/works/${client.slug}`}
          className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/2 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition-all duration-500 hover:border-amber-400/30 hover:shadow-[0_0_40px_rgba(251,191,36,0.08)] hover:-translate-y-1"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          {/* Cover Image */}
          <div className="relative aspect-4/5 overflow-hidden">
            <Image
              src={client.coverImage}
              alt={`${client.displayName} portfolio cover`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center scale-110 transition-transform duration-700 ease-out group-hover:scale-115"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500" />

            {/* View indicator on hover */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-transform duration-500 scale-75 group-hover:scale-100">
                <ArrowUpRight
                  size={22}
                  className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="relative px-6 py-5">
            {/* Subtle gradient line */}
            <div className="absolute top-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-amber-400/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-xl font-bold text-white tracking-tight md:text-2xl transition-colors duration-300 group-hover:text-amber-400">
                  {client.displayName}
                </h3>
              </div>
              <span className="shrink-0 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/50 backdrop-blur-sm">
                {client.images.length} works
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function WorksPage() {
  const electionWorks = getElectionWorks();
  const commercialWorks = getCommercialWorks();
  const brandsWorks = getBrandsWorks();

  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1 bg-zinc-950">
        {/* Hero Section */}
        <section className="relative overflow-hidden pb-16 pt-20 md:pb-24 md:pt-40">
          {/* Ambient Glowing Background */}
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-48 h-48 md:w-200 md:h-160 bg-amber-500/10 rounded-full blur-[130px]" />
          </div>

          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

          <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <SectionBadge label="Portfolio" />
              <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-500">
                  Works
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-zinc-400 md:text-xl">
                A gallery of the visual stories and creative deliverables
                produced by each studio group in our studio.
              </p>
            </div>
          </div>
        </section>

        {/* Commercial Works Section */}
        <section className="relative z-10 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8 mb-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <SectionBadge label="Brands" />
                <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Commercial Works
                </h2>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-400 backdrop-blur-md">
                {commercialWorks.length + brandsWorks.length} portfolios
              </span>
            </div>
          </div>
          <div className="px-0">
            <WorkGrid clients={[...commercialWorks, ...brandsWorks]} />
          </div>
        </section>

        {/* Election Works Section */}
        <section className="relative z-10 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8 mb-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <SectionBadge label="Campaigns" />
                <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Election Works
                </h2>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-400 backdrop-blur-md">
                {electionWorks.length} portfolios
              </span>
            </div>
          </div>
          <div className="px-0">
            <WorkGrid clients={electionWorks} />
          </div>
        </section>
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}