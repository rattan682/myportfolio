import { MusicRoot } from "@/components/apple-music/music-root";
import { cn } from "@/lib/utils";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Rattan — Software Engineer",
  description:
    "Full-stack software engineer building calm, reliable products for the web.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-[#1c1c1e] font-sans text-foreground antialiased",
          GeistSans.variable,
          GeistSans.className,
          GeistMono.variable
        )}
      >
        <MusicRoot>{children}</MusicRoot>
      </body>
    </html>
  );
}
