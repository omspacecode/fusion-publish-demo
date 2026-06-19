import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Builder.io Next.js Starter",
  description: "A Next.js starter with Builder.io Publish integration.",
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
