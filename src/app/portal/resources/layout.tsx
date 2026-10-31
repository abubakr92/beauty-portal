import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources & Scholar Archives | Nothing But Beauty",
  description: "Explore trusted knowledge, lectures, archives, and resources created to support faith, learning, and growth.",
};

export default function ResourcesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
