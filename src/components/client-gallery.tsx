"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

type Props = {
  images: string[];
  clientName: string;
};

export function ClientGallery({ images, clientName }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const slides = images.map((src) => ({ src }));

  return (
    <>
      {/* Responsive Auto-Fit Grid */}
      <div 
        className="grid w-full gap-4 sm:gap-6"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))"
        }}
      >
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => openLightbox(index)}
            className="group relative block w-full h-full overflow-hidden rounded-[2rem] border border-white/8 bg-[#0b0b0b] transition-all duration-300 hover:border-amber-400/30 hover:shadow-[0_0_30px_rgba(251,191,36,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50"
            aria-label={`View ${clientName} work ${index + 1} in fullscreen`}
          >
            <div className="relative overflow-hidden">
              <Image
                src={image}
                alt={`${clientName} work ${index + 1}`}
                width={800}
                height={1000}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ width: "100%", height: "auto", display: "block" }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 group-hover:scale-100 scale-75">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white"
                  >
                    <path d="M15 3h6v6" />
                    <path d="M9 21H3v-6" />
                    <path d="M21 3l-7 7" />
                    <path d="M3 21l7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
        styles={{
          container: { backgroundColor: "rgba(0,0,0,0.95)" },
        }}
        carousel={{ finite: false }}
        animation={{ fade: 300 }}
        controller={{ closeOnBackdropClick: true }}
      />
    </>
  );
}
