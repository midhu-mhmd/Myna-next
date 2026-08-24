import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { CursorBlob } from "@/components/cursor-blob";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Footer } from "@/components/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { ClientGallery } from "@/components/client-gallery";
import {
  getAllClientWorks,
  getClientBySlug,
  getClientGalleryImages,
} from "@/lib/works-data";
import { ArrowLeft, Images } from "lucide-react";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Generate static pages for all clients at build time
export async function generateStaticParams() {
  return getAllClientWorks().map((client) => ({
    slug: client.slug,
  }));
}

// Dynamic metadata per client
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) return { title: "Not Found" };

  return {
    title: `${client.displayName} – Our Works`,
    description: `Explore the creative portfolio and visual works produced for ${client.displayName} by Myna Media Production Studio.`,
    openGraph: {
      title: `${client.displayName} – Our Works | Myna Media Production`,
      description: `Explore the creative portfolio and visual works produced for ${client.displayName}.`,
      images: [{ url: client.coverImage, width: 1200, height: 630 }],
    },
  };
}

// Reusable Glassmorphic Pill Badge
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      {label}
    </div>
  );
}

export default async function ClientWorkPage({ params }: PageProps) {
  const { slug } = await params;
  const client = getClientBySlug(slug);

  if (!client) notFound();

  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1 bg-zinc-950">
        {/* Hero Banner Section */}
        <section className="relative overflow-hidden pt-20 md:pt-32">
          {/* Cover image as background */}
          <div className="absolute inset-0 z-0">
            <Image
              src={client.coverImage}
              alt={`${client.displayName} hero banner`}
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
            />
            {/* Dark overlays for readability */}
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-b from-zinc-950/80 via-transparent to-transparent" />
          </div>

          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 z-1 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[24px_24px] pointer-events-none" />

          <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8 pb-16 md:pb-24 pt-12 md:pt-20">
            {/* Back button */}
            <Link
              href="/works"
              className="group mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300 backdrop-blur-md transition-all duration-300 hover:border-amber-400/40 hover:text-amber-400 hover:bg-white/10"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Our Works
            </Link>

            <div className="max-w-3xl">
              <SectionBadge label="Portfolio" />
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {client.displayName}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-400 backdrop-blur-md">
                  <Images size={14} className="text-amber-400" />
                  {client.images.length} creative works
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        {getClientGalleryImages(client).length > 0 && (
          <section className="relative z-10 py-12 md:py-20 w-full overflow-hidden">
            <div className="w-full px-2 sm:px-4 md:px-6">
              {/* Section header */}
              <div className="mx-auto max-w-7xl mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10 px-3 md:px-2">
                <div>
                  <SectionBadge label="Gallery" />
                  <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                    Complete Collection
                  </h2>
                  <p className="mt-2 text-sm font-light text-zinc-500 md:text-base">
                    Click any image to view in fullscreen
                  </p>
                </div>
              </div>

              {/* Client Gallery with Lightbox */}
              <ClientGallery
                images={getClientGalleryImages(client)}
                clientName={client.displayName}
              />
            </div>
          </section>
        )}

        {/* Bottom CTA - Back to Works */}
        <section className="relative pb-20 md:pb-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex items-center justify-center rounded-[2rem] border border-white/10 bg-white/2 px-8 py-12 backdrop-blur-sm md:px-12 md:py-16">
              {/* Background ambient glow */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2rem]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px]" />
              </div>

              <div className="relative z-10 text-center">
                <h3 className="mb-4 text-2xl font-bold tracking-tight text-white md:text-3xl">
                  Explore more work
                </h3>
                <p className="mx-auto mb-8 max-w-lg text-base font-light text-zinc-400">
                  Discover the creative portfolios of all our clients and see
                  how we bring ideas to life.
                </p>
                <Link
                  href="/works"
                  className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-all duration-300 hover:shadow-[0_0_24px_rgba(251,191,36,0.3)] hover:scale-[1.02] active:scale-95"
                >
                  <ArrowLeft
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  Back to All Works
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}
