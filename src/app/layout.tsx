import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Myna Media Production Studio",
    template: "%s | Myna Media Production",
  },
  description:
    "Myna is a full-service media production studio offering Photography, Podcast Production, Video Production, and Graphic Design. We create stories that move.",
  keywords: [
    "media production",
    "photography",
    "podcast production",
    "video production",
    "graphic design",
    "branding",
    "content creation",
    "Kerala",
  ],
  openGraph: {
    title: {
      default: "Myna Media Production Studio",
      template: "%s | Myna Media Production",
    },
    description:
      "Photography · Podcast · Video · Design — We create stories that move.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-white">
        {children}
      </body>
    </html>
  );
}
