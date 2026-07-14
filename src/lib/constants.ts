import { Camera, Mic, Video, Palette } from "lucide-react";

export const SERVICES = [
  {
    id: "photography",
    title: "Photography",
    tagline: "Capturing moments that tell your story",
    icon: Camera,
    color: "from-amber-500/20 to-orange-600/20",
    accent: "#F59E0B",
    items: [
      "Product Photography",
      "Modeling Photography",
      "Corporate Photography",
      "Event Coverage",
      "Festival Photography",
    ],
  },
  {
    id: "podcast",
    title: "Podcast Services",
    tagline: "Professional audio that resonates",
    icon: Mic,
    color: "from-violet-500/20 to-purple-600/20",
    accent: "#8B5CF6",
    items: [
      "Podcast Production",
      "Podcast Recording",
      "Podcast Editing",
      "Fully Equipped Studio Rental",
      "Multi-Camera Recording",
      "Professional Lighting Setup",
      "Live Streaming Setup",
    ],
  },
  {
    id: "video",
    title: "Video Production",
    tagline: "Motion pictures that move audiences",
    icon: Video,
    color: "from-rose-500/20 to-red-600/20",
    accent: "#EF4444",
    items: [
      "Video Editing",
      "Motion Graphics",
      "Color Grading (DI)",
      "Corporate Videos",
      "Advertisement Films",
      "Reels & Short-Form Content",
    ],
  },
  {
    id: "design",
    title: "Graphic Design",
    tagline: "Visual identity that stands out",
    icon: Palette,
    color: "from-emerald-500/20 to-teal-600/20",
    accent: "#10B981",
    items: [
      "Branding & Visual Identity",
      "Social Media Creatives",
      "Print Design",
      "Publicity Design",
    ],
  },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 150, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years of Excellence" },
  { value: 50, suffix: "+", label: "Awards & Features" },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "We dive deep into your brand, audience, and vision to understand exactly what you need.",
  },
  {
    step: "02",
    title: "Create",
    description: "Our team crafts compelling content using state-of-the-art equipment and creative expertise.",
  },
  {
    step: "03",
    title: "Refine",
    description: "We polish every detail through collaborative feedback until it exceeds your expectations.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Final assets delivered in all formats, optimized for every platform and ready to launch.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "Myna transformed our brand identity completely. The quality of their photography and design work is unmatched in the industry.",
    name: "Arjun Menon",
    role: "CEO, TechVista Solutions",
  },
  {
    quote: "Their podcast studio is world-class. From recording to final edit, every detail was handled with incredible professionalism.",
    name: "Priya Sharma",
    role: "Host, The Innovation Hour",
  },
  {
    quote: "The corporate video they produced for us generated 3x more engagement than anything we'd done before. Truly exceptional work.",
    name: "Rahul Krishnan",
    role: "Marketing Director, Skyline Corp",
  },
  {
    quote: "Working with Myna feels like having an in-house creative team. They understand our vision and always deliver beyond expectations.",
    name: "Sneha Nair",
    role: "Founder, Bloom Botanics",
  },
];

export const CASE_STUDIES = [
  {
    title: "TechVista Brand Launch",
    category: "Photography + Design",
    description: "Complete visual identity and product photography for a tech startup's flagship launch event.",
    metric: "200% increase in brand awareness",
  },
  {
    title: "The Innovation Hour",
    category: "Podcast Production",
    description: "End-to-end podcast production including multi-camera recording, editing, and distribution strategy.",
    metric: "50K+ monthly listeners in 6 months",
  },
  {
    title: "Skyline Corporate Film",
    category: "Video Production",
    description: "A cinematic corporate film showcasing company culture, values, and global operations.",
    metric: "1M+ views across platforms",
  },
];

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#case-studies" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];
