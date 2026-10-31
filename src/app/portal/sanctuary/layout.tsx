import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sanctuary | Nothing But Beauty",
  description: "A private space for honest conversations, shared experiences, thoughtful support, and meaningful connection.",
};

export default function SanctuaryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
