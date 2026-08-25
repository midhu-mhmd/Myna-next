import fs from "node:fs";
import path from "node:path";

export type ClientWork = {
  /** Raw folder name on disk */
  folder: string;
  /** URL-friendly slug (lowercase, hyphens) */
  slug: string;
  /** Human-readable display name */
  displayName: string;
  /** All image paths (relative to public/) */
  images: string[];
  /** The first image used as cover */
  coverImage: string;
};

/**
 * Display-name overrides keyed by folder name.
 * Keeps the mapping in one canonical place.
 */
const DISPLAY_NAME_MAP: Record<string, string> = {
  siddheeq: "T. Siddique",
  muhsin: "Muhammed Muhsin",
  balram: "V. T. Balram",
  sandheep: "Sandeep Varier",
  abijith: "K.M. Abhijith",
  chamakkala: "Jyothikumar Chamakkala",
  praveen: "K. Praveen Kumar",
  aaryadan: "Aryadan Muhammed",
  "priyanga gandhi": "Priyanka Gandhi",
  rahul: "Rahul Mamkootathil",
  "rahul gandhi": "Rahul Gandhi",
  shafi: "Shafi Parambil",
  sunil: "V. S. Sunil Kumar",
  "siniq life": "Siniq Life",
  galaxy: "Galaxy",
  thapasya: "Thapasya",
  Doora: "Doora",
  Housat: "Housat",
  "Ramesh Pisharody": "Ramesh Pisharody",
  "Brand 1": "Brand Work 1",
  "Brand 2": "Brand Work 2",
  "Yakshe": "Yakshi",
};

/** Explicit ordering for Election Works */
export const ELECTION_WORKS_ORDER = [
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
];

/** Explicit ordering for Commercial Works */
export const COMMERCIAL_WORKS_ORDER = [
  "Regal",
  "Moowings",
  "Yakshe",
  "galaxy",
  "Doora",
  "siniq life",
  "thapasya",
  "Housat",
  "Monkey Pen",
  "World Air",
  "Sia London",
  "Parampuzhayil",
  "Nadana",
  "Seerah",
  "Roof India",
  "Sreevyasa",
];

/** Explicit ordering for Brands */
export const BRANDS_ORDER = [
  "Carbon Diamonds",
  "Cellora",
  "Devalokam Hotel",
  "Doner Coach",
  "Edupathy",
  "Intrec",
  "Pallavi Namdev",
  "Smart Trading",
  "Yellove",
  "Brand 1",
  "Brand 2"
];

/** Optional per-folder cover image overrides (relative to public/). */
const COVER_OVERRIDES: Record<string, string> = {
  thapasya: "/thapasya/photo_2026-07-31_15-46-06.jpg",
  siddheeq: "/siddheeq/photo_2026-07-31_15-44-11.jpg",
  shafi: "/shafi/photo_2026-07-31_15-45-02.jpg",
  "Ramesh Pisharody": "/Ramesh Pisharody/photo_2026-07-31_15-27-24.jpg",
  muhsin: "/muhsin/photo_2026-07-31_15-39-18.jpg",
  balram: "/balram/photo_2026-07-31_15-25-44.jpg",
  sandheep: "/sandheep/photo_2026-07-31_15-43-17.jpg",
  abijith: "/abijith/photo_2026-07-31_15-38-08.jpg",
  chamakkala: "/chamakkala/photo_2026-07-31_15-29-18.jpg",
  praveen: "/praveen/photo_2026-07-31_15-37-07.jpg",
  "priyanga gandhi": "/priyanga gandhi/photo_2026-07-31_15-41-30.jpg",
  "siniq life": "/siniq life/photo_2026-07-31_15-24-12.jpg",
  aaryadan: "/aaryadan/photo_2026-07-31_15-35-47.jpg",
  rahul: "/rahul/photo_2026-07-31_15-34-12.jpg",
  "rahul gandhi": "/rahul gandhi/photo_2026-07-31_15-40-11.jpg",
  sunil: "/sunil/photo_2026-07-31_15-47-07.jpg",
  Doora: "/Doora/photo_2026-07-30_10-48-41.jpg",
  Edupathy: "/Edupathy/WhatsApp%20Image%202026-08-24%20at%2012.23.58%20PM.jpeg",
};

