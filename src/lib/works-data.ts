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
};

/** Explicit ordering — clients listed here appear first, in this order. */
const CLIENT_ORDER = [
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
  "Housat",
];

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
 * Reads the public/ directory and returns structured data for every
 * client work folder. Results are sorted by CLIENT_ORDER, then alphabetically.
 */
export function getAllClientWorks(): ClientWork[] {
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
        coverImage: images[0] ?? "",
      };
    })
    .filter((c) => c.images.length > 0)
    .sort((a, b) => {
      const iA = CLIENT_ORDER.indexOf(a.folder);
      const iB = CLIENT_ORDER.indexOf(b.folder);
      if (iA !== -1 && iB !== -1) return iA - iB;
      if (iA !== -1) return -1;
      if (iB !== -1) return 1;
      return a.folder.localeCompare(b.folder);
    });
}

/**
 * Find a single client by its URL slug.
 * Returns undefined when there is no match.
 */
export function getClientBySlug(slug: string): ClientWork | undefined {
  return getAllClientWorks().find((c) => c.slug === slug);
}
