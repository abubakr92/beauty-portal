import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Directory | Nothing But Beauty",
  description: "Discover trusted women-led businesses, services, and professionals aligned with your values.",
};

export default function DirectoryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