/** Folders in /public that are NOT client work folders */
const EXCLUDED_FOLDERS = new Set([
  "hero horizontal scroll",
]);

/** Convert a folder name to a URL-safe slug */
export function toSlug(folderName: string): string {
  return folderName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolve a display name for a given folder */
export function getDisplayName(folderName: string): string {
  return DISPLAY_NAME_MAP[folderName] ?? folderName;
}

/** Regex for matching supported image extensions */
const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i;

/**
 * Helper to fetch and parse client folders
 */
function fetchAllParsedWorks(): ClientWork[] {
  const publicDir = path.join(process.cwd(), "public");

  return fs
    .readdirSync(publicDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !EXCLUDED_FOLDERS.has(e.name))
    .map((entry) => {
      const folderPath = path.join(publicDir, entry.name);
      const images = fs
        .readdirSync(folderPath)
        .filter((file) => IMAGE_RE.test(file))
        .sort((a, b) => a.localeCompare(b))
        .map(
          (file) =>
            `/${encodeURIComponent(entry.name)}/${encodeURIComponent(file)}`
        );

      return {
        folder: entry.name,
        slug: toSlug(entry.name),
        displayName: getDisplayName(entry.name),
        images,
        coverImage: COVER_OVERRIDES[entry.name] ?? images[0] ?? "",
      };
    })
    .filter((c) => c.images.length > 0);
}

/**
 * Returns Election Works sorted by ELECTION_WORKS_ORDER
 */
export function getElectionWorks(): ClientWork[] {
  const allWorks = fetchAllParsedWorks();
  return ELECTION_WORKS_ORDER.map((folderName) =>
    allWorks.find((w) => w.folder === folderName)
  ).filter((w): w is ClientWork => w !== undefined);
}

/**
 * Returns Commercial Works sorted by COMMERCIAL_WORKS_ORDER
 */
export function getCommercialWorks(): ClientWork[] {
  const allWorks = fetchAllParsedWorks();
  return COMMERCIAL_WORKS_ORDER.map((folderName) =>
    allWorks.find((w) => w.folder === folderName)
  ).filter((w): w is ClientWork => w !== undefined);
}

/**
 * Returns Brands works sorted by BRANDS_ORDER
 */
export function getBrandsWorks(): ClientWork[] {
  const allWorks = fetchAllParsedWorks();
  return BRANDS_ORDER.map((folderName) =>
    allWorks.find((w) => w.folder === folderName)
  ).filter((w): w is ClientWork => w !== undefined);
}

/**
 * Returns all works (useful for static params)
 */
export function getAllClientWorks(): ClientWork[] {
  return [...getElectionWorks(), ...getCommercialWorks(), ...getBrandsWorks()];
}

/**
 * Find a single client by its URL slug.
 * Returns undefined when there is no match.
 */
export function getClientBySlug(slug: string): ClientWork | undefined {
  return getAllClientWorks().find((c) => c.slug === slug);
}

/**
 * Returns the gallery images for a client, excluding the cover image.
 * This ensures the cover image appears only on the Our Works page.
 */
export function getClientGalleryImages(client: ClientWork): string[] {
  return client.images.filter((image) => {
    // Both coverImage and image might be URL encoded, but let's decode to be safe when comparing
    try {
      const decodedImage = decodeURIComponent(image);
      const decodedCover = decodeURIComponent(client.coverImage);
      return decodedImage !== decodedCover;
    } catch {
      return image !== client.coverImage;
    }
  });
}
