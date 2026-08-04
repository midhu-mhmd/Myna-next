import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/navbar";
import { CursorBlob } from "@/components/cursor-blob";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { Footer } from "@/components/footer";
import { MobileCTA } from "@/components/mobile-cta";
import { TeamWorksGallery } from "@/components/team-works-gallery";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Works",
  description: "Explore the portfolio and creative projects of Myna Media Production Studio.",
};

type TeamWork = {
  team: string;
  images: string[];
};

const ELECTION_WORKS_ORDER = [
  "siddheeq",
  "Ramesh Pisharody",
  "muhsin",
  "balram",
  "sandheep",
  "abijith",
  "chamakkala",
  "praveen",
  "aaryadan",
  "priyanga gandhi",
  "rahul",
  "rahul gandhi",
  "shafi",
  "sunil",
  "galaxy",
  "Saras mela",
  "Doora",
  "siniq life",
  "thapasya",
  "Majastic",
  "Housat"
];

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
    .sort((a, b) => {
      const indexA = ELECTION_WORKS_ORDER.indexOf(a.team);
      const indexB = ELECTION_WORKS_ORDER.indexOf(b.team);
      
      // If both are in the specific list, sort by the specific list order
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }
      
      // If only A is in the specific list, A comes first
      if (indexA !== -1) return -1;
      
      // If only B is in the specific list, B comes first
      if (indexB !== -1) return 1;
      
      // If neither is in the list, keep original alphabetical sorting
      return a.team.localeCompare(b.team);
    });
}

// Reusable Glassmorphic Pill Badge (Matching the Homepage)
function SectionBadge({ label }: { label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
      {label}
    </div>
  );
}

export default function WorksPage() {
  const teamWork = getTeamWork();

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

        {/* Gallery Layout Section */}
        <section className="relative z-10 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            
            {/* Header row with border separation */}
            <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <SectionBadge label="Portfolio" />
                <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Creative work
                </h2>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-400 backdrop-blur-md">
                {teamWork.length} portfolios
              </span>
            </div>

            {/* Injected Client Component */}
            <TeamWorksGallery teamWork={teamWork} />
          </div>
        </section>

        {/* Spotlight removed for simplified layout */}
      </main>

      <Footer />
      <MobileCTA />
    </SmoothScrollProvider>
  );
}