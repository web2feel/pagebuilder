import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PageBuilder — Drag & Drop Page Builder",
  description: "Build beautiful pages with a visual drag-and-drop editor.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
