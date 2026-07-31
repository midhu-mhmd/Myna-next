import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/navbar";
import { CursorBlob } from "@/components/cursor-blob";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Footer } from "@/components/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { SpotlightSection } from "@/components/spotlight-section";
import { TeamWorksGallery } from "@/components/team-works-gallery";

type TeamWork = {
  team: string;
  images: string[];
};

function getTeamWork(): TeamWork[] {
  const publicDir = path.join(process.cwd(), "public");

  return fs
    .readdirSync(publicDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const folderPath = path.join(publicDir, entry.name);
      const images = fs
        .readdirSync(folderPath)
        .filter((file) => /\.(jpe?g|png|webp|gif|avif|svg)$/i.test(file))
        .sort((a, b) => a.localeCompare(b));

      return {
        team: entry.name,
        images: images.map(
          (file) => `/${encodeURIComponent(entry.name)}/${encodeURIComponent(file)}`
        ),
      };
    })
    .filter((team) => team.images.length > 0)
    .sort((a, b) => a.team.localeCompare(b.team));
}

const teamWork = getTeamWork();

export default function WorksPage() {
  return (
    <SmoothScrollProvider>
      <CursorBlob />
      <Navbar />

      <main className="flex-1 bg-[#030303] text-white">
        <section className="relative overflow-hidden bg-[#030303] pt-28 pb-20 md:pt-36 md:pb-24">
          <div className="absolute inset-0 z-0">
            <div className="absolute left-1/2 top-1/4 h-136 w-136 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-4 inline-block text-sm font-medium tracking-[0.28em] text-emerald-400 uppercase">
                Portfolio
              </span>
              <h1 className="mb-6 text-5xl font-black tracking-tight md:text-7xl">
                Our <span className="bg-linear-to-r from-emerald-400 to-teal-600 bg-clip-text text-transparent">Works</span>
              </h1>
              <p className="mx-auto max-w-2xl text-base text-white/65 md:text-lg">
                A gallery of the visual stories and creative deliverables produced by each team in our studio.
              </p>
            </div>
          </div>
        </section>

        <section className="relative bg-[#030303] py-8 md:py-12">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-10 flex items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="text-sm font-medium tracking-[0.2em] text-amber-400 uppercase">
                  Team Portfolio
                </p>
                <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
                  Creative work by team
                </h2>
              </div>
              <span className="rounded-full border border-white/10 bg-white/2 px-4 py-2 text-sm text-white/60">
                {teamWork.length} teams
              </span>
            </div>

            <TeamWorksGallery teamWork={teamWork} />
          </div>
        </section>

        <SpotlightSection />
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}
