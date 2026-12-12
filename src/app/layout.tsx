import { MusicRoot } from "@/components/apple-music/music-root";
import { NavigationProgress } from "@/components/folio/navigation-progress";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Rattan — Software Engineer",
  description:
    "Full-stack engineer shipping commerce, education, and operations software — interfaces, systems, and motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn("min-h-screen antialiased")}>
        <MusicRoot>
          <NavigationProgress />
          {children}
        </MusicRoot>
      </body>
    </html>
  );
}
