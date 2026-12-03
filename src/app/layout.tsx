import { MusicRoot } from "@/components/apple-music/music-root";
import { NavigationProgress } from "@/components/folio/navigation-progress";
import { cn } from "@/lib/utils";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Rattan — Software Engineer",
  description:
    "Creative developer portfolio — full-stack engineer shipping commerce, education, and operations software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-[#050505] font-sans text-[#f7f7f2] antialiased",
          GeistSans.variable,
          GeistSans.className,
          GeistMono.variable
        )}
      >
        <MusicRoot>
          <NavigationProgress />
          {children}
        </MusicRoot>
      </body>
    </html>
  );
}
