import { Cover } from "@/components/apple-music/cover";
import { cn } from "@/lib/utils";

const PALETTES = [
  ["#fa2d48", "#7b1e2b"],
  ["#3b6fd4", "#1d2a5c"],
  ["#2fa84f", "#14532d"],
  ["#c8801f", "#5c3a0f"],
  ["#8a4fd0", "#3a1f5c"],
  ["#d8365e", "#4a1230"],
];

function seed(slug: string) {
  let total = 0;
  for (let i = 0; i < slug.length; i += 1) total += slug.charCodeAt(i);
  return total;
}

/** Blog posts get their own generated cover instead of reusing the avatar. */
export function PostArt({
  slug,
  title,
  image,
  className,
}: {
  slug: string;
  title: string;
  image?: string;
  className?: string;
}) {
  if (image) return <Cover src={image} alt="" className={className} />;

  const [from, to] = PALETTES[seed(slug) % PALETTES.length];
  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden
      className={cn(
        "relative flex items-center justify-center overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.34)] ring-1 ring-white/[0.06]",
        className
      )}
      style={{
        background: `radial-gradient(circle at 28% 22%, rgba(255,255,255,0.24), transparent 46%), linear-gradient(150deg, ${from}, ${to})`,
      }}
    >
      <span className="text-[38%] font-bold leading-none tracking-tight text-white/90">
        {initials}
      </span>
    </div>
  );
}
