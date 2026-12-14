import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cart — VoltForge" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
