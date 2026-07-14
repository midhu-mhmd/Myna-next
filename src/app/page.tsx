"use client";

import dynamic from "next/dynamic";
import { HeroSection } from "@/components/hero-section";
import { ServicesGrid } from "@/components/services-grid";
import { BTSReel } from "@/components/bts-reel";
import { CaseStudies } from "@/components/case-studies";
import { ImpactStats } from "@/components/impact-stats";
import { SpotlightSection } from "@/components/spotlight-section";
import { StudioShowcase } from "@/components/studio-showcase";
import { Testimonials } from "@/components/testimonials";
import { ProcessSteps } from "@/components/process-steps";
import { Footer } from "@/components/footer";

const Navbar = dynamic(
  () => import("@/components/navbar").then((mod) => mod.Navbar),
  { ssr: false }
);
const CursorBlob = dynamic(
  () => import("@/components/cursor-blob").then((mod) => mod.CursorBlob),
  { ssr: false }
);
const MobileCTA = dynamic(
  () => import("@/components/mobile-cta").then((mod) => mod.MobileCTA),
  { ssr: false }
);
const SmoothScrollProvider = dynamic(
  () =>
    import("@/components/smooth-scroll-provider").then(
      (mod) => mod.SmoothScrollProvider
    ),
  { ssr: false }
);

export default function Home() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ServicesGrid />
        <BTSReel />
        <CaseStudies />
        <ImpactStats />
        <SpotlightSection />
        <StudioShowcase />
        <Testimonials />
        <ProcessSteps />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}
