import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deplot Showcase",
  description: "Minimal fullstack app for testing Deplot AI deploy flows",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
