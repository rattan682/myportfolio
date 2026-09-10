"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <>
      <header className="brut-grid sticky top-0 z-40 grid grid-cols-2 border-b-2 border-foreground bg-background md:grid-cols-12">
        <Link
          href="/"
          className="brut-cell col-span-1 flex items-center px-4 py-3 font-display text-2xl font-bold uppercase tracking-tight md:col-span-2 md:text-3xl"
        >
          {DATA.name}.
        </Link>
        <p className="brut-cell hidden items-center px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] md:col-span-3 md:flex">
          Full Stack Developer
        </p>
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="brut-cell hidden items-center justify-center px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-foreground hover:text-background md:flex"
          >
            {link.label}
          </Link>
        ))}
        <div className="brut-cell hidden items-center justify-center md:flex">
          <ModeToggle />
        </div>
        <Link
          href={`mailto:${DATA.contact.email}`}
          className="brut-cell col-span-1 flex items-center justify-center gap-2 bg-brut-yellow px-3 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-black hover:bg-foreground hover:text-brut-yellow md:col-span-2"
        >
          Start a project
          <ArrowUpRight className="size-4" strokeWidth={2.5} />
        </Link>
      </header>
      <nav className="grid grid-cols-4 border-b-2 border-foreground md:hidden">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="border-r-2 border-foreground px-2 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.12em] last:border-r-0"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
