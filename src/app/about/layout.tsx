import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Myna, a full-service creative media production studio in Kerala.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
