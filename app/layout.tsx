import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DISC Personality Test",
  description: "Discover your DISC personality profile in 30 quick questions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
