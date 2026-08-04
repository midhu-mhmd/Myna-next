import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore the comprehensive creative services offered by Myna Media Production Studio.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
