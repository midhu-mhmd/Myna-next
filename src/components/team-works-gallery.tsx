"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type TeamWork = {
  team: string;
  images: string[];
};

export function TeamWorksGallery({ teamWork }: { teamWork: TeamWork[] }) {
  const galleryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pauseUntilRef = useRef<Record<string, number>>({});

  const pauseAutoScroll = (team: string) => {
    pauseUntilRef.current[team] = Date.now() + 1200;
  };

  useEffect(() => {
    const autoScroll = setInterval(() => {
      const now = Date.now();

      Object.entries(galleryRefs.current).forEach(([team, gallery]) => {
        if (!gallery) return;
        if ((pauseUntilRef.current[team] ?? 0) > now) return;

        const maxScrollLeft = gallery.scrollWidth - gallery.clientWidth;
        if (maxScrollLeft <= 0) return;

        // Stop auto-scrolling if we've reached the end
        if (gallery.scrollLeft >= maxScrollLeft - 1) {
          return;
        }

        gallery.scrollTo({
          left: gallery.scrollLeft + 1,
          behavior: "auto",
        });
      });
    }, 30);

    return () => clearInterval(autoScroll);
  }, []);

  const scrollGallery = (team: string, direction: "left" | "right") => {
    const gallery = galleryRefs.current[team];
    if (!gallery) return;

    const scrollAmount = gallery.clientWidth * 0.8;
    gallery.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleWheelScroll = (
    event: React.WheelEvent<HTMLDivElement>,
    team: string
  ) => {
    const gallery = galleryRefs.current[team];
    if (!gallery) return;

    const isScrollable = gallery.scrollWidth > gallery.clientWidth;
    if (!isScrollable) return;

    event.preventDefault();
    gallery.scrollLeft += event.deltaY;
  };

  return (
    <div className="space-y-10">
      {teamWork.map((team) => (
        <article
          key={team.team}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/2 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
        >
          <div className="flex flex-col gap-3 border-b border-white/10 bg-linear-to-r from-amber-500/10 via-white/1 to-emerald-500/10 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                {team.team === "siddheeq"
                  ? "T. Siddique"
                  : team.team === "muhsin"
                  ? "Muhammed Muhsin"
                  : team.team === "balram"
                  ? "V. T. Balram"
                  : team.team === "sandheep"
                  ? "Sandeep Varier"
                  : team.team === "abijith"
                  ? "K.M. Abhijith"
                  : team.team === "chamakkala"
                  ? "Jyothikumar Chamakkala"
                  : team.team === "praveen"
                  ? "K. Praveen Kumar"
                  : team.team === "aaryadan"
                  ? "Aryadan Muhammed"
                  : team.team === "priyanga gandhi"
                  ? "Priyanka Gandhi"
                  : team.team === "rahul"
                  ? "Rahul Mamkootathil"
                  : team.team === "rahul gandhi"
                  ? "Rahul Gandhi"
                  : team.team === "shafi"
                  ? "Shafi Parambil"
                  : team.team === "sunil"
                  ? "V. S. Sunil Kumar"
                  : team.team}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex w-fit items-center rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-white/60">
                {team.images.length} images
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-[#030303] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-[#030303] to-transparent" />

            <div className="absolute inset-y-0 left-3 z-20 flex items-center md:left-5">
              <button
                type="button"
                aria-label={`Scroll ${team.team} left`}
                onClick={() => {
                  pauseAutoScroll(team.team);
                  scrollGallery(team.team, "left");
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/85 shadow-lg shadow-black/30 backdrop-blur-sm transition hover:border-amber-400/60 hover:text-amber-400"
              >
                <ChevronLeft size={18} />
              </button>
            </div>

            <div className="absolute inset-y-0 right-3 z-20 flex items-center md:right-5">
              <button
                type="button"
                aria-label={`Scroll ${team.team} right`}
                onClick={() => {
                  pauseAutoScroll(team.team);
                  scrollGallery(team.team, "right");
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/85 shadow-lg shadow-black/30 backdrop-blur-sm transition hover:border-amber-400/60 hover:text-amber-400"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="block px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-white/45 md:hidden">
              Drag to explore
            </div>

            <div
              ref={(node) => {
                galleryRefs.current[team.team] = node;
              }}
              onPointerDown={() => pauseAutoScroll(team.team)}
              onWheel={(event) => {
                pauseAutoScroll(team.team);
                handleWheelScroll(event, team.team);
              }}
              className="flex gap-4 overflow-x-auto overflow-y-hidden scroll-smooth px-4 py-5 md:px-6 snap-x snap-mandatory scrollbar-none"
              aria-label={`${team.team} work gallery`}
            >
              {team.images.map((image, index) => (
                <div
                  key={`${team.team}-${index}`}
                  className="group relative min-w-[220px] flex-1 snap-start overflow-hidden rounded-[1.5rem] border border-white/8 bg-[#0b0b0b] md:min-w-[320px] xl:min-w-[380px]"
                >
                  <div className="relative aspect-4/5 overflow-hidden">
                    <Image
                      src={image}
                      alt={`${team.team} work ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 30vw"
                      className="object-cover object-center scale-110 transition-transform duration-700 ease-out group-hover:scale-115"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
